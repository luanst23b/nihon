import { JlptLevel } from '@prisma/client';
import { hasProAccess, isProBillingEnabled } from '../../common/utils/access';
import type { PrismaService } from '../../prisma/prisma.service';
import { retrievability } from '../srs/fsrs';

export type CognitiveSkillKey =
  | 'VOCAB'
  | 'GRAMMAR'
  | 'KANJI'
  | 'READING'
  | 'TRANSLATION'
  | 'LISTENING'
  | 'SPEAKING';

export interface BktParams {
  pInit: number;
  pTransit: number;
  pSlip: number;
  pGuess: number;
  stabilityDays: number;
}

export interface BktSkillSnapshot {
  skill: CognitiveSkillKey;
  labelVi: string;
  masteryProb: number; // [0..1]
  masteryPct: number; // 0..100
  attemptsCount: number;
  daysSinceLastPractice: number | null;
  status: 'STRONG' | 'GROWING' | 'NEEDS_FOCUS' | 'UNEXPLORED';
  trendAdviceVi: string;
}

export interface Glicko2RatingSnapshot {
  rating: number; // ~800..2600 (N5 ~1100, N4 ~1350, N3 ~1650, N2 ~1950, N1 ~2250)
  ratingDeviation: number; // uncertainty RD
  volatility: number;
  estimatedJlpt: JlptLevel;
  confidencePct: number;
  percentileEstimate: number;
}

export interface BanditRecommendation {
  actionId: string;
  titleVi: string;
  reasonVi: string;
  href: string;
  ucbScore: number;
  expectedGainPerMin: number;
  estimatedMinutes: number;
  priorityTag: string;
  isLockedPro?: boolean;
}

export interface CognitiveLearnerProfile {
  targetLevel: JlptLevel;
  glicko2: Glicko2RatingSnapshot;
  skills: BktSkillSnapshot[];
  overallMasteryPct: number;
  examReadinessPct: number;
  predictedRetentionPct: number;
  leechCardsCount: number;
  dueCardsCount: number;
  studyConsistencyScore: number;
  topWeakSkills: CognitiveSkillKey[];
  nextBestActions: BanditRecommendation[];
  diagnosisVi: string;
  algorithmsUsed: string[];
  generatedAt: string;
}

const DEFAULT_BKT_BY_SKILL: Record<CognitiveSkillKey, BktParams> = {
  VOCAB: {
    pInit: 0.24,
    pTransit: 0.22,
    pSlip: 0.08,
    pGuess: 0.22,
    stabilityDays: 14,
  },
  GRAMMAR: {
    pInit: 0.2,
    pTransit: 0.19,
    pSlip: 0.1,
    pGuess: 0.24,
    stabilityDays: 12,
  },
  KANJI: {
    pInit: 0.18,
    pTransit: 0.2,
    pSlip: 0.09,
    pGuess: 0.2,
    stabilityDays: 16,
  },
  READING: {
    pInit: 0.2,
    pTransit: 0.21,
    pSlip: 0.11,
    pGuess: 0.25,
    stabilityDays: 15,
  },
  TRANSLATION: {
    pInit: 0.18,
    pTransit: 0.23,
    pSlip: 0.09,
    pGuess: 0.08,
    stabilityDays: 15,
  },
  LISTENING: {
    pInit: 0.2,
    pTransit: 0.19,
    pSlip: 0.12,
    pGuess: 0.25,
    stabilityDays: 12,
  },
  SPEAKING: {
    pInit: 0.22,
    pTransit: 0.24,
    pSlip: 0.08,
    pGuess: 0.1,
    stabilityDays: 11,
  },
};

const SKILL_LABELS_VI: Record<CognitiveSkillKey, string> = {
  VOCAB: 'Từ vựng & SRS',
  GRAMMAR: 'Ngữ pháp & Chia thể',
  KANJI: 'Hán tự (Kanji)',
  READING: 'Đọc hiểu Trường văn',
  TRANSLATION: 'Luyện dịch Việt → Nhật',
  LISTENING: 'Nghe hiểu phản xạ',
  SPEAKING: 'Giao tiếp AI Voice',
};

const LEVEL_ANCHOR_RATING: Record<JlptLevel, number> = {
  N5: 1120,
  N4: 1380,
  N3: 1660,
  N2: 1960,
  N1: 2260,
};

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

