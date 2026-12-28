import {
  BadRequestException,
  ForbiddenException,
  HttpException,
  Injectable,
  NotFoundException,
  Optional,
  UnauthorizedException,
} from '@nestjs/common';
import { JlptLevel, Prisma } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { isAiInputUnsafe } from '../../common/security/content-safety.util';
import {
  type AccessActor,
  hasProAccess,
  isProBillingEnabled,
} from '../../common/utils/access';
import {
  buildPaginationMeta,
  parsePagination,
} from '../../common/utils/pagination';
import { PrismaService } from '../../prisma/prisma.service';
import { AiService, type AiTranslationReviewResult } from '../ai/ai.service';
import { type CheckTranslationDto, type SubmitReadingDto } from './reading.dto';
import {
  gradeTranslationLayer1,
  type TranslationGradeStatus,
  type TranslationSampleAnswer,
} from './reading.utils';

const JLPT_LEVELS: JlptLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];
const STATIC_READING_CACHE_TTL_MS = 30 * 60 * 1000;

export function isReadingContentPro(item: {
  isPro?: boolean | null;
  level?: string | null;
  orderIndex?: number | null;
}): boolean {
  if (item.isPro === true) return true;
  if (!item.level) return false;
  if (item.level !== 'N5') return true;
  return typeof item.orderIndex === 'number' && item.orderIndex > 5;
}

function resolveReadingActor(
  actorOrUserId?: string | (AccessActor & { id?: string }) | null,
): { userId?: string; hasPro: boolean } {
  const proBilling = isProBillingEnabled();
  if (!actorOrUserId) {
    return { userId: undefined, hasPro: !proBilling };
  }
  if (typeof actorOrUserId === 'string') {
    return { userId: actorOrUserId, hasPro: !proBilling };
  }
  return {
    userId: actorOrUserId.id,
    hasPro: !proBilling || hasProAccess(actorOrUserId),
  };
}

