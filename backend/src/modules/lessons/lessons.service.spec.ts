import { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { LessonsService } from './lessons.service';

describe('LessonsService Free vs Pro Lesson Gating', () => {
  const originalBillingFlag = process.env.ENABLE_PRO_BILLING;

  afterEach(() => {
    if (originalBillingFlag === undefined) {
      delete process.env.ENABLE_PRO_BILLING;
    } else {
      process.env.ENABLE_PRO_BILLING = originalBillingFlag;
    }
  });

  function makeLessonFixture(order: number, isPro: boolean) {
    return {
      id: `lesson-${order}`,
      courseId: 'course-n5',
      slug: `n5-bai-0${order}`,
      title: `Bài 0${order}`,
      summary: 'Tóm tắt bài học',
      order,
      isPro,
      content: {
        objectives: ['Mục tiêu 1'],
        dialogue: [{ line: 'Line 1' }, { line: 'Line 2' }, { line: 'Line 3' }],
      },
      course: { id: 'course-n5', level: 'N5', title: 'Sơ cấp N5' },
      vocabulary: [
        { id: 'v1', word: 'a', kanji: [] },
        { id: 'v2', word: 'b', kanji: [] },
        { id: 'v3', word: 'c', kanji: [] },
      ],
      grammar: [
        {
          id: 'g1',
          pattern: '〜は〜です',
          exercises: [{ id: 'e1' }],
          _count: { exercises: 1 },
        },
      ],
      tests: [],
      comments: [],
    };
  }

  it('keeps lessons 01-03 unlocked for FREE users and locks lessons >= 04 with preview only', async () => {
    delete process.env.ENABLE_PRO_BILLING;

    const lesson3 = makeLessonFixture(3, false);
    const lesson4 = makeLessonFixture(4, true);

    const findUnique = jest
      .fn()
      .mockImplementation(({ where }: { where: { slug: string } }) =>
        Promise.resolve(where.slug === 'n5-bai-03' ? lesson3 : lesson4),
      );
    const findMany = jest.fn().mockResolvedValue([]);
    const mockPrisma = {
      lesson: { findUnique, findMany },
      userProgress: { findUnique: jest.fn().mockResolvedValue(null) },
    } as unknown as PrismaService;

    const svc = new LessonsService(mockPrisma, new CacheService());

    const free3 = await svc.getLessonBySlug('n5-bai-03', undefined, 'FREE');
    expect(free3.locked).toBe(false);
    expect(free3.isLocked).toBe(false);
    expect(free3.vocabulary).toHaveLength(3);
    expect(free3.grammar).toHaveLength(1);

    const free4 = await svc.getLessonBySlug('n5-bai-04', undefined, 'FREE');
    expect(free4.locked).toBe(true);
    expect(free4.isLocked).toBe(true);
    expect((free4.content as { dialogue?: unknown[] }).dialogue).toEqual([]);
    expect(free4.vocabulary).toHaveLength(2);
    expect(free4.grammar).toEqual([]);

    const pro4 = await svc.getLessonBySlug('n5-bai-04', 'user-pro', 'PRO');
    expect(pro4.locked).toBe(false);
    expect(pro4.isLocked).toBe(false);
    expect((pro4.content as { dialogue?: unknown[] }).dialogue).toHaveLength(3);
    expect(pro4.vocabulary).toHaveLength(3);
    expect(pro4.grammar).toHaveLength(1);
  });
});
