/// <reference types="jest" />
import { VIDEO_EPISODES } from '@/src/data/video-lessons';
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
} from '@/src/lib/game-adaptive-ai';
import { conjugateJapaneseWord } from '@/src/lib/japanese-conjugator';
import {
  buildTranslationKatakanaLexicon,
  convertRomajiInput,
  finalizeRomajiBeforeSubmit,
} from '@/src/lib/romaji-ime';

describe('QA Level 2: Japanese Core Logic, 125 Videos & Mini-Game Integrity', () => {
  it('conjugates all 14 forms accurately for verb & i-adj traps (G1 vs G2 & irregular)', () => {
    const trapVerbs: Array<{
      word: string;
      reading: string;
      expectedPos: string;
      checks: Record<string, string>;
    }> = [
      {
        word: '行く',
        reading: 'いく',
        expectedPos: 'verb-g1',
        checks: { masu: '行きます', te: '行って', ta: '行った', nai: '行かない' },
      },
      {
        word: '来る',
        reading: 'くる',
        expectedPos: 'verb-g3',
        checks: { masu: '来ます', te: '来て', ta: '来た', nai: '来ない' },
      },
      {
        word: 'する',
        reading: 'する',
        expectedPos: 'verb-g3',
        checks: { masu: 'します', te: 'して', ta: 'した', nai: 'しない' },
      },
      {
        word: 'ある',
        reading: 'ある',
        expectedPos: 'verb-g1',
        checks: { masu: 'あります', te: 'あって', nai: 'ない', nakatta: 'なかった' },
      },
      {
        word: '帰る',
        reading: 'かえる',
        expectedPos: 'verb-g1',
        checks: { masu: '帰ります', te: '帰って', nai: '帰らない' },
      },
      {
        word: '走る',
        reading: 'はしる',
        expectedPos: 'verb-g1',
        checks: { masu: '走ります', te: '走って', nai: '走らない' },
      },
      {
        word: '知る',
        reading: 'しる',
        expectedPos: 'verb-g1',
        checks: { masu: '知ります', te: '知って', nai: '知らない' },
      },
      {
        word: '切る',
        reading: 'きる',
        expectedPos: 'verb-g1',
        checks: { masu: '切ります', te: '切って', nai: '切らない' },
      },
      {
        word: '入る',
        reading: 'はいる',
        expectedPos: 'verb-g1',
        checks: { masu: '入ります', te: '入って', nai: '入らない' },
      },
    ];

    for (const v of trapVerbs) {
      const res = conjugateJapaneseWord({ word: v.word, reading: v.reading });
      expect(res.pos).toBe(v.expectedPos);
      expect(res.forms).toHaveLength(14);
      const byId = Object.fromEntries(res.forms.map((f) => [f.id, f.result]));
      for (const [fid, expected] of Object.entries(v.checks)) {
        expect(byId[fid]).toBe(expected);
      }
    }

    const iiRes = conjugateJapaneseWord({ word: 'いい', reading: 'いい' });
    expect(iiRes.pos).toBe('adj-i');
    expect(iiRes.forms.length).toBeGreaterThanOrEqual(9);
    const iiById = Object.fromEntries(iiRes.forms.map((f) => [f.id, f.result]));
    expect(iiById.past).toBe('よかった');
    expect(iiById.neg).toBe('よくない');
    expect(iiById.te).toBe('よくて');
  });

  it('handles Romaji IME sokuon (kitte), n-disambiguation (nna, n apostrophe a), koohii context & Backspace', () => {
    const lexicon = buildTranslationKatakanaLexicon(
      [{ ja: 'コーヒー', reading: 'こーひー' }],
      [],
    );

    expect(convertRomajiInput('kitte', 'auto', lexicon, true)).toBe('きって');
    expect(convertRomajiInput('nna', 'auto', lexicon, true)).toBe('んな');
    expect(convertRomajiInput('koohii', 'auto', lexicon, true)).toBe('コーヒー');

    // Simulated incremental typing + Backspace mid-composition
    let val = '';
    for (const ch of ['k', 'o', 'n']) {
      val = convertRomajiInput(val + ch, 'auto', lexicon, false);
    }
    expect(val).toBe('こn');
    // User presses Backspace cleanly removing trailing ASCII 'n', leaving single 'こ'
    val = convertRomajiInput(val.slice(0, -1), 'auto', lexicon, false);
    expect(val).toBe('こ');
    val = finalizeRomajiBeforeSubmit(val + 'ko', 'auto', lexicon);
    expect(val).toBe('ここ');

    // n'a apostrophe disambiguation check (expected んあ, NOT ん'あ)
    expect(convertRomajiInput("n'a", 'auto', lexicon, true)).toBe('んあ');
  });

  it('verifies all 125 Bilingual 3D Video episodes (25 per N5-N1) have non-empty speaker, ja & vi lines', () => {
    expect(VIDEO_EPISODES).toHaveLength(125);
    const counts: Record<string, number> = {};
    const seenIds = new Set<string>();

    for (const ep of VIDEO_EPISODES) {
      counts[ep.level] = (counts[ep.level] ?? 0) + 1;
      expect(seenIds.has(ep.id)).toBe(false);
      seenIds.add(ep.id);
      expect(ep.lines.length).toBeGreaterThan(0);
      for (const line of ep.lines) {
        expect(typeof line.speaker).toBe('string');
        expect(line.speaker.trim().length).toBeGreaterThan(0);
        expect(typeof line.jpRuby).toBe('string');
        expect(line.jpRuby.trim().length).toBeGreaterThan(0);
        expect(typeof line.vi).toBe('string');
        expect(line.vi.trim().length).toBeGreaterThan(0);
      }
    }

    for (const lvl of ALL_JLPT_LEVELS) {
      expect(counts[lvl]).toBe(25);
    }
  });

  it('verifies 0 duplicates by id and prompt+answer across Omikuji, Baccarat & Cho-Han N5-N1 and Free vs Pro caps', () => {
    const omikujiIds = new Set<string>();
    const omikujiPromptAns = new Set<string>();
    let omikujiTotal = 0;

    for (const lvl of ALL_JLPT_LEVELS) {
      for (const q of OMIKUJI_GAME_BANK[lvl]) {
        omikujiTotal += 1;
        expect(omikujiIds.has(q.id)).toBe(false);
        omikujiIds.add(q.id);
        const key = `${lvl}|${q.promptJa}|${q.targetOption}`;
        expect(omikujiPromptAns.has(key)).toBe(false);
        omikujiPromptAns.add(key);
        expect(q.options).toContain(q.targetOption);
      }
    }
    expect(omikujiTotal).toBeGreaterThanOrEqual(1000);

    const bacIds = new Set<string>();
    const bacPromptAns = new Set<string>();
    let bacTotal = 0;
    for (const lvl of ALL_JLPT_LEVELS) {
      for (const r of BACCARAT_GAME_BANK[lvl]) {
        bacTotal += 1;
        expect(bacIds.has(r.id)).toBe(false);
        bacIds.add(r.id);
        const key = `${lvl}|${r.playerCards.map((c) => c.displayJa).join('+')}|${r.bankerCards.map((c) => c.displayJa).join('+')}|${r.winner}`;
        expect(bacPromptAns.has(key)).toBe(false);
        bacPromptAns.add(key);
      }
    }
    expect(bacTotal).toBeGreaterThanOrEqual(1000);

    const chohanIds = new Set<string>();
    const chohanPromptAns = new Set<string>();
    let chohanTotal = 0;
    for (const lvl of ALL_JLPT_LEVELS) {
      for (const r of CHOHAN_GAME_BANK[lvl]) {
        chohanTotal += 1;
        expect(chohanIds.has(r.id)).toBe(false);
        chohanIds.add(r.id);
        const key = `${lvl}|${r.clueJa}|${r.parity}`;
        expect(chohanPromptAns.has(key)).toBe(false);
        chohanPromptAns.add(key);
      }
    }
    expect(chohanTotal).toBeGreaterThanOrEqual(1000);

    // Exhaust batch generation across pools with Free vs Pro limits
    const sampleBanks: Array<Array<{ id: string; difficulty?: 'easy' | 'medium' | 'hard' }>> = [
      OMIKUJI_GAME_BANK.N5,
      BACCARAT_GAME_BANK.N5,
      CHOHAN_GAME_BANK.N5,
    ];
    for (const bank of sampleBanks) {
      const freeOut = buildAdaptiveGameBatch({
        pool: bank,
        telemetry: {},
        isPro: false,
        difficulty: 'easy',
        playMode: 'random',
      });
      expect(freeOut.accessiblePoolCount).toBe(FREE_GAME_POOL_LIMIT);
      expect(freeOut.batch).toHaveLength(FREE_GAME_BATCH_SIZE);

      const proOut = buildAdaptiveGameBatch({
        pool: bank,
        telemetry: {},
        isPro: true,
        difficulty: 'hard',
        playMode: 'random',
      });
      expect(proOut.accessiblePoolCount).toBe(bank.length);
      expect(proOut.batch).toHaveLength(PRO_GAME_BATCH_SIZE);
    }
  });
});
