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
  useLocalSearchParams: () => ({
    slug: 'luyen-dich-n5-01-gioi-thieu-ban-than',
  }),
  router: {
    back: jest.fn(),
    push: jest.fn(),
    replace: jest.fn(),
  },
}));

jest.mock('@/src/lib/audio', () => ({
  speakJapaneseText: jest.fn().mockResolvedValue(undefined),
  stopJapaneseSpeech: jest.fn(),
}));

jest.mock('@/src/lib/haptics', () => ({
  hapticLight: jest.fn(),
  hapticSelection: jest.fn(),
  hapticSuccess: jest.fn(),
}));

import TranslationSetScreen from '@/app/reading/translate/[slug]';
import { haruApi } from '@/src/api/haru-api';
import type { TranslationCheckResult, TranslationSetDetail } from '@/src/types';

const MOCK_SET: TranslationSetDetail = {
  id: 'set-n5-01',
  slug: 'luyen-dich-n5-01-gioi-thieu-ban-than',
  level: 'N5',
  orderIndex: 1,
  isPro: false,
  locked: false,
  difficulty: 1,
  title: 'Bài 01: Giới thiệu bản thân & Công ty',
  topic: 'Giao tiếp sơ cấp',
  description: 'Luyện mẫu N5 です・は với từ vựng công ty.',
  targetGrammar: [
    {
      pattern: 'N1 は N2 です',
      meaning: 'Giới thiệu tên, nghề nghiệp, quốc tịch',
      usageNote: 'Dùng は đọc là わ khi làm trợ từ chủ đề.',
    },
  ],
  coreVocab: [
    { word: 'アオバ', reading: 'あおば', meaning: 'Công ty Aoba' },
    { word: 'コーヒー', reading: 'こーひー', meaning: 'Cà phê' },
  ],
  totalItems: 2,
  passedItemsCount: 0,
  setCompleted: false,
  items: [
    {
      id: 'item-n5-01-1',
      orderIndex: 1,
      difficulty: 1,
      vietnamesePrompt: 'Tôi uống cà phê ở công ty Aoba.',
      contextNote: 'Giới thiệu thói quen làm việc ở công ty Nhật',
      focusGrammar: '〜は 〜を のみます',
      hintVocab: [
        { vi: 'Công ty Aoba', ja: 'アオバ', reading: 'あおば' },
        { vi: 'cà phê', ja: 'コーヒー', reading: 'こーひー' },
      ],
      userProgress: null,
    },
    {
      id: 'item-n5-01-2',
      orderIndex: 2,
      difficulty: 1,
      vietnamesePrompt: 'Tôi là người Việt Nam.',
      contextNote: 'Câu chào làm quen',
      focusGrammar: 'N は ベトナム人 です',
      hintVocab: [
        { vi: 'người Việt Nam', ja: 'ベトナム人', reading: 'べとなむじん' },
      ],
      userProgress: null,
    },
  ],
};

async function renderTranslationScreen() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0 },
      mutations: { retry: false, gcTime: 0 },
    },
  });
  const utils = await render(
    <QueryClientProvider client={queryClient}>
      <TranslationSetScreen />
    </QueryClientProvider>,
  );
  return {
    queryClient,
    ...utils,
  };
}

