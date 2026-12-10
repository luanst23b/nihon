import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { JlptLevel } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { SrsService } from '../srs/srs.service';
import { VocabularyService } from './vocabulary.service';

interface CapturedVocabFindManyArgs {
  where?: {
    level?: JlptLevel;
    lessonId?: string | null;
  };
  take?: number;
}

describe('Đợt 1C Extended JLPT Vocabulary & Level SRS Enroll', () => {
  const originalProBilling = process.env.ENABLE_PRO_BILLING;

  afterEach(() => {
    process.env.ENABLE_PRO_BILLING = originalProBilling;
  });

  it('filters STANDALONE vocabulary (lessonId: null) and keeps N5-N4 free when Pro billing is enabled', async () => {
    process.env.ENABLE_PRO_BILLING = 'true';
    const cache = new CacheService();
    let capturedArgs: CapturedVocabFindManyArgs | undefined;

    const findMany = jest.fn((args: CapturedVocabFindManyArgs) => {
      capturedArgs = args;
      return Promise.resolve([
        {
          id: 'vocab-jlpt-n5-1',
          word: '会う',
          reading: 'あう',
          meaningVi: 'Gặp',
          exampleJp: '誰に会ったの？',
          exampleVi: 'Bạn đã gặp ai vậy?',
          level: JlptLevel.N5,
          lessonId: null,
          lesson: null,
          kanji: [],
        },
      ]);
    });
    const count = jest.fn().mockResolvedValue(1);
    const mockPrisma = {
      vocabulary: { findMany, count },
    } as unknown as PrismaService;

    const svc = new VocabularyService(mockPrisma, cache);
    const res = await svc.findAll({
      level: JlptLevel.N5,
      lessonOrder: 'STANDALONE',
      hasPro: false,
    });

    expect(capturedArgs?.where?.level).toBe(JlptLevel.N5);
    expect(capturedArgs?.where?.lessonId).toBeNull();
    expect(res.meta.locked).toBe(false);
    expect(res.data[0].locked).toBe(false);
    expect(res.data[0].exampleJp).toBe('誰に会ったの？');
  });

  it('locks N3-N1 STANDALONE preview to 4 items without Pro and unlocks with Pro', async () => {
    process.env.ENABLE_PRO_BILLING = 'true';
    const cache = new CacheService();
    const sampleN3Items = Array.from({ length: 6 }, (_, i) => ({
      id: `vocab-jlpt-n3-${i}`,
      word: `単語${i}`,
      reading: `たんご${i}`,
      meaningVi: `Từ ${i}`,
      exampleJp: `例文${i}`,
      exampleVi: `Ví dụ ${i}`,
      level: JlptLevel.N3,
      lessonId: null,
      lesson: null,
      kanji: [],
    }));

    const mockPrisma = {
      vocabulary: {
        findMany: jest.fn().mockResolvedValue(sampleN3Items),
        count: jest.fn().mockResolvedValue(6),
      },
    } as unknown as PrismaService;

    const svc = new VocabularyService(mockPrisma, cache);

    const lockedRes = await svc.findAll({
      level: JlptLevel.N3,
      lessonOrder: 'STANDALONE',
      hasPro: false,
    });
    expect(lockedRes.meta.locked).toBe(true);
    expect(lockedRes.data).toHaveLength(4);
    expect(lockedRes.data[0].locked).toBe(true);
    expect(lockedRes.data[0].exampleJp).toBeNull();
    expect(lockedRes.data[0].exampleVi).toBeNull();

    const proRes = await svc.findAll({
      level: JlptLevel.N3,
      lessonOrder: 'STANDALONE',
      hasPro: true,
    });
    expect(proRes.meta.locked).toBe(false);
    expect(proRes.data).toHaveLength(6);
    expect(proRes.data[0].locked).toBe(false);
    expect(proRes.data[0].exampleJp).toBe('例文0');
  });

  it('enrolls extended level vocabulary into FSRS with 30-item cap and N3-N1 Pro gating', async () => {
    process.env.ENABLE_PRO_BILLING = 'true';
    const cache = new CacheService();
    const invalidateSpy = jest.spyOn(cache, 'invalidatePrefixAsync');

    let capturedSrsFindArgs: CapturedVocabFindManyArgs | undefined;
    const findMany = jest.fn((args: CapturedVocabFindManyArgs) => {
      capturedSrsFindArgs = args;
      return Promise.resolve([{ id: 'v1' }, { id: 'v2' }]);
    });
    const count = jest.fn().mockResolvedValue(100);
    const createMany = jest.fn().mockResolvedValue({ count: 2 });

    const mockPrisma = {
      vocabulary: { findMany, count },
      srsCard: { createMany },
    } as unknown as PrismaService;

    const srsSvc = new SrsService(mockPrisma, cache);

    await expect(
      srsSvc.enrollLevelVocabulary('user-1', 'INVALID'),
    ).rejects.toThrow(BadRequestException);

    await expect(
      srsSvc.enrollLevelVocabulary('user-1', 'N3', { hasPro: false }),
    ).rejects.toThrow(ForbiddenException);

    const okFree = await srsSvc.enrollLevelVocabulary('user-1', 'n5', {
      hasPro: false,
      limit: 999,
    });

    expect(capturedSrsFindArgs?.take).toBe(30);
    expect(capturedSrsFindArgs?.where?.level).toBe(JlptLevel.N5);
    expect(capturedSrsFindArgs?.where?.lessonId).toBeNull();
    expect(createMany).toHaveBeenCalledWith(
      expect.objectContaining({
        skipDuplicates: true,
      }),
    );
    expect(invalidateSpy).toHaveBeenCalledWith('progress:summary:user-1');
    expect(okFree).toEqual({
      enrolled: 2,
      level: JlptLevel.N5,
      remaining: 98,
    });
  });
});
