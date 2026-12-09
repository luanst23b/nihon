import { Injectable, Optional } from '@nestjs/common';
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

export const createKanjiSchema = z.object({
  char: z.string().min(1).max(2),
  onyomi: z.string().default(''),
  kunyomi: z.string().default(''),
  sinoVi: z.string().min(1),
  meaningVi: z.string().min(1),
  strokeCount: z.number().int().min(1).max(40),
  strokesSvg: z.array(z.string()).optional(),
  level: z.nativeEnum(JlptLevel).default(JlptLevel.N5),
});

export const updateKanjiSchema = createKanjiSchema.partial();

export type CreateKanjiDto = z.infer<typeof createKanjiSchema>;
export type UpdateKanjiDto = z.infer<typeof updateKanjiSchema>;

@Injectable()
export class KanjiService {
  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {}

  async getFilterMetadata(level?: JlptLevel) {
    const cacheKey = `kanji:filters:v1:${level ?? 'ALL'}`;
    const loader = async () => {
      const [lessonsRaw, kanjiChars] = await Promise.all([
        this.prisma.lesson.findMany({
          where: level ? { course: { level } } : undefined,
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
          where: level ? { level } : undefined,
          select: { char: true },
        }),
      ]);

      const lessons = lessonsRaw
        .map((lesson) => {
          const kanjiIds = new Set<string>();
          for (const vocab of lesson.vocabulary) {
            for (const k of vocab.kanji) {
              kanjiIds.add(k.id);
            }
          }
          return {
            id: lesson.id,
            order: lesson.order,
            title: lesson.title,
            slug: lesson.slug,
            level: lesson.course.level,
            kanjiCount: kanjiIds.size,
          };
        })
        .filter((l) => l.kanjiCount > 0);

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
  }) {
    const { page, limit, skip } = parsePagination(query.page, query.limit, 100);
    const trimmedQ = query.q?.trim() ?? '';
    const radicalId = query.radical?.trim() ?? '';
    const lessonId = query.lessonId?.trim() ?? '';
    const radicalChars = radicalId ? getCharsForRadical(radicalId) : [];

    if (radicalId && radicalChars.length === 0) {
      return {
        data: [],
        meta: buildPaginationMeta(page, limit, 0),
      };
    }

    const cacheKey = `kanji:list:v2:${query.level ?? 'ALL'}:${lessonId || 'ALL'}:${radicalId || 'ALL'}:${page}:${limit}:${trimmedQ}`;

    const loader = async () => {
      const where: Prisma.KanjiWhereInput = {
        ...(query.level ? { level: query.level } : {}),
        ...(lessonId ? { vocabulary: { some: { lessonId } } } : {}),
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

      const [items, total] = await Promise.all([
        this.prisma.kanji.findMany({
          where,
          skip,
          take: limit,
          orderBy: [{ level: 'asc' }, { strokeCount: 'asc' }, { char: 'asc' }],
          include: {
            vocabulary: {
              take: 8,
              select: {
                id: true,
                word: true,
                reading: true,
                meaningVi: true,
                lesson: {
                  select: { id: true, order: true, title: true, slug: true },
                },
              },
            },
          },
        }),
        this.prisma.kanji.count({ where }),
      ]);

      const enriched = items.map((item) => {
        const lessonMap = new Map<
          string,
          { id: string; order: number; title: string; slug: string }
        >();
        for (const v of item.vocabulary) {
          if (v.lesson && !lessonMap.has(v.lesson.id)) {
            lessonMap.set(v.lesson.id, v.lesson);
          }
        }
        return {
          ...item,
          radical: getRadicalForKanji(item.char),
          lessons: Array.from(lessonMap.values()).sort(
            (a, b) => a.order - b.order,
          ),
          vocabulary: item.vocabulary.slice(0, 5).map((v) => ({
            id: v.id,
            word: v.word,
            reading: v.reading,
            meaningVi: v.meaningVi,
          })),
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
