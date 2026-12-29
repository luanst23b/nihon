import Constants from 'expo-constants';
import { NativeModules, Platform } from 'react-native';
import type PurchasesModule from 'react-native-purchases';
import type { PurchasesPackage } from 'react-native-purchases';

export interface MobileIapPackage {
  planCode: 'PRO_MONTHLY' | 'PRO_YEARLY';
  productId: string;
  label: string;
  userId?: string | null;
  revenueCatApiKey?: string;
}

export interface LiveIapOfferPrice {
  planCode: 'PRO_MONTHLY' | 'PRO_YEARLY';
  productId: string;
  priceString: string;
  title: string;
}

export interface MobileIapResult {
  status:
    | 'purchased'
    | 'restored'
    | 'empty'
    | 'cancelled'
    | 'needs-config'
    | 'needs-dev-build'
    | 'error';
  activePro?: boolean;
  messageVi: string;
}

type PurchasesStatic = typeof PurchasesModule;

let configuredKey: string | null = null;

function loadPurchasesSdk(): PurchasesStatic | null {
  if (Platform.OS === 'web') return null;
  const isExpoGo =
    Constants.appOwnership === 'expo' ||
    Constants.executionEnvironment === Constants.ExecutionEnvironment?.StoreClient;
  if (isExpoGo) return null;
  if (!NativeModules?.RNPurchases) return null;

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('react-native-purchases') as {
      default?: PurchasesStatic;
    };
    return mod?.default ?? (mod as unknown as PurchasesStatic);
  } catch {
    return null;
  }
}

export function isIapNativeAvailable(): boolean {
  return loadPurchasesSdk() !== null;
}

export function resolveRevenueCatApiKey(override?: string): string {
  if (override?.trim()) return override.trim();
  const extra = Constants.expoConfig?.extra as
    | Record<string, unknown>
    | undefined;
  if (Platform.OS === 'ios') {
    return (
      process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY?.trim() ||
      (typeof extra?.revenueCatIosKey === 'string'
        ? extra.revenueCatIosKey.trim()
        : '')
    );
  }
  return (
    process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY?.trim() ||
    (typeof extra?.revenueCatAndroidKey === 'string'
      ? extra.revenueCatAndroidKey.trim()
      : '')
  );
}

async function ensureConfigured(
  userId?: string | null,
  overrideKey?: string,
): Promise<
  | { ok: true; sdk: PurchasesStatic }
  | { ok: false; reason: 'needs-dev-build' | 'needs-config' }
> {
  const sdk = loadPurchasesSdk();
  if (!sdk) {
    return { ok: false, reason: 'needs-dev-build' };
  }

  const apiKey = resolveRevenueCatApiKey(overrideKey);
  if (!apiKey) {
    return { ok: false, reason: 'needs-config' };
  }

  try {
    const already =
      typeof sdk.isConfigured === 'function' ? await sdk.isConfigured() : false;
    if (!already || configuredKey !== apiKey) {
      sdk.configure({
        apiKey,
        appUserID: userId || undefined,
      });
      configuredKey = apiKey;
    } else if (userId) {
      await sdk.logIn(userId);
    }
  } catch {
    sdk.configure({
      apiKey,
      appUserID: userId || undefined,
    });
    configuredKey = apiKey;
  }

  return { ok: true, sdk };
}

function hasActiveProEntitlement(
  entitlements: { active?: Record<string, unknown> } | undefined,
): boolean {
  const active = entitlements?.active;
  if (!active || typeof active !== 'object') return false;
  return Object.keys(active).length > 0;
}

function matchPackageForPlan(
  packages: PurchasesPackage[],
  planCode: 'PRO_MONTHLY' | 'PRO_YEARLY',
  productId: string,
): PurchasesPackage | undefined {
  const normalizedPid = productId.trim().toLowerCase();
  const byProductId = packages.find(
    (p) => p.product?.identifier?.trim().toLowerCase() === normalizedPid,
  );
  if (byProductId) return byProductId;

  if (planCode === 'PRO_YEARLY') {
    return packages.find(
      (p) =>
        p.packageType === 'ANNUAL' ||
        p.identifier.toLowerCase().includes('annual') ||
        p.identifier.toLowerCase().includes('year') ||
        p.product?.identifier?.toLowerCase().includes('year'),
    );
  }

  return packages.find(
    (p) =>
      p.packageType === 'MONTHLY' ||
      p.identifier.toLowerCase().includes('month') ||
      p.product?.identifier?.toLowerCase().includes('month'),
  );
}

export async function syncIapUserIdentity(
  userId: string | null,
  overrideKey?: string,
): Promise<void> {
  const sdk = loadPurchasesSdk();
  const apiKey = resolveRevenueCatApiKey(overrideKey);
  if (!sdk || !apiKey) return;

  try {
    const already =
      typeof sdk.isConfigured === 'function' ? await sdk.isConfigured() : false;
    if (!already) {
      if (!userId) return;
      sdk.configure({ apiKey, appUserID: userId });
      configuredKey = apiKey;
      return;
    }

    if (userId) {
      await sdk.logIn(userId);
    } else {
      const isAnon =
        typeof sdk.isAnonymous === 'function' ? await sdk.isAnonymous() : false;
      if (!isAnon) {
        await sdk.logOut();
      }
    }
  } catch {
    // Non-blocking store identity sync
  }
}

