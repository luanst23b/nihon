import { BadRequestException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import type { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import type { AiQuotaService } from '../ai/ai-quota.service';
import { UsersService } from './users.service';

describe('UsersService account rules & password', () => {
  it('rejects identical new password and invalid current password, then hashes and updates on valid change', async () => {
    const oldHash = await bcrypt.hash('HaruPass123', 4);
    const updateMock = jest.fn<
      Promise<{ id: string }>,
      [
        {
          where: { id: string };
          data: { passwordHash: string; tokenVersion: { increment: number } };
        },
      ]
    >(() => Promise.resolve({ id: 'u1' }));
    const invalidateMock = jest
      .fn<Promise<void>, [...string[]]>()
      .mockResolvedValue(undefined);

    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'u1',
          passwordHash: oldHash,
        }),
        update: updateMock,
      },
    } as unknown as PrismaService;
    const mockCache = {
      invalidatePrefixesAsync: invalidateMock,
    } as unknown as CacheService;

    const svc = new UsersService(mockPrisma, mockCache);

    await expect(
      svc.changePassword('u1', {
        currentPassword: 'HaruPass123',
        newPassword: 'HaruPass123',
      }),
    ).rejects.toThrow(BadRequestException);

    await expect(
      svc.changePassword('u1', {
        currentPassword: 'WrongPassword1',
        newPassword: 'NewHaruPass99',
      }),
    ).rejects.toThrow(UnauthorizedException);

    const res = await svc.changePassword('u1', {
      currentPassword: 'HaruPass123',
      newPassword: 'NewHaruPass99',
    });

    expect(res.updated).toBe(true);
    const firstUpdateArg = updateMock.mock.calls[0]?.[0];
    expect(firstUpdateArg?.where).toEqual({ id: 'u1' });
    expect(firstUpdateArg?.data.tokenVersion).toEqual({ increment: 1 });
    await expect(
      bcrypt.compare('NewHaruPass99', firstUpdateArg?.data.passwordHash ?? ''),
    ).resolves.toBe(true);
    expect(invalidateMock).toHaveBeenCalledWith('auth:user:u1');
  });

  it('returns structured account rules, live quotas and policies', async () => {
    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'u2',
          email: 'minh@haru.jp',
          name: 'Minh',
          role: 'STUDENT',
          plan: 'FREE',
          proExpiresAt: null,
          jlptLevel: 'N4',
          streakDays: 7,
          aiMemoryNote: 'Luyen noi giao tiep N4',
          passwordHash: 'hashed',
          createdAt: new Date('2026-01-01T00:00:00.000Z'),
        }),
      },
    } as unknown as PrismaService;

    const mockAiQuota = {
      getStatus: jest.fn().mockResolvedValue({
        used: 3,
        limit: 30,
        remaining: 27,
        plan: 'FREE',
        resetAfterSeconds: 3600,
        proBillingEnabled: true,
      }),
      getVoiceStatus: jest.fn().mockResolvedValue({
        used: 1,
        limit: 5,
        remaining: 4,
        plan: 'FREE',
        resetAfterSeconds: 3600,
        proBillingEnabled: true,
      }),
    } as unknown as AiQuotaService;

    const svc = new UsersService(mockPrisma, undefined, mockAiQuota);
    const rulesRes = await svc.getAccountRules('u2');

    expect(rulesRes.account.jlptLevel).toBe('N4');
    expect(rulesRes.account.aiMemoryNote).toBe('Luyen noi giao tiep N4');
    expect(rulesRes.quotas.aiChat?.limit).toBe(30);
    expect(rulesRes.quotas.voiceTutor?.limit).toBe(5);
    expect(rulesRes.rules.maxFailedLoginAttempts).toBe(5);
    expect(rulesRes.policies.length).toBeGreaterThanOrEqual(3);
  });
});
