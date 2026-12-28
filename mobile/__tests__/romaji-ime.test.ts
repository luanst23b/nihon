/// <reference types="jest" />
import {
  buildTranslationKatakanaLexicon,
  convertRomajiInput,
  finalizeRomajiBeforeSubmit,
  toggleLastKanaWordScript,
} from '@/src/lib/romaji-ime';

describe('Smart Romaji-to-Kana IME for Translation Practice', () => {
  it('automatically promotes loanwords & hint Katakana while keeping Japanese words Hiragana', () => {
    const lexicon = buildTranslationKatakanaLexicon(
      [
        { ja: 'ベトナム人', reading: 'べとなむじん' },
        { ja: 'エンジニア', reading: 'えんじにあ' },
      ],
      [{ word: 'アオバ会社', reading: 'あおばがいしゃ' }],
    );

    expect(
      convertRomajiInput(
        'watashi ha betonamujin desu',
        'auto',
        lexicon,
        true,
      ),
    ).toBe('わたし は ベトナムじん です');

    expect(
      convertRomajiInput(
        'watashi ha koohii wo nomimasu',
        'auto',
        lexicon,
        true,
      ),
    ).toBe('わたし は コーヒー を のみます');

    expect(
      convertRomajiInput(
        'ko-hi- to pan wo tabemasu',
        'auto',
        lexicon,
        true,
      ),
    ).toBe('コーヒー と パン を たべます');

    expect(
      convertRomajiInput('aoba no enjinia desu', 'auto', lexicon, true),
    ).toBe('アオバ の エンジニア です');
  });

  it('does not falsely turn native Japanese words like minna or nihon into Katakana', () => {
    const lexicon = buildTranslationKatakanaLexicon([
      { ja: 'ミンさん', reading: 'みんさん' },
    ]);

    expect(convertRomajiInput('minna de ikimasu', 'auto', lexicon, true)).toBe(
      'みんな で いきます',
    );
    expect(convertRomajiInput('minsan ha gakusei', 'auto', lexicon, true)).toBe(
      'ミンさん は がくせい',
    );
    expect(convertRomajiInput('watashi ha tabemasu', 'auto', lexicon, true)).toBe(
      'わたし は たべます',
    );
  });

  it('handles incremental multi-syllable typing like indoneshia and commits trailing n cleanly', () => {
    const lexicon = buildTranslationKatakanaLexicon();

    let buf = '';
    for (const ch of 'indoneshia') {
      buf = convertRomajiInput(buf + ch, 'auto', lexicon, false);
    }
    expect(buf).toBe('インドネシア');

    const withMidN = convertRomajiInput('にほん', 'auto', lexicon, false);
    expect(withMidN).toBe('にほん');

    expect(finalizeRomajiBeforeSubmit('watashi ha nihonjin', 'auto', lexicon)).toBe(
      'わたし は にほんじん',
    );
  });

  it('supports forced Hiragana, Katakana, raw modes and 1-tap Hira/Kata script toggle', () => {
    const lexicon = buildTranslationKatakanaLexicon();

    expect(convertRomajiInput('sakura', 'hiragana', lexicon, true)).toBe(
      'さくら',
    );
    expect(convertRomajiInput('sakura', 'katakana', lexicon, true)).toBe(
      'サクラ',
    );
    expect(convertRomajiInput('sakura', 'raw', lexicon, true)).toBe('sakura');

    expect(toggleLastKanaWordScript('わたしはたろう')).toBe('わたしはタロウ');
    expect(toggleLastKanaWordScript('わたしはタロウ')).toBe('わたしはたろう');
  });
});

