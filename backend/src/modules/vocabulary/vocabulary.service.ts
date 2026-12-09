import { Injectable } from '@nestjs/common';
import { JlptLevel, Prisma } from '@prisma/client';
import { z } from 'zod';
import { CacheService } from '../../common/cache/cache.service';
import { isProBillingEnabled } from '../../common/utils/access';
import {
  buildPaginationMeta,
  parsePagination,
} from '../../common/utils/pagination';
import { PrismaService } from '../../prisma/prisma.service';

export const createVocabSchema = z.object({
  word: z.string().min(1),
  reading: z.string().min(1),
  romaji: z.string().optional(),
  sinoVi: z.string().optional(),
  meaningVi: z.string().min(1),
  exampleJp: z.string().optional(),
  exampleVi: z.string().optional(),
  audioUrl: z.string().optional(),
  level: z.nativeEnum(JlptLevel).default(JlptLevel.N5),
  lessonId: z.string().optional(),
});

export const updateVocabSchema = createVocabSchema.partial();

export type CreateVocabDto = z.infer<typeof createVocabSchema>;
export type UpdateVocabDto = z.infer<typeof updateVocabSchema>;

@Injectable()
export class VocabularyService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
  ) {}

  async getLessonFilters(level?: JlptLevel, hasPro = false) {
    const proBilling = isProBillingEnabled();
    const effectiveHasPro = Boolean(hasPro) || !proBilling;
    const cacheKey = `vocab:filters:v2:${level ?? 'ALL'}:${effectiveHasPro}`;

    return this.cache.getOrSet(
      cacheKey,
      async () => {
        const lessons = await this.prisma.lesson.findMany({
          where: level ? { course: { level } } : undefined,
          orderBy: { order: 'asc' },
          select: {
            id: true,
            order: true,
            title: true,
            slug: true,
            isPro: true,
            course: { select: { level: true } },
            _count: { select: { vocabulary: true } },
          },
        });

        return {
          data: {
            lessons: lessons.map((l) => ({
              id: l.id,
              order: l.order,
              title: l.title,
              slug: l.slug,
              level: l.course.level,
              isPro: proBilling && l.isPro,
              locked: proBilling && l.isPro && !hasPro,
              vocabCount: l._count.vocabulary,
            })),
          },
        };
      },
      1_800_000,
    );
  }

  async findAll(query: {
    level?: JlptLevel;
    lessonId?: string;
    lessonOrder?: string;
    q?: string;
    page?: string;
    limit?: string;
    hasPro?: boolean;
  }) {
    const { page, limit, skip } = parsePagination(query.page, query.limit, 100);
    const proBilling = isProBillingEnabled();
    const hasPro = Boolean(query.hasPro) || !proBilling;
    const cacheKey = `vocab:v2:${query.level ?? ''}:${query.lessonId ?? ''}:${query.lessonOrder ?? ''}:${query.q ?? ''}:${page}:${limit}:${hasPro}`;

    return this.cache.getOrSet(
      cacheKey,
      async () => {
        const lessonOrderNum = query.lessonOrder
          ? Number(query.lessonOrder)
          : null;
        const where: Prisma.VocabularyWhereInput = {
          ...(query.level ? { level: query.level } : {}),
          ...(query.lessonId ? { lessonId: query.lessonId } : {}),
          ...(lessonOrderNum ? { lesson: { order: lessonOrderNum } } : {}),
          ...(query.q
            ? {
                OR: [
                  { word: { contains: query.q, mode: 'insensitive' } },
                  { reading: { contains: query.q, mode: 'insensitive' } },
                  { romaji: { contains: query.q, mode: 'insensitive' } },
                  { meaningVi: { contains: query.q, mode: 'insensitive' } },
                ],
              }
            : {}),
        };

        const [items, total] = await Promise.all([
          this.prisma.vocabulary.findMany({
            where,
            skip,
            take: limit,
            orderBy: [
              { level: 'asc' },
              { lesson: { order: 'asc' } },
              { createdAt: 'asc' },
            ],
            include: {
              lesson: {
                select: {
                  id: true,
                  title: true,
                  slug: true,
                  order: true,
                  isPro: true,
                },
              },
              kanji: { select: { id: true, char: true, sinoVi: true } },
            },
          }),
          this.prisma.vocabulary.count({ where }),
        ]);

        // Enforce Pro tier preview on locked lessons (Bài 04–50) when filtering by a Pro lesson
        const requestedLockedLesson =
          !hasPro &&
          (lessonOrderNum !== null || Boolean(query.lessonId)) &&
          items.some((v) => v.lesson?.isPro);

        const visibleItems = requestedLockedLesson ? items.slice(0, 4) : items;
        const scopedItems = visibleItems.map((v) => {
          const isLocked = Boolean(v.lesson?.isPro) && !hasPro;
          if (!isLocked) return { ...v, locked: false };
          return {
            ...v,
            locked: true,
            exampleJp: null,
            exampleVi: null,
          };
        });

        return {
          data: scopedItems,
          meta: {
            ...buildPaginationMeta(page, limit, total),
            locked: requestedLockedLesson,
          },
        };
      },
      1_800_000,
    );
  }

  async create(dto: CreateVocabDto) {
    const res = await this.prisma.vocabulary.create({ data: dto });
    await this.invalidateVocabCaches();
    return res;
  }

  async update(id: string, dto: UpdateVocabDto) {
    const res = await this.prisma.vocabulary.update({
      where: { id },
      data: dto,
    });
    await this.invalidateVocabCaches();
    return res;
  }

  async remove(id: string) {
    const res = await this.prisma.vocabulary.delete({ where: { id } });
    await this.invalidateVocabCaches();
    return res;
  }

  private invalidateVocabCaches(): Promise<void> {
    return this.cache.invalidatePrefixesAsync(
      'vocab:',
      'lesson:',
      'kanji:',
      'search:',
    );
  }
}