@Injectable()
export class ReadingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
    @Optional() private readonly aiService?: AiService,
  ) {}

  async listPassages(params: {
    level?: JlptLevel;
    topic?: string;
    page?: string | number;
    limit?: string | number;
    userId?: string;
    actor?: AccessActor | null;
  }) {
    const { page, limit, skip } = parsePagination(
      params.page,
      params.limit,
      100,
    );
    const normalizedTopic = params.topic?.trim() || '';
    const cacheKey = `reading:passages:list:v2:${params.level ?? 'ALL'}:${normalizedTopic}:${page}:${limit}`;
    const proBilling = isProBillingEnabled();
    const effectiveHasPro = !proBilling || hasProAccess(params.actor);

    const cachedBase = await this.cache.getOrSet(
      cacheKey,
      async () => {
        const where: Prisma.ReadingPassageWhereInput = {
          ...(params.level ? { level: params.level } : {}),
          ...(normalizedTopic
            ? {
                topic: {
                  contains: normalizedTopic,
                  mode: 'insensitive',
                },
              }
            : {}),
        };

        const [items, total, levelCounts, allIdsByLevel] = await Promise.all([
          this.prisma.readingPassage.findMany({
            where,
            select: {
              id: true,
              slug: true,
              level: true,
              orderIndex: true,
              isPro: true,
              lengthType: true,
              title: true,
              titleVi: true,
              topic: true,
              estimatedMinutes: true,
              charCount: true,
              _count: { select: { questions: true } },
            },
            orderBy: [{ level: 'asc' }, { orderIndex: 'asc' }, { id: 'asc' }],
            skip,
            take: limit,
          }),
          this.prisma.readingPassage.count({ where }),
          this.prisma.readingPassage.groupBy({
            by: ['level'],
            _count: { id: true },
          }),
          this.prisma.readingPassage.findMany({
            select: { id: true, level: true },
          }),
        ]);

        return {
          items: items.map((row) => ({
            id: row.id,
            slug: row.slug,
            level: row.level,
            orderIndex: row.orderIndex,
            isPro: row.isPro,
            lengthType: row.lengthType,
            title: row.title,
            titleVi: row.titleVi,
            topic: row.topic,
            estimatedMinutes: row.estimatedMinutes,
            charCount: row.charCount,
            questionCount: row._count.questions,
          })),
          meta: buildPaginationMeta(page, limit, total),
          levelCounts: levelCounts.reduce<Record<string, number>>((acc, c) => {
            acc[c.level] = c._count.id;
            return acc;
          }, {}),
          allIdsByLevel,
        };
      },
      STATIC_READING_CACHE_TTL_MS,
    );

    const attemptMap = new Map<
      string,
      { score: number; passed: boolean; updatedAt: Date }
    >();
    if (params.userId) {
      const attempts = await this.prisma.userPracticeAttempt.findMany({
        where: {
          userId: params.userId,
          type: 'READING',
        },
        select: {
          targetId: true,
          score: true,
          passed: true,
          updatedAt: true,
        },
      });
      for (const a of attempts) {
        const prev = attemptMap.get(a.targetId);
        if (!prev || a.score > prev.score) {
          attemptMap.set(a.targetId, {
            score: Math.max(a.score, prev?.score ?? 0),
            passed: a.passed || Boolean(prev?.passed),
            updatedAt: a.updatedAt,
          });
        }
      }
    }

    const levelProgress = JLPT_LEVELS.map((lvl) => {
      const ids = cachedBase.allIdsByLevel
        .filter((x) => x.level === lvl)
        .map((x) => x.id);
      const completed = ids.filter((id) => attemptMap.get(id)?.passed).length;
      return {
        level: lvl,
        total: cachedBase.levelCounts[lvl] ?? ids.length,
        completed,
      };
    });

    return {
      items: cachedBase.items.map((item) => {
        const prog = attemptMap.get(item.id);
        const itemPro = isReadingContentPro(item);
        return {
          ...item,
          isPro: proBilling && itemPro,
          locked: !effectiveHasPro && itemPro,
          userProgress: prog
            ? {
                completed: prog.passed,
                bestScore: prog.score,
                lastAttemptAt: prog.updatedAt,
              }
            : null,
        };
      }),
      meta: cachedBase.meta,
      levelProgress,
    };
  }

  async getPassageBySlug(
    slug: string,
    actorOrUserId?: string | (AccessActor & { id?: string }) | null,
  ) {
    const { userId, hasPro } = resolveReadingActor(actorOrUserId);
    const proBilling = isProBillingEnabled();

    const cached = await this.cache.getOrSet(
      `reading:passage:detail:v2:${slug}`,
      async () => {
        const passage = await this.prisma.readingPassage.findUnique({
          where: { slug },
          include: {
            questions: {
              orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }],
              select: {
                id: true,
                orderIndex: true,
                questionJa: true,
                questionVi: true,
                options: true,
              },
            },
          },
        });
        if (!passage) {
          return null;
        }
        return passage;
      },
      STATIC_READING_CACHE_TTL_MS,
    );

    if (!cached) {
      throw new NotFoundException(`Không tìm thấy bài đọc hiểu "${slug}".`);
    }

    const itemPro = isReadingContentPro(cached);
    const locked = proBilling && itemPro && !hasPro;

    if (locked) {
      const paragraphs = cached.contentRuby.split(/\n\s*\n/);
      const previewPara = paragraphs[0] ?? '';
      return {
        id: cached.id,
        slug: cached.slug,
        level: cached.level,
        orderIndex: cached.orderIndex,
        isPro: true,
        locked: true,
        lengthType: cached.lengthType,
        title: cached.title,
        titleVi: cached.titleVi,
        topic: cached.topic,
        estimatedMinutes: cached.estimatedMinutes,
        charCount: cached.charCount,
        contentRuby: previewPara,
        paragraphsRuby: previewPara ? [previewPara] : [],
        paragraphsVi: [],
        vocabNotes: [],
        grammarNotes: [],
        questions: [],
        userProgress: null,
      };
    }

    let userProgress: {
      completed: boolean;
      bestScore: number;
      lastAttemptAt: Date;
    } | null = null;
    if (userId) {
      const attempt = await this.prisma.userPracticeAttempt.findFirst({
        where: {
          userId,
          type: 'READING',
          targetId: cached.id,
        },
        orderBy: [{ score: 'desc' }, { updatedAt: 'desc' }],
      });
      if (attempt) {
        userProgress = {
          completed: attempt.passed,
          bestScore: attempt.score,
          lastAttemptAt: attempt.updatedAt,
        };
      }
    }

    return {
      id: cached.id,
      slug: cached.slug,
      level: cached.level,
      orderIndex: cached.orderIndex,
      isPro: proBilling && itemPro,
      locked: false,
      lengthType: cached.lengthType,
      title: cached.title,
      titleVi: cached.titleVi,
      topic: cached.topic,
      estimatedMinutes: cached.estimatedMinutes,
      charCount: cached.charCount,
      contentRuby: cached.contentRuby,
      paragraphsRuby: cached.contentRuby.split(/\n\s*\n/),
      paragraphsVi: cached.paragraphsVi,
      vocabNotes: cached.vocabNotes,
      grammarNotes: cached.grammarNotes,
      questions: cached.questions,
      userProgress,
    };
  }

  async submitPassageAnswers(
    slug: string,
    dto: SubmitReadingDto,
    actorOrUserId?: string | (AccessActor & { id?: string }) | null,
  ) {
    const { userId, hasPro } = resolveReadingActor(actorOrUserId);
    const passage = await this.prisma.readingPassage.findUnique({
      where: { slug },
      include: {
        questions: {
          orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }],
        },
      },
    });

    if (!passage) {
      throw new NotFoundException(`Không tìm thấy bài đọc hiểu "${slug}".`);
    }

    if (isProBillingEnabled() && isReadingContentPro(passage) && !hasPro) {
      throw new ForbiddenException({
        message:
          'Bài đọc hiểu này dành riêng cho thành viên Haru Pro (5 bài N5 đầu được mở miễn phí).',
        code: 'PRO_REQUIRED',
      });
    }

    const answers = dto.answers ?? {};
    let correctCount = 0;

    const results = passage.questions.map((q) => {
      const byId = answers[q.id];
      const byOrder = answers[String(q.orderIndex)];
      const selectedIndex =
        typeof byId === 'number'
          ? byId
          : typeof byOrder === 'number'
            ? byOrder
            : null;
      const isCorrect = selectedIndex === q.correctIndex;
      if (isCorrect) correctCount += 1;

      return {
        questionId: q.id,
        orderIndex: q.orderIndex,
        selectedIndex,
        correctIndex: q.correctIndex,
        isCorrect,
        explanationVi: q.explanationVi,
        evidenceQuote: q.evidenceQuote,
      };
    });

    const totalQuestions = passage.questions.length;
    const score =
      totalQuestions > 0
        ? Math.round((correctCount / totalQuestions) * 100)
        : 0;
    const passed = score >= 60;

    if (userId) {
      const existing = await this.prisma.userPracticeAttempt.findFirst({
        where: {
          userId,
          type: 'READING',
          targetId: passage.id,
        },
        orderBy: { updatedAt: 'desc' },
      });

      const metaPayload = {
        correctCount,
        totalQuestions,
        lastScore: score,
        answers,
      } as unknown as Prisma.InputJsonValue;

      if (existing) {
        await this.prisma.userPracticeAttempt.update({
          where: { id: existing.id },
          data: {
            score: Math.max(existing.score, score),
            passed: existing.passed || passed,
            meta: metaPayload,
          },
        });
      } else {
        await this.prisma.userPracticeAttempt.create({
          data: {
            userId,
            type: 'READING',
            targetId: passage.id,
            score,
            passed,
            meta: metaPayload,
          },
        });
      }
    }

    return {
      slug: passage.slug,
      correctCount,
      totalQuestions,
      score,
      passed,
      paragraphsVi: passage.paragraphsVi,
      results,
    };
  }

  async listTranslationSets(params: {
    level?: JlptLevel;
    difficulty?: number;
    userId?: string;
    actor?: AccessActor | null;
  }) {
    const cacheKey = `reading:translation:sets:v3:${params.level ?? 'ALL'}:${params.difficulty ?? 'ALL'}`;
    const proBilling = isProBillingEnabled();
    const effectiveHasPro = !proBilling || hasProAccess(params.actor);

    const cachedBase = await this.cache.getOrSet(
      cacheKey,
      async () => {
        const where: Prisma.TranslationSetWhereInput = {
          ...(params.level ? { level: params.level } : {}),
          ...(params.difficulty ? { difficulty: params.difficulty } : {}),
        };

        const [sets, allSetsMeta] = await Promise.all([
          this.prisma.translationSet.findMany({
            where,
            select: {
              id: true,
              slug: true,
              level: true,
              orderIndex: true,
              isPro: true,
              difficulty: true,
              title: true,
              topic: true,
              description: true,
              targetGrammar: true,
              items: {
                select: { id: true },
                orderBy: [{ orderIndex: 'asc' }],
              },
            },
            orderBy: [
              { level: 'asc' },
              { difficulty: 'asc' },
              { orderIndex: 'asc' },
              { id: 'asc' },
            ],
          }),
          this.prisma.translationSet.findMany({
            select: { id: true, level: true },
          }),
        ]);

        return {
          sets: sets.map((s) => ({
            id: s.id,
            slug: s.slug,
            level: s.level,
            orderIndex: s.orderIndex,
            isPro: s.isPro,
            difficulty: s.difficulty,
            title: s.title,
            topic: s.topic,
            description: s.description,
            targetGrammar: s.targetGrammar,
            itemIds: s.items.map((it) => it.id),
            totalItems: s.items.length,
          })),
          allSetsMeta,
        };
      },
      STATIC_READING_CACHE_TTL_MS,
    );

    const passedItemIds = new Set<string>();
    const passedSetIds = new Set<string>();

    if (params.userId) {
      const attempts = await this.prisma.userPracticeAttempt.findMany({
        where: {
          userId: params.userId,
          type: { in: ['TRANSLATION_ITEM', 'TRANSLATION_SET'] },
          passed: true,
        },
        select: { type: true, targetId: true },
      });

      for (const a of attempts) {
        if (a.type === 'TRANSLATION_ITEM') {
          passedItemIds.add(a.targetId);
        } else if (a.type === 'TRANSLATION_SET') {
          passedSetIds.add(a.targetId);
        }
      }
    }

    const levelProgress = JLPT_LEVELS.map((lvl) => {
      const levelSets = cachedBase.allSetsMeta.filter((s) => s.level === lvl);
      const completed = levelSets.filter((s) => passedSetIds.has(s.id)).length;
      return {
        level: lvl,
        total: levelSets.length,
        completed,
      };
    });

    return {
      items: cachedBase.sets.map((s) => {
        const completedItems = s.itemIds.filter((id) =>
          passedItemIds.has(id),
        ).length;
        const passThreshold = Math.min(
          Math.max(5, Math.floor(s.totalItems * 0.6)),
          s.totalItems,
        );
        const setCompleted =
          passedSetIds.has(s.id) ||
          (s.totalItems > 0 && completedItems >= passThreshold);

        const setPro = isReadingContentPro(s);
        return {
          id: s.id,
          slug: s.slug,
          level: s.level,
          orderIndex: s.orderIndex,
          isPro: proBilling && setPro,
          locked: !effectiveHasPro && setPro,
          difficulty: s.difficulty,
          title: s.title,
          topic: s.topic,
          description: s.description,
          targetGrammar: s.targetGrammar,
          totalItems: s.totalItems,
          completedItems,
          setCompleted,
        };
      }),
      levelProgress,
    };
  }

  async getTranslationSetBySlug(
    slug: string,
    actorOrUserId?: string | (AccessActor & { id?: string }) | null,
  ) {
    const { userId, hasPro } = resolveReadingActor(actorOrUserId);
    const proBilling = isProBillingEnabled();

    const cached = await this.cache.getOrSet(
      `reading:translation:set:v3:${slug}`,
      async () => {
        return this.prisma.translationSet.findUnique({
          where: { slug },
          include: {
            items: {
              orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }],
            },
          },
        });
      },
      STATIC_READING_CACHE_TTL_MS,
    );

    if (!cached) {
      throw new NotFoundException(
        `Không tìm thấy bộ bài luyện dịch "${slug}".`,
      );
    }

    const setPro = isReadingContentPro(cached);
    const locked = proBilling && setPro && !hasPro;

    if (locked) {
      return {
        id: cached.id,
        slug: cached.slug,
        level: cached.level,
        orderIndex: cached.orderIndex,
        isPro: true,
        locked: true,
        difficulty: cached.difficulty,
        title: cached.title,
        topic: cached.topic,
        description: cached.description,
        targetGrammar: cached.targetGrammar,
        coreVocab: [],
        totalItems: cached.items.length,
        passedItemsCount: 0,
        setCompleted: false,
        items: cached.items.slice(0, 1).map((item) => ({
          id: item.id,
          orderIndex: item.orderIndex,
          difficulty: item.difficulty,
          vietnamesePrompt: item.vietnamesePrompt,
          contextNote: item.contextNote,
          focusGrammar: item.focusGrammar,
          hintVocab: item.hintVocab,
          userProgress: null,
        })),
      };
    }

    const attemptByItemId = new Map<
      string,
      { score: number; passed: boolean; userAnswer: string | null }
    >();

    if (userId) {
      const itemIds = cached.items.map((it) => it.id);
      const attempts = await this.prisma.userPracticeAttempt.findMany({
        where: {
          userId,
          type: 'TRANSLATION_ITEM',
          targetId: { in: itemIds },
        },
        select: {
          targetId: true,
          score: true,
          passed: true,
          userAnswer: true,
        },
      });
      for (const a of attempts) {
        attemptByItemId.set(a.targetId, {
          score: a.score,
          passed: a.passed,
          userAnswer: a.userAnswer,
        });
      }
    }

    const items = cached.items.map((item) => {
      const prog = attemptByItemId.get(item.id);
      return {
        id: item.id,
        orderIndex: item.orderIndex,
        difficulty: item.difficulty,
        vietnamesePrompt: item.vietnamesePrompt,
        contextNote: item.contextNote,
        focusGrammar: item.focusGrammar,
        hintVocab: item.hintVocab,
        userProgress: prog ?? null,
      };
    });

    const passedItemsCount = items.filter(
      (it) => it.userProgress?.passed,
    ).length;

    return {
      id: cached.id,
      slug: cached.slug,
      level: cached.level,
      orderIndex: cached.orderIndex,
      isPro: proBilling && setPro,
      locked: false,
      difficulty: cached.difficulty,
      title: cached.title,
      topic: cached.topic,
      description: cached.description,
      targetGrammar: cached.targetGrammar,
      coreVocab: cached.coreVocab,
      totalItems: items.length,
      passedItemsCount,
      setCompleted:
        items.length > 0 &&
        passedItemsCount >=
          Math.min(Math.max(5, Math.floor(items.length * 0.6)), items.length),
      items,
    };
  }

  async checkTranslationItem(
    itemId: string,
    dto: CheckTranslationDto,
    user?: AuthUser | null,
    guestIp?: string,
  ) {
    if (isAiInputUnsafe(dto.userAnswer)) {
      throw new BadRequestException({
        code: 'UNSAFE_AI_INPUT',
        message:
          'Nội dung câu dịch chứa từ khóa không phù hợp tiêu chuẩn an toàn học tập.',
      });
    }

    const item = await this.prisma.translationItem.findUnique({
      where: { id: itemId },
      include: {
        set: {
          select: {
            id: true,
            slug: true,
            level: true,
            orderIndex: true,
            isPro: true,
            items: { select: { id: true } },
          },
        },
      },
    });

    if (!item) {
      throw new NotFoundException(`Không tìm thấy câu luyện dịch "${itemId}".`);
    }

    const effectiveHasPro = !isProBillingEnabled() || hasProAccess(user);
    if (isReadingContentPro(item.set) && !effectiveHasPro) {
      throw new ForbiddenException({
        message:
          'Bộ bài luyện dịch này dành riêng cho thành viên Haru Pro (N5 Bộ 01–05 được mở miễn phí).',
        code: 'PRO_REQUIRED',
      });
    }

    const sampleAnswers = Array.isArray(item.sampleAnswers)
      ? (item.sampleAnswers as unknown as TranslationSampleAnswer[])
      : [];
    const keyTokens = Array.isArray(item.keyTokens)
      ? (item.keyTokens as unknown as string[])
      : [];

    const layer1 = gradeTranslationLayer1({
      userAnswer: dto.userAnswer,
      sampleAnswers,
      keyTokens,
    });

    let aiFeedback:
      | (AiTranslationReviewResult & { fallbackUsed: false })
      | { fallbackUsed: true; noticeVi: string }
      | null = null;
    let finalScore = layer1.matchScore;
    let finalStatus: TranslationGradeStatus = layer1.status;
    let passed = layer1.passed;

    if (dto.useAiReview) {
      if (!user?.id) {
        throw new UnauthorizedException(
          'Vui lòng đăng nhập để dùng tính năng Chấm sâu cùng AI Sensei.',
        );
      }

      if (!this.aiService) {
        aiFeedback = {
          fallbackUsed: true,
          noticeVi:
            'Dịch vụ AI Sensei hiện chưa sẵn sàng — đã hiển thị kết quả chấm tự động Lớp 1.',
        };
      } else {
        try {
          const aiRes = await this.aiService.reviewTranslationWithSensei({
            user,
            guestIp,
            level: item.set.level,
            vietnamesePrompt: item.vietnamesePrompt,
            contextNote: item.contextNote,
            focusGrammar: item.focusGrammar,
            userAnswer: dto.userAnswer,
            sampleAnswers,
          });

          if (aiRes) {
            aiFeedback = { ...aiRes, fallbackUsed: false };
            finalScore = aiRes.score;
            passed = aiRes.score >= 70 || layer1.passed;
            if (finalScore >= 90) finalStatus = 'EXACT';
            else if (finalScore >= 70) finalStatus = 'GOOD';
            else if (finalScore >= 45) finalStatus = 'PARTIAL';
            else finalStatus = 'NEEDS_WORK';
          } else {
            aiFeedback = {
              fallbackUsed: true,
              noticeVi:
                'Hệ thống AI Sensei đang bận hoặc chưa cấu hình API key — đã trả kết quả chấm tự động tức thì theo Lớp 1.',
            };
          }
        } catch (err) {
          if (err instanceof HttpException) {
            throw err;
          }
          aiFeedback = {
            fallbackUsed: true,
            noticeVi:
              'Không thể kết nối AI Sensei lúc này — đã trả kết quả chấm tự động tức thì theo Lớp 1.',
          };
        }
      }
    }

    let setProgress: {
      passedItemsCount: number;
      totalItems: number;
      setCompleted: boolean;
    } | null = null;

    if (user?.id) {
      const existing = await this.prisma.userPracticeAttempt.findFirst({
        where: {
          userId: user.id,
          type: 'TRANSLATION_ITEM',
          targetId: item.id,
        },
        orderBy: { updatedAt: 'desc' },
      });

      const metaJson = {
        layer1Score: layer1.matchScore,
        aiUsed: Boolean(
          dto.useAiReview && aiFeedback && !aiFeedback.fallbackUsed,
        ),
        matchedTokens: layer1.matchedTokens,
        status: finalStatus,
      } as unknown as Prisma.InputJsonValue;

      if (existing) {
        await this.prisma.userPracticeAttempt.update({
          where: { id: existing.id },
          data: {
            score: Math.max(existing.score, finalScore),
            passed: existing.passed || passed,
            userAnswer: dto.userAnswer,
            meta: metaJson,
          },
        });
      } else {
        await this.prisma.userPracticeAttempt.create({
          data: {
            userId: user.id,
            type: 'TRANSLATION_ITEM',
            targetId: item.id,
            score: finalScore,
            passed,
            userAnswer: dto.userAnswer,
            meta: metaJson,
          },
        });
      }

      const allItemIds = item.set.items.map((x) => x.id);
      const passedCount = await this.prisma.userPracticeAttempt.count({
        where: {
          userId: user.id,
          type: 'TRANSLATION_ITEM',
          targetId: { in: allItemIds },
          passed: true,
        },
      });
      const totalItems = allItemIds.length || 15;
      const setCompleted =
        passedCount >=
        Math.min(Math.max(5, Math.floor(totalItems * 0.6)), totalItems);
      const setScore = Math.round((passedCount / totalItems) * 100);

      const existingSetAttempt =
        await this.prisma.userPracticeAttempt.findFirst({
          where: {
            userId: user.id,
            type: 'TRANSLATION_SET',
            targetId: item.set.id,
          },
        });

      if (existingSetAttempt) {
        await this.prisma.userPracticeAttempt.update({
          where: { id: existingSetAttempt.id },
          data: {
            score: Math.max(existingSetAttempt.score, setScore),
            passed: existingSetAttempt.passed || setCompleted,
            meta: { passedCount, totalItems },
          },
        });
      } else if (setCompleted || passedCount > 0) {
        await this.prisma.userPracticeAttempt.create({
          data: {
            userId: user.id,
            type: 'TRANSLATION_SET',
            targetId: item.set.id,
            score: setScore,
            passed: setCompleted,
            meta: { passedCount, totalItems },
          },
        });
      }

      setProgress = {
        passedItemsCount: passedCount,
        totalItems,
        setCompleted,
      };
    }

    return {
      itemId: item.id,
      orderIndex: item.orderIndex,
      matchScore: finalScore,
      layer1Score: layer1.matchScore,
      status: finalStatus,
      passed,
      matchedTokens: layer1.matchedTokens,
      missingHints: layer1.missingHints,
      matchedSampleIndex: layer1.matchedSampleIndex,
      sampleAnswers,
      breakdown: item.breakdown,
      explanationVi: item.explanationVi,
      aiFeedback,
      setProgress,
    };
  }
}
