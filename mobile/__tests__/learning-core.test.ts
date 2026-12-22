/// <reference types="jest" />
import {
  GATE_GAME_BANK,
  LANTERN_GAME_BANK,
  TOWER_GAME_BANK,
} from '@/src/data/game-banks';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import { parseGrammarGuide } from '@/src/lib/grammar-parser';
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
});

