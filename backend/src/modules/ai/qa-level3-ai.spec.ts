import { JlptLevel, TestType } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { gradeTranslationLayer1 } from '../reading/reading.utils';
import {
  calculateFsrs,
  computePersonalStabilityMultiplier,
  forecastSrsWorkload,
  fuzzFsrsIntervalDays,
  isLeechCard,
} from '../srs/fsrs';
import {
  estimateAbilityEap,
  posteriorCredibleInterval95,
  thetaToDisplayScore,
} from '../tests/irt-engine';
import { TestsService } from '../tests/tests.service';
import {
  buildCognitiveLearnerProfile,
  computeGlicko2Rating,
  decayBktWithMemory,
  rankStudyActionsBandit,
  updateBktPosterior,
} from './cognitive-learner.engine';
import { LlmCircuitBreaker } from './llm-circuit-breaker';
import { computeJapaneseMoraAlignment } from './sensei-coach.helper';

describe('QA Level 3: Psychometric & AI Engines Invariants', () => {
  it('1. BKT handles cold-start, 50-streak bounds in (0,1), and monotonic decay at 0/7/60/365 days', async () => {
    const emptyPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          jlptLevel: JlptLevel.N5,
          streakDays: 0,
        }),
      },
      srsCard: { findMany: jest.fn().mockResolvedValue([]) },
      testAttempt: { findMany: jest.fn().mockResolvedValue([]) },
      userPracticeAttempt: { findMany: jest.fn().mockResolvedValue([]) },
      lesson: { findMany: jest.fn().mockResolvedValue([]) },
      userProgress: { findMany: jest.fn().mockResolvedValue([]) },
    } as unknown as PrismaService;

    const cold = await buildCognitiveLearnerProfile(emptyPrisma, 'u-cold');
    expect(Number.isFinite(cold.examReadinessPct)).toBe(true);
    expect(cold.examReadinessPct).toBeGreaterThanOrEqual(0);
    expect(cold.examReadinessPct).toBeLessThanOrEqual(100);
    for (const sk of cold.skills) {
      expect(Number.isFinite(sk.masteryProb)).toBe(true);
      expect(sk.masteryProb).toBeGreaterThan(0);
      expect(sk.masteryProb).toBeLessThan(1);
    }

    const params = {
      pInit: 0.25,
      pTransit: 0.2,
      pSlip: 0.08,
      pGuess: 0.2,
      stabilityDays: 10,
    };
    let pWin = params.pInit;
    let pLoss = params.pInit;
    for (let i = 0; i < 50; i += 1) {
      pWin = updateBktPosterior(pWin, true, params);
      pLoss = updateBktPosterior(pLoss, false, params);
      expect(pWin).toBeGreaterThan(0);
      expect(pWin).toBeLessThan(1);
      expect(pLoss).toBeGreaterThan(0);
      expect(pLoss).toBeLessThan(1);
    }
    expect(pWin).toBeGreaterThan(0.95);
    expect(pLoss).toBeLessThan(0.5);

    const decayDays = [0, 7, 60, 365];
    const decayed = decayDays.map((d) => decayBktWithMemory(0.9, d, 14));
    for (let i = 0; i < decayed.length; i += 1) {
      expect(decayed[i]).toBeGreaterThanOrEqual(0);
      if (i > 0) expect(decayed[i]).toBeLessThanOrEqual(decayed[i - 1]);
    }
  });

  it('2. Glicko-2 clamps ratings to [850, 2550], shrinks RD, and penalizes losing easy N5 more than hard N1', () => {
    const wins30 = computeGlicko2Rating(
      JlptLevel.N3,
      Array.from({ length: 30 }, () => ({ opponentRating: 2300, score: 1 })),
    );
    const losses30 = computeGlicko2Rating(
      JlptLevel.N5,
      Array.from({ length: 30 }, () => ({ opponentRating: 900, score: 0 })),
    );
    const singleObs = computeGlicko2Rating(JlptLevel.N3, [
      { opponentRating: 1500, score: 1 },
    ]);

    expect(wins30.rating).toBeGreaterThanOrEqual(850);
    expect(wins30.rating).toBeLessThanOrEqual(2550);
    expect(losses30.rating).toBeGreaterThanOrEqual(850);
    expect(losses30.rating).toBeLessThanOrEqual(2550);
    expect(wins30.ratingDeviation).toBeLessThan(singleObs.ratingDeviation);

    // Same base N3 learner losing to N5 (1120) vs losing to N1 (2220)
    const loseEasyN5 = computeGlicko2Rating(JlptLevel.N3, [
      { opponentRating: 1120, score: 0 },
    ]);
    const loseHardN1 = computeGlicko2Rating(JlptLevel.N3, [
      { opponentRating: 2220, score: 0 },
    ]);
    expect(loseEasyN5.rating).toBeLessThan(loseHardN1.rating);
  });

  it('3. Bandit prioritizes SRS & weak Grammar, and LlmCircuitBreaker cycles CLOSED->OPEN->HALF_OPEN->CLOSED', () => {
    const skills = [
      {
        skill: 'VOCAB' as const,
        labelVi: 'Từ vựng',
        masteryProb: 0.92,
        masteryPct: 92,
        attemptsCount: 25,
        daysSinceLastPractice: 0,
        status: 'STRONG' as const,
        trendAdviceVi: '',
      },
      {
        skill: 'GRAMMAR' as const,
        labelVi: 'Ngữ pháp',
        masteryProb: 0.25,
        masteryPct: 25,
        attemptsCount: 10,
        daysSinceLastPractice: 3,
        status: 'NEEDS_FOCUS' as const,
        trendAdviceVi: '',
      },
      {
        skill: 'KANJI' as const,
        labelVi: 'Kanji',
        masteryProb: 0.7,
        masteryPct: 70,
        attemptsCount: 8,
        daysSinceLastPractice: 1,
        status: 'GROWING' as const,
        trendAdviceVi: '',
      },
      {
        skill: 'READING' as const,
        labelVi: 'Đọc hiểu',
        masteryProb: 0.72,
        masteryPct: 72,
        attemptsCount: 6,
        daysSinceLastPractice: 1,
        status: 'GROWING' as const,
        trendAdviceVi: '',
      },
      {
        skill: 'TRANSLATION' as const,
        labelVi: 'Dịch',
        masteryProb: 0.75,
        masteryPct: 75,
        attemptsCount: 5,
        daysSinceLastPractice: 1,
        status: 'GROWING' as const,
        trendAdviceVi: '',
      },
      {
        skill: 'LISTENING' as const,
        labelVi: 'Nghe',
        masteryProb: 0.78,
        masteryPct: 78,
        attemptsCount: 5,
        daysSinceLastPractice: 1,
        status: 'STRONG' as const,
        trendAdviceVi: '',
      },
      {
        skill: 'SPEAKING' as const,
        labelVi: 'Nói',
        masteryProb: 0.71,
        masteryPct: 71,
        attemptsCount: 5,
        daysSinceLastPractice: 1,
        status: 'GROWING' as const,
        trendAdviceVi: '',
      },
    ];
    const ranked = rankStudyActionsBandit({
      targetLevel: JlptLevel.N5,
      skills,
      dueCardsCount: 30,
      leechCardsCount: 2,
      weakQuestionsCount: 5,
      totalActionsObserved: 64,
    });
    expect(ranked[0].actionId).toBe('srs-urgent');
    expect(ranked.slice(0, 3).map((a) => a.actionId)).toContain(
      'bandit-remedy-grammar',
    );
    const rankedNoWeakCat = rankStudyActionsBandit({
      targetLevel: JlptLevel.N5,
      skills,
      dueCardsCount: 30,
      leechCardsCount: 2,
      weakQuestionsCount: 0,
      totalActionsObserved: 64,
    });
    expect(rankedNoWeakCat[0].actionId).toBe('srs-urgent');
    expect(rankedNoWeakCat[1].actionId).toBe('bandit-remedy-grammar');

    // Circuit Breaker test
    let now = 1_000_000;
    const cb = new LlmCircuitBreaker({
      failureThreshold: 2,
      baseCooldownMs: 10_000,
      nowFn: () => now,
    });
    const key = 'gemini:gemini-3-flash-preview';
    expect(cb.getState(key)).toBe('CLOSED');
    expect(cb.tryAcquire(key)).toBe(true);
    cb.recordFailure(key, 'server_or_timeout');
    expect(cb.getState(key)).toBe('CLOSED');
    cb.recordFailure(key, 'server_or_timeout');
    expect(cb.getState(key)).toBe('OPEN');
    expect(cb.tryAcquire(key)).toBe(false);

    now += 10_500;
    expect(cb.getState(key)).toBe('HALF_OPEN');
    // Half-Open admits strictly 1 probe
    expect(cb.tryAcquire(key)).toBe(true);
    expect(cb.tryAcquire(key)).toBe(false);
    cb.recordSuccess(key, 420);
    expect(cb.getState(key)).toBe('CLOSED');
    expect(cb.tryAcquire(key)).toBe(true);
  });

  it('4. KL-IRT 3PL runs 20 unique items for all-correct & all-wrong profiles, narrows CI95, and computes skillBreakdown', async () => {
    const items = Array.from({ length: 24 }, (_, idx) => {
      const tierType =
        idx % 3 === 0
          ? TestType.VOCAB
          : idx % 3 === 1
            ? TestType.GRAMMAR
            : TestType.MOCK_JLPT;
      const prompt =
        idx % 3 === 2
          ? `Câu thi tổng hợp phân tích ngữ cảnh nâng cao dài để đo khả năng đọc câu số ${idx + 1}`
          : idx % 3 === 1
            ? `Điền trợ từ đúng cho câu ${idx + 1}: 昨日（\u3000）行きました。`
            : `Từ ngắn ${idx + 1}`;
      return {
        id: `q-20-${idx + 1}`,
        prompt,
        promptFurigana: null,
        options: ['OPT_A', 'OPT_B', 'OPT_C', 'OPT_D'],
        correctAnswer: 'OPT_A',
        explanation: `Exp ${idx + 1}`,
        test: { type: tierType },
      };
    });

    const mockPrisma = {
      question: { findMany: jest.fn().mockResolvedValue(items) },
      user: { findUnique: jest.fn().mockResolvedValue(null) },
    } as unknown as PrismaService;

    const runProfile = async (alwaysRight: boolean) => {
      const svc = new TestsService(mockPrisma, new CacheService());
      const start = await svc.startAdaptiveTest(
        'u-cat',
        { level: JlptLevel.N5, questionCount: 20 },
        'PRO',
      );
      expect(start.totalQuestions).toBe(20);
      const askedIds: string[] = [start.question.id];
      let currentQ = start.question;
      let finalRes: Awaited<
        ReturnType<TestsService['submitAdaptiveAnswer']>
      > | null = null;

      for (let step = 0; step < 20; step += 1) {
        const res = await svc.submitAdaptiveAnswer('u-cat', {
          sessionId: start.sessionId,
          questionId: currentQ.id,
          answer: alwaysRight ? 'OPT_A' : 'OPT_D',
        });
        finalRes = res;
        if (res.nextQuestion) {
          askedIds.push(res.nextQuestion.id);
          currentQ = res.nextQuestion;
        }
      }
      return { askedIds, finalRes };
    };

    const [strong, weak] = await Promise.all([
      runProfile(true),
      runProfile(false),
    ]);
    expect(strong.askedIds).toHaveLength(20);
    expect(new Set(strong.askedIds).size).toBe(20);
    expect(weak.askedIds).toHaveLength(20);
    expect(new Set(weak.askedIds).size).toBe(20);

    expect(strong.finalRes?.finished).toBe(true);
    expect(weak.finalRes?.finished).toBe(true);
    expect(strong.finalRes?.estimatedTheta ?? 0).toBeGreaterThan(
      weak.finalRes?.estimatedTheta ?? 100,
    );

    const strongCi = strong.finalRes?.thetaCi95 as [number, number];
    expect(strongCi[1]).toBeGreaterThan(strongCi[0]);
    const initialEap = estimateAbilityEap([]);
    const initialCi = posteriorCredibleInterval95(initialEap);
    expect(strong.finalRes?.thetaSe ?? 9).toBeLessThan(1.0);
    expect(strongCi[1] - strongCi[0]).toBeLessThan(
      thetaToDisplayScore(initialCi[1]) - thetaToDisplayScore(initialCi[0]),
    );

    expect(strong.finalRes?.skillBreakdown?.length).toBeGreaterThanOrEqual(2);
    expect(weak.finalRes?.skillBreakdown?.every((s) => s.correct === 0)).toBe(
      true,
    );
    expect(
      strong.finalRes?.skillBreakdown?.every((s) => s.correct === s.total),
    ).toBe(true);
  });

  it('5. FSRS-5++ enforces [0.80, 1.25] bounds, 100-card fuzz spread + determinism, leech, & 7-day forecast', () => {
    const lowMult = computePersonalStabilityMultiplier({
      totalReviewed: 100,
      totalLapses: 100,
      avgDifficulty: 10,
    });
    const highMult = computePersonalStabilityMultiplier({
      totalReviewed: 100,
      totalLapses: 0,
      avgDifficulty: 1,
    });
    expect(lowMult).toBeGreaterThanOrEqual(0.8);
    expect(lowMult).toBeLessThanOrEqual(1.25);
    expect(highMult).toBeGreaterThanOrEqual(0.8);
    expect(highMult).toBeLessThanOrEqual(1.25);
    expect(highMult).toBeGreaterThan(1.0);
    expect(lowMult).toBeLessThan(1.0);

    const fuzzed = Array.from({ length: 100 }, (_, i) =>
      fuzzFsrsIntervalDays(30, `card-${i}:5`),
    );
    expect(new Set(fuzzed).size).toBeGreaterThan(2);
    for (let i = 0; i < 100; i += 1) {
      expect(fuzzFsrsIntervalDays(30, `card-${i}:5`)).toBe(fuzzed[i]);
    }

    let state = {
      reps: 1,
      lapses: 0,
      stability: 4,
      difficulty: 5,
      state: 'REVIEW' as const,
    };
    for (let i = 0; i < 5; i += 1) {
      const next = calculateFsrs(state, 0, 1);
      state = {
        reps: next.reps,
        lapses: next.lapses,
        stability: next.stability,
        difficulty: next.difficulty,
        state: 'RELEARNING' as unknown as 'REVIEW',
      };
    }
    expect(
      isLeechCard({ lapses: state.lapses, stability: state.stability }),
    ).toBe(true);

    const now = new Date('2026-12-28T00:00:00Z');
    const forecast = forecastSrsWorkload(
      [
        { dueDate: new Date(now.getTime() - 1000), stability: 2, interval: 1 },
        {
          dueDate: new Date(now.getTime() + 86_400_000),
          stability: 4,
          interval: 2,
        },
        {
          dueDate: new Date(now.getTime() + 3 * 86_400_000),
          stability: 6,
          interval: 4,
        },
      ],
      now,
      7,
    );
    expect(forecast).toHaveLength(7);
    expect(forecast.reduce((acc, d) => acc + d.dueCount, 0)).toBe(3);
  });

  it('6. Mora alignment catches long vowels, small yoon, sokuon drops & particle mismatches', () => {
    const oba = computeJapaneseMoraAlignment('おばさん', 'おばあさん');
    expect(oba.missingLongVowels).toBe(true);
    expect(oba.moraAccuracy).toBeLessThan(90);

    const hospital = computeJapaneseMoraAlignment('びよういん', 'びょういん');
    expect(hospital.moraAccuracy).toBeLessThan(100);

    const stamp = computeJapaneseMoraAlignment('きて', 'きって');
    expect(stamp.missingSokuon).toBe(true);
    expect(stamp.moraAccuracy).toBeLessThan(85);

    const writer = computeJapaneseMoraAlignment('さか', 'さっか');
    expect(writer.missingSokuon).toBe(true);
    expect(writer.moraAccuracy).toBeLessThan(85);

    const particle = computeJapaneseMoraAlignment(
      '学校を行きます',
      '学校へ行きます',
    );
    expect(particle.moraAccuracy).toBeLessThan(100);
  });

  it('7. Translation Layer 1 blocks Polarity/Tense flips and accepts pure Kana or polite o-prefix', () => {
    const polarity = gradeTranslationLayer1({
      userAnswer: 'きのうすしをたべませんでした',
      sampleAnswers: [
        {
          ja: '昨日寿司を食べました。',
          ruby: '昨日[きのう]寿司[すし]を食[た]べました。',
        },
      ],
      keyTokens: ['寿司'],
    });
    expect(polarity.passed).toBe(false);
    expect(polarity.matchScore).toBeLessThanOrEqual(54);
    expect(polarity.missingHints).toContain('Thể Khẳng định / Phủ định');

    const tense = gradeTranslationLayer1({
      userAnswer: 'すしをたべます',
      sampleAnswers: [
        {
          ja: '昨日寿司を食べました。',
          ruby: '昨日[きのう]寿司[すし]を食[た]べました。',
        },
      ],
      keyTokens: ['寿司'],
    });
    expect(tense.passed).toBe(false);
    expect(tense.matchScore).toBeLessThanOrEqual(64);
    expect(tense.missingHints).toContain('Thì Quá khứ / Hiện tại');

    const kanaMatch = gradeTranslationLayer1({
      userAnswer: 'わたしはこーひーをのみます',
      sampleAnswers: [
        {
          ja: '私はコーヒーを飲みます。',
          ruby: '私[わたし]はコーヒーを飲[の]みます。',
        },
      ],
      keyTokens: ['コーヒー'],
    });
    expect(kanaMatch.passed).toBe(true);
    expect(kanaMatch.matchScore).toBe(100);

    const oPrefix = gradeTranslationLayer1({
      userAnswer: 'おちゃをのみます',
      sampleAnswers: [
        { ja: '茶を飲みます。', ruby: '茶[ちゃ]を飲[の]みます。' },
      ],
      keyTokens: ['茶'],
    });
    expect(oPrefix.passed).toBe(true);
  });
});
