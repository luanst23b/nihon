import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import type { PrismaService } from '../../prisma/prisma.service';
import { BillingService } from './billing.service';

describe('BillingService & Verification Security', () => {
  const service = new BillingService({} as unknown as PrismaService);
  const fixedNow = new Date('2026-01-01T00:00:00.000Z');

  it('adds 30 days from now for monthly plan when user has no active expiry', () => {
    const next = service.calculateNextExpiry(null, 30, fixedNow);
    expect(next?.toISOString()).toBe('2026-01-31T00:00:00.000Z');
  });

  it('extends from existing future expiry date', () => {
    const existing = new Date('2026-01-11T00:00:00.000Z');
    const next = service.calculateNextExpiry(existing, 30, fixedNow);
    expect(next?.toISOString()).toBe('2026-02-10T00:00:00.000Z');
  });

  it('returns null for lifetime plan', () => {
    const next = service.calculateNextExpiry(fixedNow, null, fixedNow);
    expect(next).toBeNull();
  });

  it('creates PENDING order with MB Bank 0000000000 VietQR info', async () => {
    const mockPrisma = {
      subscriptionOrder: {
        create: jest
          .fn()
          .mockImplementation(({ data }) =>
            Promise.resolve({ id: 'ord-1', ...data }),
          ),
      },
    };
    const svc = new BillingService(mockPrisma as unknown as PrismaService);
    const res = await svc.createCheckoutOrder('user-1', {
      planCode: 'PRO_MONTHLY',
      paymentMethod: 'VIETQR',
    });
    expect(res.order.status).toBe('PENDING');
    expect(res.paymentInfo.accountNo).toBe('0000000000');
    expect(res.paymentInfo.qrImageUrl).toContain('MB-0000000000');
  });

  it('keeps order PENDING when student reports transfer (does not auto-upgrade)', async () => {
    const mockPrisma = {
      subscriptionOrder: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'ord-1',
          userId: 'user-1',
          status: 'PENDING',
        }),
        update: jest
          .fn()
          .mockImplementation(({ data }) =>
            Promise.resolve({ id: 'ord-1', status: 'PENDING', ...data }),
          ),
      },
    };
    const svc = new BillingService(mockPrisma as unknown as PrismaService);
    const res = await svc.reportTransfer('user-1', 'ord-1', {
      senderNote: 'Nguyen Van A da CK',
    });
    expect(res.order.status).toBe('PENDING');
    expect(res.alreadyActive).toBe(false);
    expect(res.order.note).toContain('Nguyen Van A da CK');
  });

  it('rejects unsigned bank webhook attempts', async () => {
    process.env.BANK_WEBHOOK_SECRET = 'super-secret-key';
    await expect(
      service.handleBankWebhook('wrong-secret', {
        content: 'NIHON-ABC123',
        transferAmount: 99000,
        transferType: 'in',
      }),
    ).rejects.toThrow(UnauthorizedException);
    delete process.env.BANK_WEBHOOK_SECRET;
  });

  it('rejects webhook when secret is not configured', async () => {
    delete process.env.BANK_WEBHOOK_SECRET;
    await expect(
      service.handleBankWebhook('anything', {
        content: 'NIHON-ABC123',
        transferAmount: 99000,
        transferType: 'in',
      }),
    ).rejects.toThrow(ForbiddenException);
  });

  it('allows customer to cancel their own PENDING order and records legal terms consent', async () => {
    const mockPrisma = {
      subscriptionOrder: {
        create: jest
          .fn()
          .mockImplementation(({ data }) =>
            Promise.resolve({ id: 'ord-2', ...data }),
          ),
        findUnique: jest.fn().mockResolvedValue({
          id: 'ord-2',
          userId: 'user-1',
          status: 'PENDING',
        }),
        update: jest
          .fn()
          .mockImplementation(({ data }) =>
            Promise.resolve({ id: 'ord-2', ...data }),
          ),
      },
    };
    const svc = new BillingService(mockPrisma as unknown as PrismaService);
    const created = await svc.createCheckoutOrder('user-1', {
      planCode: 'PRO_YEARLY',
      paymentMethod: 'VIETQR',
      acceptedTerms: true,
      termsVersion: 'VN-2026',
    });
    expect(created.order.note).toContain('VN-2026');

    const cancelled = await svc.cancelPendingOrder('user-1', 'ord-2');
    expect(cancelled.order.status).toBe('CANCELLED');
  });
});
