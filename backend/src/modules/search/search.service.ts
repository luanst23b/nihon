import { Injectable, Optional } from '@nestjs/common';
import { isRomaji, toHiragana } from 'wanakana';
import { CacheService } from '../../common/cache/cache.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class SearchService {
  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {}

  async search(rawQuery: string, type = 'all') {
    const q = rawQuery.trim().slice(0, 100);
    if (!q) {
      return { vocabulary: [], kanji: [], grammar: [], lessons: [] };
    }

    const loader = async () => {
      const kanaCandidate = isRomaji(q) ? toHiragana(q) : q;
      const include = (target: string) => type === 'all' || type === target;

      const [vocabulary, kanji, grammar, lessons] = await Promise.all([
        include('vocab')
          ? this.prisma.vocabulary.findMany({
              where: {
                OR: [
                  { word: { contains: q, mode: 'insensitive' } },
                  { reading: { contains: q, mode: 'insensitive' } },
                  { reading: { contains: kanaCandidate, mode: 'insensitive' } },
                  { romaji: { contains: q, mode: 'insensitive' } },
                  { meaningVi: { contains: q, mode: 'insensitive' } },
                ],
              },
              take: 20,
            })
          : Promise.resolve([]),
        include('kanji')
          ? this.prisma.kanji.findMany({
              where: {
                OR: [
                  { char: { contains: q } },
                  { sinoVi: { contains: q, mode: 'insensitive' } },
                  { meaningVi: { contains: q, mode: 'insensitive' } },
                  { onyomi: { contains: q, mode: 'insensitive' } },
                  { kunyomi: { contains: q, mode: 'insensitive' } },
                ],
              },
              take: 15,
            })
          : Promise.resolve([]),
        include('grammar')
          ? this.prisma.grammar.findMany({
              where: {
                OR: [
                  { pattern: { contains: q, mode: 'insensitive' } },
                  { meaningVi: { contains: q, mode: 'insensitive' } },
                ],
              },
              orderBy: [
                { level: 'asc' },
                { difficulty: 'asc' },
                { orderIndex: 'asc' },
                { id: 'asc' },
              ],
              take: 15,
            })
          : Promise.resolve([]),
        include('lesson')
          ? this.prisma.lesson.findMany({
              where: {
                OR: [
                  { title: { contains: q, mode: 'insensitive' } },
                  { summary: { contains: q, mode: 'insensitive' } },
                ],
              },
              take: 10,
              select: { id: true, slug: true, title: true, summary: true },
            })
          : Promise.resolve([]),
      ]);

      return { vocabulary, kanji, grammar, lessons };
    };

    if (this.cache) {
      return this.cache.getOrSet(
        `search:v2:${type}:${q.toLowerCase()}`,
        loader,
        300_000,
      );
    }
    return loader();
  }
}
