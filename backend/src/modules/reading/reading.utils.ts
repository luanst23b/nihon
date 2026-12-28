export type TranslationGradeStatus =
  'EXACT' | 'GOOD' | 'PARTIAL' | 'NEEDS_WORK';

export interface TranslationSampleAnswer {
  ja: string;
  ruby?: string;
  note?: string;
}

export interface Layer1GradeResult {
  matchScore: number;
  passed: boolean;
  status: TranslationGradeStatus;
  normalizedUserAnswer: string;
  matchedTokens: string[];
  missingHints: string[];
  matchedSampleIndex: number;
}

const RUBY_SINGLE_RE =
  /([\u4E00-\u9FAF\u3400-\u4DBF々〆ヶヵ0-9０-９]+)\[([^\]\n]+)\]/g;

const PUNCT_AND_SPACE_RE =
  /[\s\u3000、。,.!?！？「」『』（）()・〜～~:;：；\-ー－]+/g;

const PUNCT_ONLY_KEEP_LONGVOWEL_RE =
  /[\s\u3000、。,.!?！？「」『』（）()・〜～~:;：；]+/g;

export function toPlainJapaneseFromRuby(ruby: string): string {
  return ruby.replace(RUBY_SINGLE_RE, '$1');
}

export function toPureKanaFromRuby(ruby: string): string {
  return ruby.replace(RUBY_SINGLE_RE, '$2');
}

export function normalizeJaForCompare(input: string): string {
  return input
    .normalize('NFKC')
    .trim()
    .replace(PUNCT_ONLY_KEEP_LONGVOWEL_RE, '')
    .toLowerCase();
}

export function normalizeJaLoose(input: string): string {
  return input
    .normalize('NFKC')
    .trim()
    .replace(PUNCT_AND_SPACE_RE, '')
    .toLowerCase();
}

/**
 * Converts Katakana (ァ-ヶ) to Hiragana (ぁ-ゖ) for script-insensitive kana
 * comparison without touching Kanji or Latin characters.
 */
function katakanaToHiragana(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code >= 0x30a1 && code <= 0x30f6) {
      out += String.fromCharCode(code - 0x60);
    } else {
      out += input[i];
    }
  }
  return out;
}

/**
 * Normalizes common Japanese polite/plain sentence endings and copulas
 * onto a shared canonical stem for secondary semantic comparison.
 */
function normalizePolitePlainRegister(input: string): string {
  return katakanaToHiragana(input)
    .replace(/ではありません/g, 'じゃない')
    .replace(/じゃありません/g, 'じゃない')
    .replace(/ではないです/g, 'じゃない')
    .replace(/じゃないです/g, 'じゃない')
    .replace(/ませんでした/g, 'なかった')
    .replace(/ました/g, 'た')
    .replace(/ません/g, 'ない')
    .replace(/ています/g, 'ている')
    .replace(/でいます/g, 'でいる')
    .replace(/でしょう/g, 'だろう')
    .replace(/でした/g, 'だった')
    .replace(/ですね$/g, 'だ')
    .replace(/ですよ$/g, 'だ')
    .replace(/です$/g, 'だ')
    .replace(/ます$/g, '');
}

/**
 * Trích xuất bản đồ chữ Kanji -> cách đọc Kana từ danh sách câu mẫu ruby
 * (bao gồm cả cụm nhiều Kanji ghép liền nhau như 毎[まい]朝[あさ] -> まいあさ)
 * để chấp nhận học viên gõ thuần Hiragana hoặc pha trộn Kanji/Kana vẫn khớp chuẩn.
 */
