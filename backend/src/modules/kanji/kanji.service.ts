import { Injectable, NotFoundException, Optional } from '@nestjs/common';
import { JlptLevel, Prisma } from '@prisma/client';
import { z } from 'zod';
import { CacheService } from '../../common/cache/cache.service';
import {
  buildPaginationMeta,
  parsePagination,
} from '../../common/utils/pagination';
import { PrismaService } from '../../prisma/prisma.service';
import {
  getCharsForRadical,
  getRadicalForKanji,
  RADICAL_DEFINITIONS,
} from './kanji-radicals';

const kanjiBaseFields = {
  char: z.string().min(1).max(2),
  onyomi: z.string(),
  kunyomi: z.string(),
  sinoVi: z.string().min(1),
  meaningVi: z.string().min(1),
  strokeCount: z.number().int().min(1).max(40),
  strokesSvg: z.array(z.string()).optional(),
  level: z.nativeEnum(JlptLevel),
};

export const createKanjiSchema = z.object({
  ...kanjiBaseFields,
  onyomi: z.string().default(''),
  kunyomi: z.string().default(''),
  level: z.nativeEnum(JlptLevel).default(JlptLevel.N5),
});

export const updateKanjiSchema = z.object(kanjiBaseFields).partial();

export type CreateKanjiDto = z.infer<typeof createKanjiSchema>;
export type UpdateKanjiDto = z.infer<typeof updateKanjiSchema>;

const ALLOCATION_LEVELS: JlptLevel[] = [
  JlptLevel.N5,
  JlptLevel.N4,
  JlptLevel.N3,
  JlptLevel.N2,
  JlptLevel.N1,
];

function getMaxN5KanjiStrokesForLesson(lessonOrder: number): number {
  if (lessonOrder <= 10) return 0;
  if (lessonOrder <= 12) return 4;
  if (lessonOrder <= 14) return 5;
  if (lessonOrder <= 16) return 6;
  if (lessonOrder === 17) return 7;
  if (lessonOrder === 18) return 8;
  if (lessonOrder === 19) return 9;
  if (lessonOrder === 20) return 10;
  if (lessonOrder === 21) return 11;
  if (lessonOrder === 22) return 12;
  if (lessonOrder === 23) return 14;
  if (lessonOrder === 24) return 15;
  return 99;
}

export interface LessonSummaryMeta {
  id: string;
  order: number;
  title: string;
  slug: string;
  level: JlptLevel;
}

interface KanjiAllocationIndex {
  lessons: (LessonSummaryMeta & { kanjiCount: number })[];
  lessonToKanjiIds: Map<string, string[]>;
  kanjiToLessons: Map<
    string,
    { id: string; order: number; title: string; slug: string }[]
  >;
}

@Injectable()
export class KanjiService {
  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {}

