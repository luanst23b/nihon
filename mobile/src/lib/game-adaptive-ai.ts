import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';
import { shuffleItems } from '@/src/lib/utils';

export type GameDifficulty = 'easy' | 'medium' | 'hard';
export type GamePlayMode = 'random' | 'stage';

export const FREE_GAME_POOL_LIMIT = 50;
export const FREE_GAME_BATCH_SIZE = 10;
export const PRO_GAME_POOL_LIMIT = 1200;
export const PRO_GAME_BATCH_SIZE = 20;

export interface QuestionAiStat {
  wrongCount: number;
  correctCount: number;
  fastCorrectStreak: number;
  avgResponseMs: number;
  mastered: boolean;
  lastPlayedAt: number;
  /** FSRS-Lite continuous memory stability in hours */
  stabilityHours?: number;
  /** Adaptive difficulty estimate in [1..10] */
  difficulty?: number;
  /** Epoch timestamp when retrievability decays below 0.85 */
  nextDueAt?: number;
}

export type GameAiTelemetryMap = Record<string, QuestionAiStat>;

export interface GameAttemptRecord {
  questionId: string;
  label: string;
  isCorrect: boolean;
  responseMs: number;
}

const FAST_MASTER_THRESHOLD_MS = 3800;

/**
 * FSRS-Lite memory retrievability in [0, 1] after `elapsedHours` with stability `stabilityHours`.
 */
export function computeGameRetrievability(
  stat: QuestionAiStat | undefined,
  nowMs = Date.now(),
): number {
  if (!stat) return 0;
  const elapsedHours = Math.max(0, (nowMs - stat.lastPlayedAt) / 3_600_000);
  const stability = Math.max(
    0.5,
    stat.stabilityHours ??
      (stat.mastered ? 120 : stat.wrongCount > 0 ? 2 : 18),
  );
  return Math.exp(-elapsedHours / stability);
}

function sanitizeUserFileKey(userId?: string | null): string {
  const clean = String(userId ?? 'guest').replace(/[^a-zA-Z0-9_-]/g, '');
  return clean || 'guest';
}

function getTelemetryFile(userId?: string | null): File | null {
  if (Platform.OS === 'web') return null;
  try {
    return new File(
      Paths.document,
      `haru-game-ai-${sanitizeUserFileKey(userId)}.json`,
    );
  } catch {
    return null;
  }
}

export async function loadGameAiTelemetry(
  userId?: string | null,
): Promise<GameAiTelemetryMap> {
  if (Platform.OS === 'web') {
    try {
      const raw =
        typeof window !== 'undefined'
          ? window.localStorage.getItem(`haru_game_ai_${sanitizeUserFileKey(userId)}`)
          : null;
      return raw ? (JSON.parse(raw) as GameAiTelemetryMap) : {};
    } catch {
      return {};
    }
  }
  const file = getTelemetryFile(userId);
  if (!file || !file.exists) return {};
  try {
    const text = await file.text();
    const parsed = JSON.parse(text) as unknown;
    return parsed && typeof parsed === 'object'
      ? (parsed as GameAiTelemetryMap)
      : {};
  } catch {
    return {};
  }
}

export async function saveGameAiTelemetry(
  telemetry: GameAiTelemetryMap,
  userId?: string | null,
): Promise<void> {
  const keys = Object.keys(telemetry);
  const compact: GameAiTelemetryMap = {};
  const recentKeys =
    keys.length > 1500
      ? keys
          .sort(
            (a, b) =>
              (telemetry[b]?.lastPlayedAt ?? 0) -
              (telemetry[a]?.lastPlayedAt ?? 0),
          )
          .slice(0, 1500)
      : keys;
  for (const k of recentKeys) {
    compact[k] = telemetry[k];
  }

  const serialized = JSON.stringify(compact);
  if (Platform.OS === 'web') {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(
          `haru_game_ai_${sanitizeUserFileKey(userId)}`,
          serialized,
        );
      }
    } catch {
      // ignore storage failure
    }
    return;
  }
  const file = getTelemetryFile(userId);
  if (!file) return;
  try {
    if (!file.exists) {
      file.create({ intermediates: true, overwrite: true });
    }
    await file.write(serialized);
  } catch {
    // Non-fatal local persistence error
  }
}

/**
 * Update per-question telemetry after an answer using FSRS-Lite continuous
 * memory stability & adaptive difficulty.
 * Questions answered fast and cleanly grow exponential stability and mark `mastered`;
 * missed questions sharply cut stability & raise difficulty so AI resurfaces them quickly.
 */
