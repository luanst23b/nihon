import { UnauthorizedException } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import { PlanTier, Role } from '@prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';

jest.mock('@nestjs/config', () => ({
  ConfigService: class {},
}));

jest.mock('@nestjs/passport', () => ({
  PassportStrategy: () => class {},
}));

import { TokenRevocationService } from '../../common/security/token-revocation.service';
import { JwtStrategy } from './jwt.strategy';

describe('JwtStrategy database tokenVersion enforcement', () => {
  it('still rejects stale JWTs using PostgreSQL tokenVersion even after Redis eviction wipes auth:revoked_after', async () => {
    const mockConfig = {
      get: jest
        .fn()
        .mockReturnValue('haru-jwt-strategy-test-secret-32-chars!!'),
    } as unknown as ConfigService;

    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'u-pg-1',
          email: 'pg@haru.jp',
          role: Role.STUDENT,
          plan: PlanTier.FREE,
          proExpiresAt: null,
          tokenVersion: 2,
        }),
      },
    } as unknown as PrismaService;

    // Empty TokenRevocationService simulates a fresh node or Redis allkeys-lru eviction
    const wipedRevocation = new TokenRevocationService(undefined);
    const strategy = new JwtStrategy(
      mockConfig,
      mockPrisma,
      undefined,
      wipedRevocation,
    );

    await expect(
      strategy.validate({
        sub: 'u-pg-1',
        email: 'pg@haru.jp',
        role: 'STUDENT',
        iatMs: Date.now() - 10_000,
        tv: 1,
      }),
    ).rejects.toThrow(UnauthorizedException);

    const active = await strategy.validate({
      sub: 'u-pg-1',
      email: 'pg@haru.jp',
      role: 'STUDENT',
      iatMs: Date.now(),
      tv: 2,
    });
    expect(active.id).toBe('u-pg-1');

    await expect(
      strategy.validate({
        sub: 'u-pg-1',
        email: 'pg@haru.jp',
        role: 'STUDENT',
        typ: 'refresh',
        iatMs: Date.now(),
        tv: 2,
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
