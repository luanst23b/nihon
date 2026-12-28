import { JlptLevel } from '@prisma/client';
import {
  buildCognitiveLearnerProfile,
  computeGlicko2Rating,
  decayBktWithMemory,
  rankStudyActionsBandit,
  updateBktPosterior,
} from './cognitive-learner.engine';
import { computeJapaneseMoraAlignment } from './sensei-coach.helper';
import {
  calculateFsrs,
  computePersonalStabilityMultiplier,
  forecastSrsWorkload,
  fuzzFsrsIntervalDays,
  isLeechCard,
} from '../srs/fsrs';
import {
  estimateAbilityEap,
  irt3plKlInfo,
  posteriorCredibleInterval95,
  selectNextItemMfi,
} from '../tests/irt-engine';
import { gradeTranslationLayer1 } from '../reading/reading.utils';
import type { PrismaService } from '../../prisma/prisma.service';

describe('Ultra-Strong Haru AI & Psychometric Engines', () => {
  it('updates Hidden Markov BKT mastery monotonically and decays smoothly over idle days', () => {
    const params = {
      pInit: 0.25,
      pTransit: 0.2,
      pSlip: 0.08,
      pGuess: 0.2,
      stabilityDays: 10,
    };

    const p1 = updateBktPosterior(params.pInit, true, params);
    const p2 = updateBktPosterior(p1, true, params);
    const pAfterMiss = updateBktPosterior(p2, false, params);

    expect(p1).toBeGreaterThan(params.pInit);
    expect(p2).toBeGreaterThan(p1);
    expect(pAfterMiss).toBeLessThan(p2);

    const decayed = decayBktWithMemory(p2, 14, params.stabilityDays);
    expect(decayed).toBeLessThan(p2);
    expect(decayed).toBeGreaterThan(0.18);
  });

  it('estimates Glicko-2 skill rating & JLPT tier equivalence with shrinking RD uncertainty', () => {
    const sparse = computeGlicko2Rating(JlptLevel.N5, [
      { opponentRating: 1120, score: 1 },
    ]);
    const richStrong = computeGlicko2Rating(
      JlptLevel.N4,
      Array.from({ length: 18 }, (_, i) => ({
        opponentRating: 1500 + (i % 3) * 150,
        score: 0.92,
      })),
    );
    const richWeak = computeGlicko2Rating(
      JlptLevel.N4,
      Array.from({ length: 18 }, () => ({
        opponentRating: 1380,
        score: 0.15,
      })),
    );

    expect(richStrong.rating).toBeGreaterThan(richWeak.rating + 200);
    expect(richStrong.ratingDeviation).toBeLessThan(sparse.ratingDeviation);
    expect(['N3', 'N2', 'N1']).toContain(richStrong.estimatedJlpt);
  });

  it('computes Kullback-Leibler divergence CAT info & 95% credible intervals', () => {
    const eap = estimateAbilityEap([
      { a: 1.3, b: 0.0, c: 0.25, isCorrect: true },
      { a: 1.4, b: 0.8, c: 0.25, isCorrect: false },
    ]);
    const wellMatchedKl = irt3plKlInfo(eap, { a: 1.4, b: eap.theta, c: 0.25 });
    const extremeKl = irt3plKlInfo(eap, { a: 1.4, b: -3.2, c: 0.25 });
    expect(wellMatchedKl).toBeGreaterThan(extremeKl);

    const [ciLow, ciHigh] = posteriorCredibleInterval95(eap);
    expect(ciLow).toBeLessThan(eap.theta);
    expect(ciHigh).toBeGreaterThan(eap.theta);

    const picked = selectNextItemMfi(
      [
        { id: 'easy', a: 1.2, b: -2.5, c: 0.25, categoryLabel: 'VOCAB' },
        {
          id: 'target',
          a: 1.5,
          b: eap.theta,
          c: 0.25,
          categoryLabel: 'GRAMMAR',
        },
      ],
      eap.theta,
      { eap },
    );
    expect(picked?.id).toBe('target');
  });

  it('calibrates FSRS-5++ personal multiplier, interval fuzz, leech flagging & 7-day forecast', () => {
    const fastMult = computePersonalStabilityMultiplier({
      totalReviewed: 40,
      totalLapses: 1,
      avgDifficulty: 3.5,
    });
    const slowMult = computePersonalStabilityMultiplier({
      totalReviewed: 40,
      totalLapses: 22,
      avgDifficulty: 7.5,
    });
    expect(fastMult).toBeGreaterThan(1.0);
    expect(slowMult).toBeLessThan(1.0);

    const f1 = fuzzFsrsIntervalDays(20, 'v-abc:4');
    const f2 = fuzzFsrsIntervalDays(20, 'v-abc:4');
    expect(f1).toBe(f2);
    expect(f1).toBeGreaterThanOrEqual(18);
    expect(f1).toBeLessThanOrEqual(22);

    expect(isLeechCard({ lapses: 5, stability: 1.5 })).toBe(true);
    expect(isLeechCard({ lapses: 0, stability: 12 })).toBe(false);

    const leechCardRes = calculateFsrs(
      { reps: 2, lapses: 4, stability: 3, difficulty: 8, state: 'RELEARNING' },
      4,
      3,
    );
    expect(leechCardRes.isLeech).toBe(true);

    const now = new Date('2026-12-28T00:00:00Z');
    const forecast = forecastSrsWorkload(
      [
        {
          dueDate: new Date(now.getTime() - 3600_000),
          lastReviewedAt: new Date(now.getTime() - 86_400_000),
          stability: 2,
          interval: 1,
        },
        {
          dueDate: new Date(now.getTime() + 2 * 86_400_000),
          lastReviewedAt: new Date(now.getTime() - 86_400_000),
          stability: 12,
          interval: 3,
        },
      ],
      now,
      7,
    );
    expect(forecast).toHaveLength(7);
    expect(forecast[0].dueCount).toBe(1);
    expect(forecast[2].dueCount).toBe(1);
  });

  it('detects Japanese Mora drops (long vowel / sokuon) & translation polarity flips', () => {
    const moraMiss = computeJapaneseMoraAlignment(
      'こひをきて',
      'コーヒーをきって',
    );
    expect(moraMiss.missingLongVowels).toBe(true);
    expect(moraMiss.missingSokuon).toBe(true);
    expect(moraMiss.moraAccuracy).toBeLessThan(80);

    const exactMora = computeJapaneseMoraAlignment(
      'コーヒーをきって',
      'コーヒーをきって',
    );
    expect(exactMora.moraAccuracy).toBe(100);
    expect(exactMora.missingLongVowels).toBe(false);

    const flippedGrade = gradeTranslationLayer1({
      userAnswer: 'わたしはまいにちコーヒーをのみます',
      sampleAnswers: [
        {
          ja: 'わたしは毎日コーヒーを飲みません。',
          ruby: 'わたしは毎日[まいにち]コーヒーを飲[の]みません。',
        },
      ],
      keyTokens: ['コーヒー'],
    });
    expect(flippedGrade.passed).toBe(false);
    expect(flippedGrade.matchScore).toBeLessThanOrEqual(54);
    expect(flippedGrade.missingHints).toContain('Thể Khẳng định / Phủ định');
  });

  it('synthesizes full Cognitive Learner Profile safely with Bandit ranking', async () => {
    const now = new Date();
    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          jlptLevel: JlptLevel.N4,
          streakDays: 6,
        }),
      },
      srsCard: {
        findMany: jest.fn().mockResolvedValue([
          {
            stability: 1.5,
            difficulty: 7.5,
            lapses: 4,
            reps: 1,
            dueDate: new Date(now.getTime() - 1000),
            lastReviewedAt: new Date(now.getTime() - 2 * 86_400_000),
          },
        ]),
      },
      testAttempt: {
        findMany: jest.fn().mockResolvedValue([
          {
            score: 85,
            finishedAt: new Date(now.getTime() - 3600_000),
            answers: [{ isCorrect: true }, { isCorrect: false }],
            test: { type: 'VOCAB', level: JlptLevel.N4 },
          },
        ]),
      },
      userPracticeAttempt: {
        findMany: jest.fn().mockResolvedValue([
          {
            type: 'TRANSLATION_ITEM',
            score: 40,
            passed: false,
            createdAt: new Date(now.getTime() - 7200_000),
            meta: { level: 'N4' },
          },
        ]),
      },
      lesson: {
        findMany: jest.fn().mockResolvedValue([
          {
            id: 'l-26',
            slug: 'n4-bai-26',
            title: 'Bài 26',
            order: 26,
            course: { level: JlptLevel.N4 },
          },
        ]),
      },
      userProgress: {
        findMany: jest.fn().mockResolvedValue([]),
      },
    } as unknown as PrismaService;

    const profile = await buildCognitiveLearnerProfile(
      mockPrisma,
      'u-cog',
      now,
    );
    expect(profile.targetLevel).toBe(JlptLevel.N4);
    expect(profile.leechCardsCount).toBe(1);
    expect(profile.dueCardsCount).toBe(1);
    expect(profile.skills).toHaveLength(7);
    expect(profile.nextBestActions.length).toBeGreaterThanOrEqual(2);
    expect(profile.nextBestActions[0].actionId).toBe('srs-urgent');

    const emptyBandit = rankStudyActionsBandit({
      targetLevel: JlptLevel.N5,
      skills: profile.skills,
      dueCardsCount: 0,
      leechCardsCount: 0,
      weakQuestionsCount: 0,
      totalActionsObserved: 5,
    });
    expect(emptyBandit.length).toBeGreaterThanOrEqual(2);
  });
});
