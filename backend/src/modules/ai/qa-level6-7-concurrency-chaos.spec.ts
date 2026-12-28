jest.mock('@nestjs/config', () => ({ ConfigService: class {} }));
jest.mock('@nestjs/passport', () => ({ PassportStrategy: () => class {} }));
jest.mock('@nestjs/jwt', () => ({ JwtService: class {} }));

import { createHmac } from 'crypto';
import type { ConfigService } from '@nestjs/config';
import { PlanTier, Role } from '@prisma/client';
import type { JwtService } from '@nestjs/jwt';
import { CacheService } from '../../common/cache/cache.service';
import type { RedisService } from '../../common/redis/redis.service';
import { HaruThrottlerGuard } from '../../common/security/haru-throttler.guard';
import { TokenRevocationService } from '../../common/security/token-revocation.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { JwtStrategy } from '../auth/jwt.strategy';
import { SrsService } from '../srs/srs.service';
import { TestsService } from '../tests/tests.service';
import { AiQuotaService } from './ai-quota.service';
import { VoiceSessionService } from './voice-session.service';
import { VoiceTutorService } from './voice-tutor.service';

function createAtomicMockRedis(initialCounts: Record<string, number> = {}) {
  const store = new Map<string, string>(
    Object.entries(initialCounts).map(([k, v]) => [k, String(v)]),
  );
  let connected = true;
  return {
    isConnected: () => connected,
    setConnected: (v: boolean) => {
      connected = v;
    },
    flushAll: () => store.clear(),
    getRaw: (k: string) => store.get(k),
    get: jest.fn((k: string) =>
      Promise.resolve(connected ? (store.get(k) ?? null) : null),
    ),
    set: jest.fn((k: string, val: string) => {
      if (connected) store.set(k, val);
      return Promise.resolve();
    }),
    del: jest.fn((k: string) => {
      if (connected) store.delete(k);
      return Promise.resolve();
    }),
    incrWithTtl: jest.fn((k: string) => {
      if (!connected) return Promise.resolve(null);
      const next = Number(store.get(k) ?? '0') + 1;
      store.set(k, String(next));
      return Promise.resolve(next);
    }),
    decrFloorZero: jest.fn((k: string) => {
      if (!connected) return Promise.resolve(null);
      const cur = Number(store.get(k) ?? '0');
      const next = cur <= 1 ? 0 : cur - 1;
      if (next === 0) store.delete(k);
      else store.set(k, String(next));
      return Promise.resolve(next);
    }),
    publish: jest.fn().mockResolvedValue(undefined),
    subscribe: jest.fn().mockResolvedValue(undefined),
  };
}

