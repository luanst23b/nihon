import { HttpException, HttpStatus } from '@nestjs/common';
import { PlanTier, Role } from '@prisma/client';
import type { RedisService } from '../../common/redis/redis.service';
import { AiQuotaService, getVietnamDateWindow } from './ai-quota.service';

describe('AiQuotaService', () => {
  const savedEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...savedEnv };
  });

  it('computes UTC+7 date key accurately around midnight boundary', () => {
    // 2026-12-09 16:59:30 UTC == 2026-12-09 23:59:30 UTC+7
    const beforeMidnight = Date.UTC(2026, 11, 9, 16, 59, 30);
    expect(getVietnamDateWindow(beforeMidnight)).toEqual({
      dateKey: '2026-12-09',
      secondsUntilMidnight: 30,
    });

    // 2026-12-09 17:05:00 UTC == 2026-12-10 00:05:00 UTC+7
    const afterMidnight = Date.UTC(2026, 11, 9, 17, 5, 0);
    expect(getVietnamDateWindow(afterMidnight)).toEqual({
      dateKey: '2026-12-10',
      secondsUntilMidnight: 23 * 3600 + 55 * 60,
    });
  });

  it('enforces Free and Pro daily limits in RAM fallback mode', async () => {
    process.env.AI_DAILY_LIMIT_FREE = '2';
    process.env.AI_DAILY_LIMIT_PRO = '4';
    process.env.AI_GLOBAL_DAILY_LIMIT = '100';

    const quota = new AiQuotaService();
    const freeUser = {
      id: 'u-free',
      plan: PlanTier.FREE,
      role: Role.STUDENT,
    };

    const first = await quota.consumeOrThrow(freeUser);
    expect(first).toMatchObject({ userUsed: 1, userLimit: 2 });
    await quota.consumeOrThrow(freeUser);

    try {
      await quota.consumeOrThrow(freeUser);
      fail('Expected 429 error for free user exceeding daily quota');
    } catch (err) {
      expect(err).toBeInstanceOf(HttpException);
      expect((err as HttpException).getStatus()).toBe(
        HttpStatus.TOO_MANY_REQUESTS,
      );
      expect((err as HttpException).getResponse()).toMatchObject({
        code: 'AI_DAILY_QUOTA_EXCEEDED',
      });
    }

    const proUser = {
      id: 'u-pro',
      plan: PlanTier.PRO,
      role: Role.STUDENT,
    };
    const proRes = await quota.consumeOrThrow(proUser);
    expect(proRes).toMatchObject({ userUsed: 1, userLimit: 4 });
  });

  it('triggers global circuit breaker without letting blocked users burn global quota', async () => {
    process.env.AI_DAILY_LIMIT_FREE = '1';
    process.env.AI_GLOBAL_DAILY_LIMIT = '2';

    const quota = new AiQuotaService();
    await quota.consumeOrThrow({ id: 'u-1', plan: PlanTier.FREE });
    // u-1 is blocked cleanly BEFORE incrementing global counter
    await expect(
      quota.consumeOrThrow({ id: 'u-1', plan: PlanTier.FREE }),
    ).rejects.toThrow();

    // Global counter is still only at 1, so u-2 succeeds
    const secondUser = await quota.consumeOrThrow({
      id: 'u-2',
      plan: PlanTier.FREE,
    });
    expect(secondUser.globalUsed).toBe(2);

    // Next distinct user hits global circuit breaker (3 > 2)
    try {
      await quota.consumeOrThrow({ id: 'u-3', plan: PlanTier.FREE });
      fail('Expected global circuit breaker 429');
    } catch (err) {
      expect(err).toBeInstanceOf(HttpException);
      expect((err as HttpException).getStatus()).toBe(
        HttpStatus.TOO_MANY_REQUESTS,
      );
      expect((err as HttpException).getResponse()).toMatchObject({
        code: 'AI_GLOBAL_CIRCUIT_BREAKER',
      });
    }
  });

  it('uses Redis incrWithTtl when RedisService is connected', async () => {
    process.env.AI_DAILY_LIMIT_FREE = '2';
    process.env.AI_GLOBAL_DAILY_LIMIT = '50';

    const counters = new Map<string, number>();
    const incrWithTtl = jest.fn((key: string) => {
      const next = (counters.get(key) ?? 0) + 1;
      counters.set(key, next);
      return Promise.resolve(next);
    });
    const mockRedis = {
      isConnected: jest.fn().mockReturnValue(true),
      incrWithTtl,
    } as unknown as RedisService;

    const quota = new AiQuotaService(mockRedis);
    await quota.consumeOrThrow(undefined, '198.51.100.7');
    await quota.consumeOrThrow(undefined, '198.51.100.7');

    await expect(
      quota.consumeOrThrow(undefined, '198.51.100.7'),
    ).rejects.toThrow(HttpException);
    expect(incrWithTtl).toHaveBeenCalled();
  });

  it('prevents concurrent race condition on the final quota credit via atomic incrWithTtl (AI-09)', async () => {
    process.env.AI_DAILY_LIMIT_FREE = '30';
    process.env.AI_GLOBAL_DAILY_LIMIT = '500';

    let userCounter = 29; // Only 1 remaining turn before limit 30
    let globalCounter = 100;
    const mockRedis = {
      isConnected: jest.fn().mockReturnValue(true),
      incrWithTtl: jest.fn((key: string) => {
        if (key.includes(':global:')) {
          globalCounter += 1;
          return Promise.resolve(globalCounter);
        }
        userCounter += 1;
        return Promise.resolve(userCounter);
      }),
    } as unknown as RedisService;

    const quota = new AiQuotaService(mockRedis);
    const results = await Promise.allSettled([
      quota.consumeOrThrow({ id: 'u-race-1', plan: PlanTier.FREE }),
      quota.consumeOrThrow({ id: 'u-race-1', plan: PlanTier.FREE }),
    ]);

    const fulfilled = results.filter((r) => r.status === 'fulfilled');
    const rejected = results.filter((r) => r.status === 'rejected');
    expect(fulfilled).toHaveLength(1);
    expect(rejected).toHaveLength(1);
    expect((rejected[0].reason as HttpException).getStatus()).toBe(
      HttpStatus.TOO_MANY_REQUESTS,
    );
  });

  it('atomically reserves the last Voice slot via Redis INCR and rolls back with DECR on race or refund', async () => {
    process.env.VOICE_DAILY_LIMIT_FREE = '5';
    process.env.VOICE_GLOBAL_DAILY_LIMIT = '100';

    const store = new Map<string, number>();
    const mockRedis = {
      isConnected: jest.fn().mockReturnValue(true),
      get: jest.fn((key: string) => {
        const val = store.get(key);
        return Promise.resolve(val !== undefined ? String(val) : null);
      }),
      incrWithTtl: jest.fn((key: string) => {
        const next = (store.get(key) ?? 0) + 1;
        store.set(key, next);
        return Promise.resolve(next);
      }),
      decrFloorZero: jest.fn((key: string) => {
        const cur = store.get(key) ?? 0;
        const next = Math.max(0, cur - 1);
        store.set(key, next);
        return Promise.resolve(next);
      }),
    } as unknown as RedisService;

    const quota = new AiQuotaService(mockRedis);
    const { dateKey } = getVietnamDateWindow();
    store.set(`voice:quota:user:${dateKey}:u-voice-race`, 4); // 1 slot left
    store.set(`voice:quota:global:${dateKey}`, 10);

    const results = await Promise.allSettled([
      quota.reserveVoiceSlotOrThrow({
        id: 'u-voice-race',
        plan: PlanTier.FREE,
      }),
      quota.reserveVoiceSlotOrThrow({
        id: 'u-voice-race',
        plan: PlanTier.FREE,
      }),
    ]);

    const fulfilled = results.filter((r) => r.status === 'fulfilled');
    const rejected = results.filter((r) => r.status === 'rejected');
    expect(fulfilled).toHaveLength(1);
    expect(rejected).toHaveLength(1);
    expect((rejected[0].reason as HttpException).getStatus()).toBe(
      HttpStatus.TOO_MANY_REQUESTS,
    );
    // Count stays strictly at 5 (rolled back from 6 via DECR)
    expect(store.get(`voice:quota:user:${dateKey}:u-voice-race`)).toBe(5);

    // On Gemini outage / inaudible audio, refundVoiceSlot decrements back to 4
    await quota.refundVoiceSlot(
      { id: 'u-voice-race', plan: PlanTier.FREE },
      dateKey,
    );
    expect(store.get(`voice:quota:user:${dateKey}:u-voice-race`)).toBe(4);
    expect(store.get(`voice:quota:global:${dateKey}`)).toBe(10);
  });

  it('keeps paying PRO users unblocked even when Free pool / shared global cap is 100% exhausted by free traffic', async () => {
    process.env.AI_DAILY_LIMIT_FREE = '10';
    process.env.AI_DAILY_LIMIT_PRO = '300';
    process.env.AI_GLOBAL_DAILY_LIMIT = '2';
    process.env.AI_FREE_GLOBAL_DAILY_LIMIT = '2';
    process.env.AI_PRO_GLOBAL_DAILY_LIMIT = '500';
    process.env.VOICE_DAILY_LIMIT_FREE = '3';
    process.env.VOICE_DAILY_LIMIT_PRO = '60';
    process.env.VOICE_GLOBAL_DAILY_LIMIT = '1';
    process.env.VOICE_FREE_GLOBAL_DAILY_LIMIT = '1';
    process.env.VOICE_PRO_GLOBAL_DAILY_LIMIT = '200';

    const quota = new AiQuotaService();

    // Free users burn 100% of Free/global daily pools
    await quota.consumeOrThrow({ id: 'free-1', plan: PlanTier.FREE });
    await quota.consumeOrThrow({ id: 'free-2', plan: PlanTier.FREE });
    await expect(
      quota.consumeOrThrow({ id: 'free-3', plan: PlanTier.FREE }),
    ).rejects.toMatchObject({
      response: { code: 'AI_GLOBAL_CIRCUIT_BREAKER' },
    });

    await quota.reserveVoiceSlotOrThrow({ id: 'free-1', plan: PlanTier.FREE });
    await expect(
      quota.reserveVoiceSlotOrThrow({ id: 'free-2', plan: PlanTier.FREE }),
    ).rejects.toMatchObject({
      response: { code: 'VOICE_GLOBAL_CIRCUIT_BREAKER' },
    });

    // Paying PRO subscriber remains completely unaffected
    const proAi = await quota.consumeOrThrow({
      id: 'pro-1',
      plan: PlanTier.PRO,
    });
    expect(proAi.userUsed).toBe(1);
    expect(proAi.userLimit).toBe(300);

    const proVoice = await quota.reserveVoiceSlotOrThrow({
      id: 'pro-1',
      plan: PlanTier.PRO,
    });
    expect(proVoice.voiceQuota.used).toBe(1);
    expect(proVoice.voiceQuota.limit).toBe(60);
  });
});
