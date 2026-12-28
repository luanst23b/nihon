import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { JlptLevel, TestType } from '@prisma/client';
import { randomUUID } from 'crypto';
import { z } from 'zod';
import { CacheService } from '../../common/cache/cache.service';
import { isProBillingEnabled } from '../../common/utils/access';
import { touchUserStudyStreak } from '../../common/utils/streak';
import { PrismaService } from '../../prisma/prisma.service';
import {
  estimateAbilityEap,
  posteriorCredibleInterval95,
  posteriorProbabilityAbove,
  recencyWeightedAverage,
  selectNextItemMfi,
  thetaToDisplayScore,
  type EapEstimate,
} from './irt-engine';

export const startAdaptiveSchema = z.object({
  level: z.nativeEnum(JlptLevel).default(JlptLevel.N5),
  questionCount: z.number().int().min(5).max(20).optional().default(10),
});

export const answerAdaptiveSchema = z.object({
  sessionId: z.string().min(1),
  questionId: z.string().min(1),
  answer: z.string(),
});

export type StartAdaptiveDto = z.infer<typeof startAdaptiveSchema>;
export type AnswerAdaptiveDto = z.infer<typeof answerAdaptiveSchema>;

interface AdaptivePoolItem {
  id: string;
  prompt: string;
  promptFurigana: string | null;
  options: string[];
  correctAnswer: string;
  explanation: string | null;
  tier: 1 | 2 | 3;
  categoryLabel: string;
  /** 3PL IRT discrimination parameter (a) */
  irtA: number;
  /** 3PL IRT difficulty parameter (b, logit scale) */
  irtB: number;
  /** 3PL IRT pseudo-guessing parameter (c) */
  irtC: number;
}

interface AdaptiveSessionState {
  sessionId: string;
  userKey: string;
  level: JlptLevel;
  targetCount: number;
  currentTier: 1 | 2 | 3;
  theta: number;
  thetaLogit: number;
  thetaSe: number;
  askedIds: string[];
  pool: AdaptivePoolItem[];
  results: {
    questionId: string;
    prompt: string;
    selected: string;
    correctAnswer: string;
    isCorrect: boolean;
    explanation: string | null;
    tier: 1 | 2 | 3;
    categoryLabel: string;
  }[];
  startedAt: string;
}

export const submitAttemptSchema = z.object({
  startedAt: z.string().datetime().optional(),
  answers: z.array(
    z.object({
      questionId: z.string().min(1),
      answer: z.string(),
    }),
  ),
});

export type SubmitAttemptDto = z.infer<typeof submitAttemptSchema>;