export function buildKanjiToKanaReadings(
  rubies: (string | undefined)[],
): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();

  const addPair = (kanji: string, kana: string) => {
    const k = normalizeJaForCompare(kanji);
    const r = normalizeJaForCompare(kana);
    if (!k || !r || k === r) return;
    const set = map.get(k) ?? new Set<string>();
    set.add(r);
    map.set(k, set);
  };

  for (const ruby of rubies) {
    if (!ruby) continue;

    // 1 & 2. Token riêng và chuỗi Kanji[kana] liên tiếp: 毎[まい]朝[あさ] -> 毎朝 => まいあさ
    let match: RegExpExecArray | null;
    RUBY_SINGLE_RE.lastIndex = 0;
    let runPlain = '';
    let runKana = '';
    let prevEnd = -1;
    while ((match = RUBY_SINGLE_RE.exec(ruby)) !== null) {
      addPair(match[1], match[2]);
      if (match.index === prevEnd) {
        runPlain += match[1];
        runKana += match[2];
        addPair(runPlain, runKana);
      } else {
        runPlain = match[1];
        runKana = match[2];
      }
      prevEnd = RUBY_SINGLE_RE.lastIndex;
    }
  }

  return map;
}

/**
 * Expands a Japanese string containing known Kanji into up to `maxVariants`
 * Kana-canonical projections across all known readings (longest-Kanji-first).
 */
function expandToKanaVariants(
  text: string,
  sortedEntries: [string, string[]][],
  maxVariants = 12,
): string[] {
  let variants = [text];
  for (const [kanji, readings] of sortedEntries) {
    let anyHit = false;
    for (const v of variants) {
      if (v.includes(kanji)) {
        anyHit = true;
        break;
      }
    }
    if (!anyHit) continue;

    const next: string[] = [];
    const seen = new Set<string>();
    for (const v of variants) {
      if (!v.includes(kanji)) {
        if (!seen.has(v)) {
          seen.add(v);
          next.push(v);
        }
        continue;
      }
      for (const reading of readings) {
        const replaced = v.split(kanji).join(reading);
        if (!seen.has(replaced)) {
          seen.add(replaced);
          next.push(replaced);
          if (next.length >= maxVariants) break;
        }
      }
      if (next.length >= maxVariants) break;
    }
    variants = next;
  }
  return variants;
}

function getBigrams(text: string): string[] {
  if (text.length <= 1) return text ? [text] : [];
  const res: string[] = [];
  for (let i = 0; i < text.length - 1; i++) {
    res.push(text.slice(i, i + 2));
  }
  return res;
}

function diceSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const bigramsA = getBigrams(a);
  const bigramsB = getBigrams(b);
  if (bigramsA.length === 0 || bigramsB.length === 0) return 0;

  const counts = new Map<string, number>();
  for (const bg of bigramsA) {
    counts.set(bg, (counts.get(bg) ?? 0) + 1);
  }
  let matches = 0;
  for (const bg of bigramsB) {
    const c = counts.get(bg) ?? 0;
    if (c > 0) {
      matches++;
      counts.set(bg, c - 1);
    }
  }
  return (2 * matches) / (bigramsA.length + bigramsB.length);
}

/**
 * Space-optimized Normalized Levenshtein similarity in [0, 1].
 */
function levenshteinSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const m = a.length;
  const n = b.length;
  const maxLen = Math.max(m, n);
  if (maxLen === 0) return 1;

  // Guard worst-case O(m*n) cost on extremely long spam inputs
  if (m * n > 90_000) {
    return diceSimilarity(a, b);
  }

  let prev = new Array<number>(n + 1);
  let curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j += 1) prev[j] = j;

  for (let i = 1; i <= m; i += 1) {
    curr[0] = i;
    const chA = a.charCodeAt(i - 1);
    for (let j = 1; j <= n; j += 1) {
      const cost = chA === b.charCodeAt(j - 1) ? 0 : 1;
      const del = prev[j] + 1;
      const ins = curr[j - 1] + 1;
      const sub = prev[j - 1] + cost;
      curr[j] = del < ins ? (del < sub ? del : sub) : ins < sub ? ins : sub;
    }
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }

  return Math.max(0, 1 - prev[n] / maxLen);
}

/**
 * Longest Common Subsequence (LCS) order-preserving similarity in [0, 1].
 * Rewards correct Japanese SOV clause ordering while remaining tolerant of
 * optional omitted subjects or polite particles.
 */
function lcsSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const m = a.length;
  const n = b.length;
  if (m * n > 90_000) {
    return diceSimilarity(a, b);
  }

  let prev = new Array<number>(n + 1).fill(0);
  let curr = new Array<number>(n + 1).fill(0);

  for (let i = 1; i <= m; i += 1) {
    const chA = a.charCodeAt(i - 1);
    for (let j = 1; j <= n; j += 1) {
      if (chA === b.charCodeAt(j - 1)) {
        curr[j] = prev[j - 1] + 1;
      } else {
        curr[j] = prev[j] >= curr[j - 1] ? prev[j] : curr[j - 1];
      }
    }
    const tmp = prev;
    prev = curr;
    curr = tmp;
    curr.fill(0);
  }

  return (2 * prev[n]) / (m + n);
}

/**
 * Hybrid Japanese sentence similarity ensemble:
 * 40% Normalized Levenshtein + 30% Order-preserving LCS + 30% Dice bigrams.
 */
function hybridJaSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  return (
    levenshteinSimilarity(a, b) * 0.4 +
    lcsSimilarity(a, b) * 0.3 +
    diceSimilarity(a, b) * 0.3
  );
}

function tokenMatchesAnswer(
  token: string,
  userChannels: {
    norm: string;
    loose: string;
    hira: string;
    kanaVariants: string[];
    register: string;
  },
  sortedEntries: [string, string[]][],
  kanjiToKana: Map<string, Set<string>>,
): boolean {
  const normToken = normalizeJaForCompare(token);
  if (!normToken) return true;
  if (userChannels.norm.includes(normToken)) return true;

  const looseToken = normalizeJaLoose(token);
  if (looseToken && userChannels.loose.includes(looseToken)) return true;

  const hiraToken = katakanaToHiragana(normToken);
  if (hiraToken && userChannels.hira.includes(hiraToken)) return true;

  // Check all Kanji -> Kana multi-reading projections of the token against
  // both raw user answer and Kana-canonical user projections
  const tokenVariants = expandToKanaVariants(normToken, sortedEntries, 12);
  for (const tv of tokenVariants) {
    const hiraTv = katakanaToHiragana(tv);
    if (userChannels.norm.includes(tv) || userChannels.hira.includes(hiraTv)) {
      return true;
    }
    for (const uv of userChannels.kanaVariants) {
      if (uv.includes(hiraTv)) return true;
    }
  }

  // Direct reading lookup for full-token Kanji entries
  const directReadings = kanjiToKana.get(normToken);
  if (directReadings) {
    for (const r of directReadings) {
      const hiraR = katakanaToHiragana(r);
      if (userChannels.norm.includes(r) || userChannels.hira.includes(hiraR)) {
        return true;
      }
    }
  }

  // Polite/plain stem match (e.g. 勉強しました <-> 勉強した, 食べません <-> 食べない)
  for (const tv of tokenVariants) {
    const regToken = normalizePolitePlainRegister(tv);
    if (regToken.length >= 2 && userChannels.register.includes(regToken)) {
      return true;
    }
  }

  return false;
}

/**
 * Semantic polarity & tense consistency guard:
 * Prevents false high similarity scores when user accidentally flips negation
 * (e.g. たべます vs たべません) or tense (past ました/た vs non-past ます/る).
 */
function detectPolarityOrTenseConflict(
  userHira: string,
  sampleHiras: string[],
): 'POLARITY' | 'TENSE' | null {
  if (!userHira || sampleHiras.length === 0) return null;
  const negPattern =
    /(ません|ませんでした|なかった|ではない|じゃない|じゃありません|ではありません|わけにはいかない|わけがない|ざるを得ない|ざるをえない|かねない|かねません|ずに|(?<!ま|し|少|あ|う)ない(?:です|か|よ|ね|けど|のに|ので|から|と|$)|まい$)/;
  const pastPattern =
    /(ました|ませんでした|だった|でした|なかった|かった|てしまった|いた$|んだ$|った$|した$)/;

  const userIsNeg = negPattern.test(userHira);
  const allSamplesNeg = sampleHiras.every((s) => negPattern.test(s));
  const noSampleNeg = sampleHiras.every((s) => !negPattern.test(s));
  if ((userIsNeg && noSampleNeg) || (!userIsNeg && allSamplesNeg)) {
    return 'POLARITY';
  }

  const userIsPast = pastPattern.test(userHira);
  const allSamplesPast = sampleHiras.every((s) => pastPattern.test(s));
  const noSamplePast = sampleHiras.every((s) => !pastPattern.test(s));
  if (userIsPast !== allSamplesPast && (allSamplesPast || noSamplePast)) {
    // Only flag tense mismatch if user clearly chose the opposite tense across whole clause
    if ((userIsPast && noSamplePast) || (!userIsPast && allSamplesPast)) {
      return 'TENSE';
    }
  }
  return null;
}

