import { Injectable, Logger, Optional } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import {
  type AccessActor,
  hasProAccess,
  isProBillingEnabled,
} from '../../common/utils/access';
import { PrismaService } from '../../prisma/prisma.service';
import {
  CURATED_EXTRA_ENTRIES,
  type UniversalDictionaryEntry,
  type UniversalDictionaryExample,
} from './curated-dictionary-entries';
import { analyzeJapaneseQuery, safeToRomaji } from './japanese-deconjugator';

const UNIVERSAL_AI_SCHEMA = {
  type: 'object',
  properties: {
    found: { type: 'boolean' },
    kind: { type: 'string', enum: ['VOCAB', 'GRAMMAR', 'KANJI', 'PHRASE'] },
    headword: { type: 'string' },
    reading: { type: 'string' },
    romaji: { type: 'string' },
    sinoVi: { type: 'string' },
    jlptLevel: { type: 'string' },
    posOrCategory: { type: 'string' },
    meaningVi: { type: 'string' },
    structure: { type: 'string' },
    inflectionNote: { type: 'string' },
    explanationVi: { type: 'string' },
    conjugationSeed: { type: 'string' },
    examples: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          jp: { type: 'string' },
          reading: { type: 'string' },
          vi: { type: 'string' },
        },
        required: ['jp', 'reading', 'vi'],
      },
    },
  },
  required: [
    'found',
    'kind',
    'headword',
    'reading',
    'romaji',
    'sinoVi',
    'jlptLevel',
    'posOrCategory',
    'meaningVi',
    'structure',
    'inflectionNote',
    'explanationVi',
    'conjugationSeed',
    'examples',
  ],
};

function normalizeTypeParam(type: string): string {
  const clean = (type || 'all').trim().toLowerCase();
  if (clean === 'vocabulary') return 'vocab';
  if (clean === 'lessons') return 'lesson';
  return clean || 'all';
}

function scoreExactMatch(
  candidates: string[],
  ...targets: (string | null | undefined)[]
): number {
  const lowered = candidates.map((c) => c.toLowerCase());
  const normalizedTargets = targets
    .filter((t): t is string => Boolean(t))
    .map((t) => t.replace(/^[〜～~\s]+|[〜～~\s]+$/g, '').toLowerCase());

  if (normalizedTargets.some((t) => lowered.includes(t))) return 0;
  if (
    normalizedTargets.some((t) =>
      lowered.some((c) => t.startsWith(c) || c.startsWith(t)),
    )
  ) {
    return 1;
  }
  return 2;
}

@Injectable()
export class SearchService {
  private readonly logger = new Logger(SearchService.name);

  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {}

