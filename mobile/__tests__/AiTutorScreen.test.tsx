/// <reference types="jest" />
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen, waitFor } from '@testing-library/react-native';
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
  router: {
    back: jest.fn(),
    push: jest.fn(),
    replace: jest.fn(),
  },
}));

import AiTutorScreen from '@/app/ai-tutor';
import { haruApi } from '@/src/api/haru-api';
import { useAuthStore } from '@/src/stores/auth-store';

jest.mock('@/src/lib/audio', () => ({
  speakJapaneseText: jest.fn().mockResolvedValue(undefined),
  stopJapaneseSpeech: jest.fn(),
}));

jest.mock('@/src/lib/use-voice-recorder', () => ({
  useMobileVoiceRecorder: () => ({
    isRecording: false,
    startRecording: jest.fn().mockResolvedValue(true),
    stopRecording: jest.fn().mockResolvedValue({ ok: false, reason: 'too-short' }),
  }),
}));

describe('AiTutorScreen', () => {
  afterEach(async () => {
    jest.restoreAllMocks();
    await act(async () => {
      useAuthStore.setState({ user: null });
    });
  });

  it('renders scenario choices including backend "free" scenario without duplicate key errors', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    jest.spyOn(haruApi, 'getVoiceTutorQuota').mockResolvedValue({
      used: 0,
      limit: 5,
      remaining: 5,
      plan: 'FREE',
      upgradeSuggested: false,
    });
    jest.spyOn(haruApi, 'getAiQuota').mockResolvedValue({
      used: 1,
      limit: 30,
      remaining: 29,
      plan: 'FREE',
      resetAfterSeconds: 3600,
      proBillingEnabled: true,
    });
    const getScenariosSpy = jest
      .spyOn(haruApi, 'getRoleplayScenarios')
      .mockResolvedValue([
      {
        id: 'free',
        category: 'free',
        categoryLabel: 'Tự do',
        level: 'N5',
        title: 'Haru Sensei 1-1',
        setting: 'Lớp học riêng',
        roleAi: 'Sensei',
        roleUser: 'Học viên',
        missionVi: 'Trò chuyện',
        keyVocab: [],
        opener: 'こんにちは！',
      },
      {
        id: 'restaurant',
        category: 'life',
        categoryLabel: 'Đời sống',
        level: 'N5',
        title: 'Gọi món ở quán ăn',
        setting: 'Quán ăn',
        roleAi: 'Nhân viên',
        roleUser: 'Khách',
        missionVi: 'Đặt món',
        keyVocab: [],
        opener: 'いらっしゃいませ！',
      },
    ]);
    jest.spyOn(haruApi, 'sendVoiceTutorTurn').mockResolvedValue({
      sessionId: 'mob-test',
      isOpening: true,
      transcript: '',
      replyJa: 'こんにちは！',
      replyVi: 'Xin chào!',
      detectedLevel: 'N5',
      proficiencyScore: 60,
      levelChange: 'same',
      suggestedReply: {
        ja: 'こんにちは',
        reading: 'こんにちは',
        vi: 'Xin chào',
      },
      vocabHints: [],
      missions: [],
      correction: null,
      pronunciationScore: null,
      pronunciationTip: null,
      voiceQuota: {
        used: 0,
        limit: 5,
        remaining: 5,
        plan: 'FREE',
        upgradeSuggested: false,
      },
      provider: 'gemini',
    });

    await act(async () => {
      useAuthStore.setState({
        user: {
          id: 'u-test',
          email: 'minh@haru.jp',
          name: 'Minh',
          avatarUrl: null,
          role: 'STUDENT',
          plan: 'FREE',
          proExpiresAt: null,
          jlptLevel: 'N5',
          streakDays: 2,
        },
      });
    });

    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false, gcTime: 0 } },
    });

    const { unmount } = await render(
      <QueryClientProvider client={qc}>
        <AiTutorScreen />
      </QueryClientProvider>,
    );

    expect(errorSpy.mock.calls).toEqual([]);
    expect(screen.getByText('Tự do')).toBeTruthy();

    await waitFor(
      () => {
        expect(getScenariosSpy).toHaveBeenCalled();
        expect(screen.getByText('Gọi món ở quán ăn')).toBeTruthy();
      },
      { timeout: 3000 },
    );

    expect(errorSpy.mock.calls).toEqual([]);
    unmount();
    qc.clear();
  }, 15_000);

  it('automatically reads Sửa lỗi in Vietnamese and renders replay button', async () => {
    const { speakJapaneseText } = jest.requireMock<{
      speakJapaneseText: jest.Mock;
    }>('@/src/lib/audio');
    speakJapaneseText.mockReset();
    speakJapaneseText.mockResolvedValue(true);

    jest.spyOn(haruApi, 'getVoiceTutorQuota').mockResolvedValue({
      used: 1,
      limit: 5,
      remaining: 4,
      plan: 'FREE',
      upgradeSuggested: false,
    });
    jest.spyOn(haruApi, 'getAiQuota').mockResolvedValue({
      used: 1,
      limit: 30,
      remaining: 29,
      plan: 'FREE',
      resetAfterSeconds: 3600,
      proBillingEnabled: true,
    });
    jest.spyOn(haruApi, 'getRoleplayScenarios').mockResolvedValue([]);
    jest.spyOn(haruApi, 'sendVoiceTutorTurn').mockResolvedValue({
      sessionId: 'mob-err-test',
      isOpening: false,
      transcript: 'Wo gakusei desu',
      replyJa: 'そうなんですね。',
      replyVi: 'Ra là vậy.',
      detectedLevel: 'N5',
      proficiencyScore: 60,
      levelChange: 'same',
      suggestedReply: {
        ja: 'わたしはがくせいです。',
        reading: 'わたしはがくせいです',
        vi: 'Tôi là học sinh.',
      },
      vocabHints: [],
      missions: [],
      correction: {
        hasError: true,
        wrongSegment: 'Wo',
        correctedSegment: 'Watashi wa',
        explanationVi: "Hãy nói đầy đủ là 'Watashi wa' để nghe tự nhiên hơn.",
        nativeAlternative: 'Gakusei desu',
      },
      pronunciationScore: 60,
      pronunciationTip: 'Ủa alo đọc rõ chữ ta với shi nha.',
      voiceQuota: {
        used: 1,
        limit: 5,
        remaining: 4,
        plan: 'FREE',
        upgradeSuggested: false,
      },
      provider: 'gemini',
    });

    await act(async () => {
      useAuthStore.setState({
        user: {
          id: 'u-err',
          email: 'minh@haru.jp',
          name: 'Minh',
          avatarUrl: null,
          role: 'STUDENT',
          plan: 'FREE',
          proExpiresAt: null,
          jlptLevel: 'N5',
          streakDays: 2,
        },
      });
    });

    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false, gcTime: 0 } },
    });

    const { unmount } = await render(
      <QueryClientProvider client={qc}>
        <AiTutorScreen />
      </QueryClientProvider>,
    );

    await waitFor(
      () => {
        expect(screen.getByText('Nghe')).toBeTruthy();
        expect(speakJapaneseText).toHaveBeenCalledWith(
          'そうなんですね。',
          expect.objectContaining({ lang: 'ja', style: 'neutral' }),
        );
        expect(speakJapaneseText).toHaveBeenCalledWith(
          expect.stringMatching(/Watashi wa[\s\S]*Ủa alo/),
          expect.objectContaining({ lang: 'vi', style: 'sensei', rate: 1 }),
        );
      },
      { timeout: 3000 },
    );

    unmount();
    qc.clear();
  });
});

