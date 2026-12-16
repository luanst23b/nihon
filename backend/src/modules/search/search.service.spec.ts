import { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { analyzeJapaneseQuery } from './japanese-deconjugator';
import { SearchService } from './search.service';

describe('Japanese Deconjugator & SearchService Universal', () => {
  const originalKey = process.env.GEMINI_API_KEY;

  afterEach(() => {
    process.env.GEMINI_API_KEY = originalKey;
  });

  it('deconjugates verb and adjective inflections accurately', () => {
    const tabeTe = analyzeJapaneseQuery('食べて');
    expect(tabeTe.rootGuesses).toContain('食べる');
    expect(tabeTe.terms).toContain('食べる');
    expect(tabeTe.detectedFormLabelVi).toContain('Thể て');

    const tabeTeKana = analyzeJapaneseQuery('たべて');
    expect(tabeTeKana.terms).toContain('たべる');

    const takakatta = analyzeJapaneseQuery('高かった');
    expect(takakatta.rootGuesses).toContain('高い');

    const ikimasenDeshita = analyzeJapaneseQuery('行きませんでした');
    expect(ikimasenDeshita.rootGuesses).toContain('行く');

    const romajiVerb = analyzeJapaneseQuery('tabemashita');
    expect(romajiVerb.terms).toContain('たべます');
    expect(romajiVerb.terms).toContain('たべる');

    const tildeGrammar = analyzeJapaneseQuery('〜ざるを得ない');
    expect(tildeGrammar.cleanedQuery).toBe('ざるを得ない');
  });

  it('supports type=vocabulary normalization and exact-match ranking', async () => {
    const findManyMock = jest.fn().mockResolvedValue([
      {
        id: 'v-comp',
        word: '食べ方',
        reading: 'たべかた',
        romaji: 'tabekata',
        meaningVi: 'Cách ăn',
        sinoVi: null,
        exampleJp: null,
        exampleVi: null,
        level: 'N4',
        lessonId: 'l-1',
        lesson: {
          id: 'l-1',
          slug: 'n5-bai-01',
          title: 'Bài 01',
          order: 1,
          isPro: false,
        },
      },
      {
        id: 'v-exact',
        word: '食べる',
        reading: 'たべる',
        romaji: 'taberu',
        meaningVi: 'Ăn',
        sinoVi: 'THỰC',
        exampleJp: 'パンを食べる',
        exampleVi: 'Ăn bánh mì',
        level: 'N5',
        lessonId: 'l-1',
        lesson: {
          id: 'l-1',
          slug: 'n5-bai-01',
          title: 'Bài 01',
          order: 1,
          isPro: false,
        },
      },
    ]);

    const mockPrisma = {
      vocabulary: { findMany: findManyMock },
      kanji: { findMany: jest.fn().mockResolvedValue([]) },
      grammar: { findMany: jest.fn().mockResolvedValue([]) },
      lesson: { findMany: jest.fn().mockResolvedValue([]) },
    } as unknown as PrismaService;

    const service = new SearchService(mockPrisma, new CacheService());
    const result = await service.search('食べて', 'vocabulary', null);

    expect(findManyMock).toHaveBeenCalledTimes(1);
    expect(result.vocabulary).toHaveLength(2);
    expect(result.vocabulary[0].word).toBe('食べる');
    expect(result.analysis?.rootGuesses).toContain('食べる');
  });

  it('universalLookup resolves curated entries and safe morphological fallback without AI key', async () => {
    delete process.env.GEMINI_API_KEY;
    const mockPrisma = {
      vocabulary: { findMany: jest.fn().mockResolvedValue([]) },
      kanji: { findMany: jest.fn().mockResolvedValue([]) },
      grammar: { findMany: jest.fn().mockResolvedValue([]) },
      lesson: { findMany: jest.fn().mockResolvedValue([]) },
    } as unknown as PrismaService;

    const service = new SearchService(mockPrisma, new CacheService());

    const curated = await service.universalLookup('〜ざるを得ない', 'grammar');
    expect(curated.found).toBe(true);
    expect(curated.source).toBe('rule-curated');
    expect(curated.kind).toBe('GRAMMAR');
    expect(curated.examples.length).toBeGreaterThan(0);

    const morph = await service.universalLookup('飲んで', 'vocab');
    expect(morph.found).toBe(true);
    expect(morph.source).toBe('morphological-analyzer');
    expect(morph.conjugationSeed).toBe('飲む');
  });
});