  async search(rawQuery: string, type = 'all', actor?: AccessActor | null) {
    const q = rawQuery.trim().slice(0, 100);
    if (!q) {
      return {
        vocabulary: [],
        kanji: [],
        grammar: [],
        lessons: [],
        analysis: null,
      };
    }

    const normalizedType = normalizeTypeParam(type);
    const proBilling = isProBillingEnabled();
    const effectiveHasPro = !proBilling || hasProAccess(actor);

    const loader = async () => {
      const analysis = analyzeJapaneseQuery(q);
      const searchTerms =
        analysis.terms.length > 0
          ? analysis.terms
          : [analysis.cleanedQuery || q];
      const include = (target: string) =>
        normalizedType === 'all' || normalizedType === target;

      const vocabOr: Prisma.VocabularyWhereInput[] = [];
      for (const term of searchTerms) {
        vocabOr.push(
          { word: { contains: term, mode: 'insensitive' } },
          { reading: { contains: term, mode: 'insensitive' } },
        );
      }
      vocabOr.push(
        { romaji: { contains: q, mode: 'insensitive' } },
        { meaningVi: { contains: q, mode: 'insensitive' } },
      );

      const fetchVocab = async () => {
        if (!include('vocab')) return [];
        const rows = await this.prisma.vocabulary.findMany({
          where: { OR: vocabOr },
          include: {
            lesson: {
              select: {
                id: true,
                slug: true,
                title: true,
                order: true,
                isPro: true,
              },
            },
          },
          take: 36,
        });
        return rows
          .sort(
            (a, b) =>
              scoreExactMatch(searchTerms, a.word, a.reading, a.romaji) -
              scoreExactMatch(searchTerms, b.word, b.reading, b.romaji),
          )
          .slice(0, 20);
      };

      const fetchKanji = async () => {
        if (!include('kanji')) return [];
        const kanjiChars = Array.from(q).filter((ch) =>
          /[\u4e00-\u9faf\u3400-\u4dbf]/.test(ch),
        );
        const kanjiOr: Prisma.KanjiWhereInput[] = [
          { char: { contains: q } },
          { sinoVi: { contains: q, mode: 'insensitive' } },
          { meaningVi: { contains: q, mode: 'insensitive' } },
          { onyomi: { contains: q, mode: 'insensitive' } },
          { kunyomi: { contains: q, mode: 'insensitive' } },
        ];
        for (const ch of kanjiChars.slice(0, 4)) {
          kanjiOr.push({ char: { equals: ch } });
        }
        if (analysis.hiraganaCandidate) {
          kanjiOr.push(
            {
              onyomi: {
                contains: analysis.hiraganaCandidate,
                mode: 'insensitive',
              },
            },
            {
              kunyomi: {
                contains: analysis.hiraganaCandidate,
                mode: 'insensitive',
              },
            },
          );
        }
        return this.prisma.kanji.findMany({
          where: { OR: kanjiOr },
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
          take: 15,
        });
      };

      const fetchGrammar = async () => {
        if (!include('grammar')) return [];
        const grammarOr: Prisma.GrammarWhereInput[] = [
          { pattern: { contains: q, mode: 'insensitive' } },
          { meaningVi: { contains: q, mode: 'insensitive' } },
        ];
        if (analysis.cleanedQuery && analysis.cleanedQuery !== q) {
          grammarOr.push({
            pattern: { contains: analysis.cleanedQuery, mode: 'insensitive' },
          });
        }
        if (
          analysis.hiraganaCandidate &&
          analysis.hiraganaCandidate !== analysis.cleanedQuery
        ) {
          grammarOr.push({
            pattern: {
              contains: analysis.hiraganaCandidate,
              mode: 'insensitive',
            },
          });
        }
        const rows = await this.prisma.grammar.findMany({
          where: { OR: grammarOr },
          include: {
            lesson: {
              select: {
                id: true,
                slug: true,
                title: true,
                order: true,
                isPro: true,
              },
            },
          },
          orderBy: [
            { level: 'asc' },
            { difficulty: 'asc' },
            { orderIndex: 'asc' },
            { id: 'asc' },
          ],
          take: 25,
        });
        return rows
          .sort(
            (a, b) =>
              scoreExactMatch(searchTerms, a.pattern, a.meaningVi) -
              scoreExactMatch(searchTerms, b.pattern, b.meaningVi),
          )
          .slice(0, 15);
      };

      const fetchLessons = async () => {
        if (!include('lesson')) return [];
        return this.prisma.lesson.findMany({
          where: {
            OR: [
              { title: { contains: q, mode: 'insensitive' } },
              { summary: { contains: q, mode: 'insensitive' } },
            ],
          },
          take: 10,
          select: {
            id: true,
            slug: true,
            title: true,
            summary: true,
            order: true,
            isPro: true,
          },
        });
      };

      const [rawVocab, kanji, rawGrammar, rawLessons] = await Promise.all([
        fetchVocab(),
        fetchKanji(),
        fetchGrammar(),
        fetchLessons(),
      ]);

      const vocabulary = rawVocab.map((v) => {
        const isStandalonePro =
          v.lessonId === null &&
          (v.level === 'N3' || v.level === 'N2' || v.level === 'N1');
        const isLessonPro =
          Boolean(v.lesson?.isPro) ||
          (typeof v.lesson?.order === 'number' && v.lesson.order > 3);
        const locked = !effectiveHasPro && (isLessonPro || isStandalonePro);
        if (!locked) {
          return { ...v, locked: false };
        }
        return {
          ...v,
          locked: true,
          sinoVi: null,
          meaningVi: 'Từ vựng dành riêng cho thành viên Haru Pro.',
          exampleJp: null,
          exampleVi: null,
        };
      });

      const grammar = rawGrammar.map((g) => {
        const isGrammarPro =
          Boolean(g.isPro) ||
          Boolean(g.lesson?.isPro) ||
          (typeof g.lesson?.order === 'number' && g.lesson.order > 3);
        const locked = !effectiveHasPro && isGrammarPro;
        if (!locked) {
          return { ...g, locked: false };
        }
        return {
          ...g,
          locked: true,
          structure: null,
          explanation:
            'Nội dung giải thích chi tiết và ví dụ dành riêng cho thành viên Haru Pro.',
          examples: [],
        };
      });

      const lessons = rawLessons.map((l) => ({
        ...l,
        locked:
          !effectiveHasPro &&
          (Boolean(l.isPro) || (typeof l.order === 'number' && l.order > 3)),
      }));

      return {
        vocabulary,
        kanji,
        grammar,
        lessons,
        analysis: {
          cleanedQuery: analysis.cleanedQuery,
          detectedFormLabelVi: analysis.detectedFormLabelVi,
          rootGuesses: analysis.rootGuesses,
        },
      };
    };

    if (this.cache) {
      return this.cache.getOrSet(
        `search:v4:${normalizedType}:${q.toLowerCase()}:${effectiveHasPro ? 'PRO' : 'FREE'}`,
        loader,
        300_000,
      );
    }
    return loader();
  }

