import { Injectable, NotFoundException } from '@nestjs/common';
import { JlptLevel, Prisma } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import { isProBillingEnabled } from '../../common/utils/access';
import { PrismaService } from '../../prisma/prisma.service';
import { getRadicalForKanji } from '../kanji/kanji-radicals';
import {
  CreateCommentDto,
  CreateLessonDto,
  UpdateLessonDto,
} from './lessons.schemas';

@Injectable()
export class LessonsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
  ) {}

  getCourses(level?: JlptLevel) {
    return this.cache.getOrSet(
      `courses:${level ?? 'ALL'}`,
      () =>
        this.prisma.course.findMany({
          where: level ? { level } : undefined,
          orderBy: { order: 'asc' },
          include: {
            lessons: {
              orderBy: { order: 'asc' },
              select: {
                id: true,
                slug: true,
                title: true,
                summary: true,
                isPro: true,
                order: true,
                _count: {
                  select: { vocabulary: true, grammar: true },
                },
              },
            },
          },
        }),
      3_600_000,
    );
  }

  async getLessonBySlug(
    slug: string,
    userId?: string,
    userPlan: 'FREE' | 'PRO' = 'FREE',
  ) {
    const base = await this.cache.getOrSet(
      `lesson:v4:${slug}:${userPlan}`,
      async () => {
        const lesson = await this.prisma.lesson.findUnique({
          where: { slug },
          include: {
            course: true,
            vocabulary: {
              include: {
                kanji: {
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
                },
              },
              orderBy: [
                { orderIndex: 'asc' },
                { createdAt: 'asc' },
                { id: 'asc' },
              ],
            },
            grammar: {
              include: {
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
              orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }],
            },
            tests: {
              take: 1,
              select: {
                id: true,
                title: true,
                timeLimit: true,
                isPro: true,
                _count: { select: { questions: true } },
              },
            },
            comments: {
              where: { parentId: null },
              orderBy: { createdAt: 'desc' },
              take: 50,
              include: {
                user: { select: { id: true, name: true, avatarUrl: true } },
                replies: {
                  orderBy: { createdAt: 'asc' },
                  take: 20,
                  include: {
                    user: { select: { id: true, name: true, avatarUrl: true } },
                  },
                },
              },
            },
          },
        });

        if (!lesson) {
          throw new NotFoundException({
            message: 'Không tìm thấy bài học',
            code: 'LESSON_NOT_FOUND',
          });
        }

        const nextLessons = await this.prisma.lesson.findMany({
          where: {
            courseId: lesson.courseId,
            order: { gt: lesson.order },
          },
          orderBy: { order: 'asc' },
          take: 3,
          select: {
            id: true,
            slug: true,
            title: true,
            isPro: true,
            order: true,
          },
        });

        const locked =
          isProBillingEnabled() &&
          (lesson.isPro || lesson.order > 3) &&
          userPlan !== 'PRO';
        const lessonTest = lesson.tests[0] ?? null;

        const enrichedVocabulary = lesson.vocabulary.map((v) => ({
          ...v,
          kanji: v.kanji.map((k) => ({
            ...k,
            radical: getRadicalForKanji(k.char),
          })),
        }));

        if (locked) {
          const contentObj = (lesson.content || {}) as {
            objectives?: string[];
            dialogue?: unknown[];
          };
          return {
            ...lesson,
            locked: true,
            isLocked: true,
            lessonTest,
            totalVocabularyCount: lesson.vocabulary.length,
            totalGrammarCount: lesson.grammar.length,
            totalExerciseCount: lesson.grammar.reduce(
              (sum, g) => sum + g.exercises.length,
              0,
            ),
            nextLessons,
            content: {
              objectives: contentObj.objectives ?? [],
              dialogue: [],
            },
            vocabulary: enrichedVocabulary.slice(0, 2),
            grammar: [],
          };
        }

        return {
          ...lesson,
          vocabulary: enrichedVocabulary,
          locked: false,
          isLocked: false,
          lessonTest,
          totalVocabularyCount: lesson.vocabulary.length,
          totalGrammarCount: lesson.grammar.length,
          totalExerciseCount: lesson.grammar.reduce(
            (sum, g) => sum + g.exercises.length,
            0,
          ),
          nextLessons,
        };
      },
      1_800_000,
    );

    let userProgress: { status: string; completedAt: Date | null } | null =
      null;
    if (userId) {
      userProgress = await this.prisma.userProgress.findUnique({
        where: { userId_lessonId: { userId, lessonId: base.id } },
        select: { status: true, completedAt: true },
      });
    }

    return { ...base, userProgress };
  }

  async addComment(slug: string, userId: string, dto: CreateCommentDto) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { slug },
      select: { id: true },
    });
    if (!lesson) {
      throw new NotFoundException('Không tìm thấy bài học');
    }
    const created = await this.prisma.comment.create({
      data: {
        lessonId: lesson.id,
        userId,
        body: dto.body,
        parentId: dto.parentId ?? null,
      },
      include: {
        user: { select: { id: true, name: true, avatarUrl: true } },
      },
    });
    await this.cache.invalidatePrefixAsync(`lesson:v4:${slug}:`);
    return created;
  }

  listAllAdmin() {
    return this.prisma.lesson.findMany({
      orderBy: [{ course: { order: 'asc' } }, { order: 'asc' }],
      include: {
        course: { select: { id: true, title: true, level: true } },
        _count: { select: { vocabulary: true, grammar: true } },
      },
    });
  }

  async create(dto: CreateLessonDto) {
    const lesson = await this.prisma.lesson.create({
      data: {
        courseId: dto.courseId,
        slug: dto.slug,
        title: dto.title,
        summary: dto.summary,
        content: (dto.content ?? {
          objectives: [],
          dialogue: [],
        }) as Prisma.InputJsonValue,
        audioUrl: dto.audioUrl,
        isPro: dto.isPro ?? false,
        order: dto.order,
      },
    });
    await this.invalidateCurriculumCaches();
    return lesson;
  }

  async update(id: string, dto: UpdateLessonDto) {
    const lesson = await this.prisma.lesson.update({
      where: { id },
      data: dto,
    });
    await this.invalidateCurriculumCaches();
    return lesson;
  }

  async remove(id: string) {
    const lesson = await this.prisma.lesson.delete({ where: { id } });
    await this.invalidateCurriculumCaches();
    return lesson;
  }

  private invalidateCurriculumCaches(): Promise<void> {
    return this.cache.invalidatePrefixesAsync(
      'courses:',
      'lesson:',
      'vocab:filters:',
      'grammar:filters:',
      'kanji:meta:',
      'search:',
      'tests:',
    );
  }
}
