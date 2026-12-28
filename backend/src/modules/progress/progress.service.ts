import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  Optional,
} from '@nestjs/common';
import { JlptLevel, ProgressStatus } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import { hasProAccess, isProBillingEnabled } from '../../common/utils/access';
import {
  touchUserStudyStreak,
  toVnDateKey as vnDateKeyOf,
} from '../../common/utils/streak';
import { PrismaService } from '../../prisma/prisma.service';

export interface DailyPlanHighlight {
  label: string;
  detail: string;
  href: string;
}

export interface YesterdayRecap {
  dateKey: string;
  hadActivity: boolean;
  summaryVi: string;
  stats: {
    lessonsCompleted: number;
    srsReviewed: number;
    quizzesTaken: number;
    avgScore: number | null;
  };
  highlights: DailyPlanHighlight[];
}

export interface DailyPlanTask {
  id: string;
  kind: 'srs' | 'lesson' | 'kanji' | 'remedy' | 'quiz' | 'listening';
  tag: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  doneToday: boolean;
  href: string;
  ctaLabel: string;
}

export interface DailyPlanAiInsights {
  accuracyPct: number;
  avgResponseMs: number | null;
  gamesPlayed: number;
  weakTopics: string[];
  recommendedDifficulty: 'easy' | 'medium' | 'hard';
  adaptiveSummaryVi: string;
}

export interface PersonalizedDailyPlan {
  todayKey: string;
  userName: string;
  jlptLevel: JlptLevel;
  streakDays: number;
  completedTotal: number;
  totalLessons: number;
  dailyTargetMinutes: number;
  plannedTotalMinutes: number;
  completedMinutes: number;
  totalEstimatedMinutes: number;
  completedTasksCount: number;
  learnerHeadlineVi: string;
  senseiAdviceVi: string;
  aiInsights?: DailyPlanAiInsights;
  yesterdayRecap: YesterdayRecap;
  todayTasks: DailyPlanTask[];
}

export interface LeaderboardEntry {
  rank: number;
  id: string;
  displayName: string;
  avatarUrl: string | null;
  jlptLevel: JlptLevel;
  isPro: boolean;
  streakDays: number;
  completedLessons: number;
  learnedVocab: number;
  xp: number;
  masteryScore: number;
  rankTitle: string;
  accuracyPct: number;
  gamesPassed: number;
  isMe: boolean;
}

export interface LeaderboardResponse {
  levelFilter: JlptLevel | 'ALL';
  totalUsers: number;
  entries: LeaderboardEntry[];
  myRank: LeaderboardEntry | null;
  formulaVi: string;
}

const DAILY_STUDY_TARGET_MINUTES = 120;
const LEADERBOARD_CACHE_TTL_MS = 60_000;

function maskDisplayName(name: string | null, email: string): string {
  const cleanName = name?.trim();
  if (cleanName) return cleanName;
  const local = email.split('@')[0]?.trim() || '';
  if (local.length >= 2) {
    return `${local.slice(0, 2)}***`;
  }
  return 'Học viên Haru';
}

@Injectable()
export class ProgressService {
  private readonly practiceDedup = new Map<
    string,
    { id: string; score: number; passed: boolean; expiresAt: number }
  >();

  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {}

  private toVnDateKey(date: Date): string {
    return vnDateKeyOf(date);
  }

  private buildStreakSet(
    now: Date,
    activeDateKeys: Set<string>,
    streakDays: number,
    lastStudyDate: Date | null,
    todayActive: boolean,
  ): Set<string> {
    const todayKey = this.toVnDateKey(now);
    const streakKeys = new Set<string>(activeDateKeys);
    if (todayActive) {
      streakKeys.add(todayKey);
    }
    if (streakDays > 0 && lastStudyDate) {
      const lastKey = this.toVnDateKey(lastStudyDate);
      streakKeys.add(lastKey);
      const todayMs = new Date(`${todayKey}T00:00:00Z`).getTime();
      const lastMs = new Date(`${lastKey}T00:00:00Z`).getTime();
      const diffDays = Math.round((todayMs - lastMs) / 86_400_000);
      if (diffDays >= 0 && diffDays <= 1) {
        for (let i = 0; i < Math.min(streakDays, 30); i++) {
          const d = new Date(lastMs - i * 86_400_000);
          streakKeys.add(d.toISOString().slice(0, 10));
        }
      }
    }
    return streakKeys;
  }

  private getCurrentVnWeekDays(
    now: Date,
    activeDateKeys: Set<string>,
    streakDays: number,
    lastStudyDate: Date | null,
    todayActive: boolean,
  ) {
    const vnNow = new Date(now.getTime() + 7 * 60 * 60 * 1000);
    const utcDay = vnNow.getUTCDay(); // 0=Sun..6=Sat
    const mondayOffset = utcDay === 0 ? -6 : 1 - utcDay;
    const labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    const todayKey = this.toVnDateKey(now);
    const litDays = this.buildStreakSet(
      now,
      activeDateKeys,
      streakDays,
      lastStudyDate,
      todayActive,
    );

    const baseMondayUtc = Date.UTC(
      vnNow.getUTCFullYear(),
      vnNow.getUTCMonth(),
      vnNow.getUTCDate() + mondayOffset,
    );

    return labels.map((label, idx) => {
      const d = new Date(baseMondayUtc + idx * 86_400_000);
      const dateKey = d.toISOString().slice(0, 10);
      return {
        label,
        dayOfMonth: d.getUTCDate(),
        dateKey,
        done: litDays.has(dateKey),
        isToday: dateKey === todayKey,
      };
    });
  }

  private getRecentStreakCalendar(
    now: Date,
    activeDateKeys: Set<string>,
    streakDays: number,
    lastStudyDate: Date | null,
    todayActive: boolean,
    days = 14,
  ) {
    const vnNow = new Date(now.getTime() + 7 * 60 * 60 * 1000);
    const dayLabels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const todayKey = this.toVnDateKey(now);
    const litDays = this.buildStreakSet(
      now,
      activeDateKeys,
      streakDays,
      lastStudyDate,
      todayActive,
    );
    const todayUtc = Date.UTC(
      vnNow.getUTCFullYear(),
      vnNow.getUTCMonth(),
      vnNow.getUTCDate(),
    );

    return Array.from({ length: days }, (_, idx) => {
      const d = new Date(todayUtc - (days - 1 - idx) * 86_400_000);
      const dateKey = d.toISOString().slice(0, 10);
      return {
        label: dayLabels[d.getUTCDay()] ?? 'T2',
        dayOfMonth: d.getUTCDate(),
        dateKey,
        done: litDays.has(dateKey),
        isToday: dateKey === todayKey,
      };
    });
  }

  getSummary(userId: string) {
    const cacheKey = `progress:summary:${userId}`;
    if (this.cache) {
      return this.cache.getOrSet(
        cacheKey,
        () => this.computeSummary(userId),
        10_000,
      );
    }
    return this.computeSummary(userId);
  }

  private async computeSummary(userId: string) {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000);
    const fourteenDaysAgo = new Date(now.getTime() - 13 * 24 * 60 * 60 * 1000);

