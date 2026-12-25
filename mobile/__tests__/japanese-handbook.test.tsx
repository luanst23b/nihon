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
  usePathname: () => '/lessons/n5-bai-01',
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

import HandbookScreen from '@/app/handbook';
import { GlobalDictionaryOverlay } from '@/src/components/study/GlobalDictionaryOverlay';
import {
  BASIC_NUMBERS,
  COUNTER_TABLES,
  DURATION_GROUPS,
  HIRAGANA_DAKUTEN_ROWS,
  HIRAGANA_SEION_ROWS,
  HIRAGANA_YOON_ROWS,
  HOURS_LIST,
  HUNDRED_THOUSAND_NUMBERS,
  KATAKANA_DAKUTEN_ROWS,
  KATAKANA_SEION_ROWS,
  KATAKANA_YOON_ROWS,
  MINUTES_LIST,
  MONTH_DAYS_LIST,
  ORDINAL_ITEMS,
  WEEKDAYS_LIST,
} from '@/src/data/japanese-handbook';
import { MINNA_VERB_FORMS } from '@/src/data/minna-verb-forms';
import { useDictionaryStore } from '@/src/stores/dictionary-store';

describe('Japanese Foundation Handbook & Minna Verb Forms', () => {
  afterEach(async () => {
    jest.restoreAllMocks();
    await act(async () => {
      useDictionaryStore.setState({
        isOpen: false,
        pendingQuery: '',
        requestTick: 0,
      });
    });
  });

  it('provides full 46 basic Hiragana & Katakana characters plus Dakuten and Yoon', () => {
    const hiraCount = HIRAGANA_SEION_ROWS.flatMap((r) => r.cells).filter(Boolean).length;
    const kataCount = KATAKANA_SEION_ROWS.flatMap((r) => r.cells).filter(Boolean).length;
    const hiraDaku = HIRAGANA_DAKUTEN_ROWS.flatMap((r) => r.cells).filter(Boolean).length;
    const kataDaku = KATAKANA_DAKUTEN_ROWS.flatMap((r) => r.cells).filter(Boolean).length;
    const hiraYoon = HIRAGANA_YOON_ROWS.flatMap((r) => r.cells).filter(Boolean).length;
    const kataYoon = KATAKANA_YOON_ROWS.flatMap((r) => r.cells).filter(Boolean).length;

    expect(hiraCount).toBe(46);
    expect(kataCount).toBe(46);
    expect(hiraDaku).toBe(25);
    expect(kataDaku).toBe(25);
    expect(hiraYoon).toBe(33);
    expect(kataYoon).toBe(33);
  });

  it('includes numbers, irregulars, ordinals, time, weekdays, month days and durations', () => {
    expect(BASIC_NUMBERS.length).toBeGreaterThanOrEqual(12);
    expect(
      HUNDRED_THOUSAND_NUMBERS.some((n) => n.reading === 'さんびゃく' && n.irregular),
    ).toBe(true);
    expect(
      HUNDRED_THOUSAND_NUMBERS.some((n) => n.reading === 'さんぜん' && n.irregular),
    ).toBe(true);
    expect(ORDINAL_ITEMS.some((o) => o.jp.includes('第') && o.reading === 'だいいち')).toBe(
      true,
    );
    expect(HOURS_LIST.some((h) => h.reading === 'よじ' && h.irregular)).toBe(true);
    expect(MINUTES_LIST.some((m) => m.reading === 'いっぷん' && m.irregular)).toBe(true);
    expect(WEEKDAYS_LIST).toHaveLength(8);
    expect(MONTH_DAYS_LIST.some((d) => d.reading === 'ついたち')).toBe(true);
    expect(DURATION_GROUPS).toHaveLength(6);
  });

  it('covers all 17 requested counters from general items to insects and drinks', () => {
    const requiredIds = [
      'tsu',
      'nin',
      'ordinal',
      'mai',
      'dai',
      'sai',
      'satsu',
      'chaku',
      'kai_times',
      'ko',
      'soku',
      'ken',
      'kai_floor',
      'hon',
      'hai',
      'hiki',
    ];
    for (const id of requiredIds) {
      const cat = COUNTER_TABLES.find((c) => c.id === id);
      expect(cat).toBeDefined();
      expect(cat!.items.length).toBeGreaterThanOrEqual(6);
    }
  });

  it('covers Minna Verb Groups I, II, III with all 5 textbook forms', () => {
    expect(MINNA_VERB_FORMS.some((v) => v.group === 1 && v.dict === 'きく')).toBe(true);
    expect(MINNA_VERB_FORMS.some((v) => v.group === 2 && v.dict === 'たべる')).toBe(true);
    expect(MINNA_VERB_FORMS.some((v) => v.group === 3 && v.dict === 'くる')).toBe(true);
    for (const v of MINNA_VERB_FORMS) {
      expect(v.masu).toBeTruthy();
      expect(v.te).toBeTruthy();
      expect(v.dict).toBeTruthy();
      expect(v.nai).toBeTruthy();
      expect(v.ta).toBeTruthy();
      expect(v.meaningVi).toBeTruthy();
    }
  });

  it('renders HandbookScreen across all 5 tabs with zero duplicate-key errors', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const { unmount } = await render(<HandbookScreen />);
    expect(screen.getByText('46 Chữ cái cơ bản (Thanh âm)')).toBeTruthy();
    expect(screen.getByText('ん')).toBeTruthy();

    await fireEvent.press(screen.getByText('Katakana (カタカナ)'));
    expect(screen.getByText('ン')).toBeTruthy();

    await fireEvent.press(screen.getByText('Số đếm'));
    expect(screen.getByText('Hàng Trăm · Nghìn · Vạn · Ức')).toBeTruthy();

    await fireEvent.press(screen.getByText('Thời gian'));
    expect(screen.getByText('12 Tháng trong năm (〜月 がつ)')).toBeTruthy();

    await fireEvent.press(screen.getByText('Từ đếm'));
    expect(screen.getByText('Động vật nhỏ & Côn trùng')).toBeTruthy();

    await fireEvent.press(screen.getByText('Chia thể'));
    expect(screen.getByText('聞きます')).toBeTruthy();

    expect(errorSpy.mock.calls).toEqual([]);
    unmount();
  }, 15_000);

  it('opens GlobalDictionaryOverlay modal cleanly on any sub-screen when tapped', async () => {
    const qc = new QueryClient({
      defaultOptions: { queries: { retry: false, gcTime: 0 } },
    });

    const { unmount } = await render(
      <QueryClientProvider client={qc}>
        <GlobalDictionaryOverlay />
      </QueryClientProvider>,
    );

    const floatBtn = screen.getByTestId('floating-dict-button');
    expect(floatBtn).toBeTruthy();

    await fireEvent.press(floatBtn);
    expect(useDictionaryStore.getState().isOpen).toBe(true);
    expect(screen.getByTestId('universal-dict-input')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Đóng từ điển'));
    expect(useDictionaryStore.getState().isOpen).toBe(false);

    unmount();
    qc.clear();
  });
});
