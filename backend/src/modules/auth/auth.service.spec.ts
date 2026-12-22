import { HttpException, UnauthorizedException } from '@nestjs/common';
import type { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import type { RedisService } from '../../common/redis/redis.service';
import type { PrismaService } from '../../prisma/prisma.service';

jest.mock('@nestjs/jwt', () => ({
  JwtService: class {},
}));

import { AuthService } from './auth.service';

describe('AuthService brute-force lock', () => {
  it('persists brute-force login locks across restarts using Redis when connected', async () => {
    const redisStore = new Map<string, string>();
    const redisCounters = new Map<string, number>();

    const mockRedis = {
      isConnected: jest.fn().mockReturnValue(true),
      get: jest.fn((key: string) =>
        Promise.resolve(redisStore.get(key) ?? null),
      ),
      set: jest.fn((key: string, value: string) => {
        redisStore.set(key, value);
        return Promise.resolve(true);
      }),
      del: jest.fn((key: string) => {
        redisStore.delete(key);
        redisCounters.delete(key);
        return Promise.resolve();
      }),
      incrWithTtl: jest.fn((key: string) => {
        const next = (redisCounters.get(key) ?? 0) + 1;
        redisCounters.set(key, next);
        return Promise.resolve(next);
      }),
    } as unknown as RedisService;

    const passwordHash = await bcrypt.hash('CorrectPass1!', 4);
    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'u1',
          email: 'hocvien@haru.jp',
          passwordHash,
          name: 'Hoc Vien',
          avatarUrl: null,
          role: 'STUDENT',
          plan: 'FREE',
          proExpiresAt: null,
          jlptLevel: 'N5',
          streakDays: 0,
          createdAt: new Date(),
        }),
      },
    } as unknown as PrismaService;
    const mockJwt = {
      sign: jest.fn().mockReturnValue('signed-jwt'),
    } as unknown as JwtService;

    const svcBeforeRestart = new AuthService(mockPrisma, mockJwt, mockRedis);
    for (let i = 0; i < 5; i += 1) {
      await expect(
        svcBeforeRestart.login({
          email: 'hocvien@haru.jp',
          password: 'WrongPassword!',
        }),
      ).rejects.toThrow(UnauthorizedException);
    }

    // New AuthService instance simulates a Render restart clearing in-memory Maps
    const svcAfterRestart = new AuthService(mockPrisma, mockJwt, mockRedis);
    let lockedErr: unknown;
    try {
      await svcAfterRestart.login({
        email: 'hocvien@haru.jp',
        password: 'CorrectPass1!',
      });
    } catch (err) {
      lockedErr = err;
    }

    expect(lockedErr).toBeInstanceOf(HttpException);
    expect((lockedErr as HttpException).getStatus()).toBe(429);
    expect((lockedErr as HttpException).getResponse()).toMatchObject({
      code: 'ACCOUNT_LOCKED',
    });

    // Clear lock and verify successful login cleans Redis counters
    redisStore.delete('auth:lock:hocvien@haru.jp');
    const loginOk = await svcAfterRestart.login({
      email: 'hocvien@haru.jp',
      password: 'CorrectPass1!',
    });
    expect(loginOk.accessToken).toBe('signed-jwt');
    expect(redisCounters.has('auth:fail:hocvien@haru.jp')).toBe(false);
  });

  it('falls back to in-memory lock when Redis is unavailable', async () => {
    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue(null),
      },
    } as unknown as PrismaService;
    const mockJwt = { sign: jest.fn() } as unknown as JwtService;
    const svc = new AuthService(mockPrisma, mockJwt);

    for (let i = 0; i < 5; i += 1) {
      await expect(
        svc.login({ email: 'mem@haru.jp', password: 'WrongPassword!' }),
      ).rejects.toThrow(UnauthorizedException);
    }

    await expect(
      svc.login({ email: 'mem@haru.jp', password: 'WrongPassword!' }),
    ).rejects.toThrow(HttpException);
  });

  it('issues, rotates, and revokes single-use refresh tokens cleanly', async () => {
    const activeUser = {
      id: 'u-mob-1',
      email: 'mobile@haru.jp',
      name: 'Mobile Learner',
      avatarUrl: null,
      role: 'STUDENT',
      plan: 'FREE',
      proExpiresAt: null,
      jlptLevel: 'N5',
      streakDays: 3,
      createdAt: new Date(),
    };
    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue(activeUser),
        upsert: jest.fn().mockResolvedValue(activeUser),
      },
    } as unknown as PrismaService;

    const issuedPayloads = new Map<string, Record<string, unknown>>();
    let counter = 0;
    const mockJwt = {
      sign: jest.fn((payload: Record<string, unknown>) => {
        if (payload.typ === 'refresh') {
          counter += 1;
          const tok = `rt-${counter}`;
          issuedPayloads.set(tok, payload);
          return tok;
        }
        return `at-${counter + 1}`;
      }),
      verify: jest.fn((token: string) => {
        const found = issuedPayloads.get(token);
        if (!found) throw new Error('invalid token');
        return found;
      }),
    } as unknown as JwtService;

    const authSvc = new AuthService(mockPrisma, mockJwt);
    const loginRes = await authSvc.syncOAuth({
      email: 'mobile@haru.jp',
      name: 'Mobile Learner',
    });
    expect(loginRes.refreshToken).toBe('rt-1');

    // Rotate refresh token rt-1 -> rt-2
    const rotated = await authSvc.refreshSession('rt-1');
    expect(rotated.refreshToken).toBe('rt-2');
    expect(rotated.user.id).toBe('u-mob-1');

    // Replaying consumed rt-1 must be rejected
    await expect(authSvc.refreshSession('rt-1')).rejects.toThrow(
      UnauthorizedException,
    );

    // Logout revokes active rt-2
    await authSvc.logout('rt-2');
    await expect(authSvc.refreshSession('rt-2')).rejects.toThrow(
      UnauthorizedException,
    );
  });
});