    const [
      user,
      completedLessons,
      totalLessons,
      learnedVocab,
      dueVocab,
      attempts,
      totalAttemptsCount,
      passedTestsCount,
      recentCards,
      recentCompletedLessons,
      recentPractices,
    ] = await Promise.all([
      this.prisma.user.findUnique({
        where: { id: userId },
        select: {
          streakDays: true,
          lastStudyDate: true,
          jlptLevel: true,
          name: true,
          avatarUrl: true,
          plan: true,
          role: true,
        },
      }),
      this.prisma.userProgress.count({
        where: { userId, status: ProgressStatus.COMPLETED },
      }),
      this.prisma.lesson.count(),
      this.prisma.srsCard.count({
        where: { userId, repetitions: { gte: 1 } },
      }),
      this.prisma.srsCard.count({
        where: { userId, dueDate: { lte: now } },
      }),
      this.prisma.testAttempt.findMany({
        where: { userId, finishedAt: { gte: fourteenDaysAgo } },
        orderBy: { finishedAt: 'asc' },
        select: {
          id: true,
          testId: true,
          score: true,
          startedAt: true,
          finishedAt: true,
          correctCount: true,
          totalQuestions: true,
          test: { select: { title: true, level: true } },
        },
      }),
      this.prisma.testAttempt.count({ where: { userId } }),
      this.prisma.testAttempt.count({
        where: { userId, score: { gte: 80 } },
      }),
      this.prisma.srsCard.findMany({
        where: { userId, lastReviewedAt: { gte: fourteenDaysAgo } },
        select: { lastReviewedAt: true, repetitions: true, lapses: true },
      }),
      this.prisma.userProgress.findMany({
        where: {
          userId,
          status: ProgressStatus.COMPLETED,
          completedAt: { gte: fourteenDaysAgo },
        },
        select: { completedAt: true },
      }),
      typeof this.prisma.userPracticeAttempt?.findMany === 'function'
        ? this.prisma.userPracticeAttempt.findMany({
            where: { userId, createdAt: { gte: fourteenDaysAgo } },
            select: { createdAt: true },
          })
        : Promise.resolve([]),
    ]);

    const todayKey = this.toVnDateKey(now);
    const activeDateKeys = new Set<string>();
    let todayMinutes = 0;

    for (const card of recentCards) {
      if (!card.lastReviewedAt) continue;
      const k = this.toVnDateKey(card.lastReviewedAt);
      activeDateKeys.add(k);
      if (k === todayKey) todayMinutes += 2;
    }
    for (const att of attempts) {
      const k = this.toVnDateKey(att.finishedAt);
      activeDateKeys.add(k);
      if (k === todayKey) {
        const elapsedMin = Math.max(
          5,
          Math.min(
            25,
            Math.round(
              (att.finishedAt.getTime() - att.startedAt.getTime()) / 60_000,
            ),
          ),
        );
        todayMinutes += elapsedMin;
      }
    }
    for (const prog of recentCompletedLessons) {
      if (!prog.completedAt) continue;
      const k = this.toVnDateKey(prog.completedAt);
      activeDateKeys.add(k);
      if (k === todayKey) todayMinutes += 30;
    }
    for (const pr of recentPractices) {
      const k = this.toVnDateKey(pr.createdAt);
      activeDateKeys.add(k);
      if (k === todayKey) todayMinutes += 5;
    }
    if (user?.lastStudyDate) {
      activeDateKeys.add(this.toVnDateKey(user.lastStudyDate));
    }

    const todayActive = activeDateKeys.has(todayKey) || todayMinutes > 0;
    const effectiveStreakDays =
      todayActive && (user?.streakDays ?? 0) === 0
        ? 1
        : (user?.streakDays ?? 0);

    const targetMinutes = DAILY_STUDY_TARGET_MINUTES;
    const goalPct = Math.min(
      100,
      Math.round((todayMinutes / targetMinutes) * 100),
    );
    const weekDays = this.getCurrentVnWeekDays(
      now,
      activeDateKeys,
      effectiveStreakDays,
      user?.lastStudyDate ?? null,
      todayActive,
    );
    const streakCalendar = this.getRecentStreakCalendar(
      now,
      activeDateKeys,
      effectiveStreakDays,
      user?.lastStudyDate ?? null,
      todayActive,
      14,
    );

