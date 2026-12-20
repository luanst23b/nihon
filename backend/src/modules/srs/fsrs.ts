/**
 * Thuật toán lặp lại ngắt quãng FSRS-5 (Free Spaced Repetition Scheduler).
 *
 * - Mô hình trí nhớ DSR (Difficulty – Stability – Retrievability) với 19 tham số mặc định
 *   của FSRS-5 (open-spaced-repetition).
 * - Giữ nguyên chữ ký `calculateFsrs(prev, quality, elapsedDays, now)` và các trường kết quả
 *   cũ (`stability`, `difficulty`, `interval`, `reps`, `lapses`, `state`, `ease`, `dueDate`)
 *   để không ảnh hưởng luồng ôn tập, DB và giao diện hiện tại.
 * - Thang chất lượng của Haru: 0 = Quên (Again), 3 = Khó (Hard), 4 = Tốt (Good), 5 = Dễ (Easy).
 */
export type FsrsRating = 0 | 3 | 4 | 5;
export type FsrsCardState = 'NEW' | 'LEARNING' | 'REVIEW' | 'RELEARNING';

export interface FsrsState {
  stability: number;
  difficulty: number;
  interval: number;
  reps: number;
  lapses: number;
  state: FsrsCardState;
  ease: number;
}

export interface FsrsResult extends FsrsState {
  repetitions: number;
  dueDate: Date;
}

/** Tham số mặc định FSRS-5 (w0..w18). */
export const FSRS5_WEIGHTS: readonly number[] = [
  0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575,
  0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655,
  0.6621,
];

const DECAY = -0.5;
const FACTOR = 19 / 81;
const MIN_STABILITY = 0.1;
const MAX_INTERVAL_DAYS = 36_500;
const DAY_MS = 24 * 60 * 60 * 1000;

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function round2(n: number): number {
  return Number(n.toFixed(2));
}

/** Xác suất còn nhớ sau `elapsedDays` ngày với độ bền `stability`. */
export function retrievability(elapsedDays: number, stability: number): number {
  const t = Math.max(0, elapsedDays);
  const s = Math.max(MIN_STABILITY, stability);
  return Math.pow(1 + (FACTOR * t) / s, DECAY);
}

/** Mức nhớ mục tiêu khi lên lịch (mặc định 90%, cấu hình qua FSRS_DESIRED_RETENTION). */
export function getDesiredRetention(): number {
  const raw = Number(process.env.FSRS_DESIRED_RETENTION);
  if (!Number.isFinite(raw) || raw <= 0) return 0.9;
  return clamp(raw, 0.7, 0.97);
}

/** Khoảng cách (ngày) để xác suất nhớ giảm xuống đúng mức `desiredRetention`. */
export function nextIntervalDays(
  stability: number,
  desiredRetention = getDesiredRetention(),
): number {
  const raw =
    (stability / FACTOR) * (Math.pow(desiredRetention, 1 / DECAY) - 1);
  return clamp(Math.round(raw), 1, MAX_INTERVAL_DAYS);
}

function ratingGrade(q: FsrsRating): 1 | 2 | 3 | 4 {
  if (q === 0) return 1;
  if (q === 3) return 2;
  if (q === 4) return 3;
  return 4;
}

function initStability(grade: number): number {
  return Math.max(FSRS5_WEIGHTS[grade - 1], MIN_STABILITY);
}

function initDifficulty(grade: number): number {
  const w = FSRS5_WEIGHTS;
  return clamp(w[4] - Math.exp(w[5] * (grade - 1)) + 1, 1, 10);
}

function nextDifficulty(difficulty: number, grade: number): number {
  const w = FSRS5_WEIGHTS;
  const delta = -w[6] * (grade - 3);
  // Giảm chấn tuyến tính: càng gần mức 10 thì càng khó tăng thêm
  const damped = difficulty + (delta * (10 - difficulty)) / 9;
  // Hồi quy về trung bình: kéo nhẹ về độ khó khởi tạo của mức "Easy"
  const reverted = w[7] * initDifficulty(4) + (1 - w[7]) * damped;
  return clamp(reverted, 1, 10);
}

