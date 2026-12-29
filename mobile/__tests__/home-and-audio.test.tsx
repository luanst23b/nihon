/// <reference types="jest" />
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import React from 'react';
import { PixelRatio } from 'react-native';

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
  useLocalSearchParams: () => ({}),
  router: {
    back: jest.fn(),
    push: jest.fn(),
    replace: jest.fn(),
    setParams: jest.fn(),
  },
}));

import HomeTabScreen from '@/app/(tabs)/index';
import { haruApi } from '@/src/api/haru-api';
import { resolveNativeAudioUrl } from '@/src/lib/audio';
import { useAuthStore } from '@/src/stores/auth-store';

describe('Home UX Focus, Deduplication, Font Scale & Native Audio URL', () => {
  afterEach(async () => {
    jest.restoreAllMocks();
    await act(async () => {
      useAuthStore.setState({ user: null });
    });
  });

  it('shows ONE daily primary CTA and 4 core tools by default, eliminating duplicate conjugation tiles', async () => {
    jest.spyOn(PixelRatio, 'getFontScale').mockReturnValue(1.4);
    jest.spyOn(haruApi, 'getCourses').mockResolvedValue([]);
    jest.spyOn(haruApi, 'getReadiness').mockResolvedValue({
      level: 'N5',
      estimatedPassProbability: 74,
      verdictVi: 'Khả quan',
      recommendedFocus: ['SRS'],
    } as never);

    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false, gcTime: 0 } },
    });

    const { unmount } = await render(
      <QueryClientProvider client={qc}>
        <HomeTabScreen />
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('home-daily-primary-cta')).toBeTruthy();
      expect(screen.getByText('4 công cụ chính')).toBeTruthy();
    });

    // Core 4 tools visible immediately
    expect(screen.getByText('Gia sư AI Sensei')).toBeTruthy();
    expect(screen.getByText('Đọc hiểu & Dịch')).toBeTruthy();
    expect(screen.getByText('Video Song ngữ')).toBeTruthy();

    // Supplementary tools hidden until expanded; duplicate card removed permanently
    expect(screen.queryByText('Bảng Chia Thể N5→N1')).toBeNull();
    expect(screen.queryByText('Mini-game Nhật ngữ')).toBeNull();

    await fireEvent.press(screen.getByTestId('toggle-extra-tools'));
    expect(screen.getByText('10 công cụ')).toBeTruthy();
    expect(screen.getByText('Chia thể động từ')).toBeTruthy();
    expect(screen.getByText('Mini-game Nhật ngữ')).toBeTruthy();
    expect(screen.queryByText('Bảng Chia Thể N5→N1')).toBeNull();

    unmount();
    qc.clear();
  });

  it('resolves safe pre-recorded native audioUrl paths (R2/S3 & /api/uploads) while rejecting unsafe schemes', () => {
    expect(resolveNativeAudioUrl('/api/uploads/jlpt-n2.mp3')).toMatch(
      /\/api\/uploads\/jlpt-n2\.mp3$/,
    );
    expect(resolveNativeAudioUrl('/uploads/vocab-01.wav')).toMatch(
      /\/uploads\/vocab-01\.wav$/,
    );
    expect(
      resolveNativeAudioUrl('https://cdn.harujapanese.vn/n1/choukai-04.mp3'),
    ).toBe('https://cdn.harujapanese.vn/n1/choukai-04.mp3');
    expect(resolveNativeAudioUrl('javascript:alert(1)')).toBeNull();
    expect(resolveNativeAudioUrl('')).toBeNull();
  });
});

