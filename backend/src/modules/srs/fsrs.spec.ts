import { calculateFsrs } from './fsrs';

describe('FSRS scheduling algorithm', () => {
  it('initializes new cards with calibrated intervals and state across ratings', () => {
    const now = new Date('2026-12-07T00:00:00Z');
    const again = calculateFsrs(null, 0, 0, now);
    expect(again.interval).toBe(1);
    expect(again.state).toBe('RELEARNING');
    expect(again.lapses).toBe(1);
    expect(again.difficulty).toBeGreaterThan(6.5);

    const good = calculateFsrs(null, 4, 0, now);
    expect(good.interval).toBeGreaterThanOrEqual(3);
    expect(good.state).toBe('REVIEW');
    expect(good.reps).toBe(1);

    const easy = calculateFsrs(null, 5, 0, now);
    expect(easy.interval).toBeGreaterThan(good.interval);
    expect(easy.difficulty).toBeLessThan(good.difficulty);
  });

  it('grows stability exponentially on subsequent reviews and handles lapses cleanly', () => {
    const day0 = new Date('2026-12-01T00:00:00Z');
    const first = calculateFsrs(null, 4, 0, day0);

    const day3 = new Date('2026-12-04T00:00:00Z');
    const second = calculateFsrs(first, 4, 3, day3);
    expect(second.interval).toBeGreaterThan(first.interval);
    expect(second.reps).toBe(2);

    const lapsed = calculateFsrs(second, 0, 5, day3);
    expect(lapsed.interval).toBe(1);
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.reps).toBe(0);
    expect(lapsed.state).toBe('RELEARNING');
    expect(lapsed.stability).toBeLessThan(second.stability);
  });
});
