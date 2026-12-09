export type Sm2Quality = 0 | 3 | 4 | 5;

export function previewNextIntervalDays(
  ease: number,
  interval: number,
  repetitions: number,
  quality: Sm2Quality,
): number {
  if (quality < 3) return 1;
  let nextInterval: number;
  if (repetitions === 0) {
    nextInterval = 1;
  } else if (repetitions === 1) {
    nextInterval = 6;
  } else {
    nextInterval = Math.round(interval * ease);
  }
  if (quality === 3) return Math.max(1, Math.round(nextInterval * 0.8));
  if (quality === 5) return Math.round(nextInterval * 1.3);
  return nextInterval;
}

export function previewFsrsIntervalDays(
  card: {
    stability?: number;
    difficulty?: number;
    interval: number;
    reps?: number;
    repetitions: number;
    state?: string;
  },
  quality: Sm2Quality,
): number {
  if (quality === 0) return 1;
  const reps = card.reps ?? card.repetitions ?? 0;
  if (reps === 0 || card.state === "NEW") {
    if (quality === 3) return 1;
    if (quality === 4) return 3;
    return 7;
  }
  const prevS = Math.max(0.5, card.stability ?? Math.max(1, card.interval || 1));
  const diff = Math.max(1, Math.min(10, card.difficulty ?? 5));
  const diffFactor = Math.max(0.45, (11 - diff) / 6);
  const hardPenalty = quality === 3 ? 0.8 : 1.0;
  const easyBonus = quality === 5 ? 1.35 : 1.0;
  const estGain =
    1 + 0.55 * diffFactor * Math.pow(prevS, -0.18) * 1.2 * hardPenalty * easyBonus;
  const nextS = Math.min(3650, prevS * estGain);
  return quality === 3
    ? Math.max(1, Math.round(nextS * 0.85))
    : Math.max(1, Math.round(nextS));
}

export function formatIntervalLabel(days: number): string {
  if (days <= 1) return "1 ngày";
  if (days < 30) return `${days} ngày`;
  const months = Math.round(days / 30);
  return `${months} tháng`;
}
