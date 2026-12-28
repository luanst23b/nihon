import { SrsService } from './srs.service';
import type { PrismaService } from '../../prisma/prisma.service';

describe('SrsService.getDueCards FSRS memory urgency ranking', () => {
  it('orders cards with lower FSRS retrievability and higher lapses ahead of fresher due cards', async () => {
    const now = Date.now();
    const highRetentionFreshCard = {
      id: 'c-fresh',
      vocabId: 'v-1',
      dueDate: new Date(now - 3600_000),
      lastReviewedAt: new Date(now - 86_400_000), // 1 day ago
      stability: 20, // high stability -> still ~98% retention
      difficulty: 4,
      lapses: 0,
      interval: 20,
      vocabulary: {
        word: 'ねこ',
        reading: 'ねこ',
        meaningVi: 'Mèo',
        kanji: [],
      },
    };
    const urgentLapsedCard = {
      id: 'c-urgent',
      vocabId: 'v-2',
      dueDate: new Date(now - 1800_000), // slightly newer dueDate, much higher forget risk
      lastReviewedAt: new Date(now - 5 * 86_400_000), // 5 days ago
      stability: 0.5, // very fragile memory
      difficulty: 8,
      lapses: 3,
      interval: 1,
      vocabulary: {
        word: '図書館',
        reading: 'としょかん',
        meaningVi: 'Thư viện',
        kanji: [],
      },
    };

    const mockPrisma = {
      srsCard: {
        findMany: jest
          .fn()
          .mockResolvedValue([highRetentionFreshCard, urgentLapsedCard]),
        count: jest.fn().mockResolvedValue(2),
      },
    } as unknown as PrismaService;

    const svc = new SrsService(mockPrisma);
    const res = await svc.getDueCards('u-1', 10);

    expect(res.cards).toHaveLength(2);
    expect(res.cards[0]?.id).toBe('c-urgent');
    expect(res.cards[1]?.id).toBe('c-fresh');
  });
});