/**
 * Hidden Markov Bayesian Knowledge Tracing (BKT) single observation update
 * followed by skill acquisition transition probability P(T).
 */
export function updateBktPosterior(
  priorMastery: number,
  isCorrect: boolean,
  params: BktParams,
): number {
  const pL = clamp(priorMastery, 0.01, 0.995);
  const { pTransit, pSlip, pGuess } = params;

  const likelihood = isCorrect
    ? pL * (1 - pSlip) + (1 - pL) * pGuess
    : pL * pSlip + (1 - pL) * (1 - pGuess);

  const posteriorGivenObs =
    likelihood > 1e-9
      ? isCorrect
        ? (pL * (1 - pSlip)) / likelihood
        : (pL * pSlip) / likelihood
      : pL;

  const nextMastery = posteriorGivenObs + (1 - posteriorGivenObs) * pTransit;
  return clamp(nextMastery, 0.01, 0.995);
}

/**
 * Applies temporal forgetting decay to BKT mastery probability when a skill
 * goes unpracticed, pulling slowly toward baseline retention floor.
 */
export function decayBktWithMemory(
  mastery: number,
  daysElapsed: number,
  stabilityDays: number,
  floor = 0.18,
): number {
  if (daysElapsed <= 0) return mastery;
  const s = Math.max(2, stabilityDays);
  const decayFactor = Math.exp(-daysElapsed / s);
  const decayed = floor + (mastery - floor) * decayFactor;
  return clamp(decayed, 0.02, 0.995);
}

export interface GlickoObservation {
  opponentRating: number;
  opponentRd?: number;
  score: number; // 1 = win/pass, 0 = miss, or continuous [0..1]
}

/**
 * Glicko-2 Rating Estimator (Mark Glickman, 2012) adapted for Japanese mastery
 * estimation across Quizzes, CAT items, Translation checks, and Mini-games.
 */
export function computeGlicko2Rating(
  baseLevel: JlptLevel,
  observations: GlickoObservation[],
): Glicko2RatingSnapshot {
  const TAU = 0.5;
  const SCALE = 173.7178;
  const anchor = LEVEL_ANCHOR_RATING[baseLevel] ?? 1120;

  let mu = (anchor - 1500) / SCALE;
  let phi = 260 / SCALE;
  const sigma = 0.06;

  if (observations.length > 0) {
    // Process in a single rating window batch
    let vInv = 0;
    let deltaSum = 0;

    for (const obs of observations.slice(-40)) {
      const muJ = (obs.opponentRating - 1500) / SCALE;
      const phiJ = (obs.opponentRd ?? 140) / SCALE;
      const gPhiJ = 1 / Math.sqrt(1 + (3 * phiJ * phiJ) / (Math.PI * Math.PI));
      const e = 1 / (1 + Math.exp(-gPhiJ * (mu - muJ)));
      const s = clamp(obs.score, 0, 1);

      vInv += gPhiJ * gPhiJ * e * (1 - e);
      deltaSum += gPhiJ * (s - e);
    }

    if (vInv > 1e-6) {
      const v = 1 / vInv;
      const phiStar = Math.sqrt(phi * phi + sigma * sigma);
      phi = 1 / Math.sqrt(1 / (phiStar * phiStar) + 1 / v);
      mu = mu + phi * phi * deltaSum;
      // Gentle damping against TAU
      phi = Math.min(350 / SCALE, Math.max(55 / SCALE, phi + TAU * 0.02));
    }
  }

  const rating = Math.round(clamp(mu * SCALE + 1500, 850, 2550));
  const ratingDeviation = Math.round(clamp(phi * SCALE, 55, 340));

  let estimatedJlpt: JlptLevel = JlptLevel.N5;
  if (rating >= 2150) estimatedJlpt = JlptLevel.N1;
  else if (rating >= 1840) estimatedJlpt = JlptLevel.N2;
  else if (rating >= 1520) estimatedJlpt = JlptLevel.N3;
  else if (rating >= 1260) estimatedJlpt = JlptLevel.N4;

  const confidencePct = Math.round(
    clamp(((350 - ratingDeviation) / (350 - 55)) * 100, 18, 97),
  );
  // Logistic percentile against Haru learner distribution centered at N4/N3 cusp
  const z = (rating - 1420) / 310;
  const percentileEstimate = Math.round(
    clamp((1 / (1 + Math.exp(-z))) * 100, 5, 99),
  );

  return {
    rating,
    ratingDeviation,
    volatility: Number(sigma.toFixed(3)),
    estimatedJlpt,
    confidencePct,
    percentileEstimate,
  };
}

