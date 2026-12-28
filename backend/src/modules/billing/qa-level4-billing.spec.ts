import { PlanTier } from '@prisma/client';
import type { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { BillingService } from './billing.service';

describe('QA Level 4: RevenueCat IAP Webhook Edge Cases', () => {
  beforeEach(() => {
    process.env.REVENUECAT_WEBHOOK_AUTH = 'rc-qa-secret';
  });

  afterEach(() => {
    delete process.env.REVENUECAT_WEBHOOK_AUTH;
  });

  it('handles P2002 unique constraint race cleanly when 3 concurrent webhooks share transactionId', async () => {
    let createdCount = 0;
    const txClient = {
      subscriptionOrder: {
        findUnique: jest.fn().mockResolvedValue(null),
        create: jest.fn(({ data }: { data: Record<string, unknown> }) => {
          createdCount += 1;
          if (createdCount > 1) {
            return Promise.reject(
              Object.assign(new Error('Unique conflict'), { code: 'P2002' }),
            );
          }
          return Promise.resolve({ id: 'ord-p2002-1', ...data });
        }),
      },
      user: {
        findUnique: jest.fn().mockResolvedValue({ proExpiresAt: null }),
        update: jest.fn().mockResolvedValue({
          id: 'u-p2002',
          email: 'p@haru.jp',
          name: 'P',
          role: 'STUDENT',
          plan: PlanTier.PRO,
          proExpiresAt: new Date(Date.now() + 30 * 86_400_000),
        }),
      },
    };
    const invalidatePrefixesAsync = jest.fn().mockResolvedValue(undefined);
    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'u-p2002',
          plan: PlanTier.FREE,
          proExpiresAt: null,
        }),
      },
      subscriptionOrder: {
        findUnique: jest.fn().mockResolvedValue({ id: 'ord-p2002-1' }),
      },
      $transaction: jest.fn((cb: (tx: typeof txClient) => unknown) =>
        cb(txClient),
      ),
    } as unknown as PrismaService;

    const svc = new BillingService(mockPrisma, {
      invalidatePrefixesAsync,
    } as unknown as CacheService);
    const payload = {
      event: {
        id: 'ev-race-1',
        type: 'INITIAL_PURCHASE',
        app_user_id: 'u-p2002',
        product_id: 'haru_pro_monthly',
        transaction_id: 'tx-concurrent-1',
        store: 'PLAY_STORE',
      },
    };

    const responses = await Promise.all([
      svc.handleRevenueCatWebhook('Bearer rc-qa-secret', payload),
      svc.handleRevenueCatWebhook('Bearer rc-qa-secret', payload),
      svc.handleRevenueCatWebhook('Bearer rc-qa-secret', payload),
    ]);

    expect(txClient.user.update).toHaveBeenCalledTimes(1);
    expect(responses.filter((r) => r.duplicate === false)).toHaveLength(1);
    expect(responses.filter((r) => r.duplicate === true)).toHaveLength(2);
    expect(invalidatePrefixesAsync).toHaveBeenCalledTimes(1);
  });

  it('keeps Pro active on user auto-renew CANCELLATION and revokes + clears auth:user cache on EXPIRATION', async () => {
    const userUpdate = jest.fn().mockResolvedValue({});
    const invalidatePrefixesAsync = jest.fn().mockResolvedValue(undefined);
    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'u-sub-1',
          plan: PlanTier.PRO,
          proExpiresAt: new Date(Date.now() + 86_400_000),
        }),
        update: userUpdate,
      },
    } as unknown as PrismaService;

    const svc = new BillingService(mockPrisma, {
      invalidatePrefixesAsync,
    } as unknown as CacheService);

    const cancelAutoRenew = await svc.handleRevenueCatWebhook(
      'Bearer rc-qa-secret',
      {
        event: {
          id: 'ev-cancel-1',
          type: 'CANCELLATION',
          cancel_reason: 'UNSUBSCRIBE',
          app_user_id: 'u-sub-1',
          product_id: 'haru_pro_monthly',
        },
      },
    );
    expect(cancelAutoRenew).toMatchObject({ success: true, ignored: true });
    expect(userUpdate).not.toHaveBeenCalled();

    const expired = await svc.handleRevenueCatWebhook('Bearer rc-qa-secret', {
      event: {
        id: 'ev-exp-1',
        type: 'EXPIRATION',
        app_user_id: 'u-sub-1',
        product_id: 'haru_pro_monthly',
      },
    });
    expect(expired).toMatchObject({ success: true, expired: true });
    expect(userUpdate).toHaveBeenCalledWith({
      where: { id: 'u-sub-1' },
      data: { plan: PlanTier.FREE },
    });
    expect(invalidatePrefixesAsync).toHaveBeenCalledWith(
      'auth:user:u-sub-1',
      'progress:summary:u-sub-1',
    );
  });

  it('revokes Pro immediately and clears auth:user cache when RevenueCat sends REFUND (cancel_reason=CUSTOMER_SUPPORT)', async () => {
    const userUpdate = jest.fn().mockResolvedValue({});
    const invalidatePrefixesAsync = jest.fn().mockResolvedValue(undefined);
    const mockPrisma = {
      user: {
        findUnique: jest.fn().mockResolvedValue({
          id: 'u-refund-1',
          plan: PlanTier.PRO,
          proExpiresAt: new Date(Date.now() + 86_400_000),
        }),
        update: userUpdate,
      },
    } as unknown as PrismaService;

    const svc = new BillingService(mockPrisma, {
      invalidatePrefixesAsync,
    } as unknown as CacheService);

    const refunded = await svc.handleRevenueCatWebhook('Bearer rc-qa-secret', {
      event: {
        id: 'ev-refund-1',
        type: 'CANCELLATION',
        cancel_reason: 'CUSTOMER_SUPPORT',
        app_user_id: 'u-refund-1',
        product_id: 'haru_pro_yearly',
      },
    });

    expect(refunded).not.toMatchObject({ ignored: true });
    expect(userUpdate).toHaveBeenCalledWith({
      where: { id: 'u-refund-1' },
      data: { plan: PlanTier.FREE },
    });
    expect(invalidatePrefixesAsync).toHaveBeenCalledWith(
      expect.stringContaining('auth:user:u-refund-1'),
      expect.anything(),
    );
  });
});
