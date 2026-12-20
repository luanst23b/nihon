import {
  classifyHttpFailure,
  LlmCircuitBreaker,
  parseLlmJsonObject,
} from './llm-circuit-breaker';

describe('LlmCircuitBreaker & LLM JSON parser', () => {
  it('opens immediately on 429 rate_limit, skips model during cooldown, and probes half-open after cooldown', () => {
    let now = 1_000_000;
    const cb = new LlmCircuitBreaker({
      baseCooldownMs: 20_000,
      nowFn: () => now,
    });

    const models = ['gemini-primary', 'gemini-backup'];
    expect(cb.selectOrderedModels('gemini', models)).toEqual([
      'gemini-primary',
      'gemini-backup',
    ]);

    // 429 immediately trips gemini-primary
    cb.recordFailure('gemini:gemini-primary', classifyHttpFailure(429));
    expect(cb.getState('gemini:gemini-primary')).toBe('OPEN');
    expect(cb.selectOrderedModels('gemini', models)).toEqual(['gemini-backup']);

    // Advance past 25s rate-limit cooldown -> transitions to HALF_OPEN
    now += 26_000;
    expect(cb.getState('gemini:gemini-primary')).toBe('HALF_OPEN');
    // Healthy backup goes first, half-open primary is admitted once as probe
    expect(cb.selectOrderedModels('gemini', models)).toEqual([
      'gemini-backup',
      'gemini-primary',
    ]);
    // Second concurrent call while probe is in flight does not stampede primary
    expect(cb.selectOrderedModels('gemini', models)).toEqual(['gemini-backup']);

    // Probe succeeds -> circuit closes and primary order is restored
    cb.recordSuccess('gemini:gemini-primary', 950);
    expect(cb.getState('gemini:gemini-primary')).toBe('CLOSED');
    expect(cb.selectOrderedModels('gemini', models)).toEqual([
      'gemini-primary',
      'gemini-backup',
    ]);
  });

  it('requires consecutive 5xx failures before opening and escalates cooldown exponentially', () => {
    let now = 5_000_000;
    const cb = new LlmCircuitBreaker({
      failureThreshold: 2,
      baseCooldownMs: 20_000,
      maxCooldownMs: 180_000,
      nowFn: () => now,
    });

    cb.recordFailure('gemini:m1', 'server_or_timeout');
    expect(cb.getState('gemini:m1')).toBe('CLOSED');

    cb.recordFailure('gemini:m1', 'server_or_timeout');
    expect(cb.getState('gemini:m1')).toBe('OPEN');

    // After 20s cooldown, half-open probe fails -> escalates to 40s cooldown
    now += 20_500;
    expect(cb.tryAcquire('gemini:m1')).toBe(true);
    cb.recordFailure('gemini:m1', 'server_or_timeout');
    expect(cb.getState('gemini:m1')).toBe('OPEN');

    now += 25_000;
    expect(cb.getState('gemini:m1')).toBe('OPEN'); // still open (needs 40s)
    now += 16_000;
    expect(cb.getState('gemini:m1')).toBe('HALF_OPEN');
  });

  it('demotes severely slow healthy models behind faster healthy peers via EWMA latency', () => {
    const cb = new LlmCircuitBreaker();
    cb.recordSuccess('gemini:slow-model', 8_500);
    cb.recordSuccess('gemini:fast-model', 1_200);

    expect(
      cb.selectOrderedModels('gemini', ['slow-model', 'fast-model']),
    ).toEqual(['fast-model', 'slow-model']);
  });

  it('never deadlocks when all endpoints are OPEN — picks the soonest recovering model', () => {
    let now = 10_000;
    const cb = new LlmCircuitBreaker({ nowFn: () => now });
    cb.recordFailure('gemini:m1', 'rate_limit');
    now += 5_000;
    cb.recordFailure('gemini:m2', 'rate_limit');

    expect(cb.selectOrderedModels('gemini', ['m1', 'm2'])).toEqual(['m1']);
  });

  it('parses raw, fenced, and noise-wrapped LLM JSON objects safely', () => {
    expect(parseLlmJsonObject('{"ok":true,"score":90}')).toEqual({
      ok: true,
      score: 90,
    });
    expect(
      parseLlmJsonObject('```json\n{"replyJa":"こんにちは"}\n```'),
    ).toEqual({ replyJa: 'こんにちは' });
    expect(
      parseLlmJsonObject('Here is your JSON: {"level":"N4"} Thanks!'),
    ).toEqual({ level: 'N4' });
    expect(parseLlmJsonObject('[1, 2, 3]')).toBeNull();
    expect(parseLlmJsonObject('not json at all')).toBeNull();
  });
});
