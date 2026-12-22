export type Sm2Quality = 0 | 3 | 4 | 5;

/**
 * Bản xem trước (preview) khoảng cách ôn tiếp theo, đồng bộ công thức FSRS-5
 * với backend (`backend/src/modules/srs/fsrs.ts`) để nhãn "Sau X ngày" trên nút
 * chấm điểm khớp với lịch thật sau khi gửi.
 */
const W = [
  0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575,
  0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655,
  0.6621,
] as const;
const DECAY = -0.5;
const FACTOR = 19 / 81;
const DESIRED_RETENTION = 0.9;

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function gradeOf(q: Sm2Quality): 1 | 2 | 3 | 4 {
  if (q === 0) return 1;
  if (q === 3) return 2;
  if (q === 4) return 3;
  return 4;
}

function intervalFromStability(stability: number): number {
  const raw =
    (stability / FACTOR) * (Math.pow(DESIRED_RETENTION, 1 / DECAY) - 1);
  return clamp(Math.round(raw), 1, 36_500);
}

export function previewFsrsIntervalDays(
  card: {
    stability?: number;
    difficulty?: number;
    interval: number;
    reps?: number;
    repetitions: number;
    state?: string;
    lastReviewedAt?: string | null;
  },
  quality: Sm2Quality,
  now: Date = new Date(),
): number {
  if (quality === 0) return 1;
  const grade = gradeOf(quality);
  const reps = card.reps ?? card.repetitions ?? 0;

  if (reps === 0 || card.state === "NEW") {
    return intervalFromStability(Math.max(W[grade - 1], 0.1));
  }

  const prevS = Math.max(0.1, card.stability ?? Math.max(1, card.interval || 1));
  const prevD = clamp(card.difficulty ?? 5, 1, 10);
  const elapsed = card.lastReviewedAt
    ? Math.max(
        0,
        (now.getTime() - new Date(card.lastReviewedAt).getTime()) / 86_400_000,
      )
    : Math.max(1, card.interval || 1);
  const r = Math.pow(1 + (FACTOR * elapsed) / prevS, DECAY);

  let nextS: number;
  if (elapsed < 1) {
    const raw = prevS * Math.exp(W[17] * (grade - 3 + W[18]));
    nextS = grade >= 3 ? Math.max(raw, prevS) : raw;
  } else {
    const hardPenalty = grade === 2 ? W[15] : 1;
    const easyBonus = grade === 4 ? W[16] : 1;
    nextS =
      prevS *
      (1 +
        Math.exp(W[8]) *
          (11 - prevD) *
          Math.pow(prevS, -W[9]) *
          (Math.exp((1 - r) * W[10]) - 1) *
          hardPenalty *
          easyBonus);
  }
  return intervalFromStability(clamp(nextS, 0.1, 36_500));
}

export function formatIntervalLabel(days: number): string {
  if (days <= 1) return "1 ngày";
  if (days < 30) return `${days} ngày`;
  if (days < 365) return `${Math.round(days / 30)} tháng`;
  const years = Math.round((days / 365) * 10) / 10;
  return `${years} năm`;
}