  async universalLookup(
    rawQuery: string,
    type = 'all',
  ): Promise<UniversalDictionaryEntry> {
    const q = rawQuery.trim().slice(0, 120);
    const normalizedType = normalizeTypeParam(type);
    const analysis = analyzeJapaneseQuery(q);

    if (!q) {
      return {
        query: '',
        found: false,
        source: 'morphological-analyzer',
        kind: 'VOCAB',
        headword: '',
        reading: '',
        romaji: '',
        sinoVi: '',
        jlptLevel: 'N5',
        posOrCategory: '',
        meaningVi: '',
        structure: '',
        inflectionNote: '',
        explanationVi: '',
        conjugationSeed: '',
        examples: [],
      };
    }

    // 1. Khớp kho mở rộng nội bộ (0ms, không cần API ngoài)
    const curatedKey = Object.keys(CURATED_EXTRA_ENTRIES).find(
      (key) =>
        key.toLowerCase() === analysis.cleanedQuery.toLowerCase() ||
        analysis.terms.some((t) => t.toLowerCase() === key.toLowerCase()),
    );
    if (curatedKey) {
      const entry = CURATED_EXTRA_ENTRIES[curatedKey];
      return {
        query: q,
        found: true,
        source: 'rule-curated',
        ...entry,
      };
    }

    // 2. Check cache cho kết quả Gemini 7 ngày
    const cacheKey = `search:universal:v1:${normalizedType}:${q.toLowerCase()}`;
    if (this.cache) {
      const cached =
        await this.cache.getAsync<UniversalDictionaryEntry>(cacheKey);
      if (cached && cached.source === 'ai-gemini') {
        return cached;
      }
    }

    // 3. Gọi Gemini Từ điển Nhật-Việt toàn năng nếu có API key
    const aiResult = await this.callGeminiDictionary(
      q,
      normalizedType,
      analysis.detectedFormLabelVi,
      analysis.rootGuesses,
    );
    if (aiResult) {
      if (this.cache) {
        await this.cache.setAsync(cacheKey, aiResult, 7 * 24 * 60 * 60 * 1000);
      }
      return aiResult;
    }

    // 4. Fallback phân tích hình thái học offline (luôn hoạt động ngay cả khi offline/hết quota)
    const headwordGuess =
      analysis.rootGuesses[0] ||
      analysis.hiraganaCandidate ||
      analysis.cleanedQuery ||
      q;
    const hiraReading = analysis.hiraganaCandidate || headwordGuess;
    const romajiText = safeToRomaji(hiraReading);

    return {
      query: q,
      found: Boolean(
        analysis.rootGuesses.length > 0 || analysis.detectedFormLabelVi,
      ),
      source: 'morphological-analyzer',
      kind: q.includes('〜') || q.includes('~') ? 'GRAMMAR' : 'VOCAB',
      headword: headwordGuess,
      reading: hiraReading,
      romaji: romajiText,
      sinoVi: '',
      jlptLevel: 'Mở rộng',
      posOrCategory: analysis.detectedFormLabelVi
        ? 'Phân tích biến đổi hình thái tiếng Nhật'
        : 'Chuyển đổi Kana / Romaji',
      meaningVi:
        analysis.rootGuesses.length > 0
          ? `Các dạng từ nguyên mẫu suy luận: ${analysis.rootGuesses.join(' · ')}`
          : `Phiên âm chuẩn hóa: ${hiraReading} (${romajiText})`,
      structure:
        analysis.rootGuesses.length > 0
          ? `${q} → Nguyên thể: ${analysis.rootGuesses.join(' / ')}`
          : '',
      inflectionNote:
        analysis.detectedFormLabelVi ??
        'Hệ thống đã phân tích hình thái từ vựng và gợi ý nguyên thể để tra tiếp hoặc chia 14 thể.',
      explanationVi:
        analysis.rootGuesses.length > 0
          ? `Bạn vừa nhập "${q}" (${analysis.detectedFormLabelVi || 'dạng biến thể'}). Bạn có thể bấm nút tra cứu trực tiếp theo dạng nguyên mẫu "${analysis.rootGuesses[0]}" hoặc chuyển sang Công cụ Chia thể để xem đầy đủ 14 biến thể.`
          : `Đã chuyển đổi "${q}" sang Hiragana "${hiraReading}" (${romajiText}). Khi máy chủ có kết nối Gemini API, hệ thống sẽ tự động giải nghĩa chi tiết mọi từ lóng, thành ngữ, ngữ pháp ngoài giáo trình.`,
      conjugationSeed: analysis.rootGuesses[0] || '',
      examples: [],
    };
  }