describe('TranslationSetScreen smart Romaji IME', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('converts mixed Romaji into Hiragana + Katakana live, supports toggles/hints, and finalizes trailing n before grading', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

    jest.spyOn(haruApi, 'getTranslationSet').mockResolvedValue(MOCK_SET);
    const mockCheckResult: TranslationCheckResult = {
      itemId: 'item-n5-01-1',
      orderIndex: 1,
      matchScore: 95,
      layer1Score: 95,
      status: 'EXACT',
      passed: true,
      matchedTokens: ['アオバ', 'コーヒー', 'のみます'],
      missingHints: [],
      matchedSampleIndex: 0,
      sampleAnswers: [
        {
          ja: 'わたしはアオバでコーヒーをのみます。',
          ruby: 'わたしはアオバでコーヒーを飲[の]みます。',
          note: 'Chuẩn tự nhiên',
        },
      ],
      breakdown: [
        {
          chunk: 'アオバ で コーヒー を',
          reading: 'あおば で こーひー を',
          role: 'Từ ngoại lai Katakana chuẩn',
          explanationVi: 'Tự động nâng đúng chữ Katakana khi gõ Romaji!',
        },
      ],
      explanationVi: 'Chính xác tuyệt đối từ vựng và trợ từ!',
      aiFeedback: null,
      setProgress: {
        passedItemsCount: 1,
        totalItems: 2,
        setCompleted: false,
      },
    };
    const checkSpy = jest
      .spyOn(haruApi, 'checkTranslationItem')
      .mockResolvedValue(mockCheckResult);

    const rendered = await renderTranslationScreen();

    await waitFor(() => {
      expect(
        screen.getByText('Tôi uống cà phê ở công ty Aoba.'),
      ).toBeTruthy();
    });

    // 1. Auto Hira/Kata live conversion (grammatical Hira + loanword & context Katakana)
    await fireEvent.changeText(
      screen.getByTestId('translation-answer-input'),
      'watashi ha aoba de koohii wo nomimasu',
    );
    await waitFor(() => {
      expect(screen.getByTestId('translation-answer-input').props.value).toBe(
        'わたし は アオバ で コーヒー を のみます',
      );
    });

    // 2. Toggle last Kana word script (Hira <-> Kata) cleanly leaves particle intact
    await fireEvent.changeText(
      screen.getByTestId('translation-answer-input'),
      'watashi ha tarou',
    );
    await waitFor(() => {
      expect(screen.getByTestId('translation-answer-input').props.value).toBe(
        'わたし は たろう',
      );
    });
    await fireEvent.press(screen.getByTestId('toggle-last-kana-script'));
    await waitFor(() => {
      expect(screen.getByTestId('translation-answer-input').props.value).toBe(
        'わたし は タロウ',
      );
    });

    // 3. Mode switch: pure Katakana converts typed Romaji into Katakana
    await fireEvent.press(screen.getByTestId('ime-mode-katakana'));
    await fireEvent.changeText(
      screen.getByTestId('translation-answer-input'),
      'enjinia',
    );
    await waitFor(() => {
      expect(screen.getByTestId('translation-answer-input').props.value).toBe(
        'エンジニア',
      );
    });

    // Switch back to smart auto mode & tap hintVocab pill to insert
    await fireEvent.press(screen.getByTestId('ime-mode-auto'));
    await fireEvent.changeText(
      screen.getByTestId('translation-answer-input'),
      '',
    );
    await waitFor(() => {
      expect(screen.getByTestId('translation-answer-input').props.value).toBe(
        '',
      );
    });
    await fireEvent.press(screen.getByTestId('hint-vocab-0'));
    await waitFor(() => {
      expect(screen.getByTestId('translation-answer-input').props.value).toBe(
        'アオバ',
      );
    });

    // 4. Finalizes trailing pending "n" into "ん" before calling checkTranslationItem
    await fireEvent.changeText(
      screen.getByTestId('translation-answer-input'),
      'watashi ha nihon',
    );
    await waitFor(() => {
      expect(screen.getByTestId('translation-answer-input').props.value).toBe(
        'わたし は にほn',
      );
    });

    await fireEvent.press(screen.getByTestId('translation-submit-btn'));

    await waitFor(() => {
      expect(checkSpy).toHaveBeenCalledWith(
        'item-n5-01-1',
        'わたし は にほん',
        false,
      );
      expect(
        screen.getByText('Chính xác tuyệt đối từ vựng và trợ từ!'),
      ).toBeTruthy();
      expect(
        screen.getByText('Tự động nâng đúng chữ Katakana khi gõ Romaji!'),
      ).toBeTruthy();
    });

    expect(errorSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();

    rendered.unmount();
    rendered.queryClient.clear();
  });
});

