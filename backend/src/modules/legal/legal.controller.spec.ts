import { HttpStatus } from '@nestjs/common';
import type { Response } from 'express';
import { CacheService } from '../../common/cache/cache.service';
import { containsUnsafeContent } from '../../common/security/content-safety.util';
import { PrismaService } from '../../prisma/prisma.service';
import { LegalController } from './legal.controller';

describe('LegalController & ContentSafety', () => {
  it('serves privacy policy and account deletion HTML endpoints cleanly', () => {
    const controller = new LegalController(
      {} as PrismaService,
      new CacheService(),
    );

    let sentType = '';
    let sentBody = '';
    const mockRes = {
      type: jest.fn((t: string) => {
        sentType = t;
        return mockRes;
      }),
      send: jest.fn((body: string) => {
        sentBody = body;
        return mockRes;
      }),
      status: jest.fn(() => mockRes),
    } as unknown as Response;

    controller.privacyPolicyHtml(mockRes);
    expect(sentType).toContain('text/html');
    expect(sentBody).toContain('91/2025/QH15');
    expect(sentBody).toContain('72 giờ');

    controller.accountDeletionFormHtml(mockRes);
    expect(sentBody).toContain('/api/legal/account-deletion');
  });

  it('returns policy summary metadata matching actual app permissions', () => {
    const controller = new LegalController(
      {} as PrismaService,
      new CacheService(),
    );
    const summary = controller.getLegalSummary();
    expect(summary.breachNotificationSlaHours).toBe(72);
    expect(summary.trackingEnabled).toBe(false);
    expect(summary.accountDeletionPath).toBe('/api/legal/account-deletion');
  });

  it('rejects missing credentials on public web deletion submit with 400', async () => {
    const controller = new LegalController(
      {} as PrismaService,
      new CacheService(),
    );

    let statusCode = 0;
    const mockRes = {
      status: jest.fn((code: number) => {
        statusCode = code;
        return mockRes;
      }),
      type: jest.fn(() => mockRes),
      send: jest.fn(() => mockRes),
    } as unknown as Response;

    await controller.submitAccountDeletion(
      { email: '', password: '' },
      mockRes,
    );
    expect(statusCode).toBe(HttpStatus.BAD_REQUEST);
  });

  it('detects unsafe language while passing clean Japanese & Vietnamese text', () => {
    expect(containsUnsafeContent('日本語を勉強しています')).toBe(false);
    expect(containsUnsafeContent('Chúc mừng bạn đã đỗ N5')).toBe(false);
    expect(containsUnsafeContent('fuck off')).toBe(true);
  });
});
