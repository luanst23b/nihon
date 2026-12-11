export type TranslationGradeStatus =
  | 'EXACT'
  | 'GOOD'
  | 'PARTIAL'
  | 'NEEDS_WORK';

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

const RUBY_RUN_RE =
  /(?:[\u4E00-\u9FAF\u3400-\u4DBF々〆ヶヵ0-9０-９]+\[[^\]\n]+\])+/g;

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
 * Trích xuất bản đồ chữ Kanji -> cách đọc Kana từ danh sách câu mẫu ruby
 * (bao gồm cả cụm nhiều Kanji ghép liền nhau như 毎[まい]朝[あさ] -> まいあさ)
 * để chấp nhận học viên gõ thuần Hiragana vẫn khớp được keyTokens.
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

    // 1. Từng token riêng: 図書館[としょかん] -> 図書館 => としょかん
    let match: RegExpExecArray | null;
    RUBY_SINGLE_RE.lastIndex = 0;
    while ((match = RUBY_SINGLE_RE.exec(ruby)) !== null) {
      addPair(match[1], match[2]);
    }

    // 2. Chuỗi Kanji[kana] liên tiếp: 毎[まい]朝[あさ] -> 毎朝 => まいあさ
    RUBY_RUN_RE.lastIndex = 0;
    let runMatch: RegExpExecArray | null;
    while ((runMatch = RUBY_RUN_RE.exec(ruby)) !== null) {
      const segment = runMatch[0];
      const plainSeg = toPlainJapaneseFromRuby(segment);
      const kanaSeg = toPureKanaFromRuby(segment);
      addPair(plainSeg, kanaSeg);
    }
  }

  return map;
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

function tokenMatchesAnswer(
  token: string,
  normUser: string,
  looseUser: string,
  kanjiToKana: Map<string, Set<string>>,
): boolean {
  const normToken = normalizeJaForCompare(token);
  if (!normToken) return true;
  if (normUser.includes(normToken)) return true;

  const looseToken = normalizeJaLoose(token);
  if (looseToken && looseUser.includes(looseToken)) return true;

  // Thử thay thế từng cụm Kanji xuất hiện trong token bằng bản thuần Kana tương ứng
  const entries = Array.from(kanjiToKana.entries()).sort(
    (a, b) => b[0].length - a[0].length,
  );
  let kanaVariant = normToken;
  let replaced = false;
  for (const [kanji, readings] of entries) {
    if (kanaVariant.includes(kanji)) {
      const firstReading = readings.values().next().value as string | undefined;
      if (firstReading) {
        kanaVariant = kanaVariant.split(kanji).join(firstReading);
        replaced = true;
      }
    }
  }
  if (replaced && kanaVariant && normUser.includes(kanaVariant)) {
    return true;
  }

  // Hỗ trợ kiểm tra trực tiếp reading nếu toàn token là 1 khóa trong bảng đọc
  const directReadings = kanjiToKana.get(normToken);
  if (directReadings) {
    for (const r of directReadings) {
      if (normUser.includes(r)) return true;
    }
  }

  return false;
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

  // Kiểm tra khớp chính xác (cả bản Kanji lẫn bản tách thuần Hiragana từ ruby)
  let exactSampleIdx = -1;
  let bestSimilarity = 0;
  let bestSampleIndex = 0;

  params.sampleAnswers.forEach((sa, idx) => {
    const normJa = normalizeJaForCompare(sa.ja);
    const normKana = sa.ruby
      ? normalizeJaForCompare(toPureKanaFromRuby(sa.ruby))
      : '';

    if (normUser === normJa || (normKana && normUser === normKana)) {
      exactSampleIdx = idx;
    }

    const simJa = diceSimilarity(normUser, normJa);
    const simKana = normKana ? diceSimilarity(normUser, normKana) : 0;
    const maxSimForSample = Math.max(simJa, simKana);
    if (maxSimForSample > bestSimilarity) {
      bestSimilarity = maxSimForSample;
      bestSampleIndex = idx;
    }
  });

  const matchedTokens: string[] = [];
  const missingHints: string[] = [];
  for (const token of params.keyTokens) {
    if (tokenMatchesAnswer(token, normUser, looseUser, kanjiToKana)) {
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

  const tokenRatio =
    params.keyTokens.length > 0
      ? matchedTokens.length / params.keyTokens.length
      : bestSimilarity;

  let matchScore = Math.round(tokenRatio * 62 + bestSimilarity * 38);

  // Bảo vệ chất lượng nếu người học dùng câu đúng ngữ pháp & đủ toàn bộ keyTokens
  if (tokenRatio === 1 && normUser.length >= 4) {
    matchScore = Math.max(matchScore, 78);
  }
  matchScore = Math.max(0, Math.min(98, matchScore));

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

