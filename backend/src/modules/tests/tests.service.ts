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
import { PrismaService } from '../../prisma/prisma.service';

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
}

interface AdaptiveSessionState {
  sessionId: string;
  userKey: string;
  level: JlptLevel;
  targetCount: number;
  currentTier: 1 | 2 | 3;
  theta: number;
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
    await this.cache.invalidatePrefixAsync(`progress:summary:${userId}`);

    return {
      attemptId: attempt.id,
      ...graded,
    };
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
    let tier: 1 | 2 | 3 = 2;
    if (
      q.test.type === TestType.MOCK_JLPT ||
      q.prompt.length > 105 ||
      /（\u3000）.*（\u3000）|sắp xếp|đoạn văn/i.test(q.prompt)
    ) {
      tier = 3;
    } else if (
      (q.test.type === TestType.VOCAB || q.test.type === TestType.KANJI) &&
      q.prompt.length <= 58
    ) {
      tier = 1;
    }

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
    };
  }

  private pickNextAdaptiveQuestion(
    pool: AdaptivePoolItem[],
    askedIds: string[],
    targetTier: 1 | 2 | 3,
  ): AdaptivePoolItem | null {
    const asked = new Set(askedIds);
    const remaining = pool.filter((q) => !asked.has(q.id));
    if (remaining.length === 0) return null;

    const exact = remaining.filter((q) => q.tier === targetTier);
    const candidates =
      exact.length > 0
        ? exact
        : remaining.sort(
            (a, b) =>
              Math.abs(a.tier - targetTier) - Math.abs(b.tier - targetTier),
          );
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    return pick ?? remaining[0];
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
    const firstQ = this.pickNextAdaptiveQuestion(pool, [], 2);
    if (!firstQ) {
      throw new NotFoundException('Không thể khởi tạo câu hỏi đầu tiên');
    }

    const sessionId = randomUUID();
    const state: AdaptiveSessionState = {
      sessionId,
      userKey,
      level: dto.level,
      targetCount,
      currentTier: 2,
      theta: 50,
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

    if (isCorrect) {
      const gain = currentQ.tier === 3 ? 10 : currentQ.tier === 2 ? 7 : 5;
      state.theta = Math.min(99, state.theta + gain);
      state.currentTier = Math.min(3, currentQ.tier + 1) as 1 | 2 | 3;
    } else {
      const drop = currentQ.tier === 1 ? 8 : currentQ.tier === 2 ? 6 : 4;
      state.theta = Math.max(12, state.theta - drop);
      state.currentTier = Math.max(1, currentQ.tier - 1) as 1 | 2 | 3;
    }

    const done = state.results.length >= state.targetCount;
    const nextQ = done
      ? null
      : this.pickNextAdaptiveQuestion(
          state.pool,
          state.askedIds,
          state.currentTier,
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
    const estimatedPassProbability = Math.max(
      10,
      Math.min(98, Math.round(state.theta * 0.65 + scorePercent * 0.35)),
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

    const readinessVerdictVi =
      estimatedPassProbability >= 80
        ? `Năng lực thực chiến JLPT ${state.level} vững vàng! Bạn xử lý tốt cả câu hỏi mức độ khó.`
        : estimatedPassProbability >= 60
          ? `Tiềm năng đỗ JLPT ${state.level} khá tốt (${estimatedPassProbability}%). Hãy ôn lại các mảng chưa chắc: ${weakAreas.join(', ') || 'Ngữ pháp nâng cao'}.`
          : `Cần củng cố nền tảng ${state.level} trước khi thi chính thức. Hãy dùng Haru Sensei AI & Luyện SRS để vá lỗ hổng ngay nhé!`;

    await this.cache.invalidatePrefixAsync(`adaptive:${dto.sessionId}`);

    return {
      sessionId: dto.sessionId,
      finished: true,
      level: state.level,
      answeredCount: state.results.length,
      totalQuestions: state.results.length,
      correctCount,
      scorePercent,
      estimatedTheta: state.theta,
      estimatedPassProbability,
      readinessVerdictVi,
      tierStats,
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
    const quizAvg =
      attempts.length > 0
        ? Math.round(
            attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length,
          )
        : 0;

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
