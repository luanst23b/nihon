import { toHiragana, toKatakana } from 'wanakana';

export type RomajiImeMode = 'auto' | 'hiragana' | 'katakana' | 'raw';

export interface KatakanaLexicon {
  /** Normalized Hiragana key -> Canonical Katakana word (e.g. 'こーひー' -> 'コーヒー') */
  map: Map<string, string>;
  /** Keys extracted explicitly from the active sentence's hintVocab / coreVocab */
  contextKeys: Set<string>;
  /** Keys sorted longest-first for greedy matching */
  sortedKeys: string[];
}

export interface TranslationVocabHintInput {
  ja?: string;
  word?: string;
  reading?: string;
}

const KATAKANA_SEQ_RE = /[\u30A1-\u30F6\u30FC]+/g;
const HIRAGANA_ONLY_BOUNDARY_NEXT =
  /^[なになにまてただるれろくぐすずつづぬふぶぷむゆよらりるれろわ]/;
const VALID_PREV_CHAR_FOR_SHORT =
  /^[\s\u3000、。,.!?！？「」『』（）()はがをにでへとものかやからまで\u4E00-\u9FAF\u30A1-\u30FC]$/;

/**
 * Curated high-frequency JLPT N5-N1 Katakana loanwords and country names.
 * Long-vowel variants (e.g. both 'こーひー' and 'こおひい') are generated automatically.
 */
const COMMON_KATAKANA_WORDS: readonly string[] = [
  // Countries, cities, regions
  'ベトナム',
  'アメリカ',
  'イギリス',
  'フランス',
  'ドイツ',
  'インドネシア',
  'フィリピン',
  'オーストラリア',
  'シンガポール',
  'マレーシア',
  'カナダ',
  'ブラジル',
  'イタリア',
  'スペイン',
  'ロシア',
  'タイ',
  'インド',
  'アジア',
  'ヨーロッパ',
  'アフリカ',
  'ハノイ',
  'ホーチミン',
  'ダナン',
  'ロンドン',
  'ニューヨーク',
  'パリ',
  // Drinks & food
  'コーヒー',
  'ジュース',
  'ビール',
  'ワイン',
  'ミルク',
  'コーラ',
  'ケーキ',
  'アイスクリーム',
  'アイス',
  'チョコレート',
  'ハンバーガー',
  'サンドイッチ',
  'スパゲッティ',
  'パスタ',
  'カレー',
  'ラーメン',
  'サラダ',
  'スープ',
  'ステーキ',
  'チーズ',
  'バター',
  'パン',
  'ジャム',
  'バナナ',
  'オレンジ',
  'ピザ',
  'レストラン',
  'カフェ',
  'メニュー',
  'スプーン',
  'フォーク',
  'ナイフ',
  'カップ',
  'グラス',
  // Tech, study & office
  'パソコン',
  'スマートフォン',
  'スマホ',
  'テレビ',
  'ラジオ',
  'カメラ',
  'ビデオ',
  'メール',
  'インターネット',
  'サイト',
  'アプリ',
  'システム',
  'データ',
  'ソフト',
  'ハード',
  'キーボード',
  'マウス',
  'プリンター',
  'コピー',
  'メモ',
  'ノート',
  'ペン',
  'ボールペン',
  'シャープペンシル',
  'カレンダー',
  'テーブル',
  'ベッド',
  'エアコン',
  'ドア',
  'エレベーター',
  'エスカレーター',
  'トイレ',
  'シャワー',
  // People, work, business & lifestyle
  'エンジニア',
  'デザイナー',
  'マネージャー',
  'アルバイト',
  'パート',
  'ビジネス',
  'プロジェクト',
  'スケジュール',
  'ミーティング',
  'プレゼン',
  'レポート',
  'テスト',
  'クラス',
  'グループ',
  'チーム',
  'メンバー',
  'スタッフ',
  'リーダー',
  'ルール',
  'マナー',
  'サービス',
  'トラブル',
  'ミス',
  'リスク',
  'メリット',
  'デメリット',
  'コスト',
  'バランス',
  'ストレス',
  'ダイエット',
  'トレーニング',
  'ボランティア',
  'アンケート',
  'インタビュー',
  'ニュース',
  'ガイド',
  'ポスター',
  'パンフレット',
  'カード',
  'クレジットカード',
  'パスポート',
  'ビザ',
  'チケット',
  'ポイント',
  'クーポン',
  'サイン',
  'チェック',
  'デザイン',
  'テーマ',
  'アイデア',
  'イベント',
  'パーティー',
  'プレゼント',
  'クリスマス',
  'コンサート',
  'ファッション',
  'スポーツ',
  'テニス',
  'サッカー',
  'ジョギング',
  'ヨガ',
  'ジム',
  'プール',
  'スキー',
  'スケート',
  'ドライブ',
  'キャンプ',
  'ハイキング',
  'ショッピング',
  'ピアノ',
  'ギター',
  'アニメ',
  'マンガ',
  'ゲーム',
  'ミュージック',
  // Places & transport
  'ホテル',
  'アパート',
  'マンション',
  'ビル',
  'デパート',
  'スーパー',
  'コンビニ',
  'オフィス',
  'センター',
  'ロビー',
  'フロント',
  'タクシー',
  'バス',
  'バイク',
  'トラック',
  'エアポート',
  'ホーム',
  'ベンチ',
  // Clothes & accessories
  'シャツ',
  'セーター',
  'ジャケット',
  'コート',
  'スカート',
  'ズボン',
  'ジーンズ',
  'ネクタイ',
  'ベルト',
  'ポケット',
  'バッグ',
  // Units & misc
  'ページ',
  'キロ',
  'メートル',
  'グラム',
  'パーセント',
  'ゼロ',
  'プラス',
  'マイナス',
  'ガラス',
  'プラスチック',
];

