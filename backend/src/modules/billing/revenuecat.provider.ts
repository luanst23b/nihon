import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { z } from 'zod';
import { timingSafeCompare } from '../../common/security/security.util';
import type {
  IapEventKind,
  IapGatewayProvider,
  IapNormalizedEvent,
  IapPlatformStore,
} from './billing-iap.interface';

const revenueCatEnvelopeSchema = z.object({
  event: z.object({
    id: z.string().min(1),
    type: z.string().min(1),
    app_user_id: z.string().min(1),
    product_id: z.string().min(1).optional().default('haru_pro_monthly'),
    transaction_id: z.string().optional(),
    original_transaction_id: z.string().optional(),
    store: z.string().optional(),
    environment: z.string().optional(),
    expiration_at_ms: z.number().nullable().optional(),
    cancel_reason: z.string().nullable().optional(),
  }),
});

const PRODUCT_PLAN_MAP: Record<
  string,
  {
    planCode: 'PRO_MONTHLY' | 'PRO_YEARLY';
    durationDays: number;
    amountVndEquivalent: number;
  }
> = {
  haru_pro_monthly: {
    planCode: 'PRO_MONTHLY',
    durationDays: 30,
    amountVndEquivalent: 99000,
  },
  'com.harujapanese.app.pro.monthly': {
    planCode: 'PRO_MONTHLY',
    durationDays: 30,
    amountVndEquivalent: 99000,
  },
  pro_monthly: {
    planCode: 'PRO_MONTHLY',
    durationDays: 30,
    amountVndEquivalent: 99000,
  },
  haru_pro_yearly: {
    planCode: 'PRO_YEARLY',
    durationDays: 365,
    amountVndEquivalent: 799000,
  },
  'com.harujapanese.app.pro.yearly': {
    planCode: 'PRO_YEARLY',
    durationDays: 365,
    amountVndEquivalent: 799000,
  },
  pro_yearly: {
    planCode: 'PRO_YEARLY',
    durationDays: 365,
    amountVndEquivalent: 799000,
  },
};

@Injectable()
export class RevenueCatIapProvider implements IapGatewayProvider {
  readonly providerName = 'REVENUECAT';

  getProductCatalog() {
    return {
      monthly:
        process.env.REVENUECAT_PRODUCT_MONTHLY?.trim() || 'haru_pro_monthly',
      yearly:
        process.env.REVENUECAT_PRODUCT_YEARLY?.trim() || 'haru_pro_yearly',
    };
  }

  isConfigured(): boolean {
    return Boolean(process.env.REVENUECAT_WEBHOOK_AUTH?.trim());
  }

  verifyWebhookAuth(authHeader: string | undefined): void {
    const expected = process.env.REVENUECAT_WEBHOOK_AUTH?.trim() || '';
    if (!expected) {
      throw new UnauthorizedException({
        code: 'REVENUECAT_WEBHOOK_NOT_CONFIGURED',
        message: 'REVENUECAT_WEBHOOK_AUTH chưa được cấu hình trên máy chủ',
      });
    }
    const token = (authHeader || '').replace(/^Bearer\s+/i, '').trim();
    if (!token || !timingSafeCompare(token, expected)) {
      throw new UnauthorizedException({
        code: 'REVENUECAT_WEBHOOK_UNAUTHORIZED',
        message: 'Sai khóa xác thực RevenueCat Webhook',
      });
    }
  }

  parseWebhookEvent(payload: unknown): IapNormalizedEvent | null {
    const parsed = revenueCatEnvelopeSchema.safeParse(payload);
    if (!parsed.success) {
      throw new BadRequestException({
        code: 'INVALID_REVENUECAT_PAYLOAD',
        message: 'Dữ liệu RevenueCat webhook không hợp lệ',
      });
    }

    const ev = parsed.data.event;
    const rawType = ev.type.trim().toUpperCase();
    const kindMap: Record<string, IapEventKind> = {
      INITIAL_PURCHASE: 'INITIAL_PURCHASE',
      RENEWAL: 'RENEWAL',
      NON_RENEWING_PURCHASE: 'NON_RENEWING_PURCHASE',
      PRODUCT_CHANGE: 'PRODUCT_CHANGE',
      CANCELLATION: 'CANCELLATION',
      EXPIRATION: 'EXPIRATION',
      UNCANCELLATION: 'UNCANCELLATION',
    };
    const kind: IapEventKind = kindMap[rawType] ?? 'IGNORE';

    const productKey = ev.product_id.trim().toLowerCase();
    const planMeta =
      PRODUCT_PLAN_MAP[productKey] ??
      (productKey.includes('year')
        ? PRODUCT_PLAN_MAP.haru_pro_yearly
        : PRODUCT_PLAN_MAP.haru_pro_monthly);

    const storeUpper = (ev.store || '').toUpperCase();
    const store: IapPlatformStore =
      storeUpper === 'APP_STORE' || storeUpper === 'MAC_APP_STORE'
        ? 'APP_STORE'
        : storeUpper === 'PLAY_STORE'
          ? 'PLAY_STORE'
          : storeUpper === 'STRIPE'
            ? 'STRIPE'
            : 'UNKNOWN';

    const envUpper = (ev.environment || '').trim().toUpperCase();
    const environment: 'PRODUCTION' | 'SANDBOX' | 'UNKNOWN' =
      envUpper === 'PRODUCTION'
        ? 'PRODUCTION'
        : envUpper === 'SANDBOX'
          ? 'SANDBOX'
          : 'UNKNOWN';

    return {
      provider: 'REVENUECAT',
      kind,
      transactionId: (ev.transaction_id || ev.id).trim(),
      userId: ev.app_user_id.trim(),
      productId: ev.product_id.trim(),
      planCode: planMeta.planCode,
      durationDays: planMeta.durationDays,
      amountVndEquivalent: planMeta.amountVndEquivalent,
      store,
      environment,
      expiresAtMs: ev.expiration_at_ms ?? null,
      cancelReason: ev.cancel_reason?.trim().toUpperCase() || null,
    };
  }
}
