/**
 * Provider-agnostic In-App Purchase (IAP) abstraction layer for Mobile stores
 * (App Store & Google Play via RevenueCat or direct store adapters).
 */

export type IapPlatformStore =
  'APP_STORE' | 'PLAY_STORE' | 'STRIPE' | 'UNKNOWN';

export type IapEventKind =
  | 'INITIAL_PURCHASE'
  | 'RENEWAL'
  | 'NON_RENEWING_PURCHASE'
  | 'PRODUCT_CHANGE'
  | 'CANCELLATION'
  | 'EXPIRATION'
  | 'UNCANCELLATION'
  | 'IGNORE';

export interface IapNormalizedEvent {
  provider: 'REVENUECAT';
  kind: IapEventKind;
  transactionId: string;
  userId: string;
  productId: string;
  planCode: 'PRO_MONTHLY' | 'PRO_YEARLY';
  durationDays: number;
  amountVndEquivalent: number;
  store: IapPlatformStore;
  environment: 'PRODUCTION' | 'SANDBOX' | 'UNKNOWN';
  expiresAtMs: number | null;
  cancelReason?: string | null;
}

export interface IapGatewayProvider {
  readonly providerName: string;
  getProductCatalog(): {
    monthly: string;
    yearly: string;
  };
  verifyWebhookAuth(authHeader: string | undefined): void;
  parseWebhookEvent(payload: unknown): IapNormalizedEvent | null;
}