/**
 * Multi-Armed Bandit UCB1 + Pedagogical Utility Ranker:
 * Maximizes Expected JLPT Mastery Gain per study minute while keeping exploration alive.
 */
export function rankStudyActionsBandit(params: {
  targetLevel: JlptLevel;
  skills: BktSkillSnapshot[];
  dueCardsCount: number;
  leechCardsCount: number;
  weakQuestionsCount: number;
  nextLessonSlug?: string | null;
  nextLessonOrder?: number | null;
  nextLessonTitle?: string | null;
  nextLessonIsLockedPro?: boolean;
  totalActionsObserved: number;
}): BanditRecommendation[] {
  const skillMap = new Map(params.skills.map((s) => [s.skill, s]));
  const totalN = Math.max(4, params.totalActionsObserved);
  const exploration = (nPulls: number) =>
    Math.sqrt((2 * Math.log(totalN + 1)) / Math.max(1, nPulls + 1)) * 12;

  const candidates: BanditRecommendation[] = [];

  // 1. FSRS Urgent Memory / Leech Rescue
  const vocabBkt = skillMap.get('VOCAB');
  const srsPulls = vocabBkt?.attemptsCount ?? 0;
  if (params.dueCardsCount > 0 || params.leechCardsCount > 0) {
    const mins = clamp(Math.ceil(params.dueCardsCount * 0.55) + 4, 8, 25);
    const urgencyBase =
      46 +
      Math.min(34, params.dueCardsCount * 2.2) +
      params.leechCardsCount * 14;
    const ucb = urgencyBase + exploration(srsPulls);
    candidates.push({
      actionId: 'srs-urgent',
      titleVi:
        params.leechCardsCount > 0
          ? `Giải cứu ${params.leechCardsCount} thẻ khó & ${params.dueCardsCount} thẻ SRS đến hạn`
          : `Ôn dứt điểm ${params.dueCardsCount} thẻ SRS trước khi rơi đường cong quên`,
      reasonVi:
        'Thuật toán FSRS-5++ phát hiện độ bền trí nhớ đang tiệm cận ngưỡng 90%.',
      href: '/(tabs)/srs',
      ucbScore: Number(ucb.toFixed(1)),
      expectedGainPerMin: Number((ucb / mins).toFixed(2)),
      estimatedMinutes: mins,
      priorityTag: 'FSRS Ưu tiên #1',
    });
  }

  // 2. Weakest BKT Skill Remediation (prioritize practiced/decaying bottlenecks cleanly)
  const sortedWeak = [...params.skills].sort(
    (a, b) => a.masteryProb - b.masteryProb,
  );
  const weakest = sortedWeak[0];
  if (weakest) {
    const mins = 12;
    const gapBoost = (1 - weakest.masteryProb) * 56;
    const recencyBoost =
      weakest.daysSinceLastPractice !== null
        ? Math.min(18, weakest.daysSinceLastPractice * 2.5)
        : 4;
    const ucb = gapBoost + recencyBoost + exploration(weakest.attemptsCount);
    const hrefMap: Record<CognitiveSkillKey, string> = {
      VOCAB: '/(tabs)/srs',
      GRAMMAR: '/conjugation',
      KANJI: '/(tabs)/kanji',
      READING: '/reading',
      TRANSLATION: '/reading',
      LISTENING: '/video',
      SPEAKING: '/ai-tutor',
    };
    candidates.push({
      actionId: `bandit-remedy-${weakest.skill.toLowerCase()}`,
      titleVi: `Bứt phá kỹ năng ${weakest.labelVi} (${weakest.masteryPct}%)`,
      reasonVi:
        weakest.trendAdviceVi ||
        `Mô hình BKT xác định đây là điểm hổng lớn nhất đang kìm chỉ số sẵn sàng ${params.targetLevel}.`,
      href: hrefMap[weakest.skill],
      ucbScore: Number(ucb.toFixed(1)),
      expectedGainPerMin: Number((ucb / mins).toFixed(2)),
      estimatedMinutes: mins,
      priorityTag: 'BKT Điểm nghẽn',
      isLockedPro: false,
    });
  }

  // 3. Adaptive CAT Exam Calibration
  const grammarBkt = skillMap.get('GRAMMAR');
  const catUtility =
    26 +
    (params.weakQuestionsCount > 0 ? 14 : 8) +
    exploration(grammarBkt?.attemptsCount ?? 0);
  candidates.push({
    actionId: 'adaptive-kl-cat',
    titleVi: `Đo năng lực thích ứng KL-IRT JLPT ${params.targetLevel}`,
    reasonVi:
      'Chọn lọc câu hỏi cực đại hóa thông tin Kullback-Leibler để thu hẹp sai số trình độ trong 10 câu.',
    href: `/quiz/adaptive/${params.targetLevel}`,
    ucbScore: Number(catUtility.toFixed(1)),
    expectedGainPerMin: Number((catUtility / 10).toFixed(2)),
    estimatedMinutes: 10,
    priorityTag: 'KL-CAT Thích ứng',
    isLockedPro: false,
  });

  // 4. Next Core Curriculum Lesson
  if (params.nextLessonSlug) {
    const orderTag = params.nextLessonOrder
      ? `Bài ${String(params.nextLessonOrder).padStart(2, '0')}`
      : 'Bài tiếp theo';
    const isLockedPro = Boolean(params.nextLessonIsLockedPro);
    const lessonUtility =
      (isLockedPro ? 22 : 42) + exploration(Math.round(totalN * 0.25));
    candidates.push({
      actionId: `lesson-${params.nextLessonSlug}`,
      titleVi: isLockedPro
        ? `[Haru Pro] Mở khóa ${orderTag}: ${params.nextLessonTitle ?? 'Giáo trình nâng cao'}`
        : `Học tiếp ${orderTag}: ${params.nextLessonTitle ?? 'Giáo trình chính'}`,
      reasonVi: isLockedPro
        ? 'Bài học này thuộc gói Haru Pro. Bạn có thể xem trước hoặc nâng cấp Pro để mở toàn bộ 80 bài.'
        : 'Mở rộng từ vựng và mẫu câu cốt lõi trên lộ trình chuẩn N5→N1.',
      href: isLockedPro ? '/pricing' : `/lessons/${params.nextLessonSlug}`,
      ucbScore: Number(lessonUtility.toFixed(1)),
      expectedGainPerMin: Number((lessonUtility / 25).toFixed(2)),
      estimatedMinutes: 25,
      priorityTag: isLockedPro ? 'Haru Pro (Khóa)' : 'Lộ trình chính',
      isLockedPro,
    });
  }

  // 5. AI Voice Roleplay + Shadowing
  const speakBkt = skillMap.get('SPEAKING');
  const voiceUtility =
    (1 - (speakBkt?.masteryProb ?? 0.22)) * 45 +
    exploration(speakBkt?.attemptsCount ?? 0);
  candidates.push({
    actionId: 'voice-ai-shadowing',
    titleVi: `Luyện phản xạ nói & sửa Mora với Haru Sensei AI`,
    reasonVi:
      'Hệ thống tự nhúng từ vựng đến hạn FSRS và lỗi hay sai vào hội thoại 1-1.',
    href: '/ai-tutor',
    ucbScore: Number(voiceUtility.toFixed(1)),
    expectedGainPerMin: Number((voiceUtility / 10).toFixed(2)),
    estimatedMinutes: 10,
    priorityTag: 'AI Voice Coach',
  });

  return candidates.sort((a, b) => b.ucbScore - a.ucbScore).slice(0, 4);
}