  private getModels(): string[] {
    return Array.from(
      new Set([
        process.env.GEMINI_MODEL || 'gemini-3-flash-preview',
        'gemini-3-flash-preview',
        'gemini-3.1-flash-lite-preview',
        'gemini-2.5-flash',
      ]),
    );
  }

  private async callGeminiDictionary(
    query: string,
    type: string,
    detectedForm: string | null,
    rootGuesses: string[],
  ): Promise<UniversalDictionaryEntry | null> {
    const key = process.env.GEMINI_API_KEY;
    if (!key) return null;

    const hintLine =
      detectedForm || rootGuesses.length > 0
        ? `Gợi ý phân tích hình thái sẵn có: ${detectedForm ?? ''} | Nguyên mẫu đoán: ${rootGuesses.join(', ')}.`
        : '';
    const focusLine =
      type === 'grammar'
        ? 'Người dùng đang ưu tiên tra NGỮ PHÁP tiếng Nhật.'
        : type === 'vocab'
          ? 'Người dùng đang ưu tiên tra TỪ VỰNG tiếng Nhật.'
          : 'Tự nhận diện xem truy vấn là TỪ VỰNG, NGỮ PHÁP, KANJI hay CỤM TỪ GIAO TIẾP (hỗ trợ cả tiếng Nhật, Romaji, từ đã chia thể hoặc nghĩa tiếng Việt).';

    const promptText = [
      'Bạn là Từ điển Nhật-Việt & Chuyên gia Ngữ pháp JLPT N5–N1 của Haru Japanese.',
      focusLine,
      hintLine,
      `Truy vấn người dùng cần tra: "${query}"`,
      'Yêu cầu:',
      '1. Nếu là động từ/tính từ đang chia thể (VD: 食べて, 行かなかった, 高かった), trả về từ điển dạng nguyên mẫu ở `headword` và ghi rõ thể đã chia ở `inflectionNote`.',
      '2. Nếu là tiếng Việt (VD: "thất tình", "vừa mới ... vừa mới"), dịch sang từ/mẫu ngữ pháp tiếng Nhật thông dụng nhất làm `headword`.',
      '3. Luôn cung cấp 2 ví dụ tự nhiên kèm phiên âm Hiragana thuần (`reading`) và dịch tiếng Việt.',
      '4. Trả về đúng JSON schema, viết tiếng Việt tự nhiên, súc tích, chuẩn học thuật.',
    ]
      .filter(Boolean)
      .join('\n');

    for (const model of this.getModels()) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: promptText }] }],
              generationConfig: {
                temperature: 0.2,
                maxOutputTokens: 1100,
                responseMimeType: 'application/json',
                responseSchema: UNIVERSAL_AI_SCHEMA,
              },
            }),
            signal: AbortSignal.timeout(10_000),
          },
        );
        if (!res.ok) {
          this.logger.warn(
            `Universal dictionary Gemini (${model}) HTTP ${res.status}`,
          );
          continue;
        }
        const json = (await res.json()) as {
          candidates?: {
            content?: { parts?: { text?: string; thought?: boolean }[] };
          }[];
        };
        const text = (json.candidates?.[0]?.content?.parts ?? [])
          .filter((p) => !p.thought)
          .map((p) => p.text ?? '')
          .join('')
          .trim();
        if (!text) continue;

        const parsedRaw: unknown = JSON.parse(text);
        if (
          !parsedRaw ||
          typeof parsedRaw !== 'object' ||
          Array.isArray(parsedRaw)
        ) {
          continue;
        }
        const obj = parsedRaw as Record<string, unknown>;
        const rawExamples = Array.isArray(obj.examples) ? obj.examples : [];
        const examples: UniversalDictionaryExample[] = rawExamples
          .filter(
            (ex): ex is Record<string, unknown> =>
              Boolean(ex) && typeof ex === 'object' && !Array.isArray(ex),
          )
          .slice(0, 3)
          .map((ex) => ({
            jp: typeof ex.jp === 'string' ? ex.jp : '',
            reading: typeof ex.reading === 'string' ? ex.reading : '',
            vi: typeof ex.vi === 'string' ? ex.vi : '',
          }))
          .filter((ex) => Boolean(ex.jp));

        const kindRaw = typeof obj.kind === 'string' ? obj.kind : 'VOCAB';
        const kind: UniversalDictionaryEntry['kind'] =
          kindRaw === 'GRAMMAR' || kindRaw === 'KANJI' || kindRaw === 'PHRASE'
            ? kindRaw
            : 'VOCAB';

        return {
          query,
          found: obj.found !== false,
          source: 'ai-gemini',
          kind,
          headword: typeof obj.headword === 'string' ? obj.headword : query,
          reading: typeof obj.reading === 'string' ? obj.reading : '',
          romaji: typeof obj.romaji === 'string' ? obj.romaji : '',
          sinoVi: typeof obj.sinoVi === 'string' ? obj.sinoVi : '',
          jlptLevel:
            typeof obj.jlptLevel === 'string' ? obj.jlptLevel : 'Mở rộng',
          posOrCategory:
            typeof obj.posOrCategory === 'string' ? obj.posOrCategory : '',
          meaningVi: typeof obj.meaningVi === 'string' ? obj.meaningVi : '',
          structure: typeof obj.structure === 'string' ? obj.structure : '',
          inflectionNote:
            typeof obj.inflectionNote === 'string' ? obj.inflectionNote : '',
          explanationVi:
            typeof obj.explanationVi === 'string' ? obj.explanationVi : '',
          conjugationSeed:
            typeof obj.conjugationSeed === 'string' ? obj.conjugationSeed : '',
          examples,
        };
      } catch (err) {
        this.logger.warn(`Universal dictionary (${model}): ${String(err)}`);
      }
    }
    return null;
  }
}
