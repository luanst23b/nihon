import { Injectable, Optional } from '@nestjs/common';
import { isRomaji, toHiragana } from 'wanakana';
import { CacheService } from '../../common/cache/cache.service';
import {
  type AccessActor,
  hasProAccess,
  isProBillingEnabled,
} from '../../common/utils/access';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class SearchService {
  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {}

  async search(rawQuery: string, type = 'all', actor?: AccessActor | null) {
    const q = rawQuery.trim().slice(0, 100);
    if (!q) {
      return { vocabulary: [], kanji: [], grammar: [], lessons: [] };
    }

    const proBilling = isProBillingEnabled();
    const effectiveHasPro = !proBilling || hasProAccess(actor);

    const loader = async () => {
      const kanaCandidate = isRomaji(q) ? toHiragana(q) : q;
      const include = (target: string) => type === 'all' || type === target;

      const fetchVocab = async () => {
        if (!include('vocab')) return [];
        return this.prisma.vocabulary.findMany({
          where: {
            OR: [
              { word: { contains: q, mode: 'insensitive' } },
              { reading: { contains: q, mode: 'insensitive' } },
              { reading: { contains: kanaCandidate, mode: 'insensitive' } },
              { romaji: { contains: q, mode: 'insensitive' } },
              { meaningVi: { contains: q, mode: 'insensitive' } },
            ],
          },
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
          take: 20,
        });
      };

      const fetchKanji = async () => {
        if (!include('kanji')) return [];
        return this.prisma.kanji.findMany({
          where: {
            OR: [
              { char: { contains: q } },
              { sinoVi: { contains: q, mode: 'insensitive' } },
              { meaningVi: { contains: q, mode: 'insensitive' } },
              { onyomi: { contains: q, mode: 'insensitive' } },
              { kunyomi: { contains: q, mode: 'insensitive' } },
            ],
          },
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
        return this.prisma.grammar.findMany({
          where: {
            OR: [
              { pattern: { contains: q, mode: 'insensitive' } },
              { meaningVi: { contains: q, mode: 'insensitive' } },
            ],
          },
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
          take: 15,
        });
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

      return { vocabulary, kanji, grammar, lessons };
    };

    if (this.cache) {
      return this.cache.getOrSet(
        `search:v3:${type}:${q.toLowerCase()}:${effectiveHasPro ? 'PRO' : 'FREE'}`,
        loader,
        300_000,
      );
    }
    return loader();
  }
}
