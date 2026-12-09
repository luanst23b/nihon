import { calculateSm2 } from './sm2';

describe('calculateSm2', () => {
  const fixedNow = new Date('2026-01-01T00:00:00.000Z');

  it('schedules 1 day on first Good review and 6 days on second', () => {
    const first = calculateSm2(
      { ease: 2.5, interval: 1, repetitions: 0, lapses: 0 },
      4,
      fixedNow,
    );
    expect(first.repetitions).toBe(1);
    expect(first.interval).toBe(1);

    const second = calculateSm2(first, 4, fixedNow);
    expect(second.repetitions).toBe(2);
    expect(second.interval).toBe(6);
  });

  it('resets repetitions and increments lapses when forgotten (quality=0)', () => {
    const reset = calculateSm2(
      { ease: 2.5, interval: 15, repetitions: 4, lapses: 0 },
      0,
      fixedNow,
    );
    expect(reset.repetitions).toBe(0);
    expect(reset.interval).toBe(1);
    expect(reset.lapses).toBe(1);
    expect(reset.ease).toBeGreaterThanOrEqual(1.3);
  });

  it('never drops ease below 1.3', () => {
    let state = { ease: 1.35, interval: 1, repetitions: 0, lapses: 0 };
    for (let i = 0; i < 5; i++) {
      state = calculateSm2(state, 0, fixedNow);
    }
    expect(state.ease).toBe(1.3);
  });
});
