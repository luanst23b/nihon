import {
  ForbiddenException,
  HttpException,
  HttpStatus,
  UnauthorizedException,
} from '@nestjs/common';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import type { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import type { AiService } from '../ai/ai.service';
import { ReadingService } from './reading.service';
import { gradeTranslationLayer1 } from './reading.utils';

describe('ReadingService', () => {
  const mockCache = {
    getOrSet: jest.fn((_key: string, factory: () => Promise<unknown>) =>
      factory(),
    ),
  } as unknown as CacheService;

  const mockUser: AuthUser = {
    id: 'user-1',
    email: 'learner@haru.jp',
    role: 'STUDENT',
    plan: 'FREE',
  };

  const makeMockPrisma = () => {
    const createAttemptMock = jest.fn().mockResolvedValue({ id: 'att-1' });
    const countAttemptMock = jest.fn().mockResolvedValue(0);
    const prisma = {
      readingPassage: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        count: jest.fn(),
        groupBy: jest.fn(),
      },
      translationSet: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
      },
      translationItem: {
        findUnique: jest.fn(),
      },
      userPracticeAttempt: {
        findMany: jest.fn().mockResolvedValue([]),
        findFirst: jest.fn().mockResolvedValue(null),
        create: createAttemptMock,
        update: jest.fn().mockResolvedValue({ id: 'att-1' }),
        count: countAttemptMock,
      },
    } as unknown as PrismaService;
    return { prisma, createAttemptMock, countAttemptMock };
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('gradeTranslationLayer1', () => {
    const sampleAnswers = [
      {
        ja: '昨日は図書館で日本語を勉強しました。',
        ruby: '昨日[きのう]は図書館[としょかん]で日本語[にほんご]を勉強[べんきょう]しました。',
        note: 'Chuẩn câu quá khứ',
      },
    ];
    const keyTokens = ['昨日', '図書館', '勉強しました'];

    it('accepts exact Kanji answer ignoring spaces and fullwidth punctuation', () => {
      const res = gradeTranslationLayer1({
        userAnswer: '  昨日は　図書館で 日本語を 勉強しました！ ',
        sampleAnswers,
        keyTokens,
      });

      expect(res.matchScore).toBe(100);
      expect(res.status).toBe('EXACT');
      expect(res.passed).toBe(true);
      expect(res.missingHints).toEqual([]);
    });

    it('accepts pure Hiragana answer matching ruby reading', () => {
      const res = gradeTranslationLayer1({
        userAnswer: 'きのうはとしょかんでにほんごをべんきょうしました。',
        sampleAnswers,
        keyTokens,
      });

      expect(res.matchScore).toBe(100);
      expect(res.status).toBe('EXACT');
      expect(res.passed).toBe(true);
    });

    it('returns PARTIAL/NEEDS_WORK with missing hints when incomplete', () => {
      const res = gradeTranslationLayer1({
        userAnswer: 'きのう',
        sampleAnswers,
        keyTokens,
      });

      expect(res.passed).toBe(false);
      expect(res.matchScore).toBeLessThan(70);
      expect(res.matchedTokens).toContain('昨日');
      expect(res.missingHints).toContain('図書館');
    });

    it('accepts mixed Kanji + Hiragana answers via Kana-canonical projection', () => {
      const res = gradeTranslationLayer1({
        userAnswer: 'きのうは図書館で日本語をべんきょうしました。',
        sampleAnswers,
        keyTokens,
      });

      expect(res.matchScore).toBe(100);
      expect(res.status).toBe('EXACT');
      expect(res.passed).toBe(true);
    });

    it('recognizes polite/plain inflection equivalents and multi-reading Kanji', () => {
      const plainRes = gradeTranslationLayer1({
        userAnswer: '昨日は図書館で日本語を勉強した。',
        sampleAnswers,
        keyTokens,
      });
      expect(plainRes.passed).toBe(true);
      expect(plainRes.matchScore).toBeGreaterThanOrEqual(85);
      expect(plainRes.matchedTokens).toContain('勉強しました');

      const multiReadingRes = gradeTranslationLayer1({
        userAnswer: 'あすコーヒーをのみます。',
        sampleAnswers: [
          {
            ja: '明日コーヒーを飲みます。',
            ruby: '明日[あした]コーヒーを飲[の]みます。',
          },
          {
            ja: '明日こーひーを飲みます。',
            ruby: '明日[あす]こーひーを飲[の]みます。',
          },
        ],
        keyTokens: ['明日', 'コーヒー', '飲みます'],
      });
      expect(multiReadingRes.matchScore).toBe(100);
      expect(multiReadingRes.passed).toBe(true);
    });

    it('penalizes keyword-stuffed spam answers instead of granting a false pass', () => {
      const stuffed = gradeTranslationLayer1({
        userAnswer:
          '昨日 図書館 勉強しました 関係ない文章をたくさん入れて長くするテスト用のダミー文字列です',
        sampleAnswers,
        keyTokens,
      });

      expect(stuffed.passed).toBe(false);
      expect(stuffed.matchScore).toBeLessThan(70);
    });
  });

  describe('Reading comprehension grading', () => {
    it('grades answers, returns evidenceQuote, and saves attempt for logged-in user', async () => {
      const { prisma, createAttemptMock } = makeMockPrisma();
      (prisma.readingPassage.findUnique as jest.Mock).mockResolvedValue({
        id: 'p-1',
        slug: 'doc-hieu-n5-01',
        paragraphsVi: ['Đoạn 1', 'Đoạn 2'],
        questions: [
          {
            id: 'q-1',
            orderIndex: 1,
            correctIndex: 1,
            explanationVi: 'Vì câu đầu ghi là chủ nhật.',
            evidenceQuote: '日曜日に公園へ行きました。',
          },
          {
            id: 'q-2',
            orderIndex: 2,
            correctIndex: 2,
            explanationVi: 'Đi cùng bạn Yamada.',
            evidenceQuote: '山田さんと行きました。',
          },
        ],
      });

      const service = new ReadingService(prisma, mockCache);
      const result = await service.submitPassageAnswers(
        'doc-hieu-n5-01',
        { answers: { 'q-1': 1, '2': 0 } },
        mockUser.id,
      );

      expect(result.correctCount).toBe(1);
      expect(result.totalQuestions).toBe(2);
      expect(result.score).toBe(50);
      expect(result.passed).toBe(false);
      expect(result.results[0]).toMatchObject({
        isCorrect: true,
        evidenceQuote: '日曜日に公園へ行きました。',
      });
      expect(result.results[1]).toMatchObject({
        isCorrect: false,
        correctIndex: 2,
      });
      expect(createAttemptMock).toHaveBeenCalledTimes(1);
    });
  });

  describe('checkTranslationItem Layer 2 AI & set auto-completion', () => {
    const mockItem = {
      id: 'item-1',
      orderIndex: 5,
      vietnamesePrompt: 'Hôm qua tôi đã học tiếng Nhật ở thư viện.',
      contextNote: 'Lịch sự です/ます',
      focusGrammar: 'で + Vました',
      sampleAnswers: [
        {
          ja: '昨日は図書館で日本語を勉強しました。',
          ruby: '昨日[きのう]は図書館[としょかん]で日本語[にほんご]を勉強[べんきょう]しました。',
        },
      ],
      keyTokens: ['昨日', '図書館', '勉強しました'],
      breakdown: [
        {
          chunk: '図書館で',
          reading: 'としょかんで',
          role: 'Nơi diễn ra hành động',
          explanationVi: 'Trợ từ で',
        },
      ],
      explanationVi: 'Dùng trợ từ で chỉ nơi chốn xảy ra hành động.',
      set: {
        id: 'set-1',
        slug: 'luyen-dich-n5-01',
        level: 'N5',
        items: Array.from({ length: 7 }, (_, i) => ({ id: `item-${i + 1}` })),
      },
    };

    it('throws UnauthorizedException if guest requests AI Sensei review', async () => {
      const { prisma } = makeMockPrisma();
      (prisma.translationItem.findUnique as jest.Mock).mockResolvedValue(
        mockItem,
      );
      const service = new ReadingService(prisma, mockCache);

      await expect(
        service.checkTranslationItem(
          'item-1',
          {
            userAnswer: '昨日は図書館で日本語を勉強しました。',
            useAiReview: true,
          },
          null,
        ),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('falls back safely to Layer 1 when AI returns null or throws network error', async () => {
      const { prisma, createAttemptMock, countAttemptMock } = makeMockPrisma();
      (prisma.translationItem.findUnique as jest.Mock).mockResolvedValue(
        mockItem,
      );
      countAttemptMock.mockResolvedValue(5);

      const mockAi = {
        reviewTranslationWithSensei: jest
          .fn()
          .mockRejectedValue(new Error('Gemini timeout')),
      } as unknown as AiService;

      const service = new ReadingService(prisma, mockCache, mockAi);
      const res = await service.checkTranslationItem(
        'item-1',
        {
          userAnswer: 'きのうはとしょかんでにほんごをべんきょうしました',
          useAiReview: true,
        },
        mockUser,
        '127.0.0.1',
      );

      expect(res.matchScore).toBe(100);
      expect(res.passed).toBe(true);
      expect(res.aiFeedback).toMatchObject({ fallbackUsed: true });
      expect(res.setProgress).toMatchObject({
        passedItemsCount: 5,
        totalItems: 7,
        setCompleted: true,
      });
      expect(createAttemptMock).toHaveBeenCalledTimes(2);
    });

    it('propagates 429 quota exceeded HttpException cleanly', async () => {
      const { prisma } = makeMockPrisma();
      (prisma.translationItem.findUnique as jest.Mock).mockResolvedValue(
        mockItem,
      );
      const mockAi = {
        reviewTranslationWithSensei: jest
          .fn()
          .mockRejectedValue(
            new HttpException(
              'Bạn đã hết lượt hỏi AI hôm nay',
              HttpStatus.TOO_MANY_REQUESTS,
            ),
          ),
      } as unknown as AiService;

      const service = new ReadingService(prisma, mockCache, mockAi);
      await expect(
        service.checkTranslationItem(
          'item-1',
          { userAnswer: 'test', useAiReview: true },
          mockUser,
        ),
      ).rejects.toThrow(HttpException);
    });
  });

  describe('Half-N5 Pro gating for Reading & Translation', () => {
    it('keeps N5 orderIndex <= 5 free and locks N5 orderIndex > 5 & N4-N1 for FREE users', async () => {
      const { prisma } = makeMockPrisma();
      const basePassage = {
        id: 'p-n5-6',
        slug: 'doc-hieu-n5-06',
        level: 'N5',
        orderIndex: 6,
        isPro: true,
        lengthType: 'MEDIUM',
        title: 'Title',
        titleVi: 'Tiêu đề',
        topic: 'Chủ đề',
        estimatedMinutes: 4,
        charCount: 300,
        contentRuby: '一段目。\n\n二段目。',
        paragraphsVi: ['Đoạn 1', 'Đoạn 2'],
        vocabNotes: [{ word: '日本', reading: 'にほん', meaning: 'Nhật' }],
        grammarNotes: [{ pattern: 'です', meaning: 'là', nuance: 'lịch sự' }],
        questions: [
          {
            id: 'q1',
            orderIndex: 1,
            questionJa: 'Q?',
            questionVi: 'Hỏi?',
            options: ['A', 'B'],
            correctIndex: 0,
            explanationVi: 'Giải thích',
            evidenceQuote: '一段目。',
          },
        ],
      };
      (prisma.readingPassage.findUnique as jest.Mock).mockResolvedValue(
        basePassage,
      );

      const service = new ReadingService(prisma, mockCache);
      const lockedView = await service.getPassageBySlug(
        'doc-hieu-n5-06',
        mockUser,
      );
      expect(lockedView.locked).toBe(true);
      expect(lockedView.paragraphsRuby).toHaveLength(1);
      expect(lockedView.questions).toEqual([]);
      expect(lockedView.paragraphsVi).toEqual([]);

      await expect(
        service.submitPassageAnswers(
          'doc-hieu-n5-06',
          { answers: {} },
          mockUser,
        ),
      ).rejects.toThrow(ForbiddenException);

      const proUser: AuthUser = { ...mockUser, plan: 'PRO' };
      const proView = await service.getPassageBySlug('doc-hieu-n5-06', proUser);
      expect(proView.locked).toBe(false);
      expect(proView.paragraphsRuby).toHaveLength(2);
      expect(proView.questions).toHaveLength(1);
    });
  });
});
