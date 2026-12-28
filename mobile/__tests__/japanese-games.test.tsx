/// <reference types="jest" />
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
  useLocalSearchParams: () => ({}),
  router: {
    back: jest.fn(),
    push: jest.fn(),
    replace: jest.fn(),
  },
}));

jest.mock('expo-file-system', () => ({
  Paths: { document: 'file:///tmp/doc' },
  File: jest.fn().mockImplementation(() => ({
    exists: false,
    text: jest.fn().mockResolvedValue('{}'),
    create: jest.fn(),
    write: jest.fn().mockResolvedValue(undefined),
  })),
}));

jest.mock('@/src/lib/audio', () => ({
  speakJapaneseText: jest.fn().mockResolvedValue(true),
  stopJapaneseSpeech: jest.fn(),
}));

jest.mock('@/src/lib/celebration-sound', () => ({
  playCelebrationFanfare: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('@/src/api/haru-api', () => ({
  haruApi: {
    recordPracticeActivity: jest.fn().mockResolvedValue({ ok: true, id: 'a1' }),
  },
}));

import GamesHubScreen from '@/app/games';
import {
  BACCARAT_GAME_BANK,
  CHOHAN_GAME_BANK,
  OMIKUJI_GAME_BANK,
} from '@/src/data/japanese-games-bank';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import {
  buildAdaptiveGameBatch,
  FREE_GAME_BATCH_SIZE,
  FREE_GAME_POOL_LIMIT,
  PRO_GAME_BATCH_SIZE,
  recordQuestionOutcome,
  type GameAiTelemetryMap,
} from '@/src/lib/game-adaptive-ai';
import { useAuthStore } from '@/src/stores/auth-store';
import { useProPromptStore } from '@/src/stores/pro-prompt-store';

describe('Japanese Mini-Games (1000+ Question Banks, Pro Tier, & Adaptive AI)', () => {
  afterEach(async () => {
    jest.clearAllMocks();
    await act(async () => {
      useAuthStore.setState({ user: null });
      useProPromptStore.getState().closeProPrompt();
    });
  });

  it('provides at least 1,000 strictly non-repeating Omikuji questions across N5-N1 with easy N5 prompts', () => {
    const allIds = new Set<string>();
    const allPrompts = new Set<string>();
    let total = 0;

    for (const lvl of ALL_JLPT_LEVELS) {
      const bank = OMIKUJI_GAME_BANK[lvl];
      expect(bank.length).toBeGreaterThanOrEqual(180);
      total += bank.length;

      for (const item of bank) {
        expect(allIds.has(item.id)).toBe(false);
        allIds.add(item.id);
        allPrompts.add(`${lvl}:${item.promptJa}:${item.targetOption}`);
        expect(item.options).toHaveLength(4);
        expect(item.options).toContain(item.targetOption);
        expect(item.pureJaOptions).toHaveLength(4);
        expect(item.pureJaOptions).toContain(item.pureJaTarget);
        expect(item.audioText.trim().length).toBeGreaterThanOrEqual(1);
      }
    }

    expect(total).toBeGreaterThanOrEqual(1000);
    expect(allPrompts.size).toBe(total);
    expect(OMIKUJI_GAME_BANK.N5.length).toBeGreaterThanOrEqual(300);
  });

  it('provides at least 1,000 strictly non-repeating Japanese Baccarat rounds across N5-N1 with sound math', () => {
    const allIds = new Set<string>();
    let total = 0;

    for (const lvl of ALL_JLPT_LEVELS) {
      const rounds = BACCARAT_GAME_BANK[lvl];
      expect(rounds.length).toBeGreaterThanOrEqual(180);
      total += rounds.length;

      const winners = new Set(rounds.map((r) => r.winner));
      expect(winners.has('tie')).toBe(true);
      expect(winners.has('player')).toBe(true);
      expect(winners.has('banker')).toBe(true);

      for (const r of rounds) {
        expect(allIds.has(r.id)).toBe(false);
        allIds.add(r.id);
        const expectedP =
          (r.playerCards[0].modValue + r.playerCards[1].modValue) % 10;
        const expectedB =
          (r.bankerCards[0].modValue + r.bankerCards[1].modValue) % 10;
        expect(r.playerTotal).toBe(expectedP);
        expect(r.bankerTotal).toBe(expectedB);
        if (expectedP > expectedB) expect(r.winner).toBe('player');
        else if (expectedB > expectedP) expect(r.winner).toBe('banker');
        else expect(r.winner).toBe('tie');
      }
    }

    expect(total).toBeGreaterThanOrEqual(1000);
  });

  it('provides at least 1,000 non-repeating Japanese Cho-Han clues across N5-N1', () => {
    const allIds = new Set<string>();
    let total = 0;

    for (const lvl of ALL_JLPT_LEVELS) {
      const rounds = CHOHAN_GAME_BANK[lvl];
      expect(rounds.length).toBeGreaterThanOrEqual(180);
      total += rounds.length;

      const perLevelClues = new Set<string>();
      for (const r of rounds) {
        expect(allIds.has(r.id)).toBe(false);
        allIds.add(r.id);
        perLevelClues.add(r.clueJa);
        expect(r.redCount + r.whiteCount).toBe(4);
        expect(r.parity).toBe(r.redCount % 2 === 0 ? 'cho' : 'han');
        expect(r.clueJa.trim().length).toBeGreaterThan(4);
      }
      expect(perLevelClues.size).toBe(rounds.length);
    }

    expect(total).toBeGreaterThanOrEqual(1000);
  });

  it('enforces Free (50 pool / 10 batch) vs Pro (full pool / 20 batch), repeats wrong items, and retires fast-mastered items', () => {
    const pool = OMIKUJI_GAME_BANK.N5;
    let telemetry: GameAiTelemetryMap = {};

    const freeBatch = buildAdaptiveGameBatch({
      pool,
      telemetry,
      isPro: false,
      difficulty: 'easy',
      playMode: 'random',
    });
    expect(freeBatch.accessiblePoolCount).toBe(FREE_GAME_POOL_LIMIT);
    expect(freeBatch.batch).toHaveLength(FREE_GAME_BATCH_SIZE);
    expect(new Set(freeBatch.batch.map((i) => i.id)).size).toBe(
      FREE_GAME_BATCH_SIZE,
    );

    const proBatch = buildAdaptiveGameBatch({
      pool,
      telemetry,
      isPro: true,
      difficulty: 'easy',
      playMode: 'random',
    });
    expect(proBatch.accessiblePoolCount).toBe(pool.length);
    expect(proBatch.batch).toHaveLength(PRO_GAME_BATCH_SIZE);
    expect(new Set(proBatch.batch.map((i) => i.id)).size).toBe(
      PRO_GAME_BATCH_SIZE,
    );

    // Mark first question wrong (slow) and next 5 questions right quickly
    const missedItem = proBatch.batch[0];
    const fastItems = proBatch.batch.slice(1, 6);
    telemetry = recordQuestionOutcome(telemetry, missedItem.id, false, 6500);
    for (const fast of fastItems) {
      telemetry = recordQuestionOutcome(telemetry, fast.id, true, 1400);
    }

    const adaptiveNext = buildAdaptiveGameBatch({
      pool,
      telemetry,
      isPro: true,
      difficulty: 'easy',
      playMode: 'random',
      excludeIds: new Set(fastItems.map((i) => i.id)),
    });

    const nextIds = new Set(adaptiveNext.batch.map((i) => i.id));
    expect(nextIds.has(missedItem.id)).toBe(true);
    for (const fast of fastItems) {
      expect(nextIds.has(fast.id)).toBe(false);
    }
    expect(adaptiveNext.retiredMasteredCount).toBe(fastItems.length);
  });

  it('switches cleanly across Rút quẻ, Baccarat, Xóc đĩa, pure-Japanese mode, and triggers Pro modal on locked tiers', async () => {
    const errorSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    const { unmount } = await render(<GamesHubScreen />);

    // Starts on Rút quẻ (Omikuji) Free N5
    expect(screen.getByText('Lắc ống rút quẻ Tiếng Nhật')).toBeTruthy();

    // Tapping locked Pro tier (Khó or N4) triggers ProUpgradeModal store
    await fireEvent.press(screen.getByTestId('difficulty-hard'));
    expect(useProPromptStore.getState().visible).toBe(true);
    await act(async () => {
      useProPromptStore.getState().closeProPrompt();
    });

    await fireEvent.press(screen.getByTestId('game-level-N4'));
    expect(useProPromptStore.getState().visible).toBe(true);
    await act(async () => {
      useProPromptStore.getState().closeProPrompt();
    });

    // Switch to pure-Japanese mode
    await fireEvent.press(screen.getByTestId('pure-japanese-toggle'));
    expect(
      screen.getByText('おみくじを引いて 問題に 答えよう！'),
    ).toBeTruthy();

    // Shake Omikuji tube and draw slip
    await fireEvent.press(screen.getByText('おみくじを 振る'));
    await waitFor(
      () => {
        expect(screen.getByText(/第.+番/)).toBeTruthy();
      },
      { timeout: 2000 },
    );

    // Switch to Japanese Baccarat
    await fireEvent.press(screen.getByTestId('game-mode-baccarat'));
    expect(screen.getAllByText('子（コ）')).toHaveLength(2);
    expect(screen.getByText('引き分け')).toBeTruthy();
    expect(screen.getAllByText('親（オヤ）')).toHaveLength(2);

    // Switch to Japanese Cho-Han (Xóc đĩa)
    await fireEvent.press(screen.getByTestId('game-mode-chohan'));
    expect(screen.getByText('丁（ちょう）')).toBeTruthy();
    expect(screen.getByText('半（はん）')).toBeTruthy();
    await fireEvent.press(screen.getByText('丁（ちょう）'));
    await fireEvent.press(screen.getByText('開ける！（こたえ合わせ）'));

    expect(errorSpy.mock.calls).toEqual([]);
    unmount();
  }, 25_000);
});
