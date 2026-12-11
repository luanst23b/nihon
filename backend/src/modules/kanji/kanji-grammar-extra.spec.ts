import { JlptLevel } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { GrammarService } from '../grammar/grammar.service';
import { getRadicalForKanji } from './kanji-radicals';
import { KanjiService } from './kanji.service';

interface CapturedFindManyArgs {
  where?: {
    level?: JlptLevel;
    lessonId?: string | null;
  };
  orderBy?: unknown;
}

describe('Đợt 1B Grammar & Kanji extensions', () => {
  it('supports STANDALONE grammar filtering and interleaved practice drills', async () => {
    const cache = new CacheService();
    let capturedGrammarArgs: CapturedFindManyArgs | undefined;
    const grammarFindMany = jest.fn((args: CapturedFindManyArgs) => {
      capturedGrammarArgs = args;
      return Promise.resolve([]);
    });
    const grammarCount = jest.fn().mockResolvedValue(0);
    const exerciseFindMany = jest
      .fn()
      .mockResolvedValueOnce([{ id: 'ex-lesson-1', type: 'CHOICE' }])
      .mockResolvedValueOnce([{ id: 'ex-standalone-1', type: 'FILL_BLANK' }]);
    const exerciseCount = jest.fn().mockResolvedValue(0);

    const mockPrisma = {
      grammar: { findMany: grammarFindMany, count: grammarCount },
      grammarExercise: { findMany: exerciseFindMany, count: exerciseCount },
    } as unknown as PrismaService;

    const svc = new GrammarService(mockPrisma, cache);
    await svc.findAll({
      level: JlptLevel.N2,
      lessonOrder: 'STANDALONE',
      hasPro: true,
    });

    expect(capturedGrammarArgs?.where?.level).toBe(JlptLevel.N2);
    expect(capturedGrammarArgs?.where?.lessonId).toBeNull();
    expect(capturedGrammarArgs?.orderBy).toEqual([
      { level: 'asc' },
      { difficulty: 'asc' },
      { orderIndex: 'asc' },
      { id: 'asc' },
    ]);

    await svc.findAll({
      level: JlptLevel.N5,
      lessonOrder: '1',
      hasPro: true,
    });
    expect(capturedGrammarArgs?.orderBy).toEqual([
      { orderIndex: 'asc' },
      { difficulty: 'asc' },
      { id: 'asc' },
    ]);

    const drills = await svc.getPracticeDrills(JlptLevel.N2, 'PRO');
    expect(drills.exercises.map((item) => item.id)).toEqual([
      'ex-lesson-1',
      'ex-standalone-1',
    ]);
  });

  it('resolves Kangxi radicals and parses synthetic vocabulary examples for N2-N1 Kanji', async () => {
    expect(getRadicalForKanji('刀').id).toBe('katana');
    expect(getRadicalForKanji('脅').id).toBe('tsuki');
    expect(getRadicalForKanji('曖').id).toBe('nichi');

    const cache = new CacheService();
    const kanjiFindMany = jest.fn().mockResolvedValue([
      {
        id: 'k-extra-1',
        char: '刀',
        onyomi: 'トウ',
        kunyomi: 'かたな',
        sinoVi: 'ĐAO',
        meaningVi: 'Con dao, cái đao',
        strokeCount: 2,
        strokesSvg: ['M1,1', 'M2,2'],
        mnemonicVi:
          'Bộ ĐAO (刀 · 2 nét) — Con dao, cái đao. Từ ghép: 刀剣 (とうけん — Đao kiếm, gươm kiếm) | 日本刀 (にほんとう — Kiếm Nhật)',
        level: JlptLevel.N1,
        vocabulary: [],
      },
    ]);
    const kanjiCount = jest.fn().mockResolvedValue(1);

    const mockPrisma = {
      kanji: { findMany: kanjiFindMany, count: kanjiCount },
    } as unknown as PrismaService;

    const svc = new KanjiService(mockPrisma, cache);
    const res = await svc.findAll({ level: JlptLevel.N1 });

    expect(res.data[0].radical.id).toBe('katana');
    expect(res.data[0].vocabulary).toEqual([
      {
        id: 'ex-k-extra-1-0',
        word: '刀剣',
        reading: 'とうけん',
        meaningVi: 'Đao kiếm, gươm kiếm',
      },
      {
        id: 'ex-k-extra-1-1',
        word: '日本刀',
        reading: 'にほんとう',
        meaningVi: 'Kiếm Nhật',
      },
    ]);
  });

  it('allocates Kanji strictly by each lesson JLPT level (keeping Bài 01-10 pure Kana and never mixing N5 into N1)', async () => {
    const cache = new CacheService();
    const lessonsData = [
      {
        id: 'l-01',
        order: 1,
        title: 'Bài 01',
        slug: 'bai-01',
        course: { level: JlptLevel.N5 },
        vocabulary: [{ kanji: [{ id: 'k-n5-ichi' }] }],
      },
      {
        id: 'l-11',
        order: 11,
        title: 'Bài 11',
        slug: 'bai-11',
        course: { level: JlptLevel.N5 },
        vocabulary: [{ kanji: [{ id: 'k-n5-ichi' }] }],
      },
      {
        id: 'l-71',
        order: 71,
        title: 'Bài 71',
        slug: 'bai-71',
        course: { level: JlptLevel.N1 },
        vocabulary: [{ kanji: [{ id: 'k-n5-ichi' }, { id: 'k-n1-tetsu' }] }],
      },
    ];
    const kanjisData = [
      { id: 'k-n5-ichi', char: '一', level: JlptLevel.N5, strokeCount: 1 },
      { id: 'k-n1-tetsu', char: '徹', level: JlptLevel.N1, strokeCount: 15 },
    ];

    const kanjiFindMany = jest.fn(
      (args?: { where?: { id?: { in?: string[] } } }) => {
        const ids = args?.where?.id?.in;
        if (!ids) {
          return Promise.resolve(kanjisData);
        }
        return Promise.resolve(
          kanjisData
            .filter((k) => ids.includes(k.id))
            .map((k) => ({
              ...k,
              onyomi: '',
              kunyomi: '',
              sinoVi: '',
              meaningVi: '',
              strokesSvg: [],
              mnemonicVi: null,
              vocabulary: [],
            })),
        );
      },
    );

    const mockPrisma = {
      lesson: { findMany: jest.fn().mockResolvedValue(lessonsData) },
      kanji: {
        findMany: kanjiFindMany,
        count: jest.fn().mockResolvedValue(1),
      },
    } as unknown as PrismaService;

    const svc = new KanjiService(mockPrisma, cache);
    const n1Filters = await svc.getFilterMetadata(JlptLevel.N1);
    expect(n1Filters.data.lessons).toEqual([
      expect.objectContaining({ id: 'l-71', order: 71, kanjiCount: 1 }),
    ]);

    const bai71 = await svc.findAll({ lessonId: 'l-71' });
    expect(bai71.data.map((k) => k.char)).toEqual(['徹']);

    const bai01 = await svc.findAll({ lessonId: 'l-01' });
    expect(bai01.data).toEqual([]);
  });
});
