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

const vocabBaseFields = {
  word: z.string().min(1),
  reading: z.string().min(1),
  romaji: z.string().optional(),
  sinoVi: z.string().optional(),
  meaningVi: z.string().min(1),
  exampleJp: z.string().optional(),
  exampleVi: z.string().optional(),
  audioUrl: z.string().optional(),
  level: z.nativeEnum(JlptLevel),
  lessonId: z.string().optional(),
};

export const createVocabSchema = z.object({
  ...vocabBaseFields,
  level: z.nativeEnum(JlptLevel).default(JlptLevel.N5),
});

export const updateVocabSchema = z.object(vocabBaseFields).partial();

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
    const cacheKey = `vocab:v4:${query.level ?? ''}:${query.lessonId ?? ''}:${query.lessonOrder ?? ''}:${query.q ?? ''}:${page}:${limit}:${hasPro}`;

    return this.cache.getOrSet(
      cacheKey,
      async () => {
        const isStandaloneFilter = query.lessonOrder === 'STANDALONE';
        const lessonOrderNum =
          !isStandaloneFilter && query.lessonOrder
            ? Number(query.lessonOrder)
            : null;
        const hasValidLessonOrderNum =
          lessonOrderNum !== null &&
          !Number.isNaN(lessonOrderNum) &&
          lessonOrderNum > 0;
        const where: Prisma.VocabularyWhereInput = {
          ...(query.level ? { level: query.level } : {}),
          ...(query.lessonId ? { lessonId: query.lessonId } : {}),
          ...(isStandaloneFilter ? { lessonId: null } : {}),
          ...(hasValidLessonOrderNum
            ? { lesson: { order: lessonOrderNum } }
            : {}),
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
              { orderIndex: 'asc' },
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

        const requestedLockedStandaloneLevel =
          isStandaloneFilter &&
          Boolean(
            query.level &&
            (query.level === 'N3' ||
              query.level === 'N2' ||
              query.level === 'N1'),
          );
        const allItemsProLocked =
          items.length > 0 &&
          items.every(
            (v) =>
              this.isLessonProLocked(v.lesson) || this.isStandaloneProLocked(v),
          );

        // Enforce Pro tier preview on locked lessons (Bài 04–80) or Pro standalone JLPT levels (N3–N1)
        const requestedLockedLesson =
          !hasPro &&
          (((hasValidLessonOrderNum || Boolean(query.lessonId)) &&
            items.some((v) => this.isLessonProLocked(v.lesson))) ||
            (requestedLockedStandaloneLevel &&
              items.some((v) => this.isStandaloneProLocked(v))) ||
            allItemsProLocked);

        const visibleItems = requestedLockedLesson ? items.slice(0, 4) : items;
        const scopedItems = visibleItems.map((v) => {
          const isProItem =
            this.isLessonProLocked(v.lesson) || this.isStandaloneProLocked(v);
          const isLocked = isProItem && !hasPro;
          if (!isLocked) return { ...v, locked: false };
          return {
            ...v,
            locked: true,
            sinoVi: null,
            meaningVi: 'Từ vựng dành riêng cho thành viên Haru Pro.',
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

  private isLessonProLocked(
    lesson?: { isPro?: boolean | null; order?: number | null } | null,
  ): boolean {
    if (!lesson) return false;
    return (
      Boolean(lesson.isPro) ||
      (typeof lesson.order === 'number' && lesson.order > 3)
    );
  }

  private isStandaloneProLocked(item: {
    lessonId: string | null;
    level: JlptLevel;
  }): boolean {
    return (
      item.lessonId === null &&
      (item.level === 'N3' || item.level === 'N2' || item.level === 'N1')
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
