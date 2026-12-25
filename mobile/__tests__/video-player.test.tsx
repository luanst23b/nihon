/// <reference types="jest" />
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import {
  VIDEO_EPISODES,
  VIDEO_EPISODES_BY_LEVEL,
} from '@/src/data/video-lessons';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';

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
  usePathname: () => '/video',
  router: {
    back: jest.fn(),
    push: jest.fn(),
    replace: jest.fn(),
  },
}));

const mockSpeakJapaneseText = jest.fn().mockResolvedValue(undefined);
const mockStopJapaneseSpeech = jest.fn();

jest.mock('@/src/lib/audio', () => ({
  speakJapaneseText: (...args: unknown[]) => mockSpeakJapaneseText(...args),
  stopJapaneseSpeech: () => mockStopJapaneseSpeech(),
}));

jest.mock('@/src/stores/auth-store', () => ({
  useAuthStore: (
    selector: (s: { user: { jlptLevel: string } | null }) => unknown,
  ) => selector({ user: { jlptLevel: 'N5' } }),
}));

import VideoImmersionScreen from '../app/video';

describe('Self-Contained 3D Bilingual Video Catalog & Player', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('contains 125 unique self-contained video episodes (25 per JLPT level) without YouTube links', () => {
    expect(VIDEO_EPISODES).toHaveLength(125);

    const episodeIds = new Set<string>();
    const slugs = new Set<string>();
    const lineIds = new Set<string>();
    const quizIds = new Set<string>();

    for (const lvl of ALL_JLPT_LEVELS) {
      const list = VIDEO_EPISODES_BY_LEVEL[lvl];
      expect(list).toHaveLength(25);
      const epNumbers = new Set<number>();

      for (const ep of list) {
        expect(ep.level).toBe(lvl);
        expect(epNumbers.has(ep.episodeNo)).toBe(false);
        epNumbers.add(ep.episodeNo);

        expect(episodeIds.has(ep.id)).toBe(false);
        episodeIds.add(ep.id);

        expect(slugs.has(ep.slug)).toBe(false);
        slugs.add(ep.slug);

        expect(ep.lines.length).toBeGreaterThanOrEqual(2);
        for (const line of ep.lines) {
          expect(lineIds.has(line.id)).toBe(false);
          lineIds.add(line.id);
          expect(line.jpRuby.trim().length).toBeGreaterThan(0);
          expect(line.vi.trim().length).toBeGreaterThan(0);
          expect(line.grammarPoint.pattern.trim().length).toBeGreaterThan(0);
        }

        expect(ep.comprehensionQuiz.length).toBeGreaterThanOrEqual(2);
        for (const q of ep.comprehensionQuiz) {
          expect(quizIds.has(q.id)).toBe(false);
          quizIds.add(q.id);
          expect(q.options.length).toBeGreaterThanOrEqual(2);
          expect(q.correctIndex).toBeGreaterThanOrEqual(0);
          expect(q.correctIndex).toBeLessThan(q.options.length);
        }
      }

      for (let n = 1; n <= 25; n += 1) {
        expect(epNumbers.has(n)).toBe(true);
      }
    }
  });

  it('renders 125-episode self-contained 3D player without WebView or YouTube', async () => {
    const { unmount } = await render(<VideoImmersionScreen />);

    expect(screen.getByText('125 Tập Hội thoại Song ngữ')).toBeTruthy();
    expect(screen.queryByText('YouTube')).toBeNull();
    expect(screen.getByText('N5 (25)')).toBeTruthy();
    expect(screen.getByText('N1 (25)')).toBeTruthy();
    expect(screen.getByText('Song ngữ')).toBeTruthy();
    expect(screen.getByText('1x')).toBeTruthy();

    // Cycle subtitle mode: Song ngữ -> Chỉ Nhật -> Ẩn phụ đề
    await fireEvent.press(screen.getByLabelText('Chế độ phụ đề'));
    expect(screen.getByText('Chỉ Nhật')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Chế độ phụ đề'));
    expect(screen.getByText('Ẩn phụ đề')).toBeTruthy();

    // Cycle playback speed: 1x -> 1.25x -> 0.75x
    await fireEvent.press(screen.getByLabelText('Tốc độ phát'));
    expect(screen.getByText('1.25x')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Tốc độ phát'));
    expect(screen.getByText('0.75x')).toBeTruthy();

    // Scrub to line 2 and verify speedRate 0.75 is passed to TTS engine
    await act(async () => {
      await fireEvent.press(screen.getByLabelText('Chuyển đến câu 2'));
    });

    expect(mockSpeakJapaneseText).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ rate: 0.75 }),
    );

    // Switch to episode 25 (one of the newly added episodes)
    await fireEvent.press(screen.getByText(/Tập 25 · 00:48/));
    expect(screen.getAllByText(/Tổng kết khóa N5/).length).toBeGreaterThanOrEqual(
      1,
    );
    unmount();
  }, 20_000);
});