export function recordQuestionOutcome(
  prevMap: GameAiTelemetryMap,
  questionId: string,
  isCorrect: boolean,
  responseMs: number,
  nowMs = Date.now(),
): GameAiTelemetryMap {
  const clampedMs = Math.max(250, Math.min(30_000, Math.round(responseMs)));
  const prev = prevMap[questionId] ?? {
    wrongCount: 0,
    correctCount: 0,
    fastCorrectStreak: 0,
    avgResponseMs: clampedMs,
    mastered: false,
    lastPlayedAt: nowMs,
    stabilityHours: 4,
    difficulty: 5,
    nextDueAt: nowMs,
  };

  const totalAttempts = prev.wrongCount + prev.correctCount;
  const nextAvgMs = Math.round(
    (prev.avgResponseMs * totalAttempts + clampedMs) / (totalAttempts + 1),
  );
  const prevStab = Math.max(
    0.5,
    prev.stabilityHours ?? (prev.mastered ? 120 : 4),
  );
  const prevDiff = prev.difficulty ?? 5;

  if (!isCorrect) {
    const nextStab = Math.max(0.25, Number((prevStab * 0.35).toFixed(2)));
    const nextDiff = Math.min(10, Number((prevDiff + 1.35).toFixed(2)));
    return {
      ...prevMap,
      [questionId]: {
        wrongCount: prev.wrongCount + 1,
        correctCount: prev.correctCount,
        fastCorrectStreak: 0,
        avgResponseMs: nextAvgMs,
        mastered: false,
        lastPlayedAt: nowMs,
        stabilityHours: nextStab,
        difficulty: nextDiff,
        nextDueAt: nowMs + Math.round(nextStab * 600_000),
      },
    };
  }

  const isFast = clampedMs <= FAST_MASTER_THRESHOLD_MS;
  const nextFastStreak = isFast ? prev.fastCorrectStreak + 1 : 0;
  const mastered =
    (prev.wrongCount === 0 && isFast) || nextFastStreak >= 2;
  const growthFactor = isFast ? 3.2 : 1.75;
  const diffBrake = Math.max(0.65, 1.3 - prevDiff * 0.06);
  const nextStab = Math.min(
    2160,
    Number((Math.max(1, prevStab) * growthFactor * diffBrake).toFixed(2)),
  );
  const nextDiff = Math.max(
    1,
    Number((prevDiff - (isFast ? 0.55 : 0.2)).toFixed(2)),
  );

  return {
    ...prevMap,
    [questionId]: {
      wrongCount: prev.wrongCount,
      correctCount: prev.correctCount + 1,
      fastCorrectStreak: nextFastStreak,
      avgResponseMs: nextAvgMs,
      mastered,
      lastPlayedAt: nowMs,
      stabilityHours: nextStab,
      difficulty: nextDiff,
      // Due again when retrievability hits ~0.85 (-ln(0.85) ≈ 0.1625)
      nextDueAt: nowMs + Math.round(nextStab * 0.1625 * 3_600_000),
    },
  };
}

/**
 * Select a strictly non-repeating batch of questions respecting Free/Pro tiers,
 * difficulty filters, play mode (`random` vs `stage`), and AI weakness prioritization.
 */
export function buildAdaptiveGameBatch<
  T extends { id: string; difficulty?: GameDifficulty },