function katakanaToHira(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (code >= 0x30a1 && code <= 0x30f6) {
      out += String.fromCharCode(code - 0x60);
    } else {
      out += text[i];
    }
  }
  return out;
}

function hiraToKata(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (code >= 0x3041 && code <= 0x3096) {
      out += String.fromCharCode(code + 0x60);
    } else {
      out += text[i];
    }
  }
  return out;
}

const VOWEL_ROW_FOR_KANA: Record<string, string> = {
  あ: 'あ', か: 'あ', が: 'あ', さ: 'あ', ざ: 'あ', た: 'あ', だ: 'あ', な: 'あ', は: 'あ', ば: 'あ', ぱ: 'あ', ま: 'あ', や: 'あ', ら: 'あ', わ: 'あ', ぁ: 'あ', ゃ: 'あ',
  い: 'い', き: 'い', ぎ: 'い', し: 'い', じ: 'い', ち: 'い', ぢ: 'い', に: 'い', ひ: 'い', び: 'い', ぴ: 'い', み: 'い', り: 'い', ぃ: 'い',
  う: 'う', く: 'う', ぐ: 'う', す: 'う', ず: 'う', つ: 'う', づ: 'う', ぬ: 'う', ふ: 'う', ぶ: 'う', ぷ: 'う', む: 'う', ゆ: 'う', る: 'う', ぅ: 'う', ゅ: 'う',
  え: 'え', け: 'え', げ: 'え', せ: 'え', ぜ: 'え', て: 'え', で: 'え', ね: 'え', へ: 'え', べ: 'え', ぺ: 'え', め: 'え', れ: 'え', ぇ: 'え',
  お: 'お', こ: 'お', ご: 'お', そ: 'お', ぞ: 'お', と: 'お', ど: 'お', の: 'お', ほ: 'お', ぼ: 'お', ぽ: 'お', も: 'お', よ: 'お', ろ: 'お', ょ: 'お', ぉ: 'お',
};

/**
 * Generates alternative Hiragana keys when a user types double vowels (`koohii` -> `こおひい`)
 * or `ou` (`nooto`/`nouto` -> `のうと`) instead of hyphen `-` (`ko-hi-` -> `こーひー`).
 */
function expandProlongedHiraganaVariants(hira: string): string[] {
  if (!hira.includes('ー')) return [hira];
  let results = [''];
  for (let i = 0; i < hira.length; i += 1) {
    const ch = hira[i];
    if (ch !== 'ー') {
      results = results.map((r) => r + ch);
      continue;
    }
    const prev = i > 0 ? hira[i - 1] : '';
    const vowel = VOWEL_ROW_FOR_KANA[prev] ?? '';
    const options = new Set<string>(['ー']);
    if (vowel) {
      options.add(vowel);
      if (vowel === 'お') options.add('う');
      if (vowel === 'え') options.add('い');
    }
    const next: string[] = [];
    for (const prefix of results) {
      for (const opt of options) {
        if (next.length < 16) next.push(prefix + opt);
      }
    }
    results = next;
  }
  return results;
}

/**
 * Builds a question-aware Katakana lexicon combining the active sentence's hint/core vocabulary
 * with curated JLPT N5-N1 Katakana loanwords.
 */
