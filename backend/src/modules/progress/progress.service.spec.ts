import { ForbiddenException } from '@nestjs/common';
import { JlptLevel, ProgressStatus } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { ProgressService } from './progress.service';

describe('ProgressService Personalized Daily Study Plan', () => {
  it('summarizes yesterday study activity and builds direct deep links for today tasks', async () => {
    // Fixed now: 2026-12-08 10:00 VN (03:00 UTC); yesterday VN = 2026-12-07
    const fixedNow = new Date('2026-12-08T03:00:00.000Z');
    const yesterday = new Date('2026-12-07T08:00:00.000Z');
    const today = new Date('2026-12-08T01:30:00.000Z');

    const mockPrisma = {
      user: {
        findUnique: jest.fn(() =>
          Promise.resolve({
            name: 'Luân',
            jlptLevel: JlptLevel.N4,
            streakDays: 6,
          }),
        ),
      },
      userProgress: {
        findMany: jest.fn(() =>
          Promise.resolve([
            {
              lessonId: 'l-26',
              status: ProgressStatus.COMPLETED,
              completedAt: yesterday,
              updatedAt: yesterday,
              lesson: {
                id: 'l-26',
                slug: 'bai-26-n4',
                title: 'Bài 26: 〜んです',
                order: 26,
                course: { level: JlptLevel.N4 },
              },
            },
          ]),
        ),
      },
      srsCard: {
        findMany: jest
          .fn()
          .mockResolvedValueOnce([
            { lastReviewedAt: yesterday, lapses: 0 },
            { lastReviewedAt: yesterday, lapses: 1 },
          ])
          .mockResolvedValueOnce([
            {
              lapses: 2,
              difficulty: 7.4,
              vocabulary: { word: '準備', meaningVi: 'chuẩn bị' },
            },
            {
              lapses: 0,
              difficulty: 5.0,
              vocabulary: { word: '確認', meaningVi: 'xác nhận' },
            },
          ]),
      },
      testAttempt: {
        findMany: jest.fn(() =>
          Promise.resolve([
            {
              testId: 't-26',
              score: 70,
              correctCount: 7,
              totalQuestions: 10,
              finishedAt: yesterday,
              test: {
                id: 't-26',
                title: 'Kiểm tra Bài 26',
                level: JlptLevel.N4,
                lessonId: 'l-26',
                lesson: { slug: 'bai-26-n4', order: 26 },
              },
            },
          ]),
        ),
      },
      lesson: {
        findMany: jest.fn(() =>
          Promise.resolve([
            {
              id: 'l-26',
              slug: 'bai-26-n4',
              title: 'Bài 26: 〜んです',
              order: 26,
              course: { level: JlptLevel.N4 },
              _count: { vocabulary: 24, grammar: 5 },
              tests: [{ id: 't-26', title: 'Kiểm tra Bài 26' }],
            },
            {
              id: 'l-27',
              slug: 'bai-27-n4',
              title: 'Bài 27: Thể khả năng',
              order: 27,
              course: { level: JlptLevel.N4 },
              _count: { vocabulary: 25, grammar: 5 },
              tests: [{ id: 't-27', title: 'Kiểm tra Bài 27' }],
            },
          ]),
        ),
      },
    } as unknown as PrismaService;

    const svc = new ProgressService(mockPrisma, new CacheService());
    const plan = await svc.computeDailyPlan('user-1', fixedNow);

    expect(plan.yesterdayRecap.hadActivity).toBe(true);
    expect(plan.yesterdayRecap.stats.lessonsCompleted).toBe(1);
    expect(plan.yesterdayRecap.stats.srsReviewed).toBe(2);
    expect(plan.yesterdayRecap.stats.quizzesTaken).toBe(1);
    expect(plan.yesterdayRecap.highlights[0].href).toBe('/lessons/bai-26-n4');

    expect(plan.todayTasks.some((t) => t.href === '/flashcard?mode=srs')).toBe(
      true,
    );
    expect(plan.todayTasks.some((t) => t.href === '/lessons/bai-27-n4')).toBe(
      true,
    );
    expect(
      plan.todayTasks.some(
        (t) => t.href === '/kanji?mode=lesson&lessonId=l-27',
      ),
    ).toBe(true);
    expect(plan.dailyTargetMinutes).toBe(120);
    expect(plan.plannedTotalMinutes).toBe(120);
    expect(plan.todayTasks).toHaveLength(6);
    expect(
      plan.todayTasks.reduce((sum, t) => sum + t.estimatedMinutes, 0),
    ).toBe(120);
    expect(plan.senseiAdviceVi).toContain('Luân');
    void today;
  });

  it('allocates a full 120-minute 6-block plan even with zero due SRS cards', async () => {
    const fixedNow = new Date('2026-12-08T03:00:00.000Z');
    const mockPrisma = {
      user: {
        findUnique: jest.fn(() =>
          Promise.resolve({
            name: 'An',
            jlptLevel: JlptLevel.N5,
            streakDays: 0,
          }),
        ),
      },
      userProgress: { findMany: jest.fn(() => Promise.resolve([])) },
      srsCard: {
        findMany: jest.fn().mockResolvedValueOnce([]).mockResolvedValueOnce([]),
      },
      testAttempt: { findMany: jest.fn(() => Promise.resolve([])) },
      lesson: {
        findMany: jest.fn(() =>
          Promise.resolve([
            {
              id: 'l-1',
              slug: 'bai-01-n5',
              title: 'Bài 01: Chào hỏi',
              order: 1,
              course: { level: JlptLevel.N5 },
              _count: { vocabulary: 30, grammar: 5 },
              tests: [{ id: 't-1', title: 'Kiểm tra cuối Bài 01' }],
            },
          ]),
        ),
      },
    } as unknown as PrismaService;

    const svc = new ProgressService(mockPrisma, new CacheService());
    const plan = await svc.computeDailyPlan('user-2', fixedNow);

    expect(plan.dailyTargetMinutes).toBe(120);
    expect(plan.plannedTotalMinutes).toBe(120);
    expect(plan.totalEstimatedMinutes).toBe(120);
    expect(plan.todayTasks).toHaveLength(6);
    expect(
      plan.todayTasks.reduce((sum, t) => sum + t.estimatedMinutes, 0),
    ).toBe(120);
    expect(
      plan.todayTasks.some(
        (t) => t.href === '/vocabulary' && t.estimatedMinutes === 20,
      ),
    ).toBe(true);
    expect(plan.todayTasks.some((t) => t.href.startsWith('/kanji'))).toBe(
      false,
    );
    expect(plan.yesterdayRecap.hadActivity).toBe(false);
    expect(plan.yesterdayRecap.summaryVi).toContain('120 phút');
  });

  it('caches daily-plan by userId + UTC+7 date and invalidates on markLessonStatus', async () => {
    const cache = new CacheService();
    const getOrSetSpy = jest.spyOn(cache, 'getOrSet');
    const invalidateSpy = jest.spyOn(cache, 'invalidatePrefixAsync');
    const userFindUnique = jest.fn().mockResolvedValue({
      name: 'Tester',
      jlptLevel: JlptLevel.N5,
      streakDays: 1,
    });

    const mockPrisma = {
      user: {
        findUnique: userFindUnique,
      },
      userProgress: {
        findMany: jest.fn().mockResolvedValue([]),
        upsert: jest.fn().mockResolvedValue({
          userId: 'user-cache',
          lessonId: 'l-1',
          status: ProgressStatus.COMPLETED,
        }),
      },
      srsCard: { findMany: jest.fn().mockResolvedValue([]) },
      testAttempt: { findMany: jest.fn().mockResolvedValue([]) },
      lesson: {
        findMany: jest.fn().mockResolvedValue([]),
        findUnique: jest.fn().mockResolvedValue({ id: 'l-1' }),
      },
    } as unknown as PrismaService;

    const svc = new ProgressService(mockPrisma, cache);
    await svc.getDailyPlan('user-cache');
    await svc.getDailyPlan('user-cache');

    expect(getOrSetSpy).toHaveBeenCalledTimes(2);
    const usedKey = getOrSetSpy.mock.calls[0]?.[0];
    const usedTtl = getOrSetSpy.mock.calls[0]?.[2];
    expect(usedKey).toMatch(
      /^progress:summary:user-cache:plan:\d{4}-\d{2}-\d{2}$/,
    );
    expect(usedTtl).toBe(180_000);
    expect(userFindUnique).toHaveBeenCalledTimes(1);

    await svc.markLessonStatus('user-cache', 'l-1', ProgressStatus.COMPLETED);
    expect(invalidateSpy).toHaveBeenCalledWith('progress:summary:user-cache');

    await svc.getDailyPlan('user-cache');
    // 1 call from initial getDailyPlan + 1 from touchUserStudyStreak inside markLessonStatus + 1 after cache invalidation
    expect(userFindUnique).toHaveBeenCalledTimes(3);
  });

  it('rejects FREE user attempting to complete a locked Pro lesson', async () => {
    const mockPrisma = {
      lesson: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'l-4',
          isPro: true,
          order: 4,
        }),
      },
      user: {
        findUnique: jest.fn().mockResolvedValue({
          role: 'STUDENT',
          plan: 'FREE',
          proExpiresAt: null,
        }),
      },
    } as unknown as PrismaService;

    const svc = new ProgressService(mockPrisma, new CacheService());
    await expect(
      svc.markLessonStatus('u-free', 'l-4', ProgressStatus.COMPLETED),
    ).rejects.toThrow(ForbiddenException);
  });

  it('computes leaderboard ranking with XP aggregation and privacy email masking', async () => {
    const mockPrisma = {
      user: {
        findMany: jest.fn().mockResolvedValue([
          {
            id: 'u-1',
            name: null,
            email: 'minhanh@example.com',
            jlptLevel: JlptLevel.N4,
            plan: 'FREE',
            proExpiresAt: null,
            streakDays: 2,
            role: 'STUDENT',
            createdAt: new Date('2026-01-01T00:00:00Z'),
          },
          {
            id: 'u-2',
            name: 'Luân Sensei',
            email: 'luan@example.com',
            jlptLevel: JlptLevel.N5,
            plan: 'PRO',
            proExpiresAt: null,
            streakDays: 10,
            role: 'STUDENT',
            createdAt: new Date('2026-01-02T00:00:00Z'),
          },
        ]),
      },
      userProgress: {
        groupBy: jest.fn().mockResolvedValue([
          { userId: 'u-2', _count: { id: 3 } },
          { userId: 'u-1', _count: { id: 1 } },
        ]),
      },
      srsCard: {
        groupBy: jest
          .fn()
          .mockResolvedValue([{ userId: 'u-2', _count: { id: 20 } }]),
      },
      userPracticeAttempt: {
        groupBy: jest.fn().mockResolvedValue([]),
      },
      testAttempt: {
        groupBy: jest
          .fn()
          .mockResolvedValue([{ userId: 'u-2', _count: { id: 2 } }]),
      },
    } as unknown as PrismaService;

    const svc = new ProgressService(mockPrisma, new CacheService());
    const board = await svc.getLeaderboard({ currentUserId: 'u-1' });

    expect(board.totalUsers).toBe(2);
    expect(board.entries[0]?.displayName).toBe('Luân Sensei');
    expect(board.entries[0]?.rank).toBe(1);
    expect(board.entries[0]?.xp).toBe(3 * 120 + 20 * 15 + 2 * 80 + 10 * 25);
    expect(board.entries[0]?.isPro).toBe(true);
    expect(board.entries[1]?.displayName).toBe('mi***');
    expect(board.entries[1]?.isMe).toBe(true);
    expect(board.myRank?.rank).toBe(2);
  });

  it('returns celebration badge & updates streak when marking lesson completed', async () => {
    const updateUser = jest.fn().mockResolvedValue({ id: 'u-celeb' });
    const mockPrisma = {
      lesson: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'l-1',
          title: 'Bài 01: Chào hỏi',
          isPro: false,
          order: 1,
        }),
      },
      userProgress: {
        findUnique: jest.fn().mockResolvedValue(null),
        upsert: jest.fn().mockResolvedValue({
          userId: 'u-celeb',
          lessonId: 'l-1',
          status: ProgressStatus.COMPLETED,
        }),
        count: jest.fn().mockResolvedValue(1),
      },
      user: {
        findUnique: jest.fn().mockResolvedValue({
          streakDays: 0,
          lastStudyDate: null,
        }),
        update: updateUser,
      },
    } as unknown as PrismaService;

    const svc = new ProgressService(mockPrisma, new CacheService());
    const result = await svc.markLessonStatus(
      'u-celeb',
      'l-1',
      ProgressStatus.COMPLETED,
    );

    expect(updateUser).toHaveBeenCalled();
    expect(result.celebration?.newlyCompleted).toBe(true);
    expect(result.celebration?.xpEarned).toBe(120);
    expect(result.celebration?.streakDays).toBe(1);
    expect(result.celebration?.badge.id).toBe('first-lesson');
  });

  it('unlocks N4 -> N1 milestone celebration badges cleanly through 80 lessons', async () => {
    const cases: Array<[number, string]> = [
      [50, 'n4-master'],
      [60, 'n3-master'],
      [70, 'n2-master'],
      [80, 'n1-grandmaster'],
    ];

    for (const [completedTotal, expectedBadgeId] of cases) {
      const mockPrisma = {
        lesson: {
          findUnique: jest.fn().mockResolvedValue({
            id: `l-${completedTotal}`,
            title: `Bài ${completedTotal}`,
            isPro: false,
            order: completedTotal,
          }),
        },
        userProgress: {
          findUnique: jest.fn().mockResolvedValue(null),
          upsert: jest.fn().mockResolvedValue({
            userId: 'u-master',
            lessonId: `l-${completedTotal}`,
            status: ProgressStatus.COMPLETED,
          }),
          count: jest.fn().mockResolvedValue(completedTotal),
        },
        user: {
          findUnique: jest.fn().mockResolvedValue({
            role: 'USER',
            plan: 'PRO',
            proExpiresAt: new Date('2099-01-01T00:00:00.000Z'),
            streakDays: 10,
            lastStudyDate: null,
          }),
          update: jest.fn().mockResolvedValue({ id: 'u-master' }),
        },
      } as unknown as PrismaService;

      const svc = new ProgressService(mockPrisma, new CacheService());
      const result = await svc.markLessonStatus(
        'u-master',
        `l-${completedTotal}`,
        ProgressStatus.COMPLETED,
      );

      expect(result.celebration?.badge.id).toBe(expectedBadgeId);
    }
  });

  it('records mini-game/checkpoint activity, updates streak, and populates aiInsights', async () => {
    const createAttempt = jest.fn().mockResolvedValue({
      id: 'att-game-1',
      score: 75,
      passed: true,
    });
    const invalidatePrefixAsync = jest.fn().mockResolvedValue(undefined);
    const mockPrisma = {
      userPracticeAttempt: {
        create: createAttempt,
        findMany: jest.fn().mockResolvedValue([
          {
            type: 'GAME_OMIKUJI',
            score: 75,
            passed: true,
            meta: { avgResponseMs: 3200, weakItems: ['桜', '電車'] },
          },
        ]),
      },
      user: {
        findUnique: jest.fn().mockResolvedValue({
          name: 'Hùng',
          jlptLevel: JlptLevel.N5,
          streakDays: 3,
          lastStudyDate: null,
        }),
        update: jest.fn().mockResolvedValue({ id: 'u-ai' }),
      },
      userProgress: { findMany: jest.fn().mockResolvedValue([]) },
      srsCard: { findMany: jest.fn().mockResolvedValue([]) },
      testAttempt: { findMany: jest.fn().mockResolvedValue([]) },
      lesson: { findMany: jest.fn().mockResolvedValue([]) },
    } as unknown as PrismaService;

    const svc = new ProgressService(mockPrisma, {
      invalidatePrefixAsync,
    } as unknown as CacheService);

    const rec = await svc.recordPracticeActivity('u-ai', {
      type: 'GAME_OMIKUJI',
      level: JlptLevel.N5,
      targetId: 'game:omikuji:N5',
      score: 75,
      passed: true,
      avgResponseMs: 3200,
      weakItems: ['桜', '電車'],
      difficulty: 'medium',
    });

    expect(rec).toEqual({ ok: true, id: 'att-game-1' });
    expect(createAttempt).toHaveBeenCalled();
    expect(invalidatePrefixAsync).toHaveBeenCalledWith('progress:summary:u-ai');

    const plan = await svc.computeDailyPlan('u-ai');
    expect(plan.aiInsights?.gamesPlayed).toBe(1);
    expect(plan.aiInsights?.accuracyPct).toBe(75);
    expect(plan.aiInsights?.weakTopics).toEqual(['桜', '電車']);
    expect(plan.aiInsights?.recommendedDifficulty).toBe('medium');
  });
});