@Injectable()
export class TestsService {
  private readonly attemptInFlight = new Map<
    string,
    Promise<{
      attemptId: string;
      totalQuestions: number;
      correctCount: number;
      score: number;
      results: {
        questionId: string;
        isCorrect: boolean;
        correctAnswer: string;
        explanation: string | null;
      }[];
    }>
  >();
  private readonly recentAttempts = new Map<
    string,
    {
      attemptId: string;
      expiresAt: number;
      payload: {
        totalQuestions: number;
        correctCount: number;
        score: number;
        results: {
          questionId: string;
          isCorrect: boolean;
          correctAnswer: string;
          explanation: string | null;
        }[];
      };
    }
  >();

  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
  ) {}

  listTests(level?: JlptLevel, type?: TestType) {
    return this.cache.getOrSet(
      `tests:${level ?? 'ALL'}:${type ?? 'ALL'}`,
      () =>
        this.prisma.test.findMany({
          where: {
            ...(level ? { level } : {}),
            ...(type ? { type } : {}),
          },
          orderBy: [
            { level: 'asc' },
            { lesson: { order: 'asc' } },
            { createdAt: 'desc' },
          ],
          include: {
            lesson: {
              select: { id: true, slug: true, title: true, order: true },
            },
            _count: { select: { questions: true } },
          },
        }),
      1_800_000,
    );
  }

  async getTestForTaking(testId: string, userPlan: 'FREE' | 'PRO' = 'FREE') {
    const test = await this.cache.getOrSet(
      `test:${testId}`,
      async () => {
        const found = await this.prisma.test.findUnique({
          where: { id: testId },
          include: {
            questions: {
              orderBy: { order: 'asc' },
              select: {
                id: true,
                prompt: true,
                promptFurigana: true,
                options: true,
                order: true,
              },
            },
          },
        });
        if (!found) {
          throw new NotFoundException('Không tìm thấy bài kiểm tra');
        }
        return found;
      },
      1_800_000,
    );

    if (isProBillingEnabled() && test.isPro && userPlan !== 'PRO') {
      throw new ForbiddenException({
        message: 'Đề thi này dành riêng cho thành viên Pro',
        code: 'PRO_REQUIRED',
      });
    }
    return test;
  }

  gradeAnswers(
    questions: {
      id: string;
      correctAnswer: string;
      explanation: string | null;
    }[],
    submitted: { questionId: string; answer: string }[],
  ) {
    const answerMap = new Map(submitted.map((a) => [a.questionId, a.answer]));
    let correctCount = 0;

    const results = questions.map((q) => {
      const selected = answerMap.get(q.id) ?? '';
      const isCorrect = selected === q.correctAnswer;
      if (isCorrect) correctCount += 1;
      return {
        questionId: q.id,
        selected,
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const totalQuestions = questions.length;
    const score =
      totalQuestions > 0
        ? Math.round((correctCount / totalQuestions) * 100)
        : 0;

    return { score, totalQuestions, correctCount, results };
  }

  async submitAttempt(
    userId: string,
    testId: string,
    dto: SubmitAttemptDto,
    userPlan: 'FREE' | 'PRO' = 'FREE',
  ) {
    const test = await this.prisma.test.findUnique({
      where: { id: testId },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          select: { id: true, correctAnswer: true, explanation: true },
        },
      },
    });
    if (!test) {
      throw new NotFoundException('Không tìm thấy bài kiểm tra');
    }
    if (isProBillingEnabled() && test.isPro && userPlan !== 'PRO') {
      throw new ForbiddenException({
        message: 'Đề thi này dành riêng cho thành viên Pro',
        code: 'PRO_REQUIRED',
      });
    }

    const nowMs = Date.now();
    const dedupKey = dto.startedAt
      ? `${userId}:${testId}:${dto.startedAt}`
      : `${userId}:${testId}:${Math.floor(nowMs / 5_000)}`;

    const recentMem = this.recentAttempts.get(dedupKey);
    if (recentMem && recentMem.expiresAt > nowMs) {
      return { attemptId: recentMem.attemptId, ...recentMem.payload };
    }

    const existingFlight = this.attemptInFlight.get(dedupKey);
    if (existingFlight) {
      return existingFlight;
    }

    const run = async () => {
      if (typeof this.prisma.testAttempt?.findFirst === 'function') {
        const existingDb = await this.prisma.testAttempt
          .findFirst({
            where: dto.startedAt
              ? { userId, testId, startedAt: new Date(dto.startedAt) }
              : {
                  userId,
                  testId,
                  finishedAt: { gte: new Date(nowMs - 5_000) },
                },
            orderBy: { finishedAt: 'desc' },
          })
          .catch(() => null);
        if (existingDb) {
          const cachedGraded = this.gradeAnswers(test.questions, dto.answers);
          return { attemptId: existingDb.id, ...cachedGraded };
        }
      }

      const graded = this.gradeAnswers(test.questions, dto.answers);
      const attempt = await this.prisma.testAttempt.create({
        data: {
          userId,
          testId,
          score: graded.score,
          totalQuestions: graded.totalQuestions,
          correctCount: graded.correctCount,
          answers: graded.results,
          startedAt: dto.startedAt ? new Date(dto.startedAt) : new Date(),
        },
      });
      await touchUserStudyStreak(this.prisma, userId);
      await this.cache.invalidatePrefixAsync(`progress:summary:${userId}`);
      await this.cache.invalidatePrefixAsync('progress:leaderboard:');

      if (this.recentAttempts.size > 2_000) {
        for (const [k, v] of this.recentAttempts) {
          if (v.expiresAt <= nowMs) this.recentAttempts.delete(k);
        }
      }
      this.recentAttempts.set(dedupKey, {
        attemptId: attempt.id,
        payload: graded,
        expiresAt: nowMs + 10_000,
      });

      return {
        attemptId: attempt.id,
        ...graded,
      };
    };

    const promise = run().finally(() => {
      this.attemptInFlight.delete(dedupKey);
    });
    this.attemptInFlight.set(dedupKey, promise);
    return promise;
  }

  private classifyAdaptiveItem(q: {
    id: string;
    prompt: string;
    promptFurigana: string | null;
    options: unknown;
    correctAnswer: string;
    explanation: string | null;
    test: { type: TestType };
  }): AdaptivePoolItem {
    const opts = Array.isArray(q.options)
      ? q.options.map((x) => String(x))
      : [];
    const isComplexStructure =
      /（\u3000）.*（\u3000）|★|sắp xếp|đoạn văn|下線|正しいもの/i.test(
        q.prompt,
      );
    const kanjiCount = (q.prompt.match(/[\u4e00-\u9faf]/g) ?? []).length;
    const avgOptionLen =
      opts.length > 0
        ? opts.reduce((sum, opt) => sum + opt.length, 0) / opts.length
        : 0;

    let tier: 1 | 2 | 3 = 2;
    if (
      q.test.type === TestType.MOCK_JLPT ||
      q.prompt.length > 105 ||
      isComplexStructure
    ) {
      tier = 3;
    } else if (
      (q.test.type === TestType.VOCAB || q.test.type === TestType.KANJI) &&
      q.prompt.length <= 58
    ) {
      tier = 1;
    }

    // Calibrate continuous 3PL IRT parameters (a, b, c) anchored by tier and
    // refined with linguistic complexity (prompt length, Kanji load, distractors).
    const baseB = tier === 1 ? -0.95 : tier === 2 ? 0.0 : 0.95;
    const lengthAdj = (Math.min(140, q.prompt.length) - 55) / 280;
    const kanjiAdj = Math.min(0.22, kanjiCount * 0.025);
    const optionAdj = Math.min(0.12, Math.max(0, avgOptionLen - 4) * 0.015);
    const fineAdj = Math.max(
      -0.35,
      Math.min(0.35, lengthAdj + kanjiAdj + optionAdj),
    );
    const irtB = Number(
      Math.max(-1.6, Math.min(1.8, baseB + fineAdj)).toFixed(3),
    );

    const baseA: Record<TestType, number> = {
      VOCAB: 1.15,
      KANJI: 1.2,
      GRAMMAR: 1.32,
      LISTENING: 1.28,
      MOCK_JLPT: 1.45,
    };
    const irtA = Number(
      Math.min(
        1.75,
        (baseA[q.test.type] ?? 1.25) + (isComplexStructure ? 0.1 : 0),
      ).toFixed(3),
    );
    const irtC =
      opts.length >= 2
        ? Number(Math.min(0.35, 1 / opts.length).toFixed(3))
        : 0.25;

    const typeLabels: Record<TestType, string> = {
      VOCAB: 'Từ vựng',
      GRAMMAR: 'Ngữ pháp',
      KANJI: 'Kanji',
      LISTENING: 'Nghe hiểu',
      MOCK_JLPT: 'Thi thử tổng hợp',
    };

    return {
      id: q.id,
      prompt: q.prompt,
      promptFurigana: q.promptFurigana,
      options: opts,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      tier,
      categoryLabel: typeLabels[q.test.type] ?? 'Tổng hợp',
      irtA,
      irtB,
      irtC,
    };
  }

  private pickNextAdaptiveQuestion(
    pool: AdaptivePoolItem[],
    askedIds: string[],
    thetaLogit: number,
    results: AdaptiveSessionState['results'] = [],
    preferTier2Start = false,
    eapEstimate?: EapEstimate,
  ): AdaptivePoolItem | null {
    const asked = new Set(askedIds);
    const remaining = pool.filter((q) => !asked.has(q.id));
    if (remaining.length === 0) return null;

    const candidates =
      preferTier2Start && remaining.some((q) => q.tier === 2)
        ? remaining.filter((q) => q.tier === 2)
        : remaining;

    const categoryCounts: Record<string, number> = {};
    for (const r of results) {
      categoryCounts[r.categoryLabel] =
        (categoryCounts[r.categoryLabel] ?? 0) + 1;
    }
    const recentCategory =
      results.length > 0
        ? results[results.length - 1].categoryLabel
        : undefined;

    const picked = selectNextItemMfi(
      candidates.map((item) => ({
        id: item.id,
        a: item.irtA,
        b: item.irtB,
        c: item.irtC,
        categoryLabel: item.categoryLabel,
        ref: item,
      })),
      thetaLogit,
      {
        eap: eapEstimate,
        recentCategory,
        categoryCounts,
        totalAsked: results.length,
        exposureTopK: 3,
      },
    );

    return picked?.ref ?? remaining[0];
  }

  async startAdaptiveTest(
    userKey: string,
    dto: StartAdaptiveDto,
    userPlan: 'FREE' | 'PRO' = 'FREE',
  ) {
    const allowPro = !isProBillingEnabled() || userPlan === 'PRO';
    const rawQuestions = await this.prisma.question.findMany({
      where: {
        test: {
          level: dto.level,
          ...(allowPro ? {} : { isPro: false }),
        },
      },
      take: 140,
      include: {
        test: { select: { type: true } },
      },
    });

    if (rawQuestions.length === 0) {
      throw new NotFoundException(
        `Chưa có câu hỏi khả dụng cho kỳ thi thích ứng JLPT ${dto.level}`,
      );
    }

    const pool = rawQuestions.map((q) => this.classifyAdaptiveItem(q));
    const targetCount = Math.min(dto.questionCount, pool.length);
    const firstQ = this.pickNextAdaptiveQuestion(pool, [], 0, [], true);
    if (!firstQ) {
      throw new NotFoundException('Không thể khởi tạo câu hỏi đầu tiên');
    }

    const sessionId = randomUUID();
    const state: AdaptiveSessionState = {
      sessionId,
      userKey,
      level: dto.level,
      targetCount,
      currentTier: firstQ.tier,
      theta: thetaToDisplayScore(0),
      thetaLogit: 0,
      thetaSe: 1.0,
      askedIds: [firstQ.id],
      pool,
      results: [],
      startedAt: new Date().toISOString(),
    };
    await this.cache.setAsync(`adaptive:${sessionId}`, state, 1_800_000);

    return {
      sessionId,
      level: dto.level,
      totalQuestions: targetCount,
      currentIndex: 1,
      currentTier: firstQ.tier,
      estimatedTheta: state.theta,
      question: {
        id: firstQ.id,
        prompt: firstQ.prompt,
        promptFurigana: firstQ.promptFurigana,
        options: firstQ.options,
        tier: firstQ.tier,
        categoryLabel: firstQ.categoryLabel,
      },
    };
  }

  async submitAdaptiveAnswer(userKey: string, dto: AnswerAdaptiveDto) {
    const state = await this.cache.getAsync<AdaptiveSessionState>(
      `adaptive:${dto.sessionId}`,
    );
    if (!state || state.userKey !== userKey) {
      throw new NotFoundException(
        'Phiên thi thích ứng không tồn tại hoặc đã hết hạn',
      );
    }

    const currentQ = state.pool.find((q) => q.id === dto.questionId);
    if (!currentQ) {
      throw new NotFoundException('Câu hỏi không thuộc phiên thi hiện tại');
    }

    const isCorrect = dto.answer.trim() === currentQ.correctAnswer.trim();

    state.results.push({
      questionId: currentQ.id,
      prompt: currentQ.prompt,
      selected: dto.answer,
      correctAnswer: currentQ.correctAnswer,
      isCorrect,
      explanation: currentQ.explanation,
      tier: currentQ.tier,
      categoryLabel: currentQ.categoryLabel,
    });

    const poolById = new Map(state.pool.map((item) => [item.id, item]));
    const irtResponses = state.results.map((r) => {
      const item = poolById.get(r.questionId);
      return {
        a: item?.irtA ?? 1.25,
        b: item?.irtB ?? (r.tier === 1 ? -0.95 : r.tier === 3 ? 0.95 : 0),
        c: item?.irtC ?? 0.25,
        isCorrect: r.isCorrect,
      };
    });

    const eap = estimateAbilityEap(irtResponses, {
      priorMean: 0,
      priorSd: 1.0,
    });
    state.thetaLogit = eap.theta;
    state.thetaSe = eap.se;
    state.theta = thetaToDisplayScore(eap.theta);
    state.currentTier = eap.theta >= 0.45 ? 3 : eap.theta <= -0.45 ? 1 : 2;

    const done = state.results.length >= state.targetCount;
    const nextQ = done
      ? null
      : this.pickNextAdaptiveQuestion(
          state.pool,
          state.askedIds,
          state.thetaLogit,
          state.results,
          false,
          eap,
        );

    if (nextQ) {
      state.askedIds.push(nextQ.id);
      await this.cache.setAsync(`adaptive:${dto.sessionId}`, state, 1_800_000);
      return {
        sessionId: dto.sessionId,
        finished: false,
        answeredCount: state.results.length,
        totalQuestions: state.targetCount,
        estimatedTheta: state.theta,
        lastResult: state.results[state.results.length - 1],
        nextQuestion: {
          id: nextQ.id,
          prompt: nextQ.prompt,
          promptFurigana: nextQ.promptFurigana,
          options: nextQ.options,
          tier: nextQ.tier,
          categoryLabel: nextQ.categoryLabel,
        },
      };
    }

    const correctCount = state.results.filter((r) => r.isCorrect).length;
    const scorePercent =
      state.results.length > 0
        ? Math.round((correctCount / state.results.length) * 100)
        : 0;
    const posteriorPassPct = posteriorProbabilityAbove(eap, 0.05) * 100;
    const irtWeight = Math.min(0.85, 0.55 + state.results.length * 0.03);
    const estimatedPassProbability = Math.max(
      10,
      Math.min(
        98,
        Math.round(
          posteriorPassPct * irtWeight + scorePercent * (1 - irtWeight),
        ),
      ),
    );

    const tierStats = ([1, 2, 3] as const).map((tier) => {
      const slice = state.results.filter((r) => r.tier === tier);
      const ok = slice.filter((r) => r.isCorrect).length;
      return {
        tier,
        label:
          tier === 1
            ? 'Cơ bản (Tier 1)'
            : tier === 2
              ? 'Trung cấp (Tier 2)'
              : 'Nâng cao JLPT (Tier 3)',
        total: slice.length,
        correct: ok,
      };
    });

    const weakAreas = Array.from(
      new Set(
        state.results.filter((r) => !r.isCorrect).map((r) => r.categoryLabel),
      ),
    );

    const [ciLow, ciHigh] = posteriorCredibleInterval95(eap);
    const skillCategories = Array.from(
      new Set(state.results.map((r) => r.categoryLabel)),
    );
    const skillBreakdown = skillCategories.map((category) => {
      const slice = state.results.filter((r) => r.categoryLabel === category);
      const sliceResponses = slice.map((r) => {
        const item = poolById.get(r.questionId);
        return {
          a: item?.irtA ?? 1.25,
          b: item?.irtB ?? 0,
          c: item?.irtC ?? 0.25,
          isCorrect: r.isCorrect,
        };
      });
      const subEap = estimateAbilityEap(sliceResponses, {
        priorMean: eap.theta * 0.35,
        priorSd: 1.0,
      });
      return {
        category,
        total: slice.length,
        correct: slice.filter((r) => r.isCorrect).length,
        estimatedAbility: thetaToDisplayScore(subEap.theta),
      };
    });

    const readinessVerdictVi =
      estimatedPassProbability >= 80
        ? `Năng lực thực chiến JLPT ${state.level} vững vàng! Bạn xử lý tốt cả câu hỏi mức độ khó.`
        : estimatedPassProbability >= 60
          ? `Tiềm năng đỗ JLPT ${state.level} khá tốt (${estimatedPassProbability}%). Hãy ôn lại các mảng chưa chắc: ${weakAreas.join(', ') || 'Ngữ pháp nâng cao'}.`
          : `Cần củng cố nền tảng ${state.level} trước khi thi chính thức. Hãy dùng Haru Sensei AI & Luyện SRS để vá lỗ hổng ngay nhé!`;

    await this.cache.invalidatePrefixAsync(`adaptive:${dto.sessionId}`);
    await touchUserStudyStreak(this.prisma, userKey);

    return {
      sessionId: dto.sessionId,
      finished: true,
      level: state.level,
      answeredCount: state.results.length,
      totalQuestions: state.results.length,
      correctCount,
      scorePercent,
      estimatedTheta: state.theta,
      thetaSe: state.thetaSe,
      thetaCi95: [thetaToDisplayScore(ciLow), thetaToDisplayScore(ciHigh)],
      estimatedPassProbability,
      readinessVerdictVi,
      tierStats,
      skillBreakdown,
      weakAreas,
      results: state.results,
      nextQuestion: null,
    };
  }

  async getReadinessByLevel(userId: string | undefined, level: JlptLevel) {
    const [totalLessons, totalVocab, totalTests] = await Promise.all([
      this.prisma.lesson.count({ where: { course: { level } } }),
      this.prisma.vocabulary.count({ where: { level } }),
      this.prisma.test.count({ where: { level } }),
    ]);

    if (!userId) {
      return {
        level,
        readinessScore: 0,
        estimatedPassProbability: 0,
        authenticated: false,
        breakdown: {
          completedLessons: 0,
          totalLessons,
          lessonsPct: 0,
          masteredVocab: 0,
          totalVocab,
          vocabPct: 0,
          quizAvg: 0,
          attemptCount: 0,
        },
        adviceVi: `Đăng nhập và làm bài thi thích ứng JLPT ${level} (10 câu chọn lọc thông minh) để hệ thống đo chính xác xác suất đỗ của bạn!`,
      };
    }

    const [completedLessons, masteredVocab, attempts] = await Promise.all([
      this.prisma.userProgress.count({
        where: {
          userId,
          status: 'COMPLETED',
          lesson: { course: { level } },
        },
      }),
      this.prisma.srsCard.count({
        where: {
          userId,
          repetitions: { gte: 1 },
          vocabulary: { level },
        },
      }),
      this.prisma.testAttempt.findMany({
        where: { userId, test: { level } },
        orderBy: { finishedAt: 'desc' },
        take: 15,
        select: { score: true },
      }),
    ]);

    const lessonsPct =
      totalLessons > 0
        ? Math.round((completedLessons / totalLessons) * 100)
        : 0;
    const vocabPct =
      totalVocab > 0 ? Math.round((masteredVocab / totalVocab) * 100) : 0;
    const quizAvg = recencyWeightedAverage(
      attempts.map((a) => a.score),
      0.78,
    );

    const readinessScore = Math.min(
      100,
      Math.round(lessonsPct * 0.35 + vocabPct * 0.25 + quizAvg * 0.4),
    );
    const estimatedPassProbability =
      attempts.length === 0 && completedLessons === 0
        ? 15
        : Math.max(15, Math.min(97, Math.round(readinessScore * 0.92 + 8)));

    const adviceVi =
      attempts.length === 0
        ? `Bạn đã xong ${completedLessons}/${totalLessons} bài ${level}. Hãy làm ngay bài thi thích ứng ${level} để có điểm đánh giá chuẩn JLPT!`
        : readinessScore >= 75
          ? `Độ sẵn sàng ${level} đạt ${readinessScore}% — rất khả quan cho kỳ thi JLPT! Tiếp tục duy trì SRS hằng ngày.`
          : `Hiện đạt ${readinessScore}% (${lessonsPct}% bài học, TB đề thi ${quizAvg}%). Nên tập trung ôn SRS + bài tập vá lỗ hổng.`;

    return {
      level,
      readinessScore,
      estimatedPassProbability,
      authenticated: true,
      totalTests,
      breakdown: {
        completedLessons,
        totalLessons,
        lessonsPct,
        masteredVocab,
        totalVocab,
        vocabPct,
        quizAvg,
        attemptCount: attempts.length,
      },
      adviceVi,
    };
  }
}
