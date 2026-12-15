import { JlptLevel } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import type { RedisService } from '../../common/redis/redis.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { GrammarService } from '../grammar/grammar.service';
import { KanjiService } from '../kanji/kanji.service';
import { SearchService } from '../search/search.service';
import { SrsService } from '../srs/srs.service';
import { VocabularyService } from '../vocabulary/vocabulary.service';
import { LessonsService } from './lessons.service';

describe('Curriculum caching & pagination limits', () => {
  it('caps pagination limit at 100 across vocabulary, grammar, kanji, and srs', async () => {
    const cache = new CacheService();
    const vocabFindMany = jest.fn().mockResolvedValue([]);
    const vocabCount = jest.fn().mockResolvedValue(0);
    const grammarFindMany = jest.fn().mockResolvedValue([]);
    const grammarCount = jest.fn().mockResolvedValue(0);
    const kanjiFindMany = jest.fn().mockResolvedValue([]);
    const kanjiCount = jest.fn().mockResolvedValue(0);
    const srsFindMany = jest.fn().mockResolvedValue([]);
    const srsCount = jest.fn().mockResolvedValue(0);

    const mockPrisma = {
      vocabulary: { findMany: vocabFindMany, count: vocabCount },
      grammar: { findMany: grammarFindMany, count: grammarCount },
      kanji: { findMany: kanjiFindMany, count: kanjiCount },
      srsCard: { findMany: srsFindMany, count: srsCount },
    } as unknown as PrismaService;

    const vocabSvc = new VocabularyService(mockPrisma, cache);
    const grammarSvc = new GrammarService(mockPrisma, cache);
    const kanjiSvc = new KanjiService(mockPrisma, cache);
    const srsSvc = new SrsService(mockPrisma, cache);

    const vocabRes = await vocabSvc.findAll({ limit: '9999', hasPro: true });
    const grammarRes = await grammarSvc.findAll({ limit: '500', hasPro: true });
    const kanjiRes = await kanjiSvc.findAll({ limit: '999' });
    await srsSvc.getDueCards('u-1', 1000);

    expect(vocabFindMany).toHaveBeenCalledWith(
      expect.objectContaining({ take: 100 }),
    );
    expect(vocabRes.meta.limit).toBe(100);

    expect(grammarFindMany).toHaveBeenCalledWith(
      expect.objectContaining({ take: 100 }),
    );
    expect(grammarRes.meta.limit).toBe(100);

    expect(kanjiFindMany).toHaveBeenCalledWith(
      expect.objectContaining({ take: 100 }),
    );
    expect(kanjiRes.meta.limit).toBe(100);

    expect(srsFindMany).toHaveBeenCalledWith(
      expect.objectContaining({ take: 100 }),
    );
  });

  it('caches static curriculum with 30-60 min TTL and invalidates Redis + RAM on admin mutations', async () => {
    const store = new Map<string, string>();
    const delByPrefix = jest.fn((prefix: string) => {
      for (const k of store.keys()) {
        if (k.startsWith(prefix)) {
          store.delete(k);
        }
      }
      return Promise.resolve();
    });
    const mockRedis = {
      isConnected: jest.fn().mockReturnValue(true),
      get: jest.fn((k: string) => Promise.resolve(store.get(k) ?? null)),
      set: jest.fn((k: string, val: string) => {
        store.set(k, val);
        return Promise.resolve(true);
      }),
      del: jest.fn().mockResolvedValue(undefined),
      delByPrefix,
    } as unknown as RedisService;

    const cache = new CacheService(mockRedis);
    const getOrSetSpy = jest.spyOn(cache, 'getOrSet');
    const courseFindMany = jest.fn().mockResolvedValue([{ id: 'c1' }]);
    const lessonCreate = jest.fn().mockResolvedValue({ id: 'l1' });
    const vocabCreate = jest.fn().mockResolvedValue({ id: 'v1' });
    const searchVocabFindMany = jest.fn().mockResolvedValue([]);

    const mockPrisma = {
      course: { findMany: courseFindMany },
      lesson: { create: lessonCreate },
      vocabulary: {
        create: vocabCreate,
        findMany: searchVocabFindMany,
      },
      kanji: { findMany: jest.fn().mockResolvedValue([]) },
      grammar: { findMany: jest.fn().mockResolvedValue([]) },
    } as unknown as PrismaService;

    const lessonsSvc = new LessonsService(mockPrisma, cache);
    const vocabSvc = new VocabularyService(mockPrisma, cache);
    const searchSvc = new SearchService(mockPrisma, cache);

    await lessonsSvc.getCourses(JlptLevel.N5);
    await lessonsSvc.getCourses(JlptLevel.N5);
    expect(courseFindMany).toHaveBeenCalledTimes(1);
    expect(getOrSetSpy).toHaveBeenCalledWith(
      'courses:N5',
      expect.any(Function),
      3_600_000,
    );

    await searchSvc.search('さくら', 'vocab');
    await searchSvc.search('さくら', 'vocab');
    expect(searchVocabFindMany).toHaveBeenCalledTimes(1);

    await lessonsSvc.create({
      courseId: 'c1',
      slug: 'bai-99',
      title: 'Bai 99',
      summary: 'Summary',
      content: { objectives: [], dialogue: [] },
      order: 99,
      isPro: false,
    });
    expect(delByPrefix).toHaveBeenCalledWith('cache:courses:');
    expect(delByPrefix).toHaveBeenCalledWith('cache:lesson:');
    expect(delByPrefix).toHaveBeenCalledWith('cache:search:');

    await vocabSvc.create({
      word: '猫',
      reading: 'ねこ',
      meaningVi: 'con mèo',
      level: JlptLevel.N5,
    });
    expect(delByPrefix).toHaveBeenCalledWith('cache:vocab:');
  });

  it('redacts Pro vocabulary and grammar entries in SearchService for guests/free users', async () => {
    const cache = new CacheService();
    const mockPrisma = {
      vocabulary: {
        findMany: jest.fn().mockResolvedValue([
          {
            id: 'v-pro',
            word: '会社',
            reading: 'かいしゃ',
            meaningVi: 'Công ty',
            sinoVi: 'HỘI XÃ',
            exampleJp: '会社へ行きます。',
            exampleVi: 'Tôi đi đến công ty.',
            level: JlptLevel.N5,
            lessonId: 'l-4',
            lesson: {
              id: 'l-4',
              slug: 'n5-bai-04',
              title: 'Bài 04',
              order: 4,
              isPro: true,
            },
          },
        ]),
      },
      kanji: { findMany: jest.fn().mockResolvedValue([]) },
      grammar: {
        findMany: jest.fn().mockResolvedValue([
          {
            id: 'g-pro',
            pattern: '〜へいきます',
            meaningVi: 'Đi tới đâu',
            structure: 'Danh từ + へ + いきます',
            explanation: 'Giải thích đầy đủ bài 05',
            examples: [{ jp: '日本へ行きます', vi: 'Đi Nhật' }],
            level: JlptLevel.N5,
            isPro: true,
            lesson: {
              id: 'l-5',
              slug: 'n5-bai-05',
              title: 'Bài 05',
              order: 5,
              isPro: true,
            },
          },
        ]),
      },
      lesson: { findMany: jest.fn().mockResolvedValue([]) },
    } as unknown as PrismaService;

    const searchSvc = new SearchService(mockPrisma, cache);
    const guestRes = await searchSvc.search('会社', 'all', null);
    expect(guestRes.vocabulary[0].locked).toBe(true);
    expect(guestRes.vocabulary[0].exampleJp).toBeNull();
    expect(guestRes.vocabulary[0].meaningVi).toContain('Haru Pro');
    expect(guestRes.grammar[0].locked).toBe(true);
    expect(guestRes.grammar[0].structure).toBeNull();
    expect(guestRes.grammar[0].examples).toEqual([]);

    const proRes = await searchSvc.search('会社', 'all', {
      role: 'STUDENT',
      plan: 'PRO',
    });
    expect(proRes.vocabulary[0].locked).toBe(false);
    expect(proRes.vocabulary[0].meaningVi).toBe('Công ty');
    expect(proRes.grammar[0].locked).toBe(false);
    expect(proRes.grammar[0].structure).toBe('Danh từ + へ + いきます');
  });
});
