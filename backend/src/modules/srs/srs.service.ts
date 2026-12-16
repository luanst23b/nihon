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
import { PrismaService } from '../../prisma/prisma.service';
import { calculateFsrs, type FsrsCardState } from './fsrs';
import { type Sm2Quality } from './sm2';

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
    const [dueCards, totalCards] = await Promise.all([
      this.prisma.srsCard.findMany({
        where: {
          userId,
          dueDate: { lte: now },
        },
        orderBy: { dueDate: 'asc' },
        take: safeLimit,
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
    return {
      cards: dueCards,
      stats: {
        dueCount: dueCards.length,
        totalCards,
      },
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

  async reviewCard(userId: string, vocabId: string, quality: Sm2Quality) {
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
    const next = calculateFsrs(prevState, quality, elapsedDays, now);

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

    await this.touchStreak(userId, now);
    await this.cache?.invalidatePrefixAsync(`progress:summary:${userId}`);
    return card;
  }

  private async touchStreak(userId: string, now: Date) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { streakDays: true, lastStudyDate: true },
    });
    if (!user) return;

    const todayStr = now.toISOString().slice(0, 10);
    const lastStr = user.lastStudyDate
      ? user.lastStudyDate.toISOString().slice(0, 10)
      : null;

    if (lastStr === todayStr) return;

    const yesterdayStr = new Date(now.getTime() - 86400000)
      .toISOString()
      .slice(0, 10);
    const nextStreak = lastStr === yesterdayStr ? user.streakDays + 1 : 1;

    await this.prisma.user.update({
      where: { id: userId },
      data: {
        streakDays: nextStreak,
        lastStudyDate: now,
      },
    });
  }
}