  private async getLessonKanjiAllocation(): Promise<KanjiAllocationIndex | null> {
    if (
      typeof this.prisma?.lesson?.findMany !== 'function' ||
      typeof this.prisma?.kanji?.findMany !== 'function'
    ) {
      return null;
    }

    const loader = async (): Promise<{
      lessons: (LessonSummaryMeta & { kanjiCount: number })[];
      lessonEntries: [string, string[]][];
      kanjiEntries: [
        string,
        { id: string; order: number; title: string; slug: string }[],
      ][];
    }> => {
      const [lessonsRaw, kanjisRaw] = await Promise.all([
        this.prisma.lesson.findMany({
          orderBy: { order: 'asc' },
          select: {
            id: true,
            order: true,
            title: true,
            slug: true,
            course: { select: { level: true } },
            vocabulary: {
              select: {
                kanji: { select: { id: true } },
              },
            },
          },
        }),
        this.prisma.kanji.findMany({
          orderBy: [{ strokeCount: 'asc' }, { char: 'asc' }],
          select: {
            id: true,
            level: true,
            strokeCount: true,
          },
        }),
      ]);

      const vocabAffinity = new Map<string, Set<string>>();
      const lessonMetaList: LessonSummaryMeta[] = lessonsRaw.map((l) => {
        const kSet = new Set<string>();
        for (const v of l.vocabulary) {
          for (const k of v.kanji) {
            kSet.add(k.id);
          }
        }
        vocabAffinity.set(l.id, kSet);
        return {
          id: l.id,
          order: l.order,
          title: l.title,
          slug: l.slug,
          level: l.course.level,
        };
      });

      const lessonMap = new Map<string, string[]>();
      const kanjiMap = new Map<
        string,
        { id: string; order: number; title: string; slug: string }[]
      >();

      for (const lv of ALLOCATION_LEVELS) {
        const eligible = lessonMetaList.filter(
          (l) => l.level === lv && l.order >= 11,
        );
        if (eligible.length === 0) continue;

        const levelKanji = kanjisRaw.filter((k) => k.level === lv);
        const total = levelKanji.length;
        const m = eligible.length;
        const base = Math.floor(total / m);
        const rem = total % m;
        // Slightly lighter counts in earlier lessons of a level, +1 in trailing lessons
        const targetSize = (idx: number) => (idx >= m - rem ? base + 1 : base);

        const buckets: (typeof levelKanji)[] = eligible.map(() => []);
        const placed = new Set<string>();

        // Pass 1: keep matching-level Kanji in the earliest vocabulary-linked lesson
        for (const k of levelKanji) {
          for (let idx = 0; idx < m; idx++) {
            if (buckets[idx].length >= targetSize(idx)) continue;
            const lessonOrder = eligible[idx].order;
            if (
              lv === JlptLevel.N5 &&
              k.strokeCount > getMaxN5KanjiStrokesForLesson(lessonOrder)
            ) {
              continue;
            }
            if (vocabAffinity.get(eligible[idx].id)?.has(k.id)) {
              buckets[idx].push(k);
              placed.add(k.id);
              break;
            }
          }
        }

        // Pass 2: distribute remaining same-level Kanji sequentially by ascending stroke count
        let cursor = 0;
        for (const k of levelKanji) {
          if (placed.has(k.id)) continue;
          while (
            cursor < m - 1 &&
            buckets[cursor].length >= targetSize(cursor)
          ) {
            cursor += 1;
          }
          buckets[cursor].push(k);
          placed.add(k.id);
        }

        for (let idx = 0; idx < m; idx++) {
          const lesson = eligible[idx];
          const ids = buckets[idx].map((item) => item.id);
          lessonMap.set(lesson.id, ids);
          for (const kId of ids) {
            kanjiMap.set(kId, [
              {
                id: lesson.id,
                order: lesson.order,
                title: lesson.title,
                slug: lesson.slug,
              },
            ]);
          }
        }
      }

      const lessons = lessonMetaList
        .map((l) => ({
          ...l,
          kanjiCount: lessonMap.get(l.id)?.length ?? 0,
        }))
        .filter((l) => l.kanjiCount > 0);

      return {
        lessons,
        lessonEntries: Array.from(lessonMap.entries()),
        kanjiEntries: Array.from(kanjiMap.entries()),
      };
    };

    const cached = this.cache
      ? await this.cache.getOrSet('kanji:allocation:v2', loader, 3_600_000)
      : await loader();

    return {
      lessons: cached.lessons,
      lessonToKanjiIds: new Map(cached.lessonEntries),
      kanjiToLessons: new Map(cached.kanjiEntries),
    };
  }

  async getFilterMetadata(level?: JlptLevel) {
    const cacheKey = `kanji:filters:v2:${level ?? 'ALL'}`;
    const loader = async () => {
      const [allocation, kanjiChars] = await Promise.all([
        this.getLessonKanjiAllocation(),
        this.prisma.kanji.findMany({
          where: level ? { level } : undefined,
          select: { char: true },
        }),
      ]);

      const lessons = (allocation?.lessons ?? []).filter((l) =>
        level ? l.level === level : true,
      );

      const radicalCounts = new Map<string, number>();
      for (const k of kanjiChars) {
        const rad = getRadicalForKanji(k.char);
        radicalCounts.set(rad.id, (radicalCounts.get(rad.id) ?? 0) + 1);
      }

      const radicals = RADICAL_DEFINITIONS.map((def) => ({
        ...def,
        kanjiCount: radicalCounts.get(def.id) ?? 0,
      })).filter((r) => r.kanjiCount > 0);

      return {
        data: {
          lessons,
          radicals,
        },
      };
    };

    if (this.cache) {
      return this.cache.getOrSet(cacheKey, loader, 3_600_000);
    }
    return loader();
  }