export function buildTranslationKatakanaLexicon(
  hintVocab?: TranslationVocabHintInput[],
  coreVocab?: TranslationVocabHintInput[],
): KatakanaLexicon {
  const map = new Map<string, string>();
  const contextKeys = new Set<string>();

  const registerKatakana = (kataWord: string, isContext: boolean) => {
    const clean = kataWord.trim();
    if (clean.length < 2) return;
    // Ignore explicit non-words like りんご falsely written if not katakana
    const hiraBase = katakanaToHira(clean);
    for (const variant of expandProlongedHiraganaVariants(hiraBase)) {
      if (!map.has(variant) || isContext) {
        map.set(variant, clean);
      }
      if (isContext) {
        contextKeys.add(variant);
      }
    }
  };

  for (const w of COMMON_KATAKANA_WORDS) {
    registerKatakana(w, false);
  }

  for (const entry of [...(coreVocab ?? []), ...(hintVocab ?? [])]) {
    for (const field of [entry.ja, entry.word, entry.reading]) {
      if (!field) continue;
      const matches = field.match(KATAKANA_SEQ_RE);
      if (!matches) continue;
      for (const m of matches) {
        registerKatakana(m, true);
      }
    }
  }

  const sortedKeys = Array.from(map.keys()).sort(
    (a, b) => b.length - a.length || a.localeCompare(b),
  );

  return { map, contextKeys, sortedKeys };
}

function isKatakanaPromotionBoundaryValid(
  hiraSpan: string,
  start: number,
  key: string,
  lexicon: KatakanaLexicon,
  prevOuterChar: string,
  nextOuterChar: string,
): boolean {
  const keyLen = key.length;
  const isContext = lexicon.contextKeys.has(key);
  const hasProlongedOrSmall = /[ーぁぃぅぇぉゃゅょっ]/.test(key);
  const prevChar = start > 0 ? hiraSpan[start - 1] : prevOuterChar;
  const afterChar =
    start + keyLen < hiraSpan.length ? hiraSpan[start + keyLen] : nextOuterChar;

  // Context words >= 3 kana (or with 'ー') match confidently, as long as not mid-word (e.g. 'みん' inside 'みんな')
  if (isContext && keyLen >= 3) {
    if (key === 'みんな') return false;
    return true;
  }

  // Short keys (<= 3 kana without 'ー' and not small kana, e.g. ぱん, ばす, みん, ぺん, めも, ぴざ)
  if (keyLen <= 3 && !hasProlongedOrSmall) {
    // Allow particle/whitespace/start/Kanji/Katakana on the left; avoid inside native hiragana words like たべます (`べま` / `ばす`?)
    if (prevChar && !VALID_PREV_CHAR_FOR_SHORT.test(prevChar)) {
      return false;
    }
    // Disallow following common native conjugation/word tails like 'みんな' (`みん` + `な`)
    if (afterChar && HIRAGANA_ONLY_BOUNDARY_NEXT.test(afterChar)) {
      // Exception: "ミンさん", "ナムさん" -> 'さ' starts さん!
      const suffix = hiraSpan.slice(start + keyLen);
      if (!suffix.startsWith('さん') && !suffix.startsWith('くん') && !suffix.startsWith('ちゃん')) {
        return false;
      }
    }
    return true;
  }

  // Medium-length unambiguous words without 'ー' (e.g. えんじにあ, べとなむ, あめりか, ぱそこん, れすとらん, ほてる)
  if (keyLen === 3 && hasProlongedOrSmall) {
    if (afterChar && /^[なうくすつる]$/.test(afterChar)) {
      // Keep e.g. じゅーす, ぱーと safe when boundary is clean, avoid accidental stem clash
      return (
        !prevChar ||
        VALID_PREV_CHAR_FOR_SHORT.test(prevChar) ||
        isContext
      );
    }
  }

  return true;
}

/**
 * Promotes matching Hiragana/Katakana spans in Auto mode into canonical Katakana
 * while preserving true Hiragana words & grammar particles.
 */
function promoteKanaSpansToKatakana(
  text: string,
  lexicon: KatakanaLexicon,
): string {
  const spanRegex = /[\u3041-\u3096\u30A1-\u30F6\u30FC]+/g;
  return text.replace(spanRegex, (span, offset: number) => {
    const prevOuter = offset > 0 ? text[offset - 1] : '';
    const nextOuter =
      offset + span.length < text.length ? text[offset + span.length] : '';
    const normHira = katakanaToHira(span);

    let result = '';
    let i = 0;
    while (i < normHira.length) {
      let matchedKey: string | null = null;
      for (const key of lexicon.sortedKeys) {
        if (
          normHira.startsWith(key, i) &&
          isKatakanaPromotionBoundaryValid(
            normHira,
            i,
            key,
            lexicon,
            prevOuter,
            nextOuter,
          )
        ) {
          matchedKey = key;
          break;
        }
      }

      if (matchedKey) {
        result += lexicon.map.get(matchedKey) ?? span.slice(i, i + matchedKey.length);
        i += matchedKey.length;
      } else {
        // Keep original character (preserves existing Katakana if user toggled or typed uppercase)
        result += span[i];
        i += 1;
      }
    }
    return result;
  });
}