function nextRecallStability(
  difficulty: number,
  stability: number,
  r: number,
  grade: number,
): number {
  const w = FSRS5_WEIGHTS;
  const hardPenalty = grade === 2 ? w[15] : 1;
  const easyBonus = grade === 4 ? w[16] : 1;
  return (
    stability *
    (1 +
      Math.exp(w[8]) *
        (11 - difficulty) *
        Math.pow(stability, -w[9]) *
        (Math.exp((1 - r) * w[10]) - 1) *
        hardPenalty *
        easyBonus)
  );
}

function nextForgetStability(
  difficulty: number,
  stability: number,
  r: number,
): number {
  const w = FSRS5_WEIGHTS;
  const raw =
    w[11] *
    Math.pow(difficulty, -w[12]) *
    (Math.pow(stability + 1, w[13]) - 1) *
    Math.exp((1 - r) * w[14]);
  const cap = stability / Math.exp(w[17] * w[18]);
  return Math.min(raw, cap);
}

/** Ôn lại trong cùng ngày (< 1 ngày kể từ lần ôn trước). */
function shortTermStability(stability: number, grade: number): number {
  const w = FSRS5_WEIGHTS;
  const next = stability * Math.exp(w[17] * (grade - 3 + w[18]));
  return grade >= 3 ? Math.max(next, stability) : next;
}

export function calculateFsrs(
  prev: Partial<FsrsState> | null | undefined,
  quality: FsrsRating,
  elapsedDays = 1,
  now = new Date(),
): FsrsResult {
  const isNew = !prev || (prev.reps ?? 0) === 0 || prev.state === 'NEW';
  const grade = ratingGrade(quality);

  let stability: number;
  let difficulty: number;
  let reps = prev?.reps ?? 0;
  let lapses = prev?.lapses ?? 0;
  let state: FsrsCardState = (prev?.state as FsrsCardState) ?? 'NEW';

  if (isNew) {
    stability = initStability(grade);
    difficulty = initDifficulty(grade);
    if (quality === 0) {
      lapses += 1;
      reps = 0;
      state = 'RELEARNING';
    } else {
      reps = 1;
      state = quality === 3 ? 'LEARNING' : 'REVIEW';
    }
  } else {
    const prevS = Math.max(
      MIN_STABILITY,
      prev.stability ?? Math.max(1, prev.interval ?? 1),
    );
    const prevD = clamp(prev.difficulty ?? 5, 1, 10);
    const elapsed = Math.max(0, elapsedDays);
    const r = retrievability(elapsed, prevS);

    difficulty = nextDifficulty(prevD, grade);

    if (quality === 0) {
      lapses += 1;
      reps = 0;
      state = 'RELEARNING';
      stability = nextForgetStability(prevD, prevS, r);
    } else {
      reps += 1;
      state = 'REVIEW';
      stability =
        elapsed < 1
          ? shortTermStability(prevS, grade)
          : nextRecallStability(prevD, prevS, r, grade);
    }
  }

  stability = round2(clamp(stability, MIN_STABILITY, MAX_INTERVAL_DAYS));
  difficulty = round2(difficulty);

  const interval = quality === 0 ? 1 : nextIntervalDays(stability);

  // Giữ hệ số ease kiểu SM-2 để tương thích dashboard/phân tích cũ
  const prevEase = prev?.ease ?? 2.5;
  const sm2Delta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
  const ease = round2(clamp(prevEase + sm2Delta, 1.3, 2.8));

  const dueDate = new Date(now.getTime() + interval * DAY_MS);

  return {
    stability,
    difficulty,
    interval,
    reps,
    repetitions: reps,
    lapses,
    state,
    ease,
    dueDate,
  };
}