export function gradeTranslationLayer1(params: {
  userAnswer: string;
  sampleAnswers: TranslationSampleAnswer[];
  keyTokens: string[];
}): Layer1GradeResult {
  const normUser = normalizeJaForCompare(params.userAnswer);
  const looseUser = normalizeJaLoose(params.userAnswer);
  const rubies = params.sampleAnswers.map((s) => s.ruby);
  const kanjiToKana = buildKanjiToKanaReadings(rubies);

  if (!normUser) {
    return {
      matchScore: 0,
      passed: false,
      status: 'NEEDS_WORK',
      normalizedUserAnswer: normUser,
      matchedTokens: [],
      missingHints: params.keyTokens,
      matchedSampleIndex: 0,
    };
  }

  const sortedEntries: [string, string[]][] = Array.from(kanjiToKana.entries())
    .sort((a, b) => b[0].length - a[0].length)
    .map(([k, set]) => [k, Array.from(set)]);

  const hiraUser = katakanaToHiragana(normUser);
  const userKanaVariants = expandToKanaVariants(
    normUser,
    sortedEntries,
    12,
  ).map((v) => katakanaToHiragana(v));
  const userRegisterVariants = Array.from(
    new Set(userKanaVariants.map((v) => normalizePolitePlainRegister(v))),
  );

  let exactSampleIdx = -1;
  let bestSimilarity = 0;
  let bestSampleIndex = 0;
  let bestSampleRefLength = Math.max(1, normUser.length);

  params.sampleAnswers.forEach((sa, idx) => {
    const normJa = normalizeJaForCompare(sa.ja);
    const hiraJa = katakanaToHiragana(normJa);
    const normKana = sa.ruby
      ? normalizeJaForCompare(toPureKanaFromRuby(sa.ruby))
      : '';
    const hiraKana = normKana ? katakanaToHiragana(normKana) : '';

    // Exact match across Kanji, pure-Kana, Katakana/Hiragana-folded, or mixed
    // Kanji+Kana projection matching the sample's full Kana reading
    if (
      normUser === normJa ||
      hiraUser === hiraJa ||
      (normKana && normUser === normKana) ||
      (hiraKana &&
        (hiraUser === hiraKana || userKanaVariants.includes(hiraKana)))
    ) {
      exactSampleIdx = idx;
    }

    let maxSimForSample = Math.max(
      hybridJaSimilarity(normUser, normJa),
      hybridJaSimilarity(hiraUser, hiraJa),
    );

    if (hiraKana) {
      for (const uk of userKanaVariants) {
        const simKana = hybridJaSimilarity(uk, hiraKana);
        if (simKana > maxSimForSample) {
          maxSimForSample = simKana;
        }
      }
    }

    // Secondary polite/plain register equivalence channel (capped at 0.96 so
    // exact register still ranks higher than casual/polite substitutions)
    const sampleRegTarget = normalizePolitePlainRegister(hiraKana || hiraJa);
    if (sampleRegTarget) {
      for (const ur of userRegisterVariants) {
        const simReg = Math.min(0.96, hybridJaSimilarity(ur, sampleRegTarget));
        if (simReg > maxSimForSample) {
          maxSimForSample = simReg;
        }
      }
    }

    if (maxSimForSample > bestSimilarity) {
      bestSimilarity = maxSimForSample;
      bestSampleIndex = idx;
      bestSampleRefLength = Math.max(1, (hiraKana || hiraJa).length);
    }
  });

  const userChannels = {
    norm: normUser,
    loose: looseUser,
    hira: hiraUser,
    kanaVariants: userKanaVariants,
    register: userRegisterVariants[0] ?? normalizePolitePlainRegister(hiraUser),
  };

  const matchedTokens: string[] = [];
  const missingHints: string[] = [];
  for (const token of params.keyTokens) {
    if (tokenMatchesAnswer(token, userChannels, sortedEntries, kanjiToKana)) {
      matchedTokens.push(token);
    } else {
      missingHints.push(token);
    }
  }

  if (exactSampleIdx >= 0) {
    return {
      matchScore: 100,
      passed: true,
      status: 'EXACT',
      normalizedUserAnswer: normUser,
      matchedTokens: params.keyTokens,
      missingHints: [],
      matchedSampleIndex: exactSampleIdx,
    };
  }

  // Weight longer/content key tokens slightly higher than single-char particles
  let tokenRatio: number;
  if (params.keyTokens.length > 0) {
    let earnedWeight = 0;
    let totalWeight = 0;
    for (const token of params.keyTokens) {
      const len = normalizeJaForCompare(token).length;
      const w = len >= 3 ? 1.3 : len === 2 ? 1.1 : 0.85;
      totalWeight += w;
      if (matchedTokens.includes(token)) {
        earnedWeight += w;
      }
    }
    tokenRatio = totalWeight > 0 ? earnedWeight / totalWeight : bestSimilarity;
  } else {
    tokenRatio = bestSimilarity;
  }

  let rawScore = tokenRatio * 56 + bestSimilarity * 44;

  // Anti-stuffing guard: penalize excessively verbose answers that dump
  // unrelated text around key tokens without matching sentence structure.
  const canonicalUserLen = (userKanaVariants[0] ?? normUser).length;
  const isStuffed =
    canonicalUserLen > bestSampleRefLength * 1.9 &&
    canonicalUserLen - bestSampleRefLength >= 10;
  if (isStuffed) {
    const penalty = Math.max(
      0.58,
      (bestSampleRefLength * 1.55) / canonicalUserLen,
    );
    rawScore *= penalty;
  }

  let matchScore = Math.round(rawScore);

  // Bảo vệ chất lượng nếu người học dùng câu đúng ngữ pháp & đủ toàn bộ
  // keyTokens mà không phải câu nhồi nhét rác hoặc đảo trật tự hoàn toàn
  if (
    tokenRatio >= 0.999 &&
    !isStuffed &&
    bestSimilarity >= 0.55 &&
    normUser.length >= 4
  ) {
    matchScore = Math.max(matchScore, 78);
  }
  matchScore = Math.max(0, Math.min(98, matchScore));

  const sampleHirasForPolarity = params.sampleAnswers.map((sa) =>
    katakanaToHiragana(
      normalizeJaForCompare(sa.ruby ? toPureKanaFromRuby(sa.ruby) : sa.ja),
    ),
  );
  const semanticConflict = detectPolarityOrTenseConflict(
    userKanaVariants[0] ?? hiraUser,
    sampleHirasForPolarity,
  );
  if (semanticConflict === 'POLARITY') {
    matchScore = Math.min(matchScore, 54);
    if (!missingHints.includes('Thể Khẳng định / Phủ định')) {
      missingHints.unshift('Thể Khẳng định / Phủ định');
    }
  } else if (semanticConflict === 'TENSE') {
    matchScore = Math.min(matchScore, 64);
    if (!missingHints.includes('Thì Quá khứ / Hiện tại')) {
      missingHints.unshift('Thì Quá khứ / Hiện tại');
    }
  }

  let status: TranslationGradeStatus = 'NEEDS_WORK';
  if (matchScore >= 90) status = 'EXACT';
  else if (matchScore >= 70) status = 'GOOD';
  else if (matchScore >= 45) status = 'PARTIAL';

  return {
    matchScore,
    passed: matchScore >= 70,
    status,
    normalizedUserAnswer: normUser,
    matchedTokens,
    missingHints,
    matchedSampleIndex: bestSampleIndex,
  };
}