function convertAsciiRunWithWanakana(
  run: string,
  script: 'hiragana' | 'katakana' | 'auto',
  finalize: boolean,
): string {
  if (!run) return run;
  if (script === 'katakana') {
    return toKatakana(run, { IMEMode: !finalize });
  }
  if (script === 'hiragana') {
    return toHiragana(run, { IMEMode: !finalize });
  }
  // 'auto': ALL-CAPS tokens with >= 2 Latin characters convert directly to Katakana
  // when all morae resolve cleanly (so loanwords in CAPS become Katakana, while acronyms like IMC stay IMC).
  const tokens = run.split(/(\s+)/);
  return tokens
    .map((tok) => {
      if (!tok || /^\s+$/.test(tok)) return tok;
      if (/^[A-Z-]{2,}$/.test(tok) && /[A-Z]/.test(tok)) {
        const candidate = toKatakana(tok, { IMEMode: !finalize });
        if (!/[A-Za-z]/.test(candidate)) {
          return candidate;
        }
        // Check if finalizing resolves an incomplete trailing buffer unless clearly acronym (e.g. IMC)
        return tok;
      }
      return toHiragana(tok, { IMEMode: !finalize });
    })
    .join('');
}

/**
 * Converts live Romaji input inside Japanese text according to the chosen IME mode.
 */
export function convertRomajiInput(
  rawText: string,
  mode: RomajiImeMode,
  lexicon: KatakanaLexicon,
  finalize = false,
): string {
  if (mode === 'raw' || !rawText) return rawText;

  // Split around non-Romaji (preserve already-entered Japanese, digits, punctuation)
  // Include syllabic-n apostrophe boundaries like n'a, n'i, n'ya, shin'ya so WanaKana emits ん + vowel/y cleanly
  const asciiRunRe = /(?:[A-Za-z-]+(?:'[aiueoyAIUEOY][A-Za-z-]*)*|[nN]')/g;
  let transformed = '';
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = asciiRunRe.exec(rawText)) !== null) {
    const start = match.index;
    const run = match[0];
    transformed += rawText.slice(lastIdx, start);

    // Avoid turning a lone hyphen between two Japanese characters into anything unintended
    if (run === '-') {
      const prevChar = start > 0 ? rawText[start - 1] : '';
      transformed += /[\u3040-\u30FF]/.test(prevChar) ? 'ー' : '-';
    } else {
      const isRunAtVeryEnd = start + run.length === rawText.length;
      const shouldFinalizeRun = finalize || !isRunAtVeryEnd;
      transformed += convertAsciiRunWithWanakana(
        run,
        mode,
        shouldFinalizeRun,
      );
    }
    lastIdx = start + run.length;
  }
  transformed += rawText.slice(lastIdx);

  if (mode === 'auto') {
    transformed = promoteKanaSpansToKatakana(transformed, lexicon);
  }

  return transformed;
}

/**
 * Commits any lingering buffered `'n'` / Romaji characters right before submission.
 */
export function finalizeRomajiBeforeSubmit(
  text: string,
  mode: RomajiImeMode,
  lexicon: KatakanaLexicon,
): string {
  if (mode === 'raw') return text.trim();
  const finalized = convertRomajiInput(text, mode, lexicon, true);
  return finalized.trim();
}

/**
 * Flips the trailing Kana word in the answer between Hiragana and Katakana so the learner
 * can override proper nouns or rare words with 1 tap.
 */
export function toggleLastKanaWordScript(text: string): string {
  const kataTailMatch = text.match(/([\u30A1-\u30F6\u30FC]+)$/);
  if (kataTailMatch) {
    const word = kataTailMatch[1];
    const prefix = text.slice(0, text.length - word.length);
    return prefix + katakanaToHira(word);
  }

  const hiraTailMatch = text.match(/([\u3041-\u3096]+)$/);
  if (!hiraTailMatch) return text;

  const hiraRun = hiraTailMatch[1];
  const outerPrefix = text.slice(0, text.length - hiraRun.length);

  // If no explicit space separates words, split right after particle boundaries preceded by >= 2 kana
  let splitIdx = 0;
  for (let i = hiraRun.length - 1; i >= 2; i -= 1) {
    if ('はがをにでへとものや'.includes(hiraRun[i])) {
      splitIdx = i + 1;
      break;
    }
  }
  const innerPrefix = hiraRun.slice(0, splitIdx);
  const word = hiraRun.slice(splitIdx);
  if (!word) return text;
  return outerPrefix + innerPrefix + hiraToKata(word);
}
