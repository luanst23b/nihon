import {
  calculateFsrs,
  FSRS5_WEIGHTS,
  nextIntervalDays,
  retrievability,
} from './fsrs';

describe('FSRS-5 scheduling algorithm', () => {
  it('initializes new cards with canonical FSRS-5 stability and difficulty', () => {
    const now = new Date('2026-12-07T00:00:00Z');
    const again = calculateFsrs(null, 0, 0, now);
    expect(again.interval).toBe(1);
    expect(again.state).toBe('RELEARNING');
    expect(again.lapses).toBe(1);
    expect(again.difficulty).toBeGreaterThan(6.5);
    expect(again.stability).toBeCloseTo(FSRS5_WEIGHTS[0], 1);

    const good = calculateFsrs(null, 4, 0, now);
    expect(good.interval).toBe(3);
    expect(good.state).toBe('REVIEW');
    expect(good.reps).toBe(1);
    expect(good.stability).toBeCloseTo(FSRS5_WEIGHTS[2], 1);

    const easy = calculateFsrs(null, 5, 0, now);
    expect(easy.interval).toBeGreaterThan(good.interval);
    expect(easy.difficulty).toBeLessThan(good.difficulty);

    const hard = calculateFsrs(null, 3, 0, now);
    expect(hard.state).toBe('LEARNING');
    expect(hard.interval).toBeLessThanOrEqual(good.interval);
  });

  it('computes retrievability exactly 90% at an interval equal to stability', () => {
    expect(retrievability(0, 5)).toBe(1);
    expect(retrievability(5, 5)).toBeCloseTo(0.9, 5);
    expect(nextIntervalDays(10, 0.9)).toBe(10);
    expect(nextIntervalDays(10, 0.8)).toBeGreaterThan(10);
    expect(nextIntervalDays(10, 0.95)).toBeLessThan(10);
  });

  it('grows stability on timely reviews and handles lapses cleanly', () => {
    const day0 = new Date('2026-12-01T00:00:00Z');
    const first = calculateFsrs(null, 4, 0, day0);

    const day3 = new Date('2026-12-04T00:00:00Z');
    const second = calculateFsrs(first, 4, 3, day3);
    expect(second.interval).toBeGreaterThan(first.interval);
    expect(second.stability).toBeGreaterThan(first.stability);
    expect(second.reps).toBe(2);

    const lapsed = calculateFsrs(second, 0, 5, day3);
    expect(lapsed.interval).toBe(1);
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.reps).toBe(0);
    expect(lapsed.state).toBe('RELEARNING');
    expect(lapsed.stability).toBeLessThan(second.stability);
  });

  it('rewards reviews made after a longer delay with larger stability gains', () => {
    const base = calculateFsrs(null, 4, 0, new Date('2026-12-01T00:00:00Z'));
    const early = calculateFsrs(base, 4, 1);
    const late = calculateFsrs(base, 4, 12);
    expect(late.stability).toBeGreaterThan(early.stability);
  });

  it('orders grades monotonically: Hard < Good < Easy and adapts difficulty', () => {
    const base = calculateFsrs(null, 4, 0, new Date('2026-12-01T00:00:00Z'));
    const hard = calculateFsrs(base, 3, 3);
    const good = calculateFsrs(base, 4, 3);
    const easy = calculateFsrs(base, 5, 3);
    expect(hard.stability).toBeLessThan(good.stability);
    expect(good.stability).toBeLessThan(easy.stability);
    expect(hard.difficulty).toBeGreaterThan(good.difficulty);
    expect(easy.difficulty).toBeLessThan(good.difficulty);
  });

  it('keeps difficulty bounded within 1..10 under repeated lapses and easy streaks', () => {
    let card = calculateFsrs(null, 0, 0);
    for (let i = 0; i < 25; i++) card = calculateFsrs(card, 0, 2);
    expect(card.difficulty).toBeLessThanOrEqual(10);
    expect(card.difficulty).toBeGreaterThanOrEqual(1);

    let easyCard = calculateFsrs(null, 5, 0);
    for (let i = 0; i < 25; i++) easyCard = calculateFsrs(easyCard, 5, 30);
    expect(easyCard.difficulty).toBeGreaterThanOrEqual(1);
    expect(easyCard.interval).toBeLessThanOrEqual(36_500);
  });

  it('does not shrink stability on a successful same-day review', () => {
    const base = calculateFsrs(null, 4, 0, new Date('2026-12-01T00:00:00Z'));
    const sameDay = calculateFsrs(base, 4, 0.2);
    expect(sameDay.stability).toBeGreaterThanOrEqual(base.stability);
  });

  it('migrates legacy cards that only have interval and ease', () => {
    const legacy = {
      interval: 6,
      ease: 2.5,
      reps: 3,
      lapses: 0,
      state: 'REVIEW' as const,
    };
    const next = calculateFsrs(legacy, 4, 6);
    expect(next.stability).toBeGreaterThan(6);
    expect(next.reps).toBe(4);
  });
});