  async findAll(query: {
    level?: JlptLevel;
    q?: string;
    lessonId?: string;
    radical?: string;
    page?: string;
    limit?: string;
    lite?: string;
  }) {
    const { page, limit, skip } = parsePagination(query.page, query.limit, 100);
    const trimmedQ = query.q?.trim() ?? '';
    const radicalId = query.radical?.trim() ?? '';
    const lessonId = query.lessonId?.trim() ?? '';
    const isLite = query.lite === '1' || query.lite === 'true';
    const radicalChars = radicalId ? getCharsForRadical(radicalId) : [];

    if (radicalId && radicalChars.length === 0) {
      return {
        data: [],
        meta: buildPaginationMeta(page, limit, 0),
      };
    }

    const cacheKey = `kanji:list:v4:${query.level ?? 'ALL'}:${lessonId || 'ALL'}:${radicalId || 'ALL'}:${page}:${limit}:${trimmedQ}:${isLite ? 'lite' : 'full'}`;

    const loader = async () => {
      const allocation = await this.getLessonKanjiAllocation();
      const allocatedLessonIds = lessonId
        ? allocation?.lessonToKanjiIds.get(lessonId)
        : undefined;

      if (
        lessonId &&
        allocation &&
        (!allocatedLessonIds || allocatedLessonIds.length === 0)
      ) {
        return {
          data: [],
          meta: buildPaginationMeta(page, limit, 0),
        };
      }

      const where: Prisma.KanjiWhereInput = {
        ...(query.level ? { level: query.level } : {}),
        ...(lessonId
          ? allocatedLessonIds
            ? { id: { in: allocatedLessonIds } }
            : { vocabulary: { some: { lessonId } } }
          : {}),
        ...(radicalChars.length > 0 ? { char: { in: radicalChars } } : {}),
        ...(trimmedQ
          ? {
              OR: [
                { char: { contains: trimmedQ } },
                { sinoVi: { contains: trimmedQ, mode: 'insensitive' } },
                { meaningVi: { contains: trimmedQ, mode: 'insensitive' } },
                { onyomi: { contains: trimmedQ, mode: 'insensitive' } },
                { kunyomi: { contains: trimmedQ, mode: 'insensitive' } },
              ],
            }
          : {}),
      };

      const orderBy: Prisma.KanjiOrderByWithRelationInput[] = lessonId
        ? [{ strokeCount: 'asc' }, { char: 'asc' }]
        : [{ level: 'asc' }, { strokeCount: 'asc' }, { char: 'asc' }];

      const vocabSelect = {
        take: isLite ? 3 : 8,
        select: {
          id: true,
          word: true,
          reading: true,
          meaningVi: true,
          lesson: {
            select: { id: true, order: true, title: true, slug: true },
          },
        },
      } as const;

      type KanjiVocabPreview = {
        id: string;
        word: string;
        reading: string;
        meaningVi: string;
        lesson: {
          id: string;
          order: number;
          title: string;
          slug: string;
        } | null;
      };
      type KanjiListRow = {
        id: string;
        char: string;
        onyomi: string;
        kunyomi: string;
        sinoVi: string;
        meaningVi: string;
        mnemonicVi: string | null;
        strokeCount: number;
        strokesSvg: Prisma.JsonValue | null;
        level: JlptLevel;
        createdAt: Date;
        updatedAt: Date;
        vocabulary: KanjiVocabPreview[];
      };

      const fetchRows = async (): Promise<KanjiListRow[]> => {
        if (isLite) {
          const rows = await this.prisma.kanji.findMany({
            where,
            skip,
            take: limit,
            orderBy,
            select: {
              id: true,
              char: true,
              onyomi: true,
              kunyomi: true,
              sinoVi: true,
              meaningVi: true,
              mnemonicVi: true,
              strokeCount: true,
              level: true,
              createdAt: true,
              updatedAt: true,
              vocabulary: vocabSelect,
            },
          });
          return rows.map((r) => ({ ...r, strokesSvg: null }));
        }
        return this.prisma.kanji.findMany({
          where,
          skip,
          take: limit,
          orderBy,
          include: {
            vocabulary: vocabSelect,
          },
        });
      };

      const [items, total] = await Promise.all([
        fetchRows(),
        this.prisma.kanji.count({ where }),
      ]);

      const enriched = items.map((item) => {
        const lessonMap = new Map<
          string,
          { id: string; order: number; title: string; slug: string }
        >();
        for (const allocatedLesson of allocation?.kanjiToLessons.get(item.id) ??
          []) {
          lessonMap.set(allocatedLesson.id, allocatedLesson);
        }
        for (const v of item.vocabulary) {
          if (v.lesson && !lessonMap.has(v.lesson.id)) {
            lessonMap.set(v.lesson.id, v.lesson);
          }
        }
        const parsedFallbackVocab =
          item.vocabulary.length === 0 && item.mnemonicVi
            ? (() => {
                const idx = item.mnemonicVi.indexOf('Từ ghép:');
                if (idx === -1) return [];
                const rawList = item.mnemonicVi.slice(idx + 'Từ ghép:'.length);
                return rawList
                  .split(' | ')
                  .map((seg, i) => {
                    const m = seg
                      .trim()
                      .match(/^([^\s(]+)\s*\(([^()—]+)\s+—\s+(.+)\)$/);
                    if (!m) return null;
                    return {
                      id: `ex-${item.id}-${i}`,
                      word: m[1].trim(),
                      reading: m[2].trim(),
                      meaningVi: m[3].trim(),
                    };
                  })
                  .filter(
                    (
                      v,
                    ): v is {
                      id: string;
                      word: string;
                      reading: string;
                      meaningVi: string;
                    } => v !== null,
                  );
              })()
            : [];

        return {
          ...item,
          radical: getRadicalForKanji(item.char),
          lessons: Array.from(lessonMap.values()).sort(
            (a, b) => a.order - b.order,
          ),
          vocabulary:
            item.vocabulary.length > 0
              ? item.vocabulary.slice(0, 5).map((v) => ({
                  id: v.id,
                  word: v.word,
                  reading: v.reading,
                  meaningVi: v.meaningVi,
                }))
              : parsedFallbackVocab,
        };
      });

      return {
        data: enriched,
        meta: buildPaginationMeta(page, limit, total),
      };
    };

    if (this.cache) {
      return this.cache.getOrSet(
        cacheKey,
        loader,
        trimmedQ ? 300_000 : 1_800_000,
      );
    }
    return loader();
  }

  async findOneById(idOrChar: string) {
    const key = idOrChar.trim();
    if (!key) {
      throw new NotFoundException('Không tìm thấy chữ Kanji');
    }
    const loader = async () => {
      const item = await this.prisma.kanji.findFirst({
        where: { OR: [{ id: key }, { char: key }] },
        include: {
          vocabulary: {
            take: 8,
            select: {
              id: true,
              word: true,
              reading: true,
              meaningVi: true,
            },
          },
        },
      });
      if (!item) {
        throw new NotFoundException('Không tìm thấy chữ Kanji');
      }
      return {
        ...item,
        radical: getRadicalForKanji(item.char),
      };
    };

    if (this.cache) {
      return this.cache.getOrSet(`kanji:detail:v1:${key}`, loader, 3_600_000);
    }
    return loader();
  }

  async create(dto: CreateKanjiDto) {
    const created = await this.prisma.kanji.create({
      data: {
        ...dto,
        strokesSvg: dto.strokesSvg ?? [],
      },
    });
    await this.invalidateKanjiCaches();
    return created;
  }

  async update(id: string, dto: UpdateKanjiDto) {
    const updated = await this.prisma.kanji.update({
      where: { id },
      data: dto,
    });
    await this.invalidateKanjiCaches();
    return updated;
  }

  async remove(id: string) {
    const removed = await this.prisma.kanji.delete({ where: { id } });
    await this.invalidateKanjiCaches();
    return removed;
  }

  private invalidateKanjiCaches(): Promise<void> {
    if (!this.cache) return Promise.resolve();
    return this.cache.invalidatePrefixesAsync('kanji:', 'lesson:', 'search:');
  }
}
