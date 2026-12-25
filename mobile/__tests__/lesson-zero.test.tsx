/// <reference types="jest" />
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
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
  useLocalSearchParams: () => ({}),
  usePathname: () => '/lesson-0',
  useFocusEffect: (cb: () => void) =>
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('react').useEffect(cb, [cb]),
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

jest.mock('@/src/lib/celebration-sound', () => ({
  playCelebrationFanfare: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('@shopify/react-native-skia', () => {
  const ReactActual = jest.requireActual<typeof import('react')>('react');
  const { View } = jest.requireActual<typeof import('react-native')>(
    'react-native',
  );
  const Pass = ({ children, ...props }: { children?: React.ReactNode }) =>
    ReactActual.createElement(View, props, children);
  return {
    Canvas: Pass,
    Circle: Pass,
    DashPathEffect: Pass,
    Group: Pass,
    Line: Pass,
    Path: Pass,
    vec: (x: number, y: number) => ({ x, y }),
  };
});

jest.mock('react-native-gesture-handler', () => {
  const makePan = () => {
    const chain = {
      enabled: () => chain,
      runOnJS: () => chain,
      minDistance: () => chain,
      onStart: () => chain,
      onUpdate: () => chain,
      onEnd: () => chain,
    };
    return chain;
  };
  return {
    Gesture: { Pan: makePan },
    GestureDetector: ({ children }: { children?: React.ReactNode }) =>
      children ?? null,
  };
});

import * as SecureStore from 'expo-secure-store';
import { router } from 'expo-router';
import LessonsTabScreen from '@/app/(tabs)/lessons';
import LessonZeroScreen from '@/app/lesson-0';
import { haruApi } from '@/src/api/haru-api';
import {
  HIRAGANA_SEION_ROWS,
  KATAKANA_SEION_ROWS,
} from '@/src/data/japanese-handbook';
import {
  buildLessonZeroQuiz,
  getLessonZeroFlashcards,
  getLessonZeroWriteItems,
  KANA_SEION_CARDS,
  LESSON_ZERO_ALL_NUMBERS,
} from '@/src/data/lesson-zero';
import {
  loadLessonZeroProgress,
  saveLessonZeroProgress,
  summarizeLessonZeroProgress,
} from '@/src/lib/lesson-zero-progress';
import { shuffleItems } from '@/src/lib/utils';
import { useAuthStore } from '@/src/stores/auth-store';

describe('Lesson 00 (Hiragana, Katakana, Numbers, Flashcards & Writing)', () => {
  afterEach(async () => {
    jest.restoreAllMocks();
    (router.push as jest.Mock).mockClear();
    await act(async () => {
      useAuthStore.setState({ user: null });
    });
  });

  it('covers all 46 Hiragana & Katakana Seion cards, flashcards, writing items and numbers', () => {
    expect(KANA_SEION_CARDS).toHaveLength(46);

    const hiraSet = new Set(
      HIRAGANA_SEION_ROWS.flatMap((r) => r.cells)
        .filter(Boolean)
        .map((c) => c!.kana),
    );
    const kataSet = new Set(
      KATAKANA_SEION_ROWS.flatMap((r) => r.cells)
        .filter(Boolean)
        .map((c) => c!.kana),
    );

    for (const card of KANA_SEION_CARDS) {
      expect(hiraSet.has(card.hiragana)).toBe(true);
      expect(kataSet.has(card.katakana)).toBe(true);
    }

    expect(getLessonZeroFlashcards('all')).toHaveLength(92);
    expect(getLessonZeroFlashcards('hiragana')).toHaveLength(46);
    expect(getLessonZeroFlashcards('katakana')).toHaveLength(46);
    expect(getLessonZeroFlashcards('numbers')).toHaveLength(
      LESSON_ZERO_ALL_NUMBERS.length,
    );

    expect(getLessonZeroWriteItems('hiragana')).toHaveLength(46);
    expect(getLessonZeroWriteItems('katakana')).toHaveLength(46);
    expect(getLessonZeroWriteItems('numbers')).toHaveLength(14);
  });

  it('builds balanced 4-option flashcard quiz sets across all scopes', () => {
    for (const scope of [
      'hiragana',
      'katakana',
      'mixed',
      'numbers',
    ] as const) {
      const quiz = buildLessonZeroQuiz(scope, 12);
      expect(quiz).toHaveLength(12);
      const ids = new Set<string>();
      for (const item of quiz) {
        expect(ids.has(item.id)).toBe(false);
        ids.add(item.id);
        expect(item.options).toHaveLength(4);
        expect(new Set(item.options).size).toBe(4);
        expect(item.options).toContain(item.correctAnswer);
      }
    }
  });

  it('switches cleanly across Hira/Kata/Numbers, Flashcard, Writing Pad, and Flashcard Quiz tabs', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const { unmount } = await render(<LessonZeroScreen />);

    expect(screen.getByText('Bài 00: Chữ cái & Số đếm')).toBeTruthy();
    expect(screen.getByText('Bảng chữ mềm Hiragana (46 âm)')).toBeTruthy();

    // Switch to Katakana & Số đếm inside Tab 1
    await fireEvent.press(screen.getByText('Katakana (ア)'));
    expect(screen.getByText('Bảng chữ cứng Katakana (46 âm)')).toBeTruthy();

    await fireEvent.press(screen.getByText('Số đếm (0–1 vạn)'));
    expect(screen.getByText('Số đếm cơ bản 0 → 10.000')).toBeTruthy();

    // Switch to Flashcard tab
    await fireEvent.press(screen.getByTestId('tab-flashcard'));
    expect(screen.getByText('Hira + Kata (92)')).toBeTruthy();
    expect(
      screen.getByText(
        'Chạm vào thẻ để lật xem Romaji, chữ đối chiếu & mẹo nhớ',
      ),
    ).toBeTruthy();

    // Switch to Writing Pad tab
    await fireEvent.press(screen.getByTestId('tab-write'));
    expect(screen.getByText('Hoàn tác')).toBeTruthy();
    expect(screen.getByText('Viết lại')).toBeTruthy();

    // Switch to Flashcard Quiz tab
    await fireEvent.press(screen.getByTestId('tab-quiz'));
    expect(screen.getByText('Thẻ trắc nghiệm lật mặt')).toBeTruthy();
    expect(screen.getByText('Tự nhớ & Lật Flashcard')).toBeTruthy();

    const errorText = errorSpy.mock.calls.flat().join(' ');
    expect(errorText).not.toContain('same key');
    unmount();
    errorSpy.mockRestore();
  }, 15_000);

  it('pins Lesson 00 card at the top of JLPT N5 in Lessons screen and opens /lesson-0', async () => {
    jest.spyOn(haruApi, 'getCourses').mockResolvedValue([]);

    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false, gcTime: 0 } },
    });

    const { unmount } = await render(
      <QueryClientProvider client={qc}>
        <LessonsTabScreen />
      </QueryClientProvider>,
    );

    const card = await screen.findByTestId('lesson-0-card');
    expect(
      screen.getByText('Bài 00: Bảng chữ cái & Số đếm cơ bản'),
    ).toBeTruthy();

    await fireEvent.press(card);
    expect(router.push).toHaveBeenCalledWith('/lesson-0');
    unmount();
    qc.clear();
  });

  it('persists Lesson 00 progress cleanly and shuffles lists without mutating input', async () => {
    const sample = [1, 2, 3, 4, 5];
    const shuffled = shuffleItems(sample);
    expect(shuffled).toHaveLength(5);
    expect(sample).toEqual([1, 2, 3, 4, 5]);

    const payload = {
      masteredFlashcards: { 'fc-hira-a': true, 'fc-hira-i': true },
      practicedWrites: { 'w-hira-a': true },
      bestQuizPct: 92,
    };
    const setSpy = jest.spyOn(SecureStore, 'setItemAsync');
    jest
      .spyOn(SecureStore, 'getItemAsync')
      .mockResolvedValueOnce(JSON.stringify(payload));

    await saveLessonZeroProgress(payload);
    expect(setSpy).toHaveBeenCalled();

    const loaded = await loadLessonZeroProgress();
    const summary = summarizeLessonZeroProgress(loaded);
    expect(summary.masteredCount).toBe(2);
    expect(summary.practicedCount).toBe(1);
    expect(summary.bestQuizPct).toBe(92);
    expect(summary.hasAnyProgress).toBe(true);
  });
});

