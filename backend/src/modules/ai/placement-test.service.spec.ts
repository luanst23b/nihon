import { JlptLevel } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { PlacementTestService } from './placement-test.service';

describe('PlacementTestService', () => {
  const originalKey = process.env.GEMINI_API_KEY;

  afterEach(() => {
    process.env.GEMINI_API_KEY = originalKey;
  });

  function makeMockPrisma() {
    const updateUser = jest.fn().mockResolvedValue({
      id: 'u-1',
      jlptLevel: JlptLevel.N4,
    });
    const findFirstAttempt = jest.fn().mockResolvedValue(null);
    const createAttempt = jest.fn().mockResolvedValue({ id: 'pa-1' });
    const updateAttempt = jest.fn().mockResolvedValue({ id: 'pa-1' });
    const findLessons = jest.fn().mockResolvedValue([
      {
        slug: 'n4-bai-26',
        title: 'Bài 26: Lời khuyên',
        order: 26,
        summary: 'Mẫu 〜んです',
        isPro: true,
      },
    ]);

    const prisma = {
      user: {
        findUnique: jest
          .fn()
          .mockResolvedValue({ jlptLevel: JlptLevel.N5, name: 'Test' }),
        update: updateUser,
      },
      userPracticeAttempt: {
        findFirst: findFirstAttempt,
        create: createAttempt,
        update: updateAttempt,
      },
      userProgress: { count: jest.fn().mockResolvedValue(0) },
      lesson: { findMany: findLessons },
    } as unknown as PrismaService;

    return { prisma, updateUser, createAttempt, findFirstAttempt };
  }

  it('flags brand-new users with needsPlacementPrompt=true and stops after dismiss', async () => {
    const { prisma, findFirstAttempt, createAttempt } = makeMockPrisma();
    const svc = new PlacementTestService(prisma, new CacheService());

    const before = await svc.getStatus('u-1');
    expect(before.needsPlacementPrompt).toBe(true);
    expect(before.completed).toBe(false);

    await svc.dismissPrompt('u-1');
    expect(createAttempt).toHaveBeenCalledTimes(1);

    findFirstAttempt
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ id: 'dis-1' });
    const after = await svc.getStatus('u-1');
    expect(after.needsPlacementPrompt).toBe(false);
    expect(after.dismissed).toBe(true);
  });

  it('provides 25 multi-skill MCQs and keeps N5 Japanese prompts/options free of difficult Kanji', () => {
    const { prisma } = makeMockPrisma();
    const svc = new PlacementTestService(prisma, new CacheService());
    const data = svc.getQuestions();

    expect(data.mcqItems).toHaveLength(25);
    expect(
      data.mcqItems.filter((q) => q.skill === 'grammar_vocab'),
    ).toHaveLength(13);
    expect(data.mcqItems.filter((q) => q.skill === 'reading')).toHaveLength(6);
    expect(data.mcqItems.filter((q) => q.skill === 'listening')).toHaveLength(
      6,
    );

    const n5Items = data.mcqItems.filter((q) => q.tier === 'N5');
    for (const q of n5Items) {
      if (q.promptJp) expect(q.promptJp).not.toMatch(/[\u4e00-\u9faf]/);
      if (q.passageJp) expect(q.passageJp).not.toMatch(/[\u4e00-\u9faf]/);
    }
  });

  it('places beginner answers into N5 and strong N4/N3 answers into N4+ while syncing user.jlptLevel', async () => {
    delete process.env.GEMINI_API_KEY;
    const { prisma, updateUser, createAttempt } = makeMockPrisma();
    const cache = new CacheService();
    const invalidateSpy = jest.spyOn(cache, 'invalidatePrefix');
    const svc = new PlacementTestService(prisma, cache);

    // Trả lời đúng các câu N5 và N4 (sai N3/N2/N1) -> Xếp vào N4
    const reportN4 = await svc.submitAssessment('u-1', {
      answers: {
        'gv-n5-1': 1,
        'gv-n5-2': 0,
        'gv-n5-3': 0,
        'gv-n5-4': 2,
        'gv-n4-1': 2,
        'gv-n4-2': 1,
        'gv-n4-3': 2,
        'rd-n5-1': 2,
        'rd-n5-2': 1,
        'rd-n4-1': 1,
        'rd-n4-2': 1,
        'ls-n5-1': 1,
        'ls-n5-2': 2,
        'ls-n4-1': 2,
        'ls-n4-2': 1,
      },
      writtenText: '先月、京都へ行ってみました。とても静かでした。',
      spokenText: '毎日日本語を勉強しています。来年N3を取りたいです。',
    });

    expect(reportN4.detectedLevel).toBe(JlptLevel.N4);
    expect(reportN4.skillScores.listening).toBeGreaterThanOrEqual(45);
    expect(reportN4.recommendedLessons).toHaveLength(1);
    expect(updateUser).toHaveBeenCalledWith({
      where: { id: 'u-1' },
      data: { jlptLevel: JlptLevel.N4 },
    });
    expect(createAttempt).toHaveBeenCalledTimes(1);
    expect(invalidateSpy).toHaveBeenCalledWith('progress:summary:u-1');
  });

  it('prevents lucky N1/N2 guesses from inflating beginner level (IRT 3PL guessing robustness)', async () => {
    delete process.env.GEMINI_API_KEY;
    const { prisma } = makeMockPrisma();
    const svc = new PlacementTestService(prisma, new CacheService());

    // Misses almost all N5/N4/N3, hits both N1 items by lucky guessing
    const reportLucky = await svc.submitAssessment('u-lucky', {
      answers: {
        'gv-n5-1': 1,
        'gv-n1-1': 1,
        'gv-n1-2': 0,
      },
      writtenText: '日本語日本語日本語日本語日本語日本語日本語',
      spokenText: '',
    });

    expect(reportLucky.detectedLevel).toBe(JlptLevel.N5);
    // Repeated Kanji spam should be penalized rather than scoring near 100
    expect(reportLucky.skillScores.speakingWriting).toBeLessThan(40);
  });

  it('places strong N5+N4+N3 learners into N3 via Bayesian IRT EAP', async () => {
    delete process.env.GEMINI_API_KEY;
    const { prisma } = makeMockPrisma();
    const svc = new PlacementTestService(prisma, new CacheService());

    const reportN3 = await svc.submitAssessment('u-n3', {
      answers: {
        'gv-n5-1': 1,
        'gv-n5-2': 0,
        'gv-n5-3': 0,
        'gv-n5-4': 2,
        'gv-n4-1': 2,
        'gv-n4-2': 1,
        'gv-n4-3': 2,
        'gv-n3-1': 1,
        'gv-n3-2': 3,
        'rd-n5-1': 2,
        'rd-n5-2': 1,
        'rd-n4-1': 1,
        'rd-n4-2': 1,
        'rd-n3-1': 2,
        'ls-n5-1': 1,
        'ls-n5-2': 2,
        'ls-n4-1': 2,
        'ls-n4-2': 1,
        'ls-n3-1': 1,
      },
      writtenText:
        '先生に丁寧に教えていただいたおかげで、日本語が話せるようになりました。',
      spokenText: '毎日ニュースを聞きながら、表現を増やすようにしています。',
    });

    expect(reportN3.detectedLevel).toBe(JlptLevel.N3);
    expect(reportN3.skillScores.speakingWriting).toBeGreaterThanOrEqual(55);
  });
});
