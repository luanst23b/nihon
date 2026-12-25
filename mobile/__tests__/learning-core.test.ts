/// <reference types="jest" />
import {
  GATE_GAME_BANK,
  LANTERN_GAME_BANK,
  TOWER_GAME_BANK,
} from '@/src/data/game-banks';
import {
  apiClient,
  registerTokenRefreshHandler,
  setInMemoryAccessToken,
} from '@/src/lib/api-client';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import { parseGrammarGuide } from '@/src/lib/grammar-parser';
import { conjugateJapaneseWord } from '@/src/lib/japanese-conjugator';
import {
  formatIntervalLabel,
  previewFsrsIntervalDays,
} from '@/src/lib/srs';
import { resolveVocabularyExamples } from '@/src/lib/vocab-examples';

describe('Haru Learning Core Logic & Data Integrity', () => {
  it('resolves DB examples first and generates safe contextual fallback when missing', () => {
    const withEx = resolveVocabularyExamples({
      word: '本',
      reading: 'ほん',
      meaningVi: 'Quyển sách',
      exampleJp: '本を読みます。',
      exampleVi: 'Tôi đọc sách.',
      locked: false,
    });
    expect(withEx).toHaveLength(1);
    expect(withEx[0].jp).toBe('本を読みます。');

    const fallback = resolveVocabularyExamples({
      word: '先生',
      reading: 'せんせい',
      meaningVi: 'Giáo viên',
      exampleJp: null,
      exampleVi: null,
      locked: false,
    });
    expect(fallback).toHaveLength(1);
    expect(fallback[0].isContextualFallback).toBe(true);
    expect(fallback[0].jp).toContain('先生');

    const locked = resolveVocabularyExamples({
      word: '秘密',
      reading: 'ひみつ',
      meaningVi: 'Pro',
      exampleJp: null,
      exampleVi: null,
      locked: true,
    });
    expect(locked).toHaveLength(0);
  });

  it('computes FSRS review intervals accurately and formats Vietnamese labels', () => {
    const card = { ease: 2.5, interval: 1, repetitions: 0, lapses: 0 };
    expect(previewFsrsIntervalDays(card, 0)).toBeLessThanOrEqual(1);
    const easyDays = previewFsrsIntervalDays(card, 5);
    expect(easyDays).toBeGreaterThanOrEqual(3);
    expect(formatIntervalLabel(35)).toContain('tháng');
  });

  it('parses grammar guides into concise formula chips, steps, and examples', () => {
    const guide = parseGrammarGuide({
      pattern: 'V て ください',
      structure: 'V て + ください | N + をお願いします',
      explanation:
        '【Bản chất】\nDùng khi nhờ vả lịch sự.\n【Cách ghép】\nBước 1: Chia động từ về thể て.\nBước 2: Ghép ください.',
      examples: [{ jp: 'ちょっと待ってください。', vi: 'Xin hãy đợi một chút.' }],
    });
    expect(guide.formulaChips).toHaveLength(2);
    expect(guide.steps.length).toBeGreaterThanOrEqual(2);
    expect(guide.examples[0].jp).toBe('ちょっと待ってください。');
  });

  it('validates all 3 mini-game banks across JLPT N5-N1 without empty options', () => {
    for (const lvl of ALL_JLPT_LEVELS) {
      const lanterns = LANTERN_GAME_BANK[lvl];
      const towers = TOWER_GAME_BANK[lvl];
      const gates = GATE_GAME_BANK[lvl];

      expect(lanterns.length).toBeGreaterThanOrEqual(6);
      for (const q of lanterns) {
        expect(q.options).toContain(q.target);
        expect(new Set(q.options).size).toBe(4);
      }

      expect(towers.length).toBeGreaterThanOrEqual(3);
      for (const t of towers) {
        expect(t.blocks.length).toBeGreaterThanOrEqual(3);
        expect(t.fullJa.length).toBeGreaterThan(0);
      }

      expect(gates.length).toBeGreaterThanOrEqual(3);
      for (const g of gates) {
        expect(g.gates).toContain(g.correctGate);
      }
    }
  });

  it('conjugates irregular verbs and tricky Group I -ru exceptions cleanly across all 14 forms (LRN-02)', () => {
    const getForm = (word: string, formId: string) =>
      conjugateJapaneseWord({ word }).forms.find((f) => f.id === formId)?.result;

    // 行く exception -> 行って / 行った
    expect(conjugateJapaneseWord({ word: '行く' }).forms).toHaveLength(14);
    expect(getForm('行く', 'te')).toBe('行って');
    expect(getForm('行く', 'ta')).toBe('行った');

    // 来る irregular readings -> 14 forms complete
    expect(conjugateJapaneseWord({ word: '来る' }).forms).toHaveLength(14);
    expect(getForm('来る', 'masu')).toBe('来ます');
    expect(getForm('来る', 'nai')).toBe('来ない');
    expect(getForm('来る', 'nakatta')).toBe('来なかった');
    expect(getForm('来る', 'pot')).toBe('来られる');
    expect(getForm('来る', 'cau-pas')).toBe('来させられる');

    // する irregular -> 14 forms complete
    expect(conjugateJapaneseWord({ word: 'する' }).forms).toHaveLength(14);
    expect(getForm('する', 'pot')).toBe('できる');
    expect(getForm('する', 'nakatta')).toBe('しなかった');

    // ある negative irregular -> ない (never あらない)
    expect(getForm('ある', 'nai')).toBe('ない');
    expect(getForm('ある', 'nakatta')).toBe('なかった');

    // いい adjective irregular -> よくない / よかった
    expect(getForm('いい', 'neg')).toBe('よくない');
    expect(getForm('いい', 'past')).toBe('よかった');

    // Tricky Group I -ru traps: 帰る, 走る, 知る, 切る, 入る
    for (const [verb, expectedMasu, expectedTe, expectedNai] of [
      ['帰る', '帰ります', '帰って', '帰らない'],
      ['走る', '走ります', '走って', '走らない'],
      ['知る', '知ります', '知って', '知らない'],
      ['切る', '切ります', '切って', '切らない'],
      ['入る', '入ります', '入って', '入らない'],
    ] as const) {
      expect(getForm(verb, 'masu')).toBe(expectedMasu);
      expect(getForm(verb, 'te')).toBe(expectedTe);
      expect(getForm(verb, 'nai')).toBe(expectedNai);
    }
  });

  it('excludes login and wrong-password 401 responses from token refresh while coalescing real expired-session 401s (SEC-01)', async () => {
    const prevAdapter = apiClient.defaults.adapter;
    const refreshMock = jest.fn(async () => null);
    registerTokenRefreshHandler(refreshMock);

    try {
      setInMemoryAccessToken('valid-token-before');
      apiClient.defaults.adapter = async (config) => {
        const err = Object.assign(new Error('Unauthorized'), {
          config,
          isAxiosError: true,
          response: {
            status: 401,
            data: {
              code: config.url?.includes('/users/me/password')
                ? 'INVALID_CURRENT_PASSWORD'
                : 'UNAUTHORIZED',
              message: 'Sai thông tin',
            },
          },
        });
        return Promise.reject(err);
      };

      // Wrong password on login or change-password must NOT invoke session refresh/logout
      await expect(
        apiClient.post('/auth/login', { email: 'a@b.jp', password: 'bad' }),
      ).rejects.toThrow();
      await expect(
        apiClient.patch('/users/me/password', {
          currentPassword: 'wrong',
          newPassword: 'NewPass123',
        }),
      ).rejects.toThrow();
      expect(refreshMock).not.toHaveBeenCalled();

      // Unauthenticated call with null token must NOT invoke session refresh
      setInMemoryAccessToken(null);
      await expect(apiClient.get('/srs/due')).rejects.toThrow();
      expect(refreshMock).not.toHaveBeenCalled();

      // 4 simultaneous 401s with active token must coalesce into 1 single refresh attempt
      setInMemoryAccessToken('expired-jwt-token');
      await Promise.allSettled([
        apiClient.get('/auth/me'),
        apiClient.get('/srs/due'),
        apiClient.get('/progress/summary'),
        apiClient.get('/billing/entitlement'),
      ]);
      expect(refreshMock).toHaveBeenCalledTimes(1);
    } finally {
      registerTokenRefreshHandler(null);
      setInMemoryAccessToken(null);
      apiClient.defaults.adapter = prevAdapter;
    }
  });
});