export async function fetchIapOfferings(
  userId?: string | null,
  overrideKey?: string,
): Promise<LiveIapOfferPrice[]> {
  const setup = await ensureConfigured(userId, overrideKey);
  if (!setup.ok) return [];

  try {
    const offerings = await setup.sdk.getOfferings();
    const pkgs = offerings.current?.availablePackages ?? [];
    const results: LiveIapOfferPrice[] = [];

    const yearlyPkg = matchPackageForPlan(pkgs, 'PRO_YEARLY', 'haru_pro_yearly');
    if (yearlyPkg?.product) {
      results.push({
        planCode: 'PRO_YEARLY',
        productId: yearlyPkg.product.identifier,
        priceString: yearlyPkg.product.priceString,
        title: yearlyPkg.product.title,
      });
    }

    const monthlyPkg = matchPackageForPlan(
      pkgs,
      'PRO_MONTHLY',
      'haru_pro_monthly',
    );
    if (monthlyPkg?.product) {
      results.push({
        planCode: 'PRO_MONTHLY',
        productId: monthlyPkg.product.identifier,
        priceString: monthlyPkg.product.priceString,
        title: monthlyPkg.product.title,
      });
    }

    return results;
  } catch {
    return [];
  }
}

export async function purchaseProViaIap(
  pkg: MobileIapPackage,
): Promise<MobileIapResult> {
  if (Platform.OS === 'web') {
    return {
      status: 'needs-dev-build',
      messageVi:
        'Tính năng nâng cấp Haru Pro chỉ hỗ trợ trực tiếp trên ứng dụng iOS và Android.',
    };
  }

  const setup = await ensureConfigured(pkg.userId, pkg.revenueCatApiKey);
  if (!setup.ok) {
    if (setup.reason === 'needs-config') {
      return {
        status: 'needs-config',
        messageVi:
          'Thanh toán cửa hàng chưa được gắn khóa kết nối cho bản build này. Vui lòng thử lại trên bản phát hành CH Play / App Store.',
      };
    }
    return {
      status: 'needs-dev-build',
      messageVi: `Bạn đang chạy trên Expo Go — giao diện thanh toán Google Play / App Store cho gói ${pkg.label} sẽ bật trực tiếp trên bản cài APK/AAB từ EAS.`,
    };
  }

  const storeLabel = Platform.OS === 'ios' ? 'App Store' : 'Google Play';

  try {
    const offerings = await setup.sdk.getOfferings();
    const availablePackages = offerings.current?.availablePackages ?? [];
    const matchedPkg = matchPackageForPlan(
      availablePackages,
      pkg.planCode,
      pkg.productId,
    );

    let customerInfo;
    if (matchedPkg) {
      const purchaseRes = await setup.sdk.purchasePackage(matchedPkg);
      customerInfo = purchaseRes.customerInfo;
    } else {
      const storeProducts = await setup.sdk.getProducts([pkg.productId]);
      const targetProduct = storeProducts[0];
      if (!targetProduct) {
        return {
          status: 'error',
          messageVi: `Chưa tìm thấy gói ${pkg.productId} trên ${storeLabel}. Hãy kiểm tra sản phẩm đã kích hoạt trên Play Console / RevenueCat chưa.`,
        };
      }
      const purchaseRes = await setup.sdk.purchaseStoreProduct(targetProduct);
      customerInfo = purchaseRes.customerInfo;
    }

    const activePro = hasActiveProEntitlement(customerInfo?.entitlements);
    return {
      status: 'purchased',
      activePro,
      messageVi: activePro
        ? `Thanh toán ${storeLabel} thành công! Đang đồng bộ quyền lợi Haru Pro...`
        : `Đã ghi nhận giao dịch từ ${storeLabel}. Đang xác nhận kích hoạt gói Haru Pro...`,
    };
  } catch (err: unknown) {
    const errObj =
      typeof err === 'object' && err !== null
        ? (err as {
            userCancelled?: boolean;
            code?: string | number;
            message?: string;
          })
        : {};
    if (
      errObj.userCancelled ||
      errObj.code === setup.sdk.PURCHASES_ERROR_CODE?.PURCHASE_CANCELLED_ERROR
    ) {
      return {
        status: 'cancelled',
        messageVi: `Bạn đã hủy giao dịch thanh toán trên ${storeLabel}.`,
      };
    }

    return {
      status: 'error',
      messageVi:
        errObj.message ||
        `Không thể hoàn tất thanh toán qua ${storeLabel}. Vui lòng kiểm tra tài khoản cửa hàng và thử lại.`,
    };
  }
}

export async function restoreProViaIap(
  userId?: string | null,
  revenueCatApiKey?: string,
): Promise<MobileIapResult> {
  const setup = await ensureConfigured(userId, revenueCatApiKey);
  if (!setup.ok) {
    return {
      status: setup.reason,
      activePro: false,
      messageVi:
        setup.reason === 'needs-config'
          ? 'Cửa hàng thanh toán chưa được cấu hình trên bản build này.'
          : 'Khôi phục giao dịch cửa hàng khả dụng trên bản cài APK/AAB chính thức.',
    };
  }

  try {
    const info = await setup.sdk.restorePurchases();
    const activePro = hasActiveProEntitlement(info?.entitlements);
    return {
      status: activePro ? 'restored' : 'empty',
      activePro,
      messageVi: activePro
        ? 'Đã khôi phục giao dịch thành công! Đang đồng bộ tài khoản Haru Pro...'
        : 'Chưa phát hiện gói Haru Pro còn hiệu lực trên tài khoản cửa hàng này.',
    };
  } catch (err: unknown) {
    const msg =
      typeof err === 'object' && err !== null && 'message' in err
        ? String((err as { message?: unknown }).message)
        : '';
    return {
      status: 'error',
      activePro: false,
      messageVi:
        msg ||
        'Không thể kết nối cửa hàng để khôi phục giao dịch. Vui lòng thử lại sau.',
    };
  }
}
