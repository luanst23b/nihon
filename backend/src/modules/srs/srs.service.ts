import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  Optional,
} from '@nestjs/common';
import { JlptLevel } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import { isProBillingEnabled } from '../../common/utils/access';
import { touchUserStudyStreak } from '../../common/utils/streak';
import { PrismaService } from '../../prisma/prisma.service';
import {
  calculateFsrs,
  computePersonalStabilityMultiplier,
  forecastSrsWorkload,
  isLeechCard,
  retrievability,
  type FsrsCardState,
  type FsrsRating,
} from './fsrs';

@Injectable()
export class SrsService {
  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {}

  async getDueCards(userId: string, limit = 20) {
    const safeLimit = Math.min(
      100,
      Math.max(1, Math.floor(Number(limit) || 20)),
    );
    const now = new Date();
    const fetchLimit = safeLimit >= 100 ? 100 : Math.min(100, safeLimit * 2);
    const [candidates, totalCards] = await Promise.all([
      this.prisma.srsCard.findMany({
        where: {
          userId,
          dueDate: { lte: now },
        },
        orderBy: [{ lapses: 'desc' }, { dueDate: 'asc' }],
        take: fetchLimit,
        include: {
          vocabulary: {
            include: {
              kanji: {
                select: {
                  id: true,
                  char: true,
                  sinoVi: true,
                  meaningVi: true,
                  onyomi: true,
                  kunyomi: true,
                  strokeCount: true,
                  level: true,
                },
              },
            },
          },
        },
      }),
      this.prisma.srsCard.count({ where: { userId } }),
    ]);

    // Cross-signal weakness boost from recent Mini-games / Vocab Checkpoint if available
    const weakWordSet = new Set<string>();
    if (typeof this.prisma.userPracticeAttempt?.findMany === 'function') {
      try {
        const recentPractice = await this.prisma.userPracticeAttempt.findMany({
          where: {
            userId,
            type: {
              in: [
                'GAME_OMIKUJI',
                'GAME_BACCARAT',
                'GAME_CHOHAN',
                'GAME_LANTERN',
                'VOCAB_CHECKPOINT',
              ],
            },
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
          select: { meta: true },
        });
        for (const pr of recentPractice) {
          const weakList =
            pr.meta &&
            typeof pr.meta === 'object' &&
            Array.isArray((pr.meta as { weakItems?: unknown }).weakItems)
              ? ((pr.meta as { weakItems: unknown[] }).weakItems ?? [])
              : [];
          for (const w of weakList) {
            const clean = typeof w === 'string' ? w.trim() : '';
            if (clean) weakWordSet.add(clean);
          }
        }
      } catch {
        // safe fallback for minimal test mocks
      }
    }

    // Rank due cards by FSRS++ forgetting urgency: lowest retrievability R(t, S) + lapse/leech/cross-signal boosts.
    let retentionSum = 0;
    let leechCount = 0;
    const scored = candidates.map((card) => {
      const elapsedDays = card.lastReviewedAt
        ? Math.max(
            0,
            (now.getTime() - card.lastReviewedAt.getTime()) / 86_400_000,
          )
        : Math.max(1, card.interval ?? 1);
      const stab = Math.max(0.1, card.stability ?? 1);
      const retention = retrievability(elapsedDays, stab);
      retentionSum += retention;
      const leech = isLeechCard({ lapses: card.lapses, stability: stab });
      if (leech) leechCount += 1;

      const matchesGameWeakness =
        card.vocabulary &&
        (weakWordSet.has(card.vocabulary.word) ||
          weakWordSet.has(card.vocabulary.reading));

      const urgencyScore =
        (1 - retention) * 100 +
        (card.lapses ?? 0) * 12 +
        Math.max(0, (card.difficulty ?? 5) - 5) * 3 +
        (leech ? 18 : 0) +
        (matchesGameWeakness ? 22 : 0);
      return { card, urgencyScore };
    });
    scored.sort(
      (a, b) =>
        b.urgencyScore - a.urgencyScore ||
        a.card.dueDate.getTime() - b.card.dueDate.getTime(),
    );
    const dueCards = scored.slice(0, safeLimit).map((item) => item.card);
    const avgRetentionPct =
      candidates.length > 0
        ? Math.round((retentionSum / candidates.length) * 100)
        : 92;
    const recommendedDailyNewCards =
      dueCards.length >= 30 || leechCount >= 5
        ? 5
        : dueCards.length >= 15
          ? 12
          : 20;

    return {
      cards: dueCards,
      stats: {
        dueCount: dueCards.length,
        totalCards,
        leechCount,
        avgRetentionPct,
        recommendedDailyNewCards,
      },
    };
  }

  async getMemoryForecast(userId: string) {
    const cards = await this.prisma.srsCard.findMany({
      where: { userId },
      select: {
        dueDate: true,
        lastReviewedAt: true,
        stability: true,
        interval: true,
        lapses: true,
        difficulty: true,
        reps: true,
      },
    });
    const now = new Date();
    const forecast = forecastSrsWorkload(cards, now, 7);
    const leechCount = cards.filter((c) => isLeechCard(c)).length;
    const reviewedCards = cards.filter(
      (c) => (c.reps ?? 0) > 0 || (c.lapses ?? 0) > 0,
    );
    const personalMultiplier = computePersonalStabilityMultiplier({
      totalReviewed: reviewedCards.length,
      totalLapses: reviewedCards.reduce((s, c) => s + (c.lapses ?? 0), 0),
      avgDifficulty:
        reviewedCards.length > 0
          ? reviewedCards.reduce((s, c) => s + (c.difficulty ?? 5), 0) /
            reviewedCards.length
          : 5,
    });
    const dueNow = forecast[0]?.dueCount ?? 0;
    const recommendedDailyNewCards =
      dueNow >= 30 || leechCount >= 5 ? 5 : dueNow >= 15 ? 12 : 20;

    return {
      totalCards: cards.length,
      dueNow,
      leechCount,
      personalMultiplier,
      recommendedDailyNewCards,
      todayRetentionPct: forecast[0]?.projectedRetentionPct ?? 92,
      forecastDays: forecast,
      adviceVi:
        leechCount > 0
          ? `Phát hiện ${leechCount} thẻ "leech" hay quên — thuật toán tự rút ngắn chu kỳ để giải cứu trước khi quên hẳn; hôm nay nên nạp tối đa ${recommendedDailyNewCards} từ mới.`
          : dueNow > 25
            ? `Hôm nay có ${dueNow} thẻ đến hạn — nên ưu tiên dọn xong hàng đợi trước khi nạp thêm quá ${recommendedDailyNewCards} thẻ mới.`
            : `Tỉ lệ ghi nhớ dự báo hôm nay đạt ${forecast[0]?.projectedRetentionPct ?? 92}% (hệ số trí nhớ cá nhân ×${personalMultiplier}). Có thể nạp thêm ${recommendedDailyNewCards} từ mới thoải mái.`,
    };
  }

  async enrollLessonVocabulary(
    userId: string,
    lessonId: string,
    hasPro = false,
  ) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      select: { id: true, isPro: true },
    });
    if (!lesson) {
      throw new NotFoundException('Không tìm thấy bài học');
    }
    if (isProBillingEnabled() && lesson.isPro && !hasPro) {
      throw new ForbiddenException({
        message: 'Nạp từ vựng bài Pro vào SRS yêu cầu gói Haru Pro',
        code: 'PRO_REQUIRED',
      });
    }
    const vocabs = await this.prisma.vocabulary.findMany({
      where: { lessonId },
      select: { id: true },
    });
    const now = new Date();
    if (vocabs.length > 0) {
      await this.prisma.srsCard.createMany({
        data: vocabs.map((v) => ({
          userId,
          vocabId: v.id,
          ease: 2.5,
          interval: 1,
          repetitions: 0,
          dueDate: now,
        })),
        skipDuplicates: true,
      });
    }
    await this.cache?.invalidatePrefixAsync(`progress:summary:${userId}`);
    return { enrolled: vocabs.length };
  }

  async enrollLevelVocabulary(
    userId: string,
    levelRaw: string,
    options?: {
      hasPro?: boolean;
      limit?: number;
      includeLessons?: boolean;
    },
  ) {
    const normalized = String(levelRaw || '')
      .trim()
      .toUpperCase();
    const validLevels: JlptLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];
    if (!validLevels.includes(normalized as JlptLevel)) {
      throw new BadRequestException('Cấp độ JLPT không hợp lệ (N5–N1)');
    }
    const level = normalized as JlptLevel;
    const effectiveHasPro = Boolean(options?.hasPro) || !isProBillingEnabled();
    const requiresPro = level === 'N3' || level === 'N2' || level === 'N1';
    if (requiresPro && !effectiveHasPro) {
      throw new ForbiddenException({
        message: `Nạp từ vựng kho mở rộng ${level} vào SRS yêu cầu gói Haru Pro`,
        code: 'PRO_REQUIRED',
      });
    }

    const safeLimit = Math.min(
      30,
      Math.max(1, Math.floor(Number(options?.limit) || 25)),
    );
    const where = {
      level,
      ...(options?.includeLessons ? {} : { lessonId: null }),
      srsCards: { none: { userId } },
    };

    const [vocabs, totalRemainingBefore] = await Promise.all([
      this.prisma.vocabulary.findMany({
        where,
        take: safeLimit,
        orderBy: [{ orderIndex: 'asc' }, { createdAt: 'asc' }, { id: 'asc' }],
        select: { id: true },
      }),
      this.prisma.vocabulary.count({ where }),
    ]);

    if (vocabs.length === 0) {
      return {
        enrolled: 0,
        level,
        remaining: 0,
      };
    }

    const now = new Date();
    const created = await this.prisma.srsCard.createMany({
      data: vocabs.map((v) => ({
        userId,
        vocabId: v.id,
        ease: 2.5,
        interval: 1,
        repetitions: 0,
        dueDate: now,
      })),
      skipDuplicates: true,
    });

    await this.cache?.invalidatePrefixAsync(`progress:summary:${userId}`);
    return {
      enrolled: created.count,
      level,
      remaining: Math.max(0, totalRemainingBefore - created.count),
    };
  }

  async reviewCard(userId: string, vocabId: string, quality: FsrsRating) {
    const vocab = await this.prisma.vocabulary.findUnique({
      where: { id: vocabId },
      select: { id: true },
    });
    if (!vocab) {
      throw new NotFoundException('Không tìm thấy từ vựng');
    }

    const existing = await this.prisma.srsCard.findUnique({
      where: { userId_vocabId: { userId, vocabId } },
    });

    const now = new Date();
    const prevState = existing
      ? {
          ease: existing.ease,
          interval: existing.interval,
          repetitions: existing.repetitions,
          lapses: existing.lapses,
          stability: existing.stability,
          difficulty: existing.difficulty,
          state: existing.state as FsrsCardState,
          reps: existing.reps,
        }
      : null;

    const elapsedDays = existing?.lastReviewedAt
      ? Math.max(
          0,
          (now.getTime() - existing.lastReviewedAt.getTime()) / 86_400_000,
        )
      : 0;
    let personalMultiplier = 1.0;
    if (typeof this.prisma.srsCard?.findMany === 'function') {
      try {
        const recentCohort = await this.prisma.srsCard.findMany({
          where: { userId, OR: [{ reps: { gt: 0 } }, { lapses: { gt: 0 } }] },
          take: 60,
          select: { lapses: true, difficulty: true },
        });
        personalMultiplier = computePersonalStabilityMultiplier({
          totalReviewed: recentCohort.length,
          totalLapses: recentCohort.reduce((s, c) => s + (c.lapses ?? 0), 0),
          avgDifficulty:
            recentCohort.length > 0
              ? recentCohort.reduce((s, c) => s + (c.difficulty ?? 5), 0) /
                recentCohort.length
              : 5,
        });
      } catch {
        personalMultiplier = 1.0;
      }
    }
    const next = calculateFsrs(prevState, quality, elapsedDays, now, {
      personalStabilityMultiplier: personalMultiplier,
      fuzzSeed: `${vocabId}:${existing?.reps ?? 0}`,
    });

    const card = await this.prisma.srsCard.upsert({
      where: { userId_vocabId: { userId, vocabId } },
      update: {
        ease: next.ease,
        interval: next.interval,
        repetitions: next.repetitions,
        lapses: next.lapses,
        stability: next.stability,
        difficulty: next.difficulty,
        state: next.state,
        reps: next.reps,
        dueDate: next.dueDate,
        lastReviewedAt: now,
      },
      create: {
        userId,
        vocabId,
        ease: next.ease,
        interval: next.interval,
        repetitions: next.repetitions,
        lapses: next.lapses,
        stability: next.stability,
        difficulty: next.difficulty,
        state: next.state,
        reps: next.reps,
        dueDate: next.dueDate,
        lastReviewedAt: now,
      },
      include: { vocabulary: true },
    });

    await touchUserStudyStreak(this.prisma, userId, now);
    await this.cache?.invalidatePrefixAsync(`progress:summary:${userId}`);
    await this.cache?.invalidatePrefixAsync('progress:leaderboard:');
    return card;
  }
}
