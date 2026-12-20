import { JlptLevel, TestType } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import {
  estimateAbilityEap,
  irt3plFisherInfo,
  irt3plProbability,
  posteriorProbabilityAbove,
  recencyWeightedAverage,
  selectNextItemMfi,
  thetaToDisplayScore,
} from './irt-engine';
import { TestsService } from './tests.service';

describe('TestsService.gradeAnswers & Adaptive JLPT Engine', () => {
  const service = new TestsService(
    {} as unknown as PrismaService,
    {} as unknown as CacheService,
  );

  it('calculates exact score and per-question breakdown', () => {
    const questions = [
      { id: 'q1', correctAnswer: 'は', explanation: 'Chủ đề câu' },
      { id: 'q2', correctAnswer: 'を', explanation: 'Tân ngữ trực tiếp' },
      { id: 'q3', correctAnswer: 'で', explanation: 'Phương tiện' },
      { id: 'q4', correctAnswer: 'へ', explanation: 'Hướng đi' },
    ];
    const submitted = [
      { questionId: 'q1', answer: 'は' },
      { questionId: 'q2', answer: 'を' },
      { questionId: 'q3', answer: 'に' },
      { questionId: 'q4', answer: 'へ' },
    ];

    const graded = service.gradeAnswers(questions, submitted);
    expect(graded.totalQuestions).toBe(4);
    expect(graded.correctCount).toBe(3);
    expect(graded.score).toBe(75);
    expect(graded.results[2].isCorrect).toBe(false);
    expect(graded.results[2].correctAnswer).toBe('で');
  });

  it('adapts difficulty tier and theta across adaptive test answers', async () => {
    const mockPrisma = {
      question: {
        findMany: jest.fn(() =>
          Promise.resolve([
            {
              id: 'aq1',
              prompt: 'Từ ngắn cơ bản N5',
              promptFurigana: null,
              options: ['A', 'B', 'C', 'D'],
              correctAnswer: 'A',
              explanation: 'Giải thích 1',
              test: { type: TestType.VOCAB },
            },
            {
              id: 'aq2',
              prompt: 'Điền trợ từ thích hợp: 昨日友達（　）会いました。',
              promptFurigana: null,
              options: ['A', 'B', 'C', 'D'],
              correctAnswer: 'B',
              explanation: 'Giải thích 2',
              test: { type: TestType.GRAMMAR },
            },
            {
              id: 'aq3',
              prompt:
                'Câu thi thử nâng cao rất dài mô phỏng đề thi JLPT tổng hợp chính thức.',
              promptFurigana: null,
              options: ['A', 'B', 'C', 'D'],
              correctAnswer: 'C',
              explanation: 'Giải thích 3',
              test: { type: TestType.MOCK_JLPT },
            },
          ]),
        ),
      },
    } as unknown as PrismaService;

    const adaptiveSvc = new TestsService(mockPrisma, new CacheService());
    const start = await adaptiveSvc.startAdaptiveTest(
      'u-test',
      { level: JlptLevel.N5, questionCount: 5 },
      'PRO',
    );
    expect(start.question.tier).toBe(2);
    expect(start.totalQuestions).toBe(3);

    const step1 = await adaptiveSvc.submitAdaptiveAnswer('u-test', {
      sessionId: start.sessionId,
      questionId: start.question.id,
      answer: 'B',
    });
    expect(step1.finished).toBe(false);
    expect(step1.estimatedTheta).toBeGreaterThan(50);
    expect(step1.nextQuestion?.tier).toBe(3);

    const step2 = await adaptiveSvc.submitAdaptiveAnswer('u-test', {
      sessionId: start.sessionId,
      questionId: step1.nextQuestion!.id,
      answer: 'WRONG',
    });
    expect(step2.finished).toBe(false);
    expect(step2.nextQuestion?.tier).toBe(1);

    const step3 = await adaptiveSvc.submitAdaptiveAnswer('u-test', {
      sessionId: start.sessionId,
      questionId: step2.nextQuestion!.id,
      answer: 'A',
    });
    expect(step3.finished).toBe(true);
    expect(step3.correctCount).toBe(2);
    expect(step3.estimatedPassProbability).toBeGreaterThan(20);
  });

  it('estimates higher ability for solving hard items than easy items (IRT 3PL)', () => {
    const hardSolved = estimateAbilityEap([
      { a: 1.4, b: 1.2, c: 0.25, isCorrect: true },
      { a: 1.3, b: 0.8, c: 0.25, isCorrect: true },
    ]);
    const easySolved = estimateAbilityEap([
      { a: 1.2, b: -1.1, c: 0.25, isCorrect: true },
      { a: 1.2, b: -0.9, c: 0.25, isCorrect: true },
    ]);

    expect(hardSolved.theta).toBeGreaterThan(easySolved.theta);
    expect(thetaToDisplayScore(hardSolved.theta)).toBeGreaterThan(
      thetaToDisplayScore(easySolved.theta),
    );
    expect(posteriorProbabilityAbove(hardSolved, 0)).toBeGreaterThan(
      posteriorProbabilityAbove(easySolved, 0),
    );
    expect(thetaToDisplayScore(0)).toBe(50);
  });

  it('respects 3PL guessing asymptote and Maximum Fisher Information selection', () => {
    expect(irt3plProbability(-8, { a: 1.4, b: 0, c: 0.25 })).toBeCloseTo(
      0.25,
      3,
    );
    expect(irt3plFisherInfo(0.8, { a: 1.4, b: 0.8, c: 0.25 })).toBeGreaterThan(
      irt3plFisherInfo(0.8, { a: 1.4, b: -1.2, c: 0.25 }),
    );

    const pickedHigh = selectNextItemMfi(
      [
        { id: 'easy', a: 1.2, b: -1.0, c: 0.25, categoryLabel: 'Từ vựng' },
        { id: 'mid', a: 1.3, b: 0.0, c: 0.25, categoryLabel: 'Ngữ pháp' },
        { id: 'hard', a: 1.4, b: 1.0, c: 0.25, categoryLabel: 'Thi thử' },
      ],
      1.1,
    );
    expect(pickedHigh?.id).toBe('hard');

    // Recency weighting gives newer attempts more influence than older ones
    expect(recencyWeightedAverage([92, 85, 50, 40])).toBeGreaterThan(
      recencyWeightedAverage([40, 50, 85, 92]),
    );
  });
});
