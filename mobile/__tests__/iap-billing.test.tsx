/// <reference types="jest" />
import Constants from 'expo-constants';
import { NativeModules, Platform } from 'react-native';
import Purchases from 'react-native-purchases';
import {
  fetchIapOfferings,
  purchaseProViaIap,
  restoreProViaIap,
  syncIapUserIdentity,
} from '@/src/lib/iap-client';

describe('Google Play Billing / RevenueCat IAP Client', () => {
  const origAppOwnership = Constants.appOwnership;
  const origNativeModule = NativeModules.RNPurchases;
  const origOs = Platform.OS;

  beforeEach(() => {
    jest.clearAllMocks();
    (Constants as { appOwnership: unknown }).appOwnership = null;
    NativeModules.RNPurchases = { mocked: true };
    Platform.OS = 'android';
  });

  afterEach(() => {
    (Constants as { appOwnership: unknown }).appOwnership = origAppOwnership;
    NativeModules.RNPurchases = origNativeModule;
    Platform.OS = origOs;
  });

  it('fetches localized Play Store offerings and completes Android package purchase cleanly', async () => {
    const mockPkg = {
      identifier: '$rc_annual',
      packageType: 'ANNUAL',
      product: {
        identifier: 'haru_pro_yearly',
        priceString: '799.000 ₫',
        title: 'Haru Pro Năm',
      },
    };
    (Purchases.isConfigured as jest.Mock).mockResolvedValue(false);
    (Purchases.getOfferings as jest.Mock).mockResolvedValue({
      current: { availablePackages: [mockPkg] },
    });
    (Purchases.purchasePackage as jest.Mock).mockResolvedValue({
      productIdentifier: 'haru_pro_yearly',
      customerInfo: { entitlements: { active: { pro: { isActive: true } } } },
    });

    const offers = await fetchIapOfferings('user-android-1', 'goog_test_key');
    expect(offers).toEqual([
      {
        planCode: 'PRO_YEARLY',
        productId: 'haru_pro_yearly',
        priceString: '799.000 ₫',
        title: 'Haru Pro Năm',
      },
    ]);

    const res = await purchaseProViaIap({
      planCode: 'PRO_YEARLY',
      productId: 'haru_pro_yearly',
      label: 'Pro 1 Năm',
      userId: 'user-android-1',
      revenueCatApiKey: 'goog_test_key',
    });

    expect(Purchases.configure).toHaveBeenCalledWith({
      apiKey: 'goog_test_key',
      appUserID: 'user-android-1',
    });
    expect(Purchases.purchasePackage).toHaveBeenCalledWith(mockPkg);
    expect(res.status).toBe('purchased');
    expect(res.activePro).toBe(true);
  });

  it('handles user cancellation on Google Play Billing sheet without error', async () => {
    (Purchases.isConfigured as jest.Mock).mockResolvedValue(true);
    (Purchases.getOfferings as jest.Mock).mockResolvedValue({
      current: {
        availablePackages: [
          {
            identifier: '$rc_monthly',
            packageType: 'MONTHLY',
            product: { identifier: 'haru_pro_monthly' },
          },
        ],
      },
    });
    (Purchases.purchasePackage as jest.Mock).mockRejectedValue({
      userCancelled: true,
      code: '1',
    });

    const res = await purchaseProViaIap({
      planCode: 'PRO_MONTHLY',
      productId: 'haru_pro_monthly',
      label: 'Pro 1 Tháng',
      userId: 'user-android-1',
      revenueCatApiKey: 'goog_test_key',
    });

    expect(res.status).toBe('cancelled');
    expect(res.messageVi).toContain('Google Play');
  });

  it('restores Google Play subscriptions and isolates store identity on login/logout', async () => {
    (Purchases.isConfigured as jest.Mock).mockResolvedValue(true);
    (Purchases.isAnonymous as jest.Mock).mockResolvedValue(false);
    (Purchases.restorePurchases as jest.Mock).mockResolvedValue({
      entitlements: { active: { pro: { isActive: true } } },
    });

    await syncIapUserIdentity('user-android-2', 'goog_test_key');
    expect(Purchases.logIn).toHaveBeenCalledWith('user-android-2');

    const restored = await restoreProViaIap('user-android-2', 'goog_test_key');
    expect(restored.status).toBe('restored');
    expect(restored.activePro).toBe(true);

    await syncIapUserIdentity(null, 'goog_test_key');
    expect(Purchases.logOut).toHaveBeenCalled();
  });

  it('gracefully falls back on Expo Go without crashing native modules', async () => {
    (Constants as { appOwnership: unknown }).appOwnership = 'expo';

    const res = await purchaseProViaIap({
      planCode: 'PRO_YEARLY',
      productId: 'haru_pro_yearly',
      label: 'Pro 1 Năm',
      userId: 'user-expo-go',
      revenueCatApiKey: 'goog_test_key',
    });

    expect(res.status).toBe('needs-dev-build');
    expect(res.messageVi).toContain('Expo Go');
  });
});