>(params: {
  pool: readonly T[];
  telemetry: GameAiTelemetryMap;
  isPro: boolean;
  difficulty: GameDifficulty;
  playMode: GamePlayMode;
  stageIndex?: number;
  excludeIds?: ReadonlySet<string>;
}): {
  batch: T[];
  accessiblePoolCount: number;
  batchSizeTarget: number;
  retiredMasteredCount: number;
  weakIncludedCount: number;
} {
  const {
    pool,
    telemetry,
    isPro,
    difficulty,
    playMode,
    stageIndex = 0,
    excludeIds,
  } = params;

  const poolCap = isPro ? Math.max(PRO_GAME_POOL_LIMIT, pool.length) : FREE_GAME_POOL_LIMIT;
  const batchSizeTarget = isPro ? PRO_GAME_BATCH_SIZE : FREE_GAME_BATCH_SIZE;

  const accessible = pool.slice(0, poolCap);
  if (accessible.length === 0) {
    return {
      batch: [],
      accessiblePoolCount: 0,
      batchSizeTarget,
      retiredMasteredCount: 0,
      weakIncludedCount: 0,
    };
  }

  const matchingDifficulty = accessible.filter(
    (item) => (item.difficulty ?? 'easy') === difficulty,
  );
  const diffPool =
    matchingDifficulty.length >= Math.min(batchSizeTarget, accessible.length)
      ? matchingDifficulty
      : accessible;

  if (playMode === 'stage') {
    const totalStages = Math.max(1, Math.ceil(diffPool.length / batchSizeTarget));
    const safeStage = ((stageIndex % totalStages) + totalStages) % totalStages;
    const start = safeStage * batchSizeTarget;
    const slice = diffPool.slice(start, start + batchSizeTarget);
    const weakCount = slice.filter(
      (item) => (telemetry[item.id]?.wrongCount ?? 0) > 0,
    ).length;
    const masteredCount = diffPool.filter((i) => telemetry[i.id]?.mastered).length;
    return {
      batch: slice,
      accessiblePoolCount: accessible.length,
      batchSizeTarget,
      retiredMasteredCount: masteredCount,
      weakIncludedCount: weakCount,
    };
  }

  const nowMs = Date.now();
  // AI Random Adaptive mode: FSRS-Lite forgetting urgency + UCB error weighting.
  const weakItems: T[] = [];
  const unseenItems: T[] = [];
  const slowReviewItems: T[] = [];
  const masteredFallback: T[] = [];

  for (const item of diffPool) {
    const stat = telemetry[item.id];
    if (!stat) {
      if (!excludeIds?.has(item.id)) {
        unseenItems.push(item);
      } else {
        slowReviewItems.push(item);
      }
      continue;
    }
    const r = computeGameRetrievability(stat, nowMs);
    const isDueForRefresh = stat.nextDueAt ? nowMs >= stat.nextDueAt : r < 0.85;
    if (stat.mastered && !isDueForRefresh) {
      masteredFallback.push(item);
      continue;
    }
    if (stat.wrongCount > 0 || isDueForRefresh) {
      weakItems.push(item);
    } else if (!excludeIds?.has(item.id)) {
      slowReviewItems.push(item);
    } else {
      masteredFallback.push(item);
    }
  }

  weakItems.sort((a, b) => {
    const sa = telemetry[a.id];
    const sb = telemetry[b.id];
    const urgencyA =
      (sa?.wrongCount ?? 0) * 35 +
      (1 - computeGameRetrievability(sa, nowMs)) * 45 +
      ((sa?.difficulty ?? 5) - 5) * 4 +
      ((sa?.avgResponseMs ?? 0) > FAST_MASTER_THRESHOLD_MS ? 12 : 0);
    const urgencyB =
      (sb?.wrongCount ?? 0) * 35 +
      (1 - computeGameRetrievability(sb, nowMs)) * 45 +
      ((sb?.difficulty ?? 5) - 5) * 4 +
      ((sb?.avgResponseMs ?? 0) > FAST_MASTER_THRESHOLD_MS ? 12 : 0);
    return urgencyB - urgencyA;
  });

  const targetCount = Math.min(batchSizeTarget, diffPool.length);
  const weakQuota = Math.min(
    weakItems.length,
    Math.max(1, Math.floor(targetCount * 0.35)),
  );

  const selected: T[] = [];
  const seenIds = new Set<string>();
  const pushUnique = (item: T) => {
    if (seenIds.has(item.id) || selected.length >= targetCount) return false;
    seenIds.add(item.id);
    selected.push(item);
    return true;
  };

  let weakIncludedCount = 0;
  for (let i = 0; i < weakItems.length && weakIncludedCount < weakQuota; i += 1) {
    if (pushUnique(weakItems[i])) weakIncludedCount += 1;
  }
  for (const item of shuffleItems(unseenItems)) {
    if (selected.length >= targetCount) break;
    pushUnique(item);
  }
  for (const item of shuffleItems(slowReviewItems)) {
    if (selected.length >= targetCount) break;
    pushUnique(item);
  }
  for (const item of weakItems) {
    if (selected.length >= targetCount) break;
    if (pushUnique(item)) weakIncludedCount += 1;
  }
  // Only fall back to mastered/excluded pool if user cleared everything else
  for (const item of shuffleItems(masteredFallback)) {
    if (selected.length >= targetCount) break;
    pushUnique(item);
  }
  // And if difficulty subset was still short of batchSizeTarget, fill from accessible pool
  if (selected.length < Math.min(batchSizeTarget, accessible.length)) {
    for (const item of shuffleItems([...accessible])) {
      if (selected.length >= Math.min(batchSizeTarget, accessible.length)) break;
      pushUnique(item);
    }
  }

  return {
    batch: shuffleItems(selected),
    accessiblePoolCount: accessible.length,
    batchSizeTarget,
    retiredMasteredCount: masteredFallback.length,
    weakIncludedCount,
  };
}

export function summarizeGameAttempts(attempts: GameAttemptRecord[]) {
  if (attempts.length === 0) {
    return {
      total: 0,
      correctCount: 0,
      accuracyPct: 0,
      avgResponseMs: 0,
      weakItems: [] as string[],
      strongItems: [] as string[],
    };
  }
  const correctCount = attempts.filter((a) => a.isCorrect).length;
  const accuracyPct = Math.round((correctCount / attempts.length) * 100);
  const avgResponseMs = Math.round(
    attempts.reduce((s, a) => s + a.responseMs, 0) / attempts.length,
  );
  const weakItems = Array.from(
    new Set(
      attempts
        .filter((a) => !a.isCorrect)
        .map((a) => a.label)
        .filter(Boolean),
    ),
  ).slice(0, 10);
  const strongItems = Array.from(
    new Set(
      attempts
        .filter((a) => a.isCorrect && a.responseMs <= FAST_MASTER_THRESHOLD_MS)
        .map((a) => a.label)
        .filter(Boolean),
    ),
  ).slice(0, 10);

  return {
    total: attempts.length,
    correctCount,
    accuracyPct,
    avgResponseMs,
    weakItems,
    strongItems,
  };
}