    // Build 7-day chart series
    const chartMap = new Map<
      string,
      { date: string; reviewed: number; accuracy: number; quizAvg: number }
    >();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 86400000);
      const key = d.toISOString().slice(0, 10);
      chartMap.set(key, {
        date: key.slice(5), // MM-DD
        reviewed: 0,
        accuracy: 0,
        quizAvg: 0,
      });
    }

    for (const card of recentCards) {
      if (!card.lastReviewedAt || card.lastReviewedAt < sevenDaysAgo) continue;
      const key = card.lastReviewedAt.toISOString().slice(0, 10);
      const item = chartMap.get(key);
      if (item) {
        item.reviewed += 1;
        item.accuracy = card.repetitions > 0 ? 100 : item.accuracy;
      }
    }

    const attemptBuckets = new Map<string, number[]>();
    for (const att of attempts) {
      const key = att.finishedAt.toISOString().slice(0, 10);
      const arr = attemptBuckets.get(key) ?? [];
      arr.push(att.score);
      attemptBuckets.set(key, arr);
    }
    for (const [key, scores] of attemptBuckets.entries()) {
      const item = chartMap.get(key);
      if (item && scores.length > 0) {
        item.quizAvg = Math.round(
          scores.reduce((sum, s) => sum + s, 0) / scores.length,
        );
      }
    }

    const avgQuizScore =
      attempts.length > 0
        ? Math.round(
            attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length,
          )
        : 0;

    const streakDays = user?.streakDays ?? 0;
    const isProUser = user?.plan === 'PRO' || user?.role === 'ADMIN';
    const xp =
      completedLessons * 100 +
      learnedVocab * 15 +
      totalAttemptsCount * 80 +
      streakDays * 20;
    const sakuraCoins =
      completedLessons * 50 +
      learnedVocab * 5 +
      passedTestsCount * 40 +
      streakDays * 10;

    const ranks = [
      { level: 1, title: 'Tân binh Sakura', minXp: 0, nextXp: 300 },
      { level: 2, title: 'Học giả Hiragana', minXp: 300, nextXp: 800 },
      { level: 3, title: 'Lữ khách N5', minXp: 800, nextXp: 2000 },
      { level: 4, title: 'Kiếm sĩ N4', minXp: 2000, nextXp: 4500 },
      { level: 5, title: 'Bậc thầy N4', minXp: 4500, nextXp: 7500 },
      { level: 6, title: 'Thủ lĩnh N3', minXp: 7500, nextXp: 11500 },
      { level: 7, title: 'Chuyên gia N2', minXp: 11500, nextXp: 16500 },
      { level: 8, title: 'Đại sư N1', minXp: 16500, nextXp: 16500 },
    ];
    const currentRank =
      [...ranks].reverse().find((r) => xp >= r.minXp) ?? ranks[0];

    const badges = [
      {
        id: 'first-lesson',
        stickerId: 'sakura',
        title: 'Khởi đầu mùa xuân',
        desc: 'Hoàn thành bài học đầu tiên trên Haru',
        rewardXp: 100,
        rewardSakura: 50,
        progress: Math.min(1, completedLessons),
        target: 1,
        unlocked: completedLessons >= 1,
      },
      {
        id: 'streak-7',
        stickerId: 'daruma',
        title: 'Ngọn lửa 7 ngày',
        desc: 'Duy trì chuỗi học tập 7 ngày liên tiếp',
        rewardXp: 140,
        rewardSakura: 70,
        progress: Math.min(7, streakDays),
        target: 7,
        unlocked: streakDays >= 7,
      },
      {
        id: 'vocab-20',
        stickerId: 'onigiri',
        title: 'Thợ săn Từ vựng',
        desc: 'Ghi nhớ ít nhất 20 từ vựng SRS',
        rewardXp: 300,
        rewardSakura: 100,
        progress: Math.min(20, learnedVocab),
        target: 20,
        unlocked: learnedVocab >= 20,
      },
      {
        id: 'stage-5',
        stickerId: 'shiba',
        title: 'Chinh phục Chặng 1',
        desc: 'Hoàn thành từ 5 bài học trở lên',
        rewardXp: 500,
        rewardSakura: 250,
        progress: Math.min(5, completedLessons),
        target: 5,
        unlocked: completedLessons >= 5,
      },
      {
        id: 'quiz-master',
        stickerId: 'matcha',
        title: 'Bậc thầy Ngữ pháp',
        desc: 'Đạt điểm kiểm tra >= 80% ít nhất 1 lần',
        rewardXp: 120,
        rewardSakura: 60,
        progress: Math.min(1, passedTestsCount),
        target: 1,
        unlocked: passedTestsCount >= 1,
      },
      {
        id: 'jlpt-ready',
        stickerId: 'torii',
        title: 'Sẵn sàng JLPT',
        desc: 'Hoàn thành ít nhất 3 lượt kiểm tra',
        rewardXp: 240,
        rewardSakura: 120,
        progress: Math.min(3, totalAttemptsCount),
        target: 3,
        unlocked: totalAttemptsCount >= 3,
      },
      {
        id: 'n5-master',
        stickerId: 'fuji',
        title: 'Đỉnh Phú Sĩ N5',
        desc: 'Hoàn thành trọn vẹn 25 bài Sơ cấp N5',
        rewardXp: 2500,
        rewardSakura: 1250,
        progress: Math.min(25, completedLessons),
        target: 25,
        unlocked: completedLessons >= 25,
      },
      {
        id: 'n4-master',
        stickerId: 'torii',
        title: 'Chinh phục N4',
        desc: 'Hoàn thành 50 bài học Sơ–Trung cấp N5 & N4',
        rewardXp: 3000,
        rewardSakura: 1500,
        progress: Math.min(50, completedLessons),
        target: 50,
        unlocked: completedLessons >= 50,
      },
      {
        id: 'n3-master',
        stickerId: 'daruma',
        title: 'Đột phá Trung cấp N3',
        desc: 'Hoàn thành 60 bài học chinh phục trọn vẹn N3',
        rewardXp: 3600,
        rewardSakura: 1800,
        progress: Math.min(60, completedLessons),
        target: 60,
        unlocked: completedLessons >= 60,
      },
      {
        id: 'n2-master',
        stickerId: 'shiba',
        title: 'Chinh phục Cao cấp N2',
        desc: 'Hoàn thành 70 bài học chạm ngưỡng JLPT N2',
        rewardXp: 4500,
        rewardSakura: 2200,
        progress: Math.min(70, completedLessons),
        target: 70,
        unlocked: completedLessons >= 70,
      },
      {
        id: 'n1-grandmaster',
        stickerId: 'maneki',
        title: 'Đại sư Toàn năng N1',
        desc: 'Hoàn thành đủ 80 bài học toàn bộ lộ trình N5 → N1',
        rewardXp: 6000,
        rewardSakura: 3000,
        progress: Math.min(80, completedLessons),
        target: 80,
        unlocked: completedLessons >= 80,
      },
      {
        id: 'haru-pro',
        stickerId: 'maneki',
        title: 'Vương miện Haru Pro',
        desc: 'Mở khóa thành viên Pro chinh phục trọn bộ N5–N1',
        rewardXp: 300,
        rewardSakura: 200,
        progress: isProUser ? 1 : 0,
        target: 1,
        unlocked: isProUser,
      },
    ];

    return {
      streakDays: effectiveStreakDays,
      jlptLevel: user?.jlptLevel ?? 'N5',
      completedLessons,
      totalLessons,
      learnedVocab,
      dueVocab,
      avgQuizScore,
      recentAttempts: attempts.slice(-5).reverse(),
      weeklyChart: Array.from(chartMap.values()),
      dailyGoal: {
        todayMinutes,
        targetMinutes,
        pct: goalPct,
        todayActive,
        streakDays: effectiveStreakDays,
        weekDays,
        streakCalendar,
      },
      rewards: {
        xp,
        sakuraCoins,
        rankLevel: currentRank.level,
        rankTitle: currentRank.title,
        nextRankXp: currentRank.nextXp,
        unlockedCount: badges.filter((b) => b.unlocked).length,
        totalBadges: badges.length,
        badges,
      },
    };
  }

  async markLessonStatus(
    userId: string,
    lessonId: string,
    status: ProgressStatus,
  ) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      select: { id: true, title: true, isPro: true, order: true },
    });
    if (!lesson) {
      throw new NotFoundException('Không tìm thấy bài học');
    }

    const requiresPro =
      isProBillingEnabled() &&
      (Boolean(lesson.isPro) ||
        (typeof lesson.order === 'number' && lesson.order > 3));
    if (requiresPro) {
      const actor = await this.prisma.user.findUnique({
        where: { id: userId },
        select: { role: true, plan: true, proExpiresAt: true },
      });
      if (!hasProAccess(actor)) {
        throw new ForbiddenException({
          message: 'Bài học này yêu cầu gói Haru Pro để ghi nhận hoàn thành',
          code: 'PRO_REQUIRED',
        });
      }
    }

    const existing =
      typeof this.prisma.userProgress.findUnique === 'function'
        ? await this.prisma.userProgress.findUnique({
            where: { userId_lessonId: { userId, lessonId } },
            select: { status: true },
          })
        : null;
    const wasCompleted = existing?.status === ProgressStatus.COMPLETED;
    const now = new Date();

    const progress = await this.prisma.userProgress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      update: {
        status,
        completedAt: status === ProgressStatus.COMPLETED ? now : null,
      },
      create: {
        userId,
        lessonId,
        status,
        completedAt: status === ProgressStatus.COMPLETED ? now : null,
      },
    });

    let celebration: {
      newlyCompleted: boolean;
      lessonOrder: number;
      lessonTitle: string;
      xpEarned: number;
      sakuraEarned: number;
      streakDays: number;
      completedTotal: number;
      badge: {
        id: string;
        stickerId: string;
        title: string;
        desc: string;
      };
    } | null = null;

    if (status === ProgressStatus.COMPLETED) {
      const streakDays = await touchUserStudyStreak(this.prisma, userId, now);
      const completedTotal =
        typeof this.prisma.userProgress.count === 'function'
          ? await this.prisma.userProgress.count({
              where: { userId, status: ProgressStatus.COMPLETED },
            })
          : 1;
      const orderNum = lesson.order ?? 1;
      const milestoneBadge =
        completedTotal === 1
          ? {
              id: 'first-lesson',
              stickerId: 'sakura',
              title: 'Huy hiệu Khởi đầu mùa xuân',
              desc: 'Hoàn thành bài học đầu tiên trên Haru Japanese!',
            }
          : completedTotal === 5
            ? {
                id: 'stage-5',
                stickerId: 'shiba',
                title: 'Huy hiệu Chinh phục 5 bài',
                desc: 'Tuyệt vời! Bạn đã hoàn thành 5 bài học liên tiếp.',
              }
            : completedTotal === 25
              ? {
                  id: 'n5-master',
                  stickerId: 'fuji',
                  title: 'Huy hiệu Đỉnh Phú Sĩ N5',
                  desc: 'Bạn đã chinh phục cột mốc 25 bài học N5!',
                }
              : completedTotal === 50
                ? {
                    id: 'n4-master',
                    stickerId: 'torii',
                    title: 'Huy hiệu Chinh phục N4',
                    desc: 'Xuất sắc! Bạn đã hoàn thành trọn 50 bài N5–N4.',
                  }
                : completedTotal === 60
                  ? {
                      id: 'n3-master',
                      stickerId: 'daruma',
                      title: 'Huy hiệu Đột phá Trung cấp N3',
                      desc: 'Quá đỉnh! Bạn đã hoàn thành 60 bài học đến hết N3.',
                    }
                  : completedTotal === 70
                    ? {
                        id: 'n2-master',
                        stickerId: 'shiba',
                        title: 'Huy hiệu Chinh phục Cao cấp N2',
                        desc: 'Tuyệt đỉnh! Bạn đã hoàn thành 70 bài chạm ngưỡng N2.',
                      }
                    : completedTotal === 80
                      ? {
                          id: 'n1-grandmaster',
                          stickerId: 'maneki',
                          title: 'Huy hiệu Đại sư Toàn năng N1',
                          desc: 'Huyền thoại! Bạn đã chinh phục trọn vẹn 80 bài N5 → N1.',
                        }
                      : {
                          id: `lesson-${orderNum}`,
                          stickerId: orderNum % 2 === 0 ? 'daruma' : 'sakura',
                          title: `Huy hiệu Bài ${String(orderNum).padStart(2, '0')}`,
                          desc: `Xuất sắc hoàn thành ${lesson.title ?? 'bài học'}!`,
                        };

      celebration = {
        newlyCompleted: !wasCompleted,
        lessonOrder: orderNum,
        lessonTitle: lesson.title ?? `Bài ${String(orderNum).padStart(2, '0')}`,
        xpEarned: !wasCompleted ? 120 : 20,
        sakuraEarned: !wasCompleted ? 50 : 10,
        streakDays,
        completedTotal,
        badge: milestoneBadge,
      };
      await this.cache?.invalidatePrefixAsync('progress:leaderboard:');
    }

    await this.cache?.invalidatePrefixAsync(`progress:summary:${userId}`);
    return { ...progress, celebration };
  }

  getDailyPlan(userId: string): Promise<PersonalizedDailyPlan> {
    const dateKey = this.toVnDateKey(new Date());
    const cacheKey = `progress:summary:${userId}:plan:${dateKey}`;
    if (this.cache) {
      return this.cache.getOrSet(
        cacheKey,
        () => this.computeDailyPlan(userId),
        180_000,
      );
    }
    return this.computeDailyPlan(userId);
  }

  async computeDailyPlan(
    userId: string,
    now = new Date(),
  ): Promise<PersonalizedDailyPlan> {
    const todayKey = this.toVnDateKey(now);
    const yesterdayKey = this.toVnDateKey(new Date(now.getTime() - 86_400_000));
    const sevenDaysAgo = new Date(now.getTime() - 6 * 86_400_000);

    const recentPracticesPromise: Promise<
      { type: string; score: number; passed: boolean; meta: unknown }[]
    > =
      typeof this.prisma.userPracticeAttempt?.findMany === 'function'
        ? this.prisma.userPracticeAttempt
            .findMany({
              where: { userId },
              orderBy: { createdAt: 'desc' },
              take: 25,
              select: { type: true, score: true, passed: true, meta: true },
            })
            .catch(() => [])
        : Promise.resolve([]);

    const [
      user,
      allProgress,
      recentCards,
      dueCards,
      recentAttempts,
      allLessons,
      recentPracticeList,
    ] = await Promise.all([
      this.prisma.user.findUnique({
        where: { id: userId },
        select: { name: true, jlptLevel: true, streakDays: true },
      }),
      this.prisma.userProgress.findMany({
        where: { userId },
        select: {
          lessonId: true,
          status: true,
          completedAt: true,
          updatedAt: true,
          lesson: {
            select: {
              id: true,
              slug: true,
              title: true,
              order: true,
              course: { select: { level: true } },
            },
          },
        },
      }),
      this.prisma.srsCard.findMany({
        where: { userId, lastReviewedAt: { gte: sevenDaysAgo } },
        select: { lastReviewedAt: true, lapses: true },
      }),
      this.prisma.srsCard.findMany({
        where: { userId, dueDate: { lte: now } },
        orderBy: [
          { lapses: 'desc' },
          { difficulty: 'desc' },
          { dueDate: 'asc' },
        ],
        take: 30,
        select: {
          lapses: true,
          difficulty: true,
          vocabulary: { select: { word: true, meaningVi: true } },
        },
      }),
      this.prisma.testAttempt.findMany({
        where: { userId },
        orderBy: { finishedAt: 'desc' },
        take: 12,
        select: {
          id: true,
          testId: true,
          score: true,
          correctCount: true,
          totalQuestions: true,
          finishedAt: true,
          test: {
            select: {
              id: true,
              title: true,
              level: true,
              lessonId: true,
              lesson: { select: { slug: true, order: true } },
            },
          },
        },
      }),
      this.prisma.lesson.findMany({
        orderBy: { order: 'asc' },
        select: {
          id: true,
          slug: true,
          title: true,
          order: true,
          course: { select: { level: true } },
          _count: { select: { vocabulary: true, grammar: true } },
          tests: { take: 1, select: { id: true, title: true } },
        },
      }),
      recentPracticesPromise,
    ]);

    const userName = user?.name?.trim() || 'Học viên';
    const jlptLevel = user?.jlptLevel ?? JlptLevel.N5;
    const streakDays = user?.streakDays ?? 0;

    // 1) Analyze yesterday vs today activity
    const yesterdayLessons = allProgress.filter((p) => {
      const refDate = p.completedAt ?? p.updatedAt;
      return refDate ? this.toVnDateKey(refDate) === yesterdayKey : false;
    });
    const todayLessonsCompleted = allProgress.filter(
      (p) =>
        p.status === ProgressStatus.COMPLETED &&
        p.completedAt &&
        this.toVnDateKey(p.completedAt) === todayKey,
    );

    const srsYesterday = recentCards.filter(
      (c) =>
        c.lastReviewedAt && this.toVnDateKey(c.lastReviewedAt) === yesterdayKey,
    ).length;
    const srsToday = recentCards.filter(
      (c) =>
        c.lastReviewedAt && this.toVnDateKey(c.lastReviewedAt) === todayKey,
    ).length;

    const attemptsYesterday = recentAttempts.filter(
      (a) => this.toVnDateKey(a.finishedAt) === yesterdayKey,
    );
    const attemptsToday = recentAttempts.filter(
      (a) => this.toVnDateKey(a.finishedAt) === todayKey,
    );

    const avgYesterday =
      attemptsYesterday.length > 0
        ? Math.round(
            attemptsYesterday.reduce((s, a) => s + a.score, 0) /
              attemptsYesterday.length,
          )
        : null;

    const hadYesterdayActivity =
      yesterdayLessons.length > 0 ||
      srsYesterday > 0 ||
      attemptsYesterday.length > 0;

    const highlights: DailyPlanHighlight[] = [];
    for (const p of yesterdayLessons.slice(0, 2)) {
      highlights.push({
        label: `Bài ${String(p.lesson.order).padStart(2, '0')}: ${p.lesson.title}`,
        detail:
          p.status === ProgressStatus.COMPLETED
            ? 'Đã hoàn thành hôm qua'
            : 'Đang học dở hôm qua',
        href: `/lessons/${p.lesson.slug}`,
      });
    }
    if (attemptsYesterday[0]) {
      const a = attemptsYesterday[0];
      highlights.push({
        label: a.test.title,
        detail: `Đạt ${a.score}% (${a.correctCount}/${a.totalQuestions} câu)`,
        href: `/quiz/${a.test.id}`,
      });
    }
    if (srsYesterday > 0 && highlights.length < 3) {
      highlights.push({
        label: `Ôn ${srsYesterday} thẻ Flashcard FSRS`,
        detail: 'Đã củng cố trí nhớ hôm qua',
        href: '/flashcard?mode=srs',
      });
    }

    // Build readable Vietnamese summary for yesterday
    const yesterdayParts: string[] = [];
    if (yesterdayLessons.length > 0) {
      yesterdayParts.push(
        `${yesterdayLessons.length} bài học (${yesterdayLessons
          .slice(0, 2)
          .map((l) => `Bài ${String(l.lesson.order).padStart(2, '0')}`)
          .join(', ')})`,
      );
    }
    if (srsYesterday > 0) {
      yesterdayParts.push(`ôn ${srsYesterday} thẻ SRS`);
    }
    if (attemptsYesterday.length > 0) {
      yesterdayParts.push(
        `làm ${attemptsYesterday.length} đề kiểm tra (TB ${avgYesterday}%)`,
      );
    }

    const summaryVi = hadYesterdayActivity
      ? `Hôm qua bạn đã học ${yesterdayParts.join(', ')}.`
      : 'Hôm qua chưa ghi nhận phiên học nào — hôm nay bắt đầu tròn 2 tiếng (120 phút) chia 6 chặng rõ ràng để bứt tốc nhé!';

    // 2) Analyze what THIS learner should study TODAY
    const progressByLessonId = new Map(allProgress.map((p) => [p.lessonId, p]));
    const completedTotal = allProgress.filter(
      (p) => p.status === ProgressStatus.COMPLETED,
    ).length;
    const totalLessons = allLessons.length;

    const targetCourseLessons = allLessons.filter(
      (l) => l.course.level === jlptLevel,
    );
    const orderedTrack =
      targetCourseLessons.length > 0 ? targetCourseLessons : allLessons;

    // Prioritize IN_PROGRESS lesson first, then earliest NOT_STARTED lesson
    const nextLesson =
      orderedTrack.find(
        (l) =>
          progressByLessonId.get(l.id)?.status === ProgressStatus.IN_PROGRESS,
      ) ??
      orderedTrack.find(
        (l) =>
          progressByLessonId.get(l.id)?.status !== ProgressStatus.COMPLETED,
      ) ??
      allLessons.find(
        (l) =>
          progressByLessonId.get(l.id)?.status !== ProgressStatus.COMPLETED,
      ) ??
      orderedTrack[0];

    const todayTasks: DailyPlanTask[] = [];
    const dueCount = dueCards.length;
    const hardDueCount = dueCards.filter(
      (c) => c.lapses > 0 || (c.difficulty ?? 5) >= 6.2,
    ).length;
    const sampleDueWords = dueCards
      .slice(0, 3)
      .map((c) => c.vocabulary.word)
      .join(' · ');

    const srsMinutes =
      dueCount > 0 ? Math.max(15, Math.min(20, Math.ceil(dueCount * 0.6))) : 15;

    // Chặng 1: FSRS Flashcard review or Vocab Pitch warm-up (15–20 phút)
    if (dueCount > 0 || srsToday > 0) {
      todayTasks.push({
        id: 'srs-due',
        kind: 'srs',
        tag: dueCount > 0 ? 'Chặng 1 · Ôn thẻ FSRS' : 'Đã xong hôm nay',
        title:
          dueCount > 0
            ? `Ôn ${dueCount} thẻ FSRS đến hạn${hardDueCount > 0 ? ` (${hardDueCount} từ dễ quên)` : ''}`
            : `Đã hoàn thành ôn ${srsToday} thẻ FSRS hôm nay`,
        subtitle:
          dueCount > 0 && sampleDueWords
            ? `Gồm: ${sampleDueWords}... — giữ vững đường cong quên trước khi vào bài mới.`
            : 'Tuyệt vời! Lịch ôn tập hôm nay đã sạch thẻ tồn.',
        estimatedMinutes: srsMinutes,
        doneToday: dueCount === 0 && srsToday > 0,
        href: '/flashcard?mode=srs',
        ctaLabel: dueCount > 0 ? 'Ôn thẻ ngay' : 'Ôn thêm thẻ',
      });
    } else if (nextLesson) {
      const lessonOrderStr = String(nextLesson.order).padStart(2, '0');
      todayTasks.push({
        id: `vocab-warmup-${nextLesson.id}`,
        kind: 'srs',
        tag: 'Chặng 1 · Nạp từ vựng',
        title: `Nạp ${nextLesson._count.vocabulary} từ vựng & Pitch Accent Bài ${lessonOrderStr}`,
        subtitle:
          'Nghe chuẩn giọng Tokyo, xem cao độ Pitch và lưu các từ khó vào hàng đợi FSRS.',
        estimatedMinutes: srsMinutes,
        doneToday: false,
        href: '/vocabulary',
        ctaLabel: 'Học từ vựng',
      });
    }

    // Chặng 2..6 (tổng tròn 120 phút = 2 tiếng mỗi ngày)
    if (nextLesson) {
      const lessonOrderStr = String(nextLesson.order).padStart(2, '0');
      const lessonDoneToday = todayLessonsCompleted.some(
        (p) => p.lessonId === nextLesson.id,
      );
      todayTasks.push({
        id: `next-lesson-${nextLesson.id}`,
        kind: 'lesson',
        tag: `Chặng 2 · Bài học chính ${nextLesson.course.level}`,
        title: `Học sâu Bài ${lessonOrderStr}: ${nextLesson.title}`,
        subtitle: `Nắm chắc ${nextLesson._count.vocabulary} từ vựng & ${nextLesson._count.grammar} mẫu ngữ pháp 4 tầng kèm ví dụ thực tế.`,
        estimatedMinutes: 30,
        doneToday: lessonDoneToday || todayLessonsCompleted.length > 0,
        href: `/lessons/${nextLesson.slug}`,
        ctaLabel: 'Vào học bài',
      });

      // Chặng 3: Thuần Kana với Bài 01–10; mở khóa & tăng cấp Kanji từ Bài 11 trở đi (20 phút)
      if (nextLesson.order <= 10) {
        todayTasks.push({
          id: `kana-drill-${nextLesson.id}`,
          kind: 'kanji',
          tag: 'Chặng 3 · Luyện đọc Kana',
          title: `Đọc thông thạo Hiragana & Katakana Bài ${lessonOrderStr}`,
          subtitle:
            '10 bài đầu thuần Hiragana & Katakana để đọc trôi chảy trước khi mở khóa Kanji từ Bài 11.',
          estimatedMinutes: 20,
          doneToday: false,
          href: `/vocabulary`,
          ctaLabel: 'Luyện Kana',
        });
      } else {
        todayTasks.push({
          id: `kanji-${nextLesson.id}`,
          kind: 'kanji',
          tag: 'Chặng 3 · Kanji tăng cấp',
          title: `Luyện viết & nhớ sâu Kanji Bài ${lessonOrderStr}`,
          subtitle:
            'Viết từng nét chuẩn KanjiVG, xoay Khối 3D & ghi nhớ câu chuyện bộ thủ Hán-Việt.',
          estimatedMinutes: 20,
          doneToday: false,
          href: `/kanji?mode=lesson&lessonId=${nextLesson.id}`,
          ctaLabel: 'Mở bảng viết',
        });
      }

      // Chặng 4: Listening & Shadowing (20 phút)
      todayTasks.push({
        id: `listening-${nextLesson.id}`,
        kind: 'listening',
        tag: 'Chặng 4 · Luyện nghe sâu',
        title: `Luyện nghe & Chép chính tả (${jlptLevel})`,
        subtitle:
          'Luyện nghe từ vựng, hội thoại thực tế chuẩn bản xứ và phản xạ tốc độ nhanh.',
        estimatedMinutes: 20,
        doneToday: false,
        href: '/flashcard?mode=listen',
        ctaLabel: 'Luyện nghe',
      });

      // Chặng 5: Weakness remediation or Grammar conjugation drill (15 phút)
      const weakAttempt = recentAttempts.find((a) => a.score < 80);
      if (weakAttempt || hardDueCount >= 2) {
        todayTasks.push({
          id: 'weak-remedy',
          kind: 'remedy',
          tag: 'Chặng 5 · Vá lỗ hổng',
          title: weakAttempt
            ? `Ôn lại lỗi sai từ "${weakAttempt.test.title}" (${weakAttempt.score}%)`
            : `Luyện bài vá ${hardDueCount} từ khó với Haru Sensei`,
          subtitle: weakAttempt
            ? 'Làm lại đề hoặc tạo bài vá lỗi cá nhân hóa trên Dashboard để lên trên 80%.'
            : 'Tạo ngay bài trắc nghiệm cá nhân hóa từ các thẻ hay quên của bạn.',
          estimatedMinutes: 15,
          doneToday: attemptsToday.some((a) => a.score >= 80),
          href: weakAttempt
            ? `/quiz/${weakAttempt.test.id}`
            : '/dashboard#sensei-coach',
          ctaLabel: weakAttempt ? 'Làm lại đề' : 'Vá lỗ hổng',
        });
      } else {
        todayTasks.push({
          id: `grammar-drill-${nextLesson.id}`,
          kind: 'remedy',
          tag: 'Chặng 5 · Chia thể & Ngữ pháp',
          title: `Thực hành ghép câu & chia động từ ${jlptLevel}`,
          subtitle:
            'Luyện phản xạ chia thể động từ, tính từ và áp dụng ngay mẫu ngữ pháp vừa học.',
          estimatedMinutes: 15,
          doneToday: false,
          href: '/grammar/practice',
          ctaLabel: 'Luyện chia thể',
        });
      }

      // Chặng 6: Closing Quiz / Adaptive JLPT + AI Speaking check (phần cân đủ 120 phút)
      const allocatedBeforeClosing = todayTasks.reduce(
        (sum, t) => sum + t.estimatedMinutes,
        0,
      );
      const closingMinutes = Math.max(
        15,
        DAILY_STUDY_TARGET_MINUTES - allocatedBeforeClosing,
      );
      const lessonQuiz = nextLesson.tests[0];
      const alreadyPassedQuiz =
        lessonQuiz &&
        recentAttempts.some((a) => a.testId === lessonQuiz.id && a.score >= 80);

      if (lessonQuiz && !alreadyPassedQuiz) {
        todayTasks.push({
          id: `quiz-${lessonQuiz.id}`,
          kind: 'quiz',
          tag: 'Chặng 6 · Chốt kiến thức & Nói',
          title: `Chốt kiến thức: ${lessonQuiz.title}`,
          subtitle:
            'Làm bài kiểm tra cuối bài (≥80%) rồi bật Haru Sensei đóng vai phản xạ nói 1-1.',
          estimatedMinutes: closingMinutes,
          doneToday: attemptsToday.some((a) => a.testId === lessonQuiz.id),
          href: `/quiz/${lessonQuiz.id}`,
          ctaLabel: 'Làm kiểm tra',
        });
      } else {
        todayTasks.push({
          id: `adaptive-${jlptLevel}`,
          kind: 'quiz',
          tag: 'Chặng 6 · Đánh giá & Hội thoại',
          title: `Thi thích ứng JLPT ${jlptLevel} & Nói với Haru Sensei`,
          subtitle:
            'Kiểm tra năng lực tổng hợp IRT và tổng ôn phản xạ hội thoại cuối buổi học.',
          estimatedMinutes: closingMinutes,
          doneToday: attemptsToday.length > 0,
          href: `/quiz/adaptive/${jlptLevel}`,
          ctaLabel: `Thi thích ứng ${jlptLevel}`,
        });
      }
    }

    const finalTasks = todayTasks.slice(0, 6);
    const plannedTotalMinutes = finalTasks.reduce(
      (sum, t) => sum + t.estimatedMinutes,
      0,
    );
    const completedMinutes = finalTasks
      .filter((t) => t.doneToday)
      .reduce((sum, t) => sum + t.estimatedMinutes, 0);
    const totalEstimatedMinutes = Math.max(
      0,
      plannedTotalMinutes - completedMinutes,
    );
    const completedTasksCount = finalTasks.filter((t) => t.doneToday).length;

    const targetCompletedCount = allProgress.filter(
      (p) =>
        p.status === ProgressStatus.COMPLETED &&
        p.lesson.course.level === jlptLevel,
    ).length;

    const learnerHeadlineVi = `Lộ trình ${jlptLevel}: đã hoàn thành ${targetCompletedCount}/${orderedTrack.length} bài ${jlptLevel} · Chuỗi ${streakDays} ngày`;

    const step3ActionVi =
      nextLesson && nextLesson.order <= 10
        ? 'luyện đọc thuần Hiragana/Katakana'
        : 'viết Kanji';

    const senseiAdviceVi =
      dueCount > 0
        ? `${userName} ơi, lộ trình hôm nay trọn 2 tiếng (${DAILY_STUDY_TARGET_MINUTES} phút): ưu tiên dứt điểm ${dueCount} thẻ SRS trong ${srsMinutes} phút đầu, rồi ${nextLesson ? `vào sâu Bài ${String(nextLesson.order).padStart(2, '0')}, ${step3ActionVi}, nghe và chốt bài test` : 'luyện đề tổng hợp'} nhé!`
        : nextLesson
          ? `Kho thẻ SRS đang gọn sạch! Mục tiêu hôm nay tròn 2 tiếng (${DAILY_STUDY_TARGET_MINUTES} phút): ${userName} học trọn Bài ${String(nextLesson.order).padStart(2, '0')} (${nextLesson.title}) kết hợp từ vựng, ${step3ActionVi}, luyện nghe & kiểm tra tổng kết nhé.`
          : `Bạn đã đi qua trọn lộ trình ${jlptLevel} — hãy dành 2 tiếng ôn tổng hợp và thử sức bài thi thích ứng JLPT ${jlptLevel} ngay hôm nay nhé!`;

    const gamePractices = recentPracticeList.filter(
      (p) =>
        String(p.type).startsWith('GAME_') || p.type === 'VOCAB_CHECKPOINT',
    );
    const quizAvg =
      recentAttempts.length > 0
        ? recentAttempts.reduce((sum, a) => sum + a.score, 0) /
          recentAttempts.length
        : null;
    const gameAvg =
      gamePractices.length > 0
        ? gamePractices.reduce((sum, g) => sum + g.score, 0) /
          gamePractices.length
        : null;
    const combinedScores = [
      ...(quizAvg !== null ? [quizAvg] : []),
      ...(gameAvg !== null ? [gameAvg] : []),
    ];
    const accuracyPct =
      combinedScores.length > 0
        ? Math.round(
            combinedScores.reduce((s, v) => s + v, 0) / combinedScores.length,
          )
        : 0;

    let reactionTotal = 0;
    let reactionCount = 0;
    const weakCounter = new Map<string, number>();
    for (const gp of gamePractices) {
      const meta =
        gp.meta && typeof gp.meta === 'object'
          ? (gp.meta as { avgResponseMs?: unknown; weakItems?: unknown })
          : {};
      const ms = Number(meta.avgResponseMs);
      if (Number.isFinite(ms) && ms > 0) {
        reactionTotal += ms;
        reactionCount += 1;
      }
      if (Array.isArray(meta.weakItems)) {
        for (const raw of meta.weakItems) {
          const item = String(raw ?? '').trim();
          if (item) {
            weakCounter.set(item, (weakCounter.get(item) ?? 0) + 1);
          }
        }
      }
    }
    for (const dc of dueCards) {
      if ((dc.lapses ?? 0) > 0 && dc.vocabulary?.word) {
        weakCounter.set(
          dc.vocabulary.word,
          (weakCounter.get(dc.vocabulary.word) ?? 0) + dc.lapses,
        );
      }
    }

    const avgResponseMs =
      reactionCount > 0 ? Math.round(reactionTotal / reactionCount) : null;
    const weakTopics = [...weakCounter.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([k]) => k);
    const recommendedDifficulty: 'easy' | 'medium' | 'hard' =
      combinedScores.length === 0
        ? 'easy'
        : accuracyPct >= 85 && (avgResponseMs ?? 3500) <= 4000
          ? 'hard'
          : accuracyPct >= 62
            ? 'medium'
            : 'easy';

    const adaptiveSummaryVi =
      weakTopics.length > 0
        ? `AI ghi nhận độ chính xác ${accuracyPct}% (${gamePractices.length} lượt mini-game/ôn từ). Tự động ưu tiên lặp lại: ${weakTopics.slice(0, 3).join(', ')}.`
        : gamePractices.length > 0
          ? `Tốc độ phản xạ đạt chuẩn ${accuracyPct}% (${gamePractices.length} phiên). Đề xuất tăng mức ${recommendedDifficulty === 'hard' ? 'Khó' : 'Bình thường'} để bứt tốc!`
          : 'Chơi 1 lượt Mini-game hoặc ôn thẻ SRS để AI tự động phân tích điểm yếu và đồng bộ toàn ứng dụng.';

    return {
      todayKey,
      userName,
      jlptLevel,
      streakDays,
      completedTotal,
      totalLessons,
      dailyTargetMinutes: DAILY_STUDY_TARGET_MINUTES,
      plannedTotalMinutes,
      completedMinutes,
      totalEstimatedMinutes,
      completedTasksCount,
      learnerHeadlineVi,
      senseiAdviceVi,
      aiInsights: {
        accuracyPct,
        avgResponseMs,
        gamesPlayed: gamePractices.length,
        weakTopics,
        recommendedDifficulty,
        adaptiveSummaryVi,
      },
      yesterdayRecap: {
        dateKey: yesterdayKey,
        hadActivity: hadYesterdayActivity,
        summaryVi,
        stats: {
          lessonsCompleted: yesterdayLessons.length,
          srsReviewed: srsYesterday,
          quizzesTaken: attemptsYesterday.length,
          avgScore: avgYesterday,
        },
        highlights,
      },
      todayTasks: finalTasks,
    };
  }

  async getLeaderboard(params: {
    level?: string;
    currentUserId?: string;
  }): Promise<LeaderboardResponse> {
    const validLevels = new Set<string>(['N5', 'N4', 'N3', 'N2', 'N1']);
    const normalizedLevel = params.level?.trim().toUpperCase();
    const parsedLevel =
      normalizedLevel && validLevels.has(normalizedLevel)
        ? (normalizedLevel as JlptLevel)
        : undefined;
    const levelFilter: JlptLevel | 'ALL' = parsedLevel ?? 'ALL';

    const cacheKey = `progress:leaderboard:v2:${levelFilter}`;
    const computeRanked = async (): Promise<
      Omit<LeaderboardEntry, 'isMe'>[]
    > => {
      const [
        users,
        progressGroups,
        srsGroups,
        practiceGroups,
        quizGroups,
        accuracyAttempts,
      ] = await Promise.all([
        this.prisma.user.findMany({
          where: parsedLevel ? { jlptLevel: parsedLevel } : undefined,
          select: {
            id: true,
            name: true,
            email: true,
            avatarUrl: true,
            jlptLevel: true,
            plan: true,
            proExpiresAt: true,
            streakDays: true,
            role: true,
            createdAt: true,
          },
        }),
        this.prisma.userProgress.groupBy({
          by: ['userId'],
          where: { status: ProgressStatus.COMPLETED },
          _count: { id: true },
        }),
        this.prisma.srsCard.groupBy({
          by: ['userId'],
          where: { reps: { gt: 0 } },
          _count: { id: true },
        }),
        this.prisma.userPracticeAttempt.groupBy({
          by: ['userId'],
          where: { passed: true },
          _count: { id: true },
        }),
        this.prisma.testAttempt.groupBy({
          by: ['userId'],
          where: { score: { gte: 60 } },
          _count: { id: true },
        }),
        typeof this.prisma.testAttempt?.groupBy === 'function'
          ? (this.prisma.testAttempt
              .groupBy({
                by: ['userId'],
                _avg: { score: true },
              })
              .catch(() => []) as Promise<
              { userId: string; _avg?: { score?: number | null } }[]
            >)
          : Promise.resolve<
              { userId: string; _avg?: { score?: number | null } }[]
            >([]),
      ]);

      const completedMap = new Map(
        progressGroups.map((g) => [g.userId, g._count.id]),
      );
      const srsMap = new Map(srsGroups.map((g) => [g.userId, g._count.id]));
      const practiceMap = new Map(
        practiceGroups.map((g) => [g.userId, g._count.id]),
      );
      const quizMap = new Map(quizGroups.map((g) => [g.userId, g._count.id]));
      const avgAccMap = new Map<string, number>(
        accuracyAttempts.map((g): [string, number] => [
          g.userId,
          Math.round(Number(g._avg?.score ?? 0)),
        ]),
      );

      const rankTiers = [
        { min: 0, title: 'Tân binh Sakura' },
        { min: 400, title: 'Học giả Haru' },
        { min: 1200, title: 'Tinh anh Nhật ngữ' },
        { min: 3000, title: 'Kiếm sĩ Kana' },
        { min: 6500, title: 'Sư phụ Washi' },
        { min: 12000, title: 'Đại sư Haru' },
      ];

      const now = Date.now();
      const raw = users.map((u) => {
        const completedLessons = completedMap.get(u.id) ?? 0;
        const learnedVocab = srsMap.get(u.id) ?? 0;
        const passedPractice = practiceMap.get(u.id) ?? 0;
        const passedQuizzes = quizMap.get(u.id) ?? 0;
        const accuracyPct = avgAccMap.get(u.id) ?? 0;
        const xp =
          completedLessons * 120 +
          learnedVocab * 15 +
          passedPractice * 40 +
          passedQuizzes * 80 +
          u.streakDays * 25;

        const streakMilestoneBonus =
          u.streakDays >= 30 ? 250 : u.streakDays >= 7 ? 100 : 0;
        const masteryScore = xp + streakMilestoneBonus + accuracyPct * 2;
        const rankTitle =
          [...rankTiers].reverse().find((t) => masteryScore >= t.min)?.title ??
          'Tân binh Sakura';

        const isPro =
          u.role === 'ADMIN' ||
          (u.plan === 'PRO' &&
            (!u.proExpiresAt || u.proExpiresAt.getTime() > now));

        return {
          id: u.id,
          displayName: maskDisplayName(u.name, u.email),
          avatarUrl: u.avatarUrl ?? null,
          jlptLevel: u.jlptLevel,
          isPro,
          streakDays: u.streakDays,
          completedLessons,
          learnedVocab,
          xp,
          masteryScore,
          rankTitle,
          accuracyPct,
          gamesPassed: passedPractice,
          createdAtMs: u.createdAt.getTime(),
        };
      });

      raw.sort(
        (a, b) =>
          b.masteryScore - a.masteryScore ||
          b.xp - a.xp ||
          b.streakDays - a.streakDays ||
          b.completedLessons - a.completedLessons ||
          a.createdAtMs - b.createdAtMs,
      );

      return raw.map((item, idx) => ({
        rank: idx + 1,
        id: item.id,
        displayName: item.displayName,
        avatarUrl: item.avatarUrl,
        jlptLevel: item.jlptLevel,
        isPro: item.isPro,
        streakDays: item.streakDays,
        completedLessons: item.completedLessons,
        learnedVocab: item.learnedVocab,
        xp: item.xp,
        masteryScore: item.masteryScore,
        rankTitle: item.rankTitle,
        accuracyPct: item.accuracyPct,
        gamesPassed: item.gamesPassed,
      }));
    };

    const ranked = this.cache
      ? await this.cache.getOrSet(
          cacheKey,
          computeRanked,
          LEADERBOARD_CACHE_TTL_MS,
        )
      : await computeRanked();

    const blockedSet = new Set<string>();
    if (
      params.currentUserId &&
      typeof this.prisma.userBlock?.findMany === 'function'
    ) {
      const blocks = await this.prisma.userBlock
        .findMany({
          where: { blockerId: params.currentUserId },
          select: { blockedId: true },
        })
        .catch(() => [] as { blockedId: string }[]);
      for (const b of blocks) {
        blockedSet.add(b.blockedId);
      }
    }

    const visibleRanked =
      blockedSet.size > 0
        ? ranked.filter((entry) => !blockedSet.has(entry.id))
        : ranked;

    const withMe = visibleRanked.map((entry, idx) => ({
      ...entry,
      rank: idx + 1,
      isMe: Boolean(params.currentUserId && entry.id === params.currentUserId),
    }));

    const myRank = params.currentUserId
      ? (withMe.find((e) => e.isMe) ?? null)
      : null;

    return {
      levelFilter,
      totalUsers: withMe.length,
      entries: withMe.slice(0, 30),
      myRank,
      formulaVi:
        'Mastery XP = Bài học × 120 + SRS × 15 + Mini-game/Thực hành × 40 + Kiểm tra × 80 + Chuỗi × 25 + Thưởng chính xác & mốc 7/30 ngày',
    };
  }

  async recordPracticeActivity(
    userId: string,
    payload: {
      type: string;
      level: JlptLevel;
      targetId: string;
      score: number;
      passed: boolean;
      avgResponseMs?: number;
      weakItems?: string[];
      strongItems?: string[];
      difficulty?: 'easy' | 'medium' | 'hard';
    },
  ) {
    const now = new Date();
    const nowMs = now.getTime();
    const dedupKey = `${userId}:${payload.type}:${payload.targetId}`;

    const cached = this.practiceDedup.get(dedupKey);
    if (cached && cached.expiresAt > nowMs) {
      return { ok: true, id: cached.id, deduplicated: true };
    }

    if (typeof this.prisma.userPracticeAttempt?.findFirst === 'function') {
      const recentCutoff = new Date(nowMs - 15_000);
      const recent = await this.prisma.userPracticeAttempt
        .findFirst({
          where: {
            userId,
            type: payload.type,
            targetId: payload.targetId,
            createdAt: { gte: recentCutoff },
          },
          orderBy: { createdAt: 'desc' },
          select: { id: true, score: true, passed: true },
        })
        .catch(() => null);
      if (recent) {
        this.practiceDedup.set(dedupKey, {
          id: recent.id,
          score: recent.score,
          passed: recent.passed,
          expiresAt: nowMs + 15_000,
        });
        return { ok: true, id: recent.id, deduplicated: true };
      }
    }

    const record = await this.prisma.userPracticeAttempt.create({
      data: {
        userId,
        type: payload.type,
        targetId: payload.targetId,
        score: payload.score,
        passed: payload.passed,
        meta: {
          level: payload.level,
          difficulty: payload.difficulty ?? 'easy',
          avgResponseMs: payload.avgResponseMs ?? null,
          weakItems: payload.weakItems ?? [],
          strongItems: payload.strongItems ?? [],
        },
      },
      select: { id: true, score: true, passed: true },
    });

    if (this.practiceDedup.size > 5_000) {
      for (const [k, v] of this.practiceDedup) {
        if (v.expiresAt <= nowMs) this.practiceDedup.delete(k);
      }
    }
    this.practiceDedup.set(dedupKey, {
      id: record.id,
      score: record.score,
      passed: record.passed,
      expiresAt: nowMs + 15_000,
    });

    await touchUserStudyStreak(this.prisma, userId, now);
    await Promise.all([
      this.cache?.invalidatePrefixAsync(`progress:summary:${userId}`),
      this.cache?.invalidatePrefixAsync('progress:leaderboard:'),
      this.cache?.invalidatePrefixAsync(`ai:userctx:${userId}`),
      this.cache?.invalidatePrefixAsync(`ai:cognitive:${userId}`),
    ]);

    return { ok: true, id: record.id };
  }
}
