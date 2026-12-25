/// <reference types="jest" />
import {
  GATE_GAME_BANK,
  LANTERN_GAME_BANK,
  TOWER_GAME_BANK,
} from '@/src/data/game-banks';
import { MINNA_VERB_FORMS } from '@/src/data/minna-verb-forms';
import { VIDEO_EPISODES_BY_LEVEL } from '@/src/data/video-lessons';
import {
  ALL_JLPT_LEVELS,
  JLPT_LEVEL_FIRST_LESSON,
  JLPT_LEVEL_INFO,
  type JlptLevel,
} from '@/src/lib/curriculum-meta';
import {
  conjugateJapaneseWord,
  PRESET_WORDS,
} from '@/src/lib/japanese-conjugator';

describe('Full JLPT N5 -> N1 Curriculum & Practice Coverage', () => {
  it('covers curriculum metadata cleanly across all 5 JLPT levels', () => {
    expect(ALL_JLPT_LEVELS).toEqual(['N5', 'N4', 'N3', 'N2', 'N1']);
    for (const lvl of ALL_JLPT_LEVELS) {
      expect(JLPT_LEVEL_INFO[lvl]).toBeDefined();
      expect(JLPT_LEVEL_FIRST_LESSON[lvl]).toBeTruthy();
    }
  });

  it('has >= 15 conjugation presets per level and conjugates N3/N2/N1 Godan special -ru verbs accurately', () => {
    const uniqueIds = new Set<string>();
    const counts: Record<JlptLevel, number> = {
      N5: 0,
      N4: 0,
      N3: 0,
      N2: 0,
      N1: 0,
    };
    for (const p of PRESET_WORDS) {
      expect(uniqueIds.has(p.id)).toBe(false);
      uniqueIds.add(p.id);
      counts[p.level] += 1;
    }

    for (const lvl of ALL_JLPT_LEVELS) {
      expect(counts[lvl]).toBeGreaterThanOrEqual(15);
    }

    const kutsugaeru = conjugateJapaneseWord({ word: '覆る' });
    expect(kutsugaeru.pos).toBe('verb-g1');
    const naiForm = kutsugaeru.forms.find((f) => f.id === 'nai');
    expect(naiForm?.result).toContain('覆らない');

    const tettei = conjugateJapaneseWord({ word: '徹底する' });
    expect(tettei.pos).toBe('verb-g3');
    const taForm = tettei.forms.find((f) => f.id === 'ta');
    expect(taForm?.result).toContain('徹底した');
  });

  it('balances mini-game banks across N5 -> N1 (10 Lantern / 8 Tower / 8 Gate per level)', () => {
    const lanternIds = new Set<string>();
    const towerIds = new Set<string>();
    const gateIds = new Set<string>();

    for (const lvl of ALL_JLPT_LEVELS) {
      expect(LANTERN_GAME_BANK[lvl].length).toBeGreaterThanOrEqual(10);
      for (const q of LANTERN_GAME_BANK[lvl]) {
        expect(lanternIds.has(q.id)).toBe(false);
        lanternIds.add(q.id);
        expect(q.options).toContain(q.target);
      }

      expect(TOWER_GAME_BANK[lvl].length).toBeGreaterThanOrEqual(8);
      for (const q of TOWER_GAME_BANK[lvl]) {
        expect(towerIds.has(q.id)).toBe(false);
        towerIds.add(q.id);
        expect(q.blocks.join('')).toBe(q.fullJa);
      }

      expect(GATE_GAME_BANK[lvl].length).toBeGreaterThanOrEqual(8);
      for (const q of GATE_GAME_BANK[lvl]) {
        expect(gateIds.has(q.id)).toBe(false);
        gateIds.add(q.id);
        expect(q.gates).toContain(q.correctGate);
      }
    }
  });

  it('covers handbook verb conjugation table across all 5 JLPT levels', () => {
    const verbIds = new Set<string>();
    const byLevel: Record<JlptLevel, number> = {
      N5: 0,
      N4: 0,
      N3: 0,
      N2: 0,
      N1: 0,
    };

    for (const v of MINNA_VERB_FORMS) {
      expect(verbIds.has(v.id)).toBe(false);
      verbIds.add(v.id);
      byLevel[v.level] += 1;
      expect(v.masu.endsWith('ます')).toBe(true);
      expect(v.nai.endsWith('ない')).toBe(true);
    }

    for (const lvl of ALL_JLPT_LEVELS) {
      expect(byLevel[lvl]).toBeGreaterThanOrEqual(12);
    }
  });

  it('provides 25 self-contained bilingual video episodes for every level N5 -> N1', () => {
    for (const lvl of ALL_JLPT_LEVELS) {
      const episodes = VIDEO_EPISODES_BY_LEVEL[lvl];
      expect(episodes).toHaveLength(25);
      const numbers = new Set(episodes.map((ep) => ep.episodeNo));
      expect(numbers.size).toBe(25);
      for (const ep of episodes) {
        expect(ep.lines.length).toBeGreaterThanOrEqual(2);
        expect(ep.comprehensionQuiz.length).toBeGreaterThanOrEqual(2);
      }
    }
  });
});