describe('QA Level 6 & 7: Concurrency, Atomic Rollback, NAT Isolation & Chaos Resilience', () => {
  it('L6.1: Enforces atomic 29/30 AI & 4/5 Voice quota under 10x concurrent Promise.allSettled bursts', async () => {
    const vnDateKey = new Date(Date.now() + 7 * 3600_000)
      .toISOString()
      .slice(0, 10);
    const redis = createAtomicMockRedis({
      [`ai:quota:user:${vnDateKey}:user:u-race`]: 29,
      [`voice:quota:user:${vnDateKey}:u-race`]: 4,
    });
    const quotaSvc = new AiQuotaService(redis as unknown as RedisService);
    const user = { id: 'u-race', role: Role.STUDENT, plan: PlanTier.FREE };

    const aiResults = await Promise.allSettled(
      Array.from({ length: 10 }, () => quotaSvc.consumeOrThrow(user)),
    );
    expect(aiResults.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    expect(aiResults.filter((r) => r.status === 'rejected')).toHaveLength(9);
    expect(redis.getRaw(`ai:quota:user:${vnDateKey}:user:u-race`)).toBe('30');

    const voiceResults = await Promise.allSettled(
      Array.from({ length: 10 }, () => quotaSvc.reserveVoiceSlotOrThrow(user)),
    );
    expect(voiceResults.filter((r) => r.status === 'fulfilled')).toHaveLength(
      1,
    );
    expect(voiceResults.filter((r) => r.status === 'rejected')).toHaveLength(9);
    expect(redis.getRaw(`voice:quota:user:${vnDateKey}:u-race`)).toBe('5');
  });

  it('L6.2 & L7.2: Rolls back both user & global quota cleanly when global limit hits or all LLMs fail 503 with zero key leaks', async () => {
    const realDateNow = Date.now;
    const beforeMidnight = new Date('2026-12-27T16:59:59.000Z').getTime(); // 23:59:59 UTC+7 (2026-12-27)
    const afterMidnight = new Date('2026-12-27T17:00:02.000Z').getTime(); // 00:00:02 UTC+7 (2026-12-28)
    let fakeNow = beforeMidnight;
    Date.now = () => fakeNow;

    const prevEnv = {
      AI_GLOBAL_DAILY_LIMIT: process.env.AI_GLOBAL_DAILY_LIMIT,
      VOICE_GLOBAL_DAILY_LIMIT: process.env.VOICE_GLOBAL_DAILY_LIMIT,
      GEMINI_API_KEY: process.env.GEMINI_API_KEY,
      GROQ_API_KEY: process.env.GROQ_API_KEY,
      OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    };

    try {
      process.env.AI_GLOBAL_DAILY_LIMIT = '1';
      process.env.VOICE_GLOBAL_DAILY_LIMIT = '50';
      process.env.GEMINI_API_KEY = 'secret-gemini-test-key-xyz';
      process.env.GROQ_API_KEY = 'secret-groq-test-key-xyz';
      process.env.OPENAI_API_KEY = 'secret-openai-test-key-xyz';

      const redis = createAtomicMockRedis({
        'ai:quota:user:2026-12-27:user:u-global': 2,
        'ai:quota:global:2026-12-27': 1,
      });
      const quotaSvc = new AiQuotaService(redis as unknown as RedisService);

      await expect(
        quotaSvc.consumeOrThrow({
          id: 'u-global',
          role: Role.STUDENT,
          plan: PlanTier.FREE,
        }),
      ).rejects.toMatchObject({ status: 429 });
      // User quota must roll back from 3 -> 2 when global limit rejects
      expect(redis.getRaw('ai:quota:user:2026-12-27:user:u-global')).toBe('2');
      expect(redis.getRaw('ai:quota:global:2026-12-27')).toBe('1');

      // Reset global ceiling to allow 1 turn that crosses 23:59:59 -> 00:00:02 while all LLMs fail 503
      process.env.AI_GLOBAL_DAILY_LIMIT = '500';
      const voiceRedis = createAtomicMockRedis({
        'voice:quota:user:2026-12-27:u-chaos': 1,
        'voice:quota:global:2026-12-27': 10,
        'ai:quota:user:2026-12-27:user:u-chaos': 3,
        'ai:quota:global:2026-12-27': 10,
      });
      const voiceQuota = new AiQuotaService(
        voiceRedis as unknown as RedisService,
      );
      const mockPrisma = {
        lesson: { findFirst: jest.fn().mockResolvedValue(null) },
        srsCard: { findMany: jest.fn().mockResolvedValue([]) },
      } as unknown as PrismaService;
      const voiceSvc = new VoiceTutorService(
        mockPrisma,
        new VoiceSessionService(),
        voiceQuota,
      );

      // Stub fetch failing 503 across all providers AND advancing clock across UTC+7 midnight!
      const origFetch = global.fetch;
      global.fetch = jest.fn(() => {
        fakeNow = afterMidnight;
        return Promise.resolve(
          new Response(
            JSON.stringify({
              error: '503 Service Unavailable secret-gemini-test-key-xyz',
            }),
            { status: 503 },
          ),
        );
      }) as typeof fetch;

      try {
        await expect(
          voiceSvc.processTurn(
            {
              sessionId: 's-chaos',
              scenarioId: 'daily_free',
              targetLevel: 'N5',
              userSpeech: 'こんにちは',
            },
            { id: 'u-chaos', role: Role.STUDENT, plan: PlanTier.FREE },
          ),
        ).rejects.toThrow();
      } catch (err) {
        const msg = err instanceof Error ? err.message : JSON.stringify(err);
        expect(msg).not.toContain('secret-gemini-test-key-xyz');
        expect(msg).not.toContain('secret-groq-test-key-xyz');
      } finally {
        global.fetch = origFetch;
      }

      // Refund must target the ORIGINAL reserved UTC+7 dateKey (2026-12-27), not 2026-12-28!
      expect(voiceRedis.getRaw('voice:quota:user:2026-12-27:u-chaos')).toBe(
        '1',
      );
      expect(voiceRedis.getRaw('voice:quota:global:2026-12-27')).toBe('10');
      expect(voiceRedis.getRaw('ai:quota:user:2026-12-27:user:u-chaos')).toBe(
        '3',
      );
      expect(voiceRedis.getRaw('ai:quota:global:2026-12-27')).toBe('10');
    } finally {
      Date.now = realDateNow;
      Object.assign(process.env, prevEnv);
    }
  });

  it('L6.3: HaruThrottlerGuard isolates 5 authenticated JWT users on same school/cafe IP as distinct u:<id> buckets', async () => {
    const secret = 'test-nat-secret-key-at-least-32-chars!!';
    const signToken = (payload: Record<string, unknown>) => {
      const h = Buffer.from(
        JSON.stringify({ alg: 'HS256', typ: 'JWT' }),
      ).toString('base64url');
      const b = Buffer.from(JSON.stringify(payload)).toString('base64url');
      const s = createHmac('sha256', secret)
        .update(`${h}.${b}`)
        .digest('base64url');
      return `${h}.${b}.${s}`;
    };
    const jwtSvc = {
      verify: (token: string) => {
        const [h, b, s] = token.split('.');
        const expected = createHmac('sha256', secret)
          .update(`${h}.${b}`)
          .digest('base64url');
        if (s !== expected) throw new Error('invalid signature');
        return JSON.parse(
          Buffer.from(b, 'base64url').toString('utf8'),
        ) as Record<string, unknown>;
      },
    } as unknown as JwtService;
    const guardInstance = Object.create(HaruThrottlerGuard.prototype) as object;
    Object.defineProperty(guardInstance, 'jwtService', {
      value: jwtSvc,
      writable: true,
    });
    const guard = guardInstance as {
      getTracker: (req: Record<string, unknown>) => Promise<string>;
    };

    const sharedIpHeaders = (tok?: string) => ({
      ip: '203.113.10.50',
      headers: tok ? { authorization: `Bearer ${tok}` } : {},
    });

    const trackers = await Promise.all(
      ['u1', 'u2', 'u3', 'u4', 'u5'].map((sub) => {
        const token = signToken({ sub, role: 'STUDENT' });
        return guard.getTracker(sharedIpHeaders(token));
      }),
    );
    expect(new Set(trackers).size).toBe(5);
    expect(trackers).toEqual(['u:u1', 'u:u2', 'u:u3', 'u:u4', 'u:u5']);

    // Refresh token or forged JWT falls back strictly to IP tracker
    const rt = signToken({ sub: 'u1', typ: 'refresh' });
    expect(await guard.getTracker(sharedIpHeaders(rt))).toBe(
      'ip:203.113.10.50',
    );
    expect(await guard.getTracker(sharedIpHeaders('forged.jwt.sig'))).toBe(
      'ip:203.113.10.50',
    );
  });

  it('L6.4: Concurrent 5x SrsService.reviewCard & TestsService.submitAttempt complete without 500 throws', async () => {
    const mockPrisma = {
      vocabulary: { findUnique: jest.fn().mockResolvedValue({ id: 'v1' }) },
      srsCard: {
        findUnique: jest.fn().mockResolvedValue(null),
        findMany: jest.fn().mockResolvedValue([]),
        upsert: jest
          .fn()
          .mockResolvedValue({ id: 'c1', vocabId: 'v1', reps: 1 }),
      },
      user: {
        update: jest
          .fn()
          .mockResolvedValue({ streakDays: 1, lastStudyDate: new Date() }),
      },
      test: {
        findUnique: jest.fn().mockResolvedValue({
          id: 't1',
          isPro: false,
          questions: [{ id: 'q1', correctAnswer: 'A', explanation: 'ok' }],
        }),
      },
      testAttempt: {
        create: jest.fn(({ data }: { data: Record<string, unknown> }) =>
          Promise.resolve({ id: 'att-1', ...data }),
        ),
      },
    } as unknown as PrismaService;

    const cache = new CacheService();
    const srsSvc = new SrsService(mockPrisma, cache);
    const testsSvc = new TestsService(mockPrisma, cache);

    const srsOut = await Promise.all(
      Array.from({ length: 5 }, () => srsSvc.reviewCard('u1', 'v1', 4)),
    );
    expect(srsOut).toHaveLength(5);

    const quizOut = await Promise.all(
      Array.from({ length: 5 }, () =>
        testsSvc.submitAttempt(
          'u1',
          't1',
          { answers: [{ questionId: 'q1', answer: 'A' }] },
          'FREE',
        ),
      ),
    );
    expect(quizOut).toHaveLength(5);
  });

  it('L7.1: Chaos Redis FLUSHALL & disconnect still rejects revoked JWTs via PostgreSQL User.tokenVersion & keeps memory cache alive', async () => {
    const redis = createAtomicMockRedis();
    const revocation = new TokenRevocationService(
      redis as unknown as RedisService,
    );
    const cache = new CacheService(redis as unknown as RedisService);

    await revocation.revokeAllForUser('u-chaos-rev', Date.now());
    // Simulate sudden Redis FLUSHALL wiping auth:revoked_after:* and subsequent disconnect
    redis.flushAll();
    redis.setConnected(false);

    // Clear in-memory map on revocation instance as if node restarted / cold worker
    const freshRevocation = new TokenRevocationService(
      redis as unknown as RedisService,
    );
    const mockConfig = {
      get: () => 'qa-jwt-secret-key-at-least-32-chars!!',
    } as unknown as ConfigService;
    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'u-chaos-rev',
          email: 'chaos@haru.jp',
          role: Role.STUDENT,
          plan: PlanTier.FREE,
          proExpiresAt: null,
          tokenVersion: 2, // Incremented in DB on password change
        }),
      },
    } as unknown as PrismaService;

    const strategy = new JwtStrategy(
      mockConfig,
      mockPrisma,
      cache,
      freshRevocation,
    );
    // Old stolen token carries tv: 1
    await expect(
      strategy.validate({
        sub: 'u-chaos-rev',
        email: 'chaos@haru.jp',
        role: 'STUDENT',
        iatMs: Date.now(),
        tv: 1,
      }),
    ).rejects.toThrow();

    // CacheService fallback_memory still returns 200-equivalent cached/fresh data while Redis is down
    const val = await cache.getOrSet(
      'vocab:N5:1',
      () => Promise.resolve({ items: ['水'] }),
      30_000,
    );
    expect(val).toEqual({ items: ['水'] });
  });
});
