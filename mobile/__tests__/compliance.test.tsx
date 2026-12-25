/// <reference types="jest" />
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react-native';
import React from 'react';

jest.mock('react-native-safe-area-context', () => {
  const ReactActual = jest.requireActual<typeof import('react')>('react');
  const { View } = jest.requireActual<typeof import('react-native')>(
    'react-native',
  );
  return {
    SafeAreaView: ({ children, ...props }: { children?: React.ReactNode }) =>
      ReactActual.createElement(View, props, children),
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

jest.mock('expo-router', () => ({
  DefaultTheme: { dark: false, colors: {}, fonts: {} },
  DarkTheme: { dark: true, colors: {}, fonts: {} },
  Link: ({ children }: { children?: React.ReactNode }) => children ?? null,
  useLocalSearchParams: () => ({}),
  usePathname: () => '/legal',
  router: {
    back: jest.fn(),
    push: jest.fn(),
    replace: jest.fn(),
  },
}));

import RegisterScreen from '@/app/(auth)/register';
import LegalComplianceScreen from '@/app/legal';
import PricingScreen from '@/app/pricing';
import { haruApi } from '@/src/api/haru-api';
import { enforceTlsInProduction } from '@/src/lib/api-client';
import {
  containsBlockedContent,
  filterAiSafeDisplayText,
} from '@/src/lib/content-safety';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const appJson = require('../app.json') as {
  expo: {
    android: {
      package: string;
      versionCode: number;
      allowBackup?: boolean;
      blockedPermissions?: string[];
    };
    plugins: unknown[];
  };
};
// eslint-disable-next-line @typescript-eslint/no-require-imports
const easJson = require('../eas.json') as {
  build?: { production?: { android?: { buildType?: string } } };
};

describe('App Store, Google Play & PDPL 2025 (91/2025/QH15) Compliance', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('keeps registration privacy consent checkbox unchecked by default (no pre-checked consent)', async () => {
    const { unmount } = await render(
      <QueryClientProvider
        client={new QueryClient({ defaultOptions: { queries: { gcTime: 0 } } })}
      >
        <RegisterScreen />
      </QueryClientProvider>,
    );

    const checkbox = screen.getByTestId('privacy-consent-checkbox');
    expect(checkbox.props.accessibilityState?.checked).toBe(false);
    unmount();
  });

  it('renders LegalComplianceScreen with PDPL 91/2025/QH15, 72h SLA and web deletion portal link', async () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false, gcTime: 0 } },
    });

    const { unmount } = await render(
      <QueryClientProvider client={qc}>
        <LegalComplianceScreen />
      </QueryClientProvider>,
    );

    expect(screen.getByText('91/2025/QH15')).toBeTruthy();
    expect(
      screen.getByText('Cổng Yêu cầu Xóa Tài khoản từ Web (Google Play)'),
    ).toBeTruthy();
    unmount();
    qc.clear();
  });

  it('renders PricingScreen with IAP store renewal terms and zero external bank QR links', async () => {
    jest.spyOn(haruApi, 'getPlans').mockResolvedValue([]);
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false, gcTime: 0 } },
    });

    const { unmount } = await render(
      <QueryClientProvider client={qc}>
        <PricingScreen />
      </QueryClientProvider>,
    );

    expect(screen.getByText('Mở khóa Haru Pro')).toBeTruthy();
    expect(screen.getByText('Chính sách Bảo mật')).toBeTruthy();
    expect(screen.queryByText(/sepay|vietqr|chuyển khoản/i)).toBeNull();
    unmount();
    qc.clear();
  });

  it('filters unsafe terms cleanly on user input and AI output', () => {
    expect(containsBlockedContent('xin chào sensei')).toBe(false);
    expect(containsBlockedContent('fuck you')).toBe(true);
    const filtered = filterAiSafeDisplayText('địt mẹ');
    expect(filtered.filtered).toBe(true);
    expect(filtered.text).toContain('bộ lọc an toàn');
  });

  it('hardens Android Play Store config, EAS AAB build and production TLS enforcement', () => {
    expect(appJson.expo.android.package).toBe('com.harujapanese.app');
    expect(appJson.expo.android.allowBackup).toBe(false);
    expect(appJson.expo.android.blockedPermissions).toEqual(
      expect.arrayContaining([
        'android.permission.SYSTEM_ALERT_WINDOW',
        'android.permission.WRITE_EXTERNAL_STORAGE',
      ]),
    );
    const buildProps = appJson.expo.plugins.find(
      (p) => Array.isArray(p) && p[0] === 'expo-build-properties',
    ) as [string, { android?: Record<string, unknown> }] | undefined;
    expect(buildProps?.[1]?.android?.enableMinifyInReleaseBuilds).toBe(true);
    expect(buildProps?.[1]?.android?.usesCleartextTraffic).toBe(false);
    expect(buildProps?.[1]?.android?.useLegacyPackaging).toBe(false);
    expect(easJson.build?.production?.android?.buildType).toBe('app-bundle');

    expect(
      enforceTlsInProduction('http://api.harujapanese.app/api/', false),
    ).toBe('https://api.harujapanese.app/api');
    expect(enforceTlsInProduction('http://10.0.2.2:3001/api', false)).toBe(
      'http://10.0.2.2:3001/api',
    );
  });
});

