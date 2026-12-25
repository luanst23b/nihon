import { secureStorage } from './storage';

export interface LessonZeroProgress {
  masteredFlashcards: Record<string, boolean>;
  practicedWrites: Record<string, boolean>;
  bestQuizPct: number;
}

const LESSON_ZERO_PROGRESS_KEY = 'haru:lesson-zero-progress:v1';

const DEFAULT_PROGRESS: LessonZeroProgress = {
  masteredFlashcards: {},
  practicedWrites: {},
  bestQuizPct: 0,
};

export async function loadLessonZeroProgress(): Promise<LessonZeroProgress> {
  try {
    const raw = await secureStorage.getCustomItem(LESSON_ZERO_PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LessonZeroProgress>;
    return {
      masteredFlashcards:
        parsed.masteredFlashcards &&
        typeof parsed.masteredFlashcards === 'object'
          ? parsed.masteredFlashcards
          : {},
      practicedWrites:
        parsed.practicedWrites && typeof parsed.practicedWrites === 'object'
          ? parsed.practicedWrites
          : {},
      bestQuizPct:
        typeof parsed.bestQuizPct === 'number' &&
        Number.isFinite(parsed.bestQuizPct)
          ? Math.max(0, Math.min(100, parsed.bestQuizPct))
          : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export async function saveLessonZeroProgress(
  next: LessonZeroProgress,
): Promise<void> {
  try {
    await secureStorage.setCustomItem(
      LESSON_ZERO_PROGRESS_KEY,
      JSON.stringify(next),
    );
  } catch {
    // Ignore storage quota restrictions
  }
}

export function summarizeLessonZeroProgress(p: LessonZeroProgress) {
  const masteredCount = Object.values(p.masteredFlashcards).filter(Boolean).length;
  const practicedCount = Object.values(p.practicedWrites).filter(Boolean).length;
  return {
    masteredCount,
    practicedCount,
    bestQuizPct: p.bestQuizPct,
    hasAnyProgress:
      masteredCount > 0 || practicedCount > 0 || p.bestQuizPct > 0,
  };
}

