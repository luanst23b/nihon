export type Sm2Quality = 0 | 3 | 4 | 5; // 0: Quên, 3: Khó, 4: Tốt, 5: Dễ

export interface Sm2State {
  ease: number;
  interval: number;
  repetitions: number;
  lapses: number;
}

export interface Sm2Result extends Sm2State {
  dueDate: Date;
}

/**
 * Pure SuperMemo-2 (SM-2) spaced repetition calculation.
 * quality: 0 (Again/Forgot), 3 (Hard), 4 (Good), 5 (Easy)
 */
export function calculateSm2(
  prev: Sm2State,
  quality: Sm2Quality,
  now: Date = new Date(),
): Sm2Result {
  let { ease, interval, repetitions, lapses } = prev;

  if (quality < 3) {
    repetitions = 0;
    interval = 1;
    lapses += 1;
  } else {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * ease);
    }
    if (quality === 3) {
      interval = Math.max(1, Math.round(interval * 0.8));
    } else if (quality === 5) {
      interval = Math.round(interval * 1.3);
    }
    repetitions += 1;
  }

  ease = ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (ease < 1.3) {
    ease = 1.3;
  }

  const dueDate = new Date(now.getTime() + interval * 24 * 60 * 60 * 1000);
  return {
    ease: Number(ease.toFixed(2)),
    interval,
    repetitions,
    lapses,
    dueDate,
  };
}
