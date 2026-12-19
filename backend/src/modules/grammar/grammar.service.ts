import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { JlptLevel, Prisma } from '@prisma/client';
import { z } from 'zod';
import { CacheService } from '../../common/cache/cache.service';
import { isProBillingEnabled } from '../../common/utils/access';
import {
  buildPaginationMeta,
  parsePagination,
} from '../../common/utils/pagination';
import { PrismaService } from '../../prisma/prisma.service';

const grammarBaseFields = {
  pattern: z.string().min(1),
  meaningVi: z.string().min(1),
  explanation: z.string().min(1),
  structure: z.string().optional(),
  examples: z.array(z.object({ jp: z.string(), vi: z.string() })),
  level: z.nativeEnum(JlptLevel),
  isPro: z.boolean().optional(),
  orderIndex: z.number().int().min(1).optional(),
  difficulty: z.number().int().min(1).max(3).optional(),
  lessonId: z.string().optional(),
};

export const createGrammarSchema = z.object({
  ...grammarBaseFields,
  examples: z.array(z.object({ jp: z.string(), vi: z.string() })).default([]),
  level: z.nativeEnum(JlptLevel).default(JlptLevel.N5),
  isPro: z.boolean().optional().default(false),
});

export const updateGrammarSchema = z.object(grammarBaseFields).partial();

export const checkExerciseSchema = z.object({
  exerciseId: z.string().min(1),
  answer: z.string().min(1),
});

export type CreateGrammarDto = z.infer<typeof createGrammarSchema>;
export type UpdateGrammarDto = z.infer<typeof updateGrammarSchema>;
export type CheckExerciseDto = z.infer<typeof checkExerciseSchema>;