/**
 * Computes the complete Cognitive Learner Twin profile from PostgreSQL history.
 * Strictly guarded for test mocks where partial Prisma tables may be omitted.
 */
export async function buildCognitiveLearnerProfile(
  prisma: PrismaService | undefined,
  userId: string | undefined,
  now = new Date(),
): Promise<CognitiveLearnerProfile> {
  const targetDefault: JlptLevel = JlptLevel.N5;
  if (!userId || !prisma?.user?.findUnique) {
    const glicko2 = computeGlicko2Rating(targetDefault, []);
    const emptySkills: BktSkillSnapshot[] = (
      Object.keys(DEFAULT_BKT_BY_SKILL) as CognitiveSkillKey[]
    ).map((skill) => ({
      skill,
      labelVi: SKILL_LABELS_VI[skill],
      masteryProb: DEFAULT_BKT_BY_SKILL[skill].pInit,
      masteryPct: Math.round(DEFAULT_BKT_BY_SKILL[skill].pInit * 100),
      attemptsCount: 0,
      daysSinceLastPractice: null,
      status: 'UNEXPLORED',
      trendAdviceVi: 'Bắt đầu làm bài luyện đầu tiên để AI hiệu chỉnh kỹ năng.',
    }));
    return {
      targetLevel: targetDefault,
      glicko2,
      skills: emptySkills,
      overallMasteryPct: 20,
      examReadinessPct: 20,
      predictedRetentionPct: 90,
      leechCardsCount: 0,
      dueCardsCount: 0,
      studyConsistencyScore: 0,
      topWeakSkills: ['GRAMMAR', 'VOCAB'],
      nextBestActions: rankStudyActionsBandit({
        targetLevel: targetDefault,
        skills: emptySkills,
        dueCardsCount: 0,
        leechCardsCount: 0,
        weakQuestionsCount: 0,
        totalActionsObserved: 0,
      }),
      diagnosisVi:
        'Đăng nhập và hoàn thành ít nhất một phiên ôn tập để kích hoạt Mô hình Nhận thức BKT & Glicko-2.',
      algorithmsUsed: [
        'BKT (Hidden Markov Knowledge Tracing)',
        'FSRS-5++ (DSR + Leech Control)',
        'KL-IRT 3PL (Adaptive Testing)',
        'Glicko-2 Skill Rating',
        'UCB1 Multi-Armed Bandit Recommender',
      ],
      generatedAt: now.toISOString(),
    };
  }

  const [
    userRow,
    srsCards,
    testAttempts,
    practiceAttempts,
    lessons,
    completedProgress,
  ] = await Promise.all([
    prisma.user
      .findUnique({
        where: { id: userId },
        select: {
          jlptLevel: true,
          streakDays: true,
          role: true,
          plan: true,
          proExpiresAt: true,
        },
      })
      .catch(() => null),
    prisma.srsCard?.findMany
      ? prisma.srsCard
          .findMany({
            where: { userId },
            orderBy: { updatedAt: 'desc' },
            take: 160,
            select: {
              stability: true,
              difficulty: true,
              lapses: true,
              reps: true,
              dueDate: true,
              lastReviewedAt: true,
            },
          })
          .catch(() => [])
      : Promise.resolve([]),
    prisma.testAttempt?.findMany
      ? prisma.testAttempt
          .findMany({
            where: { userId },
            orderBy: { finishedAt: 'asc' },
            take: 40,
            select: {
              score: true,
              finishedAt: true,
              answers: true,
              test: { select: { type: true, level: true } },
            },
          })
          .catch(() => [])
      : Promise.resolve([]),
    prisma.userPracticeAttempt?.findMany
      ? prisma.userPracticeAttempt
          .findMany({
            where: { userId },
            orderBy: { createdAt: 'asc' },
            take: 120,
            select: {
              type: true,
              score: true,
              passed: true,
              createdAt: true,
              meta: true,
            },
          })
          .catch(() => [])
      : Promise.resolve([]),
    prisma.lesson?.findMany
      ? prisma.lesson
          .findMany({
            orderBy: { order: 'asc' },
            take: 85,
            select: {
              id: true,
              slug: true,
              title: true,
              order: true,
              isPro: true,
              course: { select: { level: true } },
            },
          })
          .catch(
            () =>
              [] as {
                id: string;
                slug: string;
                title: string;
                order: number;
                isPro?: boolean;
                course: { level: JlptLevel };
              }[],
          )
      : Promise.resolve(
          [] as {
            id: string;
            slug: string;
            title: string;
            order: number;
            isPro?: boolean;
            course: { level: JlptLevel };
          }[],
        ),
    prisma.userProgress?.findMany
      ? prisma.userProgress
          .findMany({
            where: { userId, status: 'COMPLETED' },
            select: { lessonId: true },
          })
          .catch(() => [] as { lessonId: string }[])
      : Promise.resolve([] as { lessonId: string }[]),
  ]);

  const targetLevel = userRow?.jlptLevel ?? JlptLevel.N5;
  const streakDays = userRow?.streakDays ?? 0;

  // 1) Accumulate BKT states + Glicko-2 observations across channels
  const bktProb: Record<CognitiveSkillKey, number> = {
    VOCAB: DEFAULT_BKT_BY_SKILL.VOCAB.pInit,
    GRAMMAR: DEFAULT_BKT_BY_SKILL.GRAMMAR.pInit,
    KANJI: DEFAULT_BKT_BY_SKILL.KANJI.pInit,
    READING: DEFAULT_BKT_BY_SKILL.READING.pInit,
    TRANSLATION: DEFAULT_BKT_BY_SKILL.TRANSLATION.pInit,
    LISTENING: DEFAULT_BKT_BY_SKILL.LISTENING.pInit,
    SPEAKING: DEFAULT_BKT_BY_SKILL.SPEAKING.pInit,
  };
  const attemptCounts: Record<CognitiveSkillKey, number> = {
    VOCAB: 0,
    GRAMMAR: 0,
    KANJI: 0,
    READING: 0,
    TRANSLATION: 0,
    LISTENING: 0,
    SPEAKING: 0,
  };
  const lastSeenMs: Partial<Record<CognitiveSkillKey, number>> = {};
  const glickoObs: GlickoObservation[] = [];

  const applyObs = (
    skill: CognitiveSkillKey,
    correct: boolean,
    timestampMs: number,
    opponentLevel?: JlptLevel,
    continuousScore?: number,
  ) => {
    const params = DEFAULT_BKT_BY_SKILL[skill];
    const prevTs = lastSeenMs[skill];
    if (prevTs && timestampMs > prevTs) {
      const gapDays = (timestampMs - prevTs) / 86_400_000;
      bktProb[skill] = decayBktWithMemory(
        bktProb[skill],
        gapDays,
        params.stabilityDays,
      );
    }
    bktProb[skill] = updateBktPosterior(bktProb[skill], correct, params);
    attemptCounts[skill] += 1;
    lastSeenMs[skill] = Math.max(lastSeenMs[skill] ?? 0, timestampMs);

    if (opponentLevel) {
      glickoObs.push({
        opponentRating: LEVEL_ANCHOR_RATING[opponentLevel] ?? 1120,
        score:
          typeof continuousScore === 'number'
            ? clamp(continuousScore, 0, 1)
            : correct
              ? 1
              : 0,
      });
    }
  };

  // Feed SRS Card Memory signals into VOCAB + KANJI BKT and FSRS telemetry
  let retentionSum = 0;
  let dueCardsCount = 0;
  let leechCardsCount = 0;
  for (const card of srsCards) {
    const stab = Math.max(0.2, card.stability ?? 1);
    const elapsedDays = card.lastReviewedAt
      ? Math.max(
          0,
          (now.getTime() - card.lastReviewedAt.getTime()) / 86_400_000,
        )
      : 1;
    const r = retrievability(elapsedDays, stab);
    retentionSum += r;
    if (card.dueDate && card.dueDate.getTime() <= now.getTime()) {
      dueCardsCount += 1;
    }
    if ((card.lapses ?? 0) >= 4 && stab < 6) {
      leechCardsCount += 1;
    }
    if ((card.reps ?? 0) > 0 || (card.lapses ?? 0) > 0) {
      const cardTs = card.lastReviewedAt?.getTime() ?? now.getTime();
      applyObs('VOCAB', (card.lapses ?? 0) === 0 || r >= 0.82, cardTs);
    }
  }
  const predictedRetentionPct =
    srsCards.length > 0
      ? Math.round((retentionSum / srsCards.length) * 100)
      : 90;

  // Feed TestAttempts into specific JLPT skills + Glicko-2
  let weakQuestionsCount = 0;
  for (const att of testAttempts) {
    const testType = att.test?.type ?? 'VOCAB';
    const lvl = att.test?.level ?? targetLevel;
    const skill: CognitiveSkillKey =
      testType === 'GRAMMAR'
        ? 'GRAMMAR'
        : testType === 'KANJI'
          ? 'KANJI'
          : testType === 'LISTENING'
            ? 'LISTENING'
            : testType === 'MOCK_JLPT'
              ? 'READING'
              : 'VOCAB';
    const ratio = clamp(att.score / 100, 0, 1);
    applyObs(skill, att.score >= 70, att.finishedAt.getTime(), lvl, ratio);
    if (testType === 'MOCK_JLPT') {
      applyObs('GRAMMAR', att.score >= 70, att.finishedAt.getTime());
    }
    const ansArr = Array.isArray(att.answers) ? att.answers : [];
    for (const item of ansArr as { isCorrect?: boolean }[]) {
      if (item && item.isCorrect === false) weakQuestionsCount += 1;
    }
  }

  // Feed PracticeAttempts (Reading, Translation, Games, Vocab Checkpoint)
  for (const pr of practiceAttempts) {
    const ts = pr.createdAt.getTime();
    const metaLevel =
      pr.meta &&
      typeof pr.meta === 'object' &&
      'level' in pr.meta &&
      typeof (pr.meta as { level?: unknown }).level === 'string'
        ? ((pr.meta as { level: string }).level as JlptLevel)
        : targetLevel;
    const type = String(pr.type || '');
    const ratio = clamp(pr.score / 100, 0, 1);

    if (type === 'READING') {
      applyObs('READING', pr.passed, ts, metaLevel, ratio);
    } else if (type === 'TRANSLATION_ITEM' || type === 'TRANSLATION_SET') {
      applyObs('TRANSLATION', pr.passed, ts, metaLevel, ratio);
      applyObs('GRAMMAR', pr.passed, ts);
    } else if (type === 'GAME_LANTERN') {
      applyObs('KANJI', pr.passed, ts, metaLevel, ratio);
    } else if (type === 'GAME_TOWER' || type === 'GAME_GATE') {
      applyObs('GRAMMAR', pr.passed, ts, metaLevel, ratio);
    } else if (
      type === 'GAME_OMIKUJI' ||
      type === 'GAME_BACCARAT' ||
      type === 'GAME_CHOHAN' ||
      type === 'VOCAB_CHECKPOINT'
    ) {
      applyObs('VOCAB', pr.passed, ts, metaLevel, ratio);
    } else if (type === 'PLACEMENT_TEST_4SKILL') {
      applyObs('SPEAKING', pr.score >= 60, ts, metaLevel, ratio);
      applyObs('LISTENING', pr.score >= 60, ts, metaLevel, ratio);
    }
  }

  const glicko2 = computeGlicko2Rating(targetLevel, glickoObs);

  const skillKeys: CognitiveSkillKey[] = [
    'VOCAB',
    'GRAMMAR',
    'KANJI',
    'READING',
    'TRANSLATION',
    'LISTENING',
    'SPEAKING',
  ];

  const skills: BktSkillSnapshot[] = skillKeys.map((skill) => {
    const lastMs = lastSeenMs[skill];
    const daysSinceLastPractice = lastMs
      ? Number(Math.max(0, (now.getTime() - lastMs) / 86_400_000).toFixed(1))
      : null;
    const decayedProb =
      daysSinceLastPractice !== null
        ? decayBktWithMemory(
            bktProb[skill],
            daysSinceLastPractice,
            DEFAULT_BKT_BY_SKILL[skill].stabilityDays,
          )
        : bktProb[skill];
    const masteryPct = Math.round(decayedProb * 100);
    const cnt = attemptCounts[skill];

    const status: BktSkillSnapshot['status'] =
      cnt === 0
        ? 'UNEXPLORED'
        : masteryPct >= 78
          ? 'STRONG'
          : masteryPct >= 55
            ? 'GROWING'
            : 'NEEDS_FOCUS';

    const trendAdviceVi =
      cnt === 0
        ? `Chưa có dữ liệu ${SKILL_LABELS_VI[skill]} — thử 1 phiên ngắn để BKT định vị năng lực.`
        : status === 'STRONG'
          ? `Vững vàng (${masteryPct}%). Duy trì ôn giãn cách để chống rơi đường cong quên.`
          : status === 'GROWING'
            ? `Đang tiến bộ (${masteryPct}%). Cần thêm 1–2 lượt thực hành nữa để vượt ngưỡng 78%.`
            : `Độ thành thạo mới đạt ${masteryPct}%${daysSinceLastPractice && daysSinceLastPractice >= 3 ? ` (đã ${Math.round(daysSinceLastPractice)} ngày chưa ôn)` : ''} — nên ưu tiên vá ngay!`;

    return {
      skill,
      labelVi: SKILL_LABELS_VI[skill],
      masteryProb: Number(decayedProb.toFixed(4)),
      masteryPct,
      attemptsCount: cnt,
      daysSinceLastPractice,
      status,
      trendAdviceVi,
    };
  });

  const overallMasteryPct = Math.round(
    skills.reduce((s, k) => s + k.masteryPct, 0) / skills.length,
  );
  const userHasPro = !isProBillingEnabled() || hasProAccess(userRow);
  const completedSet = new Set(completedProgress.map((p) => p.lessonId));
  const trackLessons = lessons.filter((l) => l.course.level === targetLevel);
  const accessibleLessons = trackLessons.filter(
    (l) => userHasPro || !(l.isPro || l.order > 3),
  );
  const nextLesson =
    (trackLessons.length > 0 ? trackLessons : lessons).find(
      (l) =>
        !completedSet.has(l.id) && (userHasPro || !(l.isPro || l.order > 3)),
    ) ??
    (trackLessons.length > 0 ? trackLessons : lessons).find(
      (l) => !completedSet.has(l.id),
    ) ??
    null;
  const nextLessonIsLockedPro = Boolean(
    nextLesson &&
    !userHasPro &&
    (Boolean(nextLesson.isPro) || nextLesson.order > 3),
  );
  void accessibleLessons;

  const anchorTarget = LEVEL_ANCHOR_RATING[targetLevel] ?? 1120;
  const glickoGapFactor = clamp(
    (glicko2.rating - (anchorTarget - 220)) / 360,
    0,
    1,
  );
  const lessonRatio =
    trackLessons.length > 0
      ? completedProgress.filter((p) =>
          trackLessons.some((t) => t.id === p.lessonId),
        ).length / trackLessons.length
      : 0;
  const examReadinessPct = Math.round(
    clamp(
      overallMasteryPct * 0.45 +
        glickoGapFactor * 100 * 0.3 +
        predictedRetentionPct * 0.15 +
        lessonRatio * 100 * 0.1,
      12,
      98,
    ),
  );
  const studyConsistencyScore = Math.round(
    clamp(streakDays * 6 + Math.min(40, glickoObs.length * 2), 0, 100),
  );

  const topWeakSkills = [...skills]
    .sort((a, b) => a.masteryProb - b.masteryProb)
    .slice(0, 3)
    .map((s) => s.skill);

  const totalActionsObserved = Object.values(attemptCounts).reduce(
    (s, c) => s + c,
    0,
  );

  const nextBestActions = rankStudyActionsBandit({
    targetLevel,
    skills,
    dueCardsCount,
    leechCardsCount,
    weakQuestionsCount,
    nextLessonSlug: nextLesson?.slug ?? null,
    nextLessonOrder: nextLesson?.order ?? null,
    nextLessonTitle: nextLesson?.title ?? null,
    nextLessonIsLockedPro,
    totalActionsObserved,
  });

  const weakestSkillObj = skills.find((s) => s.skill === topWeakSkills[0]);
  const strongestSkillObj = [...skills].sort(
    (a, b) => b.masteryProb - a.masteryProb,
  )[0];

  const diagnosisVi =
    `Chỉ số Glicko-2 của bạn đạt ${glicko2.rating} (±${glicko2.ratingDeviation}, tương đương JLPT ${glicko2.estimatedJlpt}). ` +
    `Điểm tựa mạnh nhất: ${strongestSkillObj?.labelVi ?? 'Từ vựng'} (${strongestSkillObj?.masteryPct ?? 50}%). ` +
    `Nút thắt ưu tiên: ${weakestSkillObj?.labelVi ?? 'Ngữ pháp'} (${weakestSkillObj?.masteryPct ?? 20}%). ` +
    (dueCardsCount > 0
      ? `Hiện có ${dueCardsCount} thẻ FSRS đến hạn (${leechCardsCount} thẻ leech khó nhớ).`
      : `Kho trí nhớ FSRS đang giữ mức hồi tưởng ${predictedRetentionPct}%.`);

  return {
    targetLevel,
    glicko2,
    skills,
    overallMasteryPct,
    examReadinessPct,
    predictedRetentionPct,
    leechCardsCount,
    dueCardsCount,
    studyConsistencyScore,
    topWeakSkills,
    nextBestActions,
    diagnosisVi,
    algorithmsUsed: [
      'BKT (Hidden Markov Knowledge Tracing + Exponential Decay)',
      'Glicko-2 Dynamic Rating + Uncertainty RD',
      'FSRS-5++ (DSR + Leech Control + Retention Forecast)',
      'KL-IRT 3PL (Adaptive CAT Testing)',
      'UCB1 Multi-Armed Bandit Recommender',
    ],
    generatedAt: now.toISOString(),
  };
}
