import {
  BadRequestException,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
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

  it('creates PENDING order with configured VietQR info', async () => {
    process.env.SEPAY_BANK_CODE = 'MB';
    process.env.SEPAY_ACCOUNT_NUMBER = '9999888877';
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
    expect(res.paymentInfo.accountNo).toBe('9999888877');
    expect(res.paymentInfo.qrImageUrl).toContain('MB-9999888877');
    delete process.env.SEPAY_BANK_CODE;
    delete process.env.SEPAY_ACCOUNT_NUMBER;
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

  it('lists only PRO_MONTHLY and PRO_YEARLY plans and rejects LIFETIME / PRO_LIFETIME checkout', async () => {
    const plans = service.getPlans();
    expect(plans.map((p) => p.code)).toEqual(['PRO_MONTHLY', 'PRO_YEARLY']);
    expect(plans).toHaveLength(2);

    await expect(
      service.createCheckoutOrder('user-1', {
        planCode: 'PRO_LIFETIME',
        paymentMethod: 'VIETQR',
      }),
    ).rejects.toThrow(BadRequestException);

    await expect(
      service.createCheckoutOrder('user-1', {
        planCode: 'LIFETIME',
        paymentMethod: 'VIETQR',
      }),
    ).rejects.toMatchObject({
      response: {
        message: 'Gói Pro Trọn Đời đã ngừng cung cấp',
        code: 'LIFETIME_PLAN_DISCONTINUED',
      },
    });
  });

  it('adds 365 days on PRO_YEARLY SePay activation and stacks onto unexpired proExpiresAt', async () => {
    process.env.SEPAY_WEBHOOK_SECRET = 'sepay-real-secret';
    const baseFuture = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000);
    const order = {
      id: 'ord-year-1',
      userId: 'user-yr-1',
      planCode: 'PRO_YEARLY',
      amountVnd: 799000,
      status: 'PENDING',
      transferCode: 'NIHON-YR365A',
      sepayTransactionId: null as string | null,
    };
    let savedNextExpiry: Date | null = null;
    const txClient = {
      subscriptionOrder: {
        findUnique: jest
          .fn()
          .mockResolvedValueOnce(null)
          .mockResolvedValueOnce(order),
        updateMany: jest.fn().mockResolvedValue({ count: 1 }),
      },
      user: {
        findUnique: jest.fn().mockResolvedValue({ proExpiresAt: baseFuture }),
        update: jest
          .fn()
          .mockImplementation(({ data }: { data: { proExpiresAt: Date } }) => {
            savedNextExpiry = data.proExpiresAt;
            return Promise.resolve({
              id: 'user-yr-1',
              email: 'yr@haru.jp',
              name: 'Yearly User',
              role: 'STUDENT',
              plan: 'PRO',
              proExpiresAt: data.proExpiresAt,
            });
          }),
      },
    };
    const mockPrisma = {
      subscriptionOrder: {
        findUnique: jest
          .fn()
          .mockResolvedValueOnce(null)
          .mockResolvedValueOnce(order),
      },
      $transaction: jest
        .fn()
        .mockImplementation((cb: (tx: typeof txClient) => unknown) =>
          cb(txClient),
        ),
    };
    const svc = new BillingService(mockPrisma as unknown as PrismaService);
    await svc.handleSepayWebhook('Apikey sepay-real-secret', {
      id: '99881122',
      accountNumber: '9999888877',
      content: 'NIHON-YR365A',
      transferType: 'in',
      transferAmount: 799000,
    });
    expect(savedNextExpiry).not.toBeNull();
    const diffDays = Math.round(
      (savedNextExpiry!.getTime() - baseFuture.getTime()) /
        (24 * 60 * 60 * 1000),
    );
    expect(diffDays).toBe(365);
    delete process.env.SEPAY_WEBHOOK_SECRET;
  });

  describe('SePay Webhook Reconciliation', () => {
    afterEach(() => {
      delete process.env.SEPAY_WEBHOOK_SECRET;
      delete process.env.SEPAY_ACCOUNT_NUMBER;
    });

    it('throws UnauthorizedException when SEPAY_WEBHOOK_SECRET is missing or Apikey is wrong', async () => {
      delete process.env.SEPAY_WEBHOOK_SECRET;
      await expect(
        service.handleSepayWebhook('Apikey any-key', {
          id: '90001',
          content: 'NIHON-ABC123',
          transferAmount: 99000,
          transferType: 'in',
        }),
      ).rejects.toThrow(UnauthorizedException);

      process.env.SEPAY_WEBHOOK_SECRET = 'sepay-real-secret';
      await expect(
        service.handleSepayWebhook('Bearer sepay-real-secret', {
          id: '90001',
          content: 'NIHON-ABC123',
          transferAmount: 99000,
          transferType: 'in',
        }),
      ).rejects.toThrow(UnauthorizedException);

      await expect(
        service.handleSepayWebhook('Apikey wrong-secret', {
          id: '90001',
          content: 'NIHON-ABC123',
          transferAmount: 99000,
          transferType: 'in',
        }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('ignores outgoing transfers (transferType !== "in")', async () => {
      process.env.SEPAY_WEBHOOK_SECRET = 'sepay-real-secret';
      const res = await service.handleSepayWebhook('Apikey sepay-real-secret', {
        id: '90002',
        content: 'RUT TIEN',
        transferAmount: 99000,
        transferType: 'out',
      });
      expect(res).toMatchObject({ success: true, ignored: true });
    });

    it('records underpayment without activating PRO tier', async () => {
      process.env.SEPAY_WEBHOOK_SECRET = 'sepay-real-secret';
      const userUpdate = jest.fn();
      const orderUpdate = jest.fn().mockResolvedValue({ id: 'ord-under' });
      const mockPrisma = {
        subscriptionOrder: {
          findUnique: jest
            .fn()
            .mockResolvedValueOnce(null)
            .mockResolvedValueOnce({
              id: 'ord-under',
              userId: 'user-1',
              planCode: 'PRO_MONTHLY',
              amountVnd: 99000,
              status: 'PENDING',
              transferCode: 'NIHON-UNDER1',
            }),
          update: orderUpdate,
        },
        user: { update: userUpdate },
      };
      const svc = new BillingService(mockPrisma as unknown as PrismaService);

      const res = await svc.handleSepayWebhook('Apikey sepay-real-secret', {
        id: '90003',
        gateway: 'MBBank',
        accountNumber: '9999888877',
        content: 'CHUYEN KHOAN NIHON-UNDER1',
        transferType: 'in',
        transferAmount: 50000,
        referenceCode: 'FT261234',
      });

      expect(res).toMatchObject({
        success: true,
        matched: false,
        underpaid: true,
      });
      expect(orderUpdate).toHaveBeenCalledTimes(1);
      expect(userUpdate).not.toHaveBeenCalled();
    });

    it('activates PRO once for valid SePay webhook (including stripped hyphen) and stays idempotent on replay', async () => {
      process.env.SEPAY_WEBHOOK_SECRET = 'sepay-real-secret';
      process.env.SEPAY_ACCOUNT_NUMBER = '9999888877';

      const orders = [
        {
          id: 'ord-sepay-1',
          userId: 'user-pro-1',
          planCode: 'PRO_MONTHLY',
          amountVnd: 99000,
          status: 'PENDING',
          transferCode: 'NIHON-XYZ789',
          sepayTransactionId: null as string | null,
          gateway: null as string | null,
          referenceCode: null as string | null,
          note: null as string | null,
          paidAt: null as Date | null,
        },
      ];
      let userState = {
        id: 'user-pro-1',
        email: 'pro@haru.jp',
        name: 'Haru Learner',
        role: 'STUDENT',
        plan: 'FREE',
        proExpiresAt: null as Date | null,
      };
      type MockOrderWhere = {
        sepayTransactionId?: string;
        id?: string;
        transferCode?: string;
      };
      const userUpdateMock = jest
        .fn()
        .mockImplementation(({ data }: { data: Partial<typeof userState> }) => {
          userState = { ...userState, ...data };
          return Promise.resolve(userState);
        });
      const mockCache = {
        invalidatePrefixesAsync: jest.fn().mockResolvedValue(undefined),
      };

      const txClient = {
        subscriptionOrder: {
          findUnique: jest
            .fn()
            .mockImplementation(({ where }: { where: MockOrderWhere }) => {
              if (where.sepayTransactionId) {
                return Promise.resolve(
                  orders.find(
                    (o) => o.sepayTransactionId === where.sepayTransactionId,
                  ) ?? null,
                );
              }
              return Promise.resolve(
                orders.find((o) => o.id === where.id) ?? null,
              );
            }),
          updateMany: jest
            .fn()
            .mockImplementation(
              ({
                where,
                data,
              }: {
                where: { id: string };
                data: Partial<(typeof orders)[number]>;
              }) => {
                const target = orders.find(
                  (o) => o.id === where.id && o.status !== 'ACTIVE',
                );
                if (!target) return Promise.resolve({ count: 0 });
                Object.assign(target, data);
                return Promise.resolve({ count: 1 });
              },
            ),
        },
        user: {
          findUnique: jest.fn().mockResolvedValue(userState),
          update: userUpdateMock,
        },
      };

      const mockPrisma = {
        subscriptionOrder: {
          findUnique: jest
            .fn()
            .mockImplementation(({ where }: { where: MockOrderWhere }) => {
              if (where.sepayTransactionId) {
                return Promise.resolve(
                  orders.find(
                    (o) => o.sepayTransactionId === where.sepayTransactionId,
                  ) ?? null,
                );
              }
              if (where.transferCode) {
                return Promise.resolve(
                  orders.find((o) => o.transferCode === where.transferCode) ??
                    null,
                );
              }
              return Promise.resolve(null);
            }),
        },
        $transaction: jest
          .fn()
          .mockImplementation((cb: (tx: typeof txClient) => unknown) =>
            cb(txClient),
          ),
      };

      const svc = new BillingService(
        mockPrisma as unknown as PrismaService,
        mockCache as unknown as never,
      );

      const payload = {
        id: '88776655',
        gateway: 'MBBank',
        transactionDate: '2026-12-10 21:05:00',
        accountNumber: '9999888877',
        content: 'MBVCB.998877.NIHONXYZ789.CT TU BANK',
        transferType: 'in',
        transferAmount: 99000,
        referenceCode: 'FT269988',
      };

      const first = await svc.handleSepayWebhook(
        'Apikey sepay-real-secret',
        payload,
      );
      expect(first).toMatchObject({
        success: true,
        matched: true,
        duplicate: false,
        transferCode: 'NIHON-XYZ789',
      });
      expect(orders[0].status).toBe('ACTIVE');
      expect(orders[0].sepayTransactionId).toBe('88776655');
      expect(userState.plan).toBe('PRO');
      expect(userUpdateMock).toHaveBeenCalledTimes(1);
      expect(mockCache.invalidatePrefixesAsync).toHaveBeenCalledWith(
        'auth:user:user-pro-1',
        'progress:summary:user-pro-1',
      );

      // Replay identical webhook payload — must stay idempotent and never extend expiry twice
      const second = await svc.handleSepayWebhook(
        'Apikey sepay-real-secret',
        payload,
      );
      expect(second).toMatchObject({
        success: true,
        matched: true,
        duplicate: true,
        transferCode: 'NIHON-XYZ789',
      });
      expect(userUpdateMock).toHaveBeenCalledTimes(1);
    });

    it('refuses to reactivate CANCELLED orders on SePay webhook', async () => {
      process.env.SEPAY_WEBHOOK_SECRET = 'sepay-real-secret';
      const cancelledOrder = {
        id: 'ord-cancel-1',
        userId: 'user-1',
        planCode: 'PRO_MONTHLY',
        amountVnd: 99000,
        status: 'CANCELLED',
        transferCode: 'NIHON-CAN123',
      };
      const txClient = {
        subscriptionOrder: {
          findUnique: jest
            .fn()
            .mockResolvedValueOnce(null)
            .mockResolvedValueOnce(cancelledOrder),
          updateMany: jest.fn(),
        },
        user: { update: jest.fn() },
      };
      const mockPrisma = {
        subscriptionOrder: {
          findUnique: jest
            .fn()
            .mockResolvedValueOnce(null)
            .mockResolvedValueOnce(cancelledOrder),
        },
        $transaction: jest
          .fn()
          .mockImplementation((cb: (tx: typeof txClient) => unknown) =>
            cb(txClient),
          ),
      };
      const svc = new BillingService(mockPrisma as unknown as PrismaService);
      const res = await svc.handleSepayWebhook('Apikey sepay-real-secret', {
        id: 'tx-cancel-1',
        content: 'NIHON-CAN123',
        transferType: 'in',
        transferAmount: 99000,
      });
      expect(res).toMatchObject({
        success: true,
        matched: false,
        cancelledOrder: true,
      });
      expect(txClient.subscriptionOrder.updateMany).not.toHaveBeenCalled();
      expect(txClient.user.update).not.toHaveBeenCalled();
    });
  });

  describe('Mobile IAP Abstraction (RevenueCat)', () => {
    afterEach(() => {
      delete process.env.REVENUECAT_WEBHOOK_AUTH;
    });

    it('rejects unauthenticated RevenueCat webhook calls and grants Pro idempotently once authorized', async () => {
      process.env.REVENUECAT_WEBHOOK_AUTH = 'rc-secret-token';

      let existingOrder: Record<string, unknown> | null = null;
      const userUpdate = jest.fn().mockResolvedValue({
        id: 'u-iap-1',
        email: 'iap@haru.jp',
        name: 'IAP Learner',
        role: 'STUDENT',
        plan: 'PRO',
        proExpiresAt: new Date(Date.now() + 365 * 86_400_000),
      });

      const txClient = {
        subscriptionOrder: {
          findUnique: jest.fn(() => Promise.resolve(existingOrder)),
          create: jest.fn(({ data }: { data: Record<string, unknown> }) => {
            existingOrder = { id: 'ord-rc-1', ...data };
            return Promise.resolve(existingOrder);
          }),
        },
        user: {
          findUnique: jest.fn().mockResolvedValue({ proExpiresAt: null }),
          update: userUpdate,
        },
      };

      const mockPrisma = {
        user: {
          findUnique: jest.fn().mockResolvedValue({
            id: 'u-iap-1',
            plan: 'FREE',
            proExpiresAt: null,
          }),
        },
        $transaction: jest.fn((cb: (tx: typeof txClient) => unknown) =>
          cb(txClient),
        ),
      } as unknown as PrismaService;

      const svc = new BillingService(mockPrisma);

      await expect(
        svc.handleRevenueCatWebhook('Bearer wrong-secret', {
          event: {
            id: 'ev-1',
            type: 'INITIAL_PURCHASE',
            app_user_id: 'u-iap-1',
          },
        }),
      ).rejects.toThrow(UnauthorizedException);

      const first = await svc.handleRevenueCatWebhook(
        'Bearer rc-secret-token',
        {
          event: {
            id: 'ev-1',
            type: 'INITIAL_PURCHASE',
            app_user_id: 'u-iap-1',
            product_id: 'haru_pro_yearly',
            transaction_id: 'apple-tx-991',
            store: 'APP_STORE',
          },
        },
      );
      expect(first).toMatchObject({ success: true, duplicate: false });
      expect(userUpdate).toHaveBeenCalledTimes(1);

      const duplicates = await Promise.all([
        svc.handleRevenueCatWebhook('Bearer rc-secret-token', {
          event: {
            id: 'ev-1',
            type: 'INITIAL_PURCHASE',
            app_user_id: 'u-iap-1',
            product_id: 'haru_pro_yearly',
            transaction_id: 'apple-tx-991',
            store: 'APP_STORE',
          },
        }),
        svc.handleRevenueCatWebhook('Bearer rc-secret-token', {
          event: {
            id: 'ev-1',
            type: 'INITIAL_PURCHASE',
            app_user_id: 'u-iap-1',
            product_id: 'haru_pro_yearly',
            transaction_id: 'apple-tx-991',
            store: 'APP_STORE',
          },
        }),
      ]);
      expect(duplicates[0]).toMatchObject({ success: true, duplicate: true });
      expect(duplicates[1]).toMatchObject({ success: true, duplicate: true });
      expect(userUpdate).toHaveBeenCalledTimes(1);

      const entitlement = await svc.getMobileEntitlement('u-iap-1');
      expect(entitlement.products).toEqual({
        monthly: 'haru_pro_monthly',
        yearly: 'haru_pro_yearly',
      });
      expect(entitlement.iapConfigured).toBe(true);
    });

    it('rejects RevenueCat SANDBOX receipts in production environment', async () => {
      process.env.REVENUECAT_WEBHOOK_AUTH = 'rc-secret-token';
      const prevEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'production';
      const findUser = jest.fn();
      const mockPrisma = {
        user: { findUnique: findUser },
      } as unknown as PrismaService;
      const svc = new BillingService(mockPrisma);

      try {
        const res = await svc.handleRevenueCatWebhook(
          'Bearer rc-secret-token',
          {
            event: {
              id: 'ev-sandbox-1',
              type: 'INITIAL_PURCHASE',
              app_user_id: 'u-sandbox-1',
              product_id: 'haru_pro_monthly',
              transaction_id: 'sandbox-tx-1',
              environment: 'SANDBOX',
            },
          },
        );
        expect(res).toMatchObject({
          success: true,
          ignored: true,
          reason: 'SANDBOX_REJECTED_IN_PRODUCTION',
        });
        expect(findUser).not.toHaveBeenCalled();
      } finally {
        process.env.NODE_ENV = prevEnv;
      }
    });

    it('synchronizes active RevenueCat entitlement synchronously when REVENUECAT_SECRET_API_KEY is configured', async () => {
      const prevKey = process.env.REVENUECAT_SECRET_API_KEY;
      const origFetch = global.fetch;
      process.env.REVENUECAT_SECRET_API_KEY = 'sk_test_revenuecat_secret';

      let currentPlan = 'FREE';
      let currentExp: Date | null = null;
      const futureIso = new Date(Date.now() + 86_400_000 * 30).toISOString();

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({
            subscriber: {
              entitlements: {
                pro: {
                  expires_date: futureIso,
                  product_identifier: 'haru_pro_monthly',
                },
              },
            },
          }),
      }) as typeof fetch;

      const updateMock = jest.fn(
        ({ data }: { data: { plan: string; proExpiresAt: Date } }) => {
          currentPlan = data.plan;
          currentExp = data.proExpiresAt;
          return Promise.resolve({
            id: 'u-sync-1',
            plan: currentPlan,
            proExpiresAt: currentExp,
          });
        },
      );
      const mockPrisma = {
        user: {
          update: updateMock,
          findUnique: jest.fn(() =>
            Promise.resolve({
              id: 'u-sync-1',
              plan: currentPlan,
              proExpiresAt: currentExp,
            }),
          ),
        },
      } as unknown as PrismaService;

      try {
        const svc = new BillingService(mockPrisma);
        const res = await svc.syncRevenueCatEntitlement('u-sync-1');
        expect(res.plan).toBe('PRO');
        expect(res.isPro).toBe(true);
        expect(updateMock).toHaveBeenCalledTimes(1);
      } finally {
        if (prevKey === undefined) delete process.env.REVENUECAT_SECRET_API_KEY;
        else process.env.REVENUECAT_SECRET_API_KEY = prevKey;
        global.fetch = origFetch;
      }
    });
  });
});