@Injectable()
export class GrammarService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
  ) {}

  async getLessonFilters(level?: JlptLevel, hasPro = false) {
    const proBilling = isProBillingEnabled();
    const effectiveHasPro = Boolean(hasPro) || !proBilling;
    const cacheKey = `grammar:filters:v3:${level ?? 'ALL'}:${effectiveHasPro}`;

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
            _count: { select: { grammar: true } },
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
              grammarCount: l._count.grammar,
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
    const hasPro = Boolean(query.hasPro) || !isProBillingEnabled();
    const cacheKey = `grammar:list:v3:${query.level ?? ''}:${query.lessonId ?? ''}:${query.lessonOrder ?? ''}:${query.q ?? ''}:${page}:${limit}:${hasPro}`;

    return this.cache.getOrSet(
      cacheKey,
      async () => {
        const isStandaloneFilter = query.lessonOrder === 'STANDALONE';
        const lessonOrderNum =
          !isStandaloneFilter && query.lessonOrder
            ? Number(query.lessonOrder)
            : null;
        const where: Prisma.GrammarWhereInput = {
          ...(query.level ? { level: query.level } : {}),
          ...(query.lessonId ? { lessonId: query.lessonId } : {}),
          ...(isStandaloneFilter ? { lessonId: null } : {}),
          ...(lessonOrderNum && !Number.isNaN(lessonOrderNum)
            ? { lesson: { order: lessonOrderNum } }
            : {}),
          ...(query.q
            ? {
                OR: [
                  { pattern: { contains: query.q, mode: 'insensitive' } },
                  { meaningVi: { contains: query.q, mode: 'insensitive' } },
                  { explanation: { contains: query.q, mode: 'insensitive' } },
                ],
              }
            : {}),
        };

        const orderBy: Prisma.GrammarOrderByWithRelationInput[] =
          query.lessonId || (lessonOrderNum && !Number.isNaN(lessonOrderNum))
            ? [{ orderIndex: 'asc' }, { difficulty: 'asc' }, { id: 'asc' }]
            : isStandaloneFilter
              ? [
                  { level: 'asc' },
                  { difficulty: 'asc' },
                  { orderIndex: 'asc' },
                  { id: 'asc' },
                ]
              : [
                  { level: 'asc' },
                  { lesson: { order: 'asc' } },
                  { orderIndex: 'asc' },
                  { id: 'asc' },
                ];

        const [items, total] = await Promise.all([
          this.prisma.grammar.findMany({
            where,
            skip,
            take: limit,
            orderBy,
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
              _count: { select: { exercises: true } },
              exercises: {
                orderBy: { order: 'asc' },
                select: {
                  id: true,
                  type: true,
                  prompt: true,
                  hint: true,
                  options: true,
                  order: true,
                },
              },
            },
          }),
          this.prisma.grammar.count({ where }),
        ]);

        const scopedItems = items.map((g) => {
          const isLocked = Boolean(g.isPro || g.lesson?.isPro) && !hasPro;
          if (!isLocked) {
            return { ...g, locked: false };
          }
          return {
            ...g,
            locked: true,
            structure: null,
            explanation:
              'Nội dung giải thích chi tiết và bài tập thực hành dành riêng cho thành viên Haru Pro.',
            examples: [],
            exercises: [],
          };
        });

        return {
          data: scopedItems,
          meta: buildPaginationMeta(page, limit, total),
        };
      },
      1_800_000,
    );
  }

  async getExercisesByGrammar(grammarId: string, hasPro = false) {
    const effectiveHasPro = Boolean(hasPro) || !isProBillingEnabled();
    const grammar = await this.prisma.grammar.findUnique({
      where: { id: grammarId },
      include: {
        lesson: { select: { isPro: true } },
        exercises: {
          orderBy: { order: 'asc' },
          select: {
            id: true,
            type: true,
            prompt: true,
            hint: true,
            options: true,
            order: true,
          },
        },
      },
    });
    if (!grammar) {
      throw new NotFoundException('Không tìm thấy mẫu ngữ pháp');
    }
    if ((grammar.isPro || grammar.lesson?.isPro) && !effectiveHasPro) {
      throw new ForbiddenException({
        message: 'Bài tập ngữ pháp này yêu cầu tài khoản Haru Pro',
        code: 'PRO_REQUIRED',
      });
    }
    return grammar;
  }

  getPracticeDrills(level?: JlptLevel, userPlan: 'FREE' | 'PRO' = 'FREE') {
    const effectivePlan: 'FREE' | 'PRO' = isProBillingEnabled()
      ? userPlan
      : 'PRO';
    return this.cache.getOrSet(
      `grammar:practice:v3:${level ?? 'ALL'}:${effectivePlan}`,
      async () => {
        const where: Prisma.GrammarExerciseWhereInput = {
          grammar: {
            ...(level ? { level } : {}),
            ...(effectivePlan !== 'PRO' ? { isPro: false } : {}),
          },
        };

        const baseSelect = {
          id: true,
          type: true,
          prompt: true,
          hint: true,
          options: true,
          order: true,
          grammar: {
            select: {
              id: true,
              pattern: true,
              meaningVi: true,
              level: true,
              isPro: true,
              orderIndex: true,
              difficulty: true,
            },
          },
        } as const;

        const [lessonDrills, standaloneDrills] = await Promise.all([
          this.prisma.grammarExercise.findMany({
            where: {
              ...where,
              grammar: {
                ...(level ? { level } : {}),
                ...(effectivePlan !== 'PRO' ? { isPro: false } : {}),
                lessonId: { not: null },
              },
            },
            orderBy: [
              { grammar: { level: 'asc' } },
              { grammar: { difficulty: 'asc' } },
              { grammar: { orderIndex: 'asc' } },
              { order: 'asc' },
            ],
            take: 15,
            select: baseSelect,
          }),
          this.prisma.grammarExercise.findMany({
            where: {
              ...where,
              grammar: {
                ...(level ? { level } : {}),
                ...(effectivePlan !== 'PRO' ? { isPro: false } : {}),
                lessonId: null,
              },
            },
            orderBy: [
              { grammar: { level: 'asc' } },
              { grammar: { difficulty: 'asc' } },
              { grammar: { orderIndex: 'asc' } },
              { order: 'asc' },
            ],
            take: 15,
            select: baseSelect,
          }),
        ]);

        const exercises: typeof lessonDrills = [];
        const maxLen = Math.max(lessonDrills.length, standaloneDrills.length);
        for (let i = 0; i < maxLen; i += 1) {
          if (lessonDrills[i]) exercises.push(lessonDrills[i]);
          if (standaloneDrills[i]) exercises.push(standaloneDrills[i]);
        }

        const lockedCount =
          effectivePlan !== 'PRO'
            ? await this.prisma.grammarExercise.count({
                where: {
                  grammar: {
                    ...(level ? { level } : {}),
                    isPro: true,
                  },
                },
              })
            : 0;

        return { exercises, lockedCount };
      },
      1_800_000,
    );
  }

  async checkExercise(dto: CheckExerciseDto, hasPro = false) {
    const effectiveHasPro = Boolean(hasPro) || !isProBillingEnabled();
    const exercise = await this.prisma.grammarExercise.findUnique({
      where: { id: dto.exerciseId },
      include: {
        grammar: {
          select: { isPro: true, lesson: { select: { isPro: true } } },
        },
      },
    });
    if (!exercise) {
      throw new NotFoundException('Không tìm thấy bài tập');
    }
    if (
      (exercise.grammar?.isPro || exercise.grammar?.lesson?.isPro) &&
      !effectiveHasPro
    ) {
      throw new ForbiddenException({
        message: 'Bài tập ngữ pháp này yêu cầu tài khoản Haru Pro',
        code: 'PRO_REQUIRED',
      });
    }
    const isCorrect =
      dto.answer.trim().toLowerCase() ===
      exercise.correctAnswer.trim().toLowerCase();

    return {
      exerciseId: exercise.id,
      isCorrect,
      correctAnswer: exercise.correctAnswer,
      explanation: exercise.explanation,
    };
  }

  async create(dto: CreateGrammarDto) {
    const res = await this.prisma.grammar.create({
      data: {
        ...dto,
        examples: dto.examples ?? [],
      },
    });
    await this.invalidateGrammarCaches();
    return res;
  }

  async update(id: string, dto: UpdateGrammarDto) {
    const res = await this.prisma.grammar.update({ where: { id }, data: dto });
    await this.invalidateGrammarCaches();
    return res;
  }

  async remove(id: string) {
    const res = await this.prisma.grammar.delete({ where: { id } });
    await this.invalidateGrammarCaches();
    return res;
  }

  private invalidateGrammarCaches(): Promise<void> {
    return this.cache.invalidatePrefixesAsync('grammar:', 'lesson:', 'search:');
  }
}
