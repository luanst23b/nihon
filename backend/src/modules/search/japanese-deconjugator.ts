import { isRomaji, toHiragana, toKatakana, toRomaji } from 'wanakana';

export interface DeconjugationResult {
  cleanedQuery: string;
  hiraganaCandidate: string;
  katakanaCandidate: string;
  terms: string[];
  rootGuesses: string[];
  detectedFormLabelVi: string | null;
}

const MASU_ROW_TO_U: Record<string, string> = {
  い: 'う',
  き: 'く',
  ぎ: 'ぐ',
  し: 'す',
  ち: 'つ',
  に: 'ぬ',
  び: 'ぶ',
  み: 'む',
  り: 'る',
};

const A_ROW_TO_U: Record<string, string> = {
  わ: 'う',
  か: 'く',
  が: 'ぐ',
  さ: 'す',
  た: 'つ',
  な: 'ぬ',
  ば: 'ぶ',
  ま: 'む',
  ら: 'る',
};

const E_ROW_TO_U: Record<string, string> = {
  え: 'う',
  け: 'く',
  げ: 'ぐ',
  せ: 'す',
  て: 'つ',
  ね: 'ぬ',
  べ: 'ぶ',
  め: 'む',
  れ: 'る',
};

const O_ROW_TO_U: Record<string, string> = {
  お: 'う',
  こ: 'く',
  ご: 'ぐ',
  そ: 'す',
  と: 'つ',
  の: 'ぬ',
  ぼ: 'ぶ',
  も: 'む',
  ろ: 'る',
};

function hasKanji(text: string): boolean {
  return /[\u4e00-\u9faf\u3400-\u4dbf]/.test(text);
}

function normalizeJapaneseInput(raw: string): string {
  return raw
    .trim()
    .replace(/^[〜～~\s・]+|[〜～~\s。．!！?？]+$/g, '')
    .trim()
    .slice(0, 100);
}

function addCandidate(set: Set<string>, val: string) {
  const clean = val.trim();
  if (!clean || clean.length > 64) return;
  // Tránh đưa chuỗi 1 ký tự hiragana thuần từ tách hậu tố để khỏi nhiễu query DB
  if (clean.length === 1 && !hasKanji(clean)) return;
  set.add(clean);
}

function collectRootsFromForm(
  surface: string,
  roots: Set<string>,
  labels: string[],
) {
  if (!surface || surface.length < 2) return;

  // Bất quy tắc cốt lõi
  const irregularExact: Record<string, { roots: string[]; label: string }> = {
    来て: { roots: ['来る', 'くる'], label: 'Thể て (Te-form) của 来る' },
    きて: { roots: ['くる', '来る'], label: 'Thể て (Te-form) của 来る' },
    来た: { roots: ['来る', 'くる'], label: 'Thể quá khứ (Ta-form) của 来る' },
    きた: { roots: ['くる', '来る'], label: 'Thể quá khứ (Ta-form) của 来る' },
    来ない: {
      roots: ['来る', 'くる'],
      label: 'Thể phủ định (Nai-form) của 来る',
    },
    こない: {
      roots: ['くる', '来る'],
      label: 'Thể phủ định (Nai-form) của 来る',
    },
    来ます: { roots: ['来る', 'くる'], label: 'Thể lịch sự ます của 来る' },
    きます: { roots: ['くる', '来る'], label: 'Thể lịch sự ます của 来る' },
    して: { roots: ['する'], label: 'Thể て (Te-form) của する' },
    した: { roots: ['する'], label: 'Thể quá khứ (Ta-form) của する' },
    しない: { roots: ['する'], label: 'Thể phủ định (Nai-form) của する' },
    します: { roots: ['する'], label: 'Thể lịch sự ます của する' },
    行って: {
      roots: ['行く', 'いく', '行う'],
      label: 'Thể て bất quy tắc của 行く',
    },
    いって: {
      roots: ['いく', '行く', 'いう', '言う'],
      label: 'Thể て của 行く / 言う',
    },
    行った: {
      roots: ['行く', 'いく', '行う'],
      label: 'Thể た bất quy tắc của 行く',
    },
    いった: {
      roots: ['いく', '行く', 'いう', '言う'],
      label: 'Thể た của 行く / 言う',
    },
    よかった: {
      roots: ['いい', 'よい', '良い'],
      label: 'Quá khứ tính từ bất quy tắc いい/良い',
    },
    良かった: {
      roots: ['良い', 'いい', 'よい'],
      label: 'Quá khứ tính từ bất quy tắc 良い',
    },
    よくない: {
      roots: ['いい', 'よい', '良い'],
      label: 'Phủ định tính từ いい/良い',
    },
    良くない: {
      roots: ['良い', 'いい', 'よい'],
      label: 'Phủ định tính từ 良い',
    },
  };
  if (irregularExact[surface]) {
    labels.push(irregularExact[surface].label);
    irregularExact[surface].roots.forEach((r) => addCandidate(roots, r));
  }

  // 1. Đuôi ます / ました / ません / ましょう / ませんでした
  const masuSuffixes: { suffix: string; label: string }[] = [
    {
      suffix: 'ませんでした',
      label: 'Thể lịch sự quá khứ phủ định (〜ませんでした)',
    },
    { suffix: 'ましょう', label: 'Thể rủ rê lịch sự (〜ましょう)' },
    { suffix: 'ました', label: 'Thể lịch sự quá khứ (〜ました)' },
    { suffix: 'ません', label: 'Thể lịch sự phủ định (〜ません)' },
    { suffix: 'ます', label: 'Thể lịch sự (〜ます)' },
  ];
  for (const { suffix, label } of masuSuffixes) {
    if (surface.endsWith(suffix) && surface.length > suffix.length) {
      labels.push(label);
      const stem = surface.slice(0, -suffix.length);
      const last = stem.slice(-1);
      if (MASU_ROW_TO_U[last]) {
        addCandidate(roots, stem.slice(0, -1) + MASU_ROW_TO_U[last]);
      }
      addCandidate(roots, stem + 'る');
      addCandidate(roots, stem + 'する');
      addCandidate(roots, stem);
      break;
    }
  }

  // 2. Thể tiếp diễn / hợp thành て + ...
  const teCompoundSuffixes = [
    'ていました',
    'ています',
    'ていた',
    'ている',
    'てる',
    'てみた',
    'てみる',
    'ておいた',
    'ておく',
    'てしまった',
    'てしまう',
    'でいます',
    'でいた',
    'でいる',
    'でる',
  ];
  for (const suffix of teCompoundSuffixes) {
    if (surface.endsWith(suffix) && surface.length > suffix.length) {
      labels.push(`Thể tiếp diễn / bổ trợ (${suffix})`);
      const stem = surface.slice(0, -suffix.length);
      const teBack = suffix.startsWith('で') ? `${stem}で` : `${stem}て`;
      collectRootsFromForm(teBack, roots, labels);
      return;
    }
  }

  // 3. Thể て / た / たら / たり
  const teRules: { suffixes: string[]; label: string; endings: string[] }[] = [
    {
      suffixes: ['ったら', 'ったり', 'って', 'った'],
      label: 'Thể て / た (biến âm っ — Nhóm I)',
      endings: ['う', 'つ', 'る', 'く'],
    },
    {
      suffixes: ['んだら', 'んだり', 'んで', 'んだ'],
      label: 'Thể て / た (âm mũi ん — Nhóm I)',
      endings: ['む', 'ぶ', 'ぬ'],
    },
    {
      suffixes: ['いたら', 'いたり', 'いて', 'いた'],
      label: 'Thể て / た (âm i — Nhóm I)',
      endings: ['く', 'いる'],
    },
    {
      suffixes: ['いだら', 'いだり', 'いで', 'いだ'],
      label: 'Thể て / た (đục âm — Nhóm I)',
      endings: ['ぐ'],
    },
    {
      suffixes: ['したら', 'したり', 'して', 'した'],
      label: 'Thể て / た (đuôi す hoặc する)',
      endings: ['す', 'する', ''],
    },
    {
      suffixes: ['たら', 'たり', 'て', 'た'],
      label: 'Thể て / た (Nhóm II hoặc gốc động từ)',
      endings: ['る', ''],
    },
  ];
  for (const rule of teRules) {
    const matched = rule.suffixes.find(
      (s) => surface.endsWith(s) && surface.length > s.length,
    );
    if (matched) {
      labels.push(rule.label);
      const stem = surface.slice(0, -matched.length);
      for (const end of rule.endings) {
        addCandidate(roots, stem + end);
      }
      if (hasKanji(stem)) addCandidate(roots, stem);
      break;
    }
  }

  // 4. Tính từ đuôi い biến đổi
  const iAdjSuffixes: { suffix: string; label: string }[] = [
    { suffix: 'くなかった', label: 'Tính từ đuôi い quá khứ phủ định' },
    { suffix: 'くない', label: 'Tính từ đuôi い phủ định (〜くない)' },
    { suffix: 'かったら', label: 'Tính từ đuôi い điều kiện (〜かったら)' },
    { suffix: 'かった', label: 'Tính từ đuôi い quá khứ (〜かった)' },
    { suffix: 'くて', label: 'Tính từ đuôi い nối vế (〜くて)' },
  ];
  for (const { suffix, label } of iAdjSuffixes) {
    if (surface.endsWith(suffix) && surface.length > suffix.length) {
      labels.push(label);
      const stem = surface.slice(0, -suffix.length);
      addCandidate(roots, stem + 'い');
      break;
    }
  }

  // 5. Tính từ đuôi な / Danh từ biến đổi
  const naSuffixes = [
    'じゃありません',
    'ではありません',
    'じゃない',
    'ではない',
    'だった',
    'でした',
  ];
  for (const suffix of naSuffixes) {
    if (surface.endsWith(suffix) && surface.length > suffix.length) {
      labels.push(`Thể chia danh từ / tính từ な (${suffix})`);
      const stem = surface.slice(0, -suffix.length);
      addCandidate(roots, stem);
      break;
    }
  }

  // 6. Phủ định ない / なかった / なければ / ずに
  const naiSuffixes: { suffix: string; label: string }[] = [
    { suffix: 'なかった', label: 'Thể quá khứ phủ định (〜なかった)' },
    { suffix: 'なければ', label: 'Thể điều kiện bắt buộc (〜なければ)' },
    { suffix: 'なくて', label: 'Thể phủ định nối vế (〜なくて)' },
    { suffix: 'ない', label: 'Thể phủ định ngắn (Nai-form)' },
  ];
  for (const { suffix, label } of naiSuffixes) {
    if (
      surface.endsWith(suffix) &&
      surface.length > suffix.length &&
      !surface.endsWith('くない') &&
      !surface.endsWith('くなかった')
    ) {
      labels.push(label);
      const stem = surface.slice(0, -suffix.length);
      const last = stem.slice(-1);
      if (A_ROW_TO_U[last]) {
        addCandidate(roots, stem.slice(0, -1) + A_ROW_TO_U[last]);
      }
      addCandidate(roots, stem + 'る');
      addCandidate(roots, stem);
      break;
    }
  }

  // 7. Bị động / Khả năng / Sai khiến / Ý chí / Điều kiện / Mong muốn
  const extendedSuffixes: {
    suffix: string;
    label: string;
    mapRow?: Record<string, string>;
  }[] = [
    { suffix: 'させられる', label: 'Thể sai khiến bị động (〜させられる)' },
    { suffix: 'させる', label: 'Thể sai khiến (〜させる)' },
    { suffix: 'られる', label: 'Thể bị động / khả năng (〜られる)' },
    {
      suffix: 'れる',
      label: 'Thể bị động / khả năng (〜れる)',
      mapRow: A_ROW_TO_U,
    },
    { suffix: 'せる', label: 'Thể sai khiến (〜せる)', mapRow: A_ROW_TO_U },
    { suffix: 'たかった', label: 'Thể mong muốn quá khứ (〜たかった)' },
    { suffix: 'たくない', label: 'Thể mong muốn phủ định (〜たくない)' },
    { suffix: 'たい', label: 'Thể mong muốn (〜たい)', mapRow: MASU_ROW_TO_U },
    { suffix: 'よう', label: 'Thể ý chí (〜よう — Nhóm II)' },
    { suffix: 'れば', label: 'Thể điều kiện (〜れば)' },
    { suffix: 'ば', label: 'Thể điều kiện (〜ば)', mapRow: E_ROW_TO_U },
  ];
  for (const rule of extendedSuffixes) {
    if (surface.endsWith(rule.suffix) && surface.length > rule.suffix.length) {
      labels.push(rule.label);
      const stem = surface.slice(0, -rule.suffix.length);
      if (rule.mapRow) {
        const last = stem.slice(-1);
        if (rule.mapRow[last]) {
          addCandidate(roots, stem.slice(0, -1) + rule.mapRow[last]);
        }
      }
      addCandidate(roots, stem + 'る');
      if (hasKanji(stem)) addCandidate(roots, stem);
      break;
    }
  }

  // 8. Thể ý chí nhóm I (-おう: 飲もう, 行こう)
  if (surface.endsWith('う') && surface.length >= 2) {
    const pre = surface.slice(-2, -1);
    if (O_ROW_TO_U[pre]) {
      const stemBeforePre = surface.slice(0, -2);
      addCandidate(roots, stemBeforePre + O_ROW_TO_U[pre]);
    }
  }
}

export function analyzeJapaneseQuery(rawQuery: string): DeconjugationResult {
  const cleaned = normalizeJapaneseInput(rawQuery);
  if (!cleaned) {
    return {
      cleanedQuery: '',
      hiraganaCandidate: '',
      katakanaCandidate: '',
      terms: [],
      rootGuesses: [],
      detectedFormLabelVi: null,
    };
  }

  const terms = new Set<string>();
  const roots = new Set<string>();
  const labels: string[] = [];

  terms.add(rawQuery.trim());
  terms.add(cleaned);

  const romajiInput = isRomaji(cleaned);
  const hira = romajiInput
    ? toHiragana(cleaned)
    : toHiragana(cleaned, { passRomaji: true });
  const kata = romajiInput ? toKatakana(cleaned) : cleaned;

  if (hira && hira !== cleaned) terms.add(hira);
  if (kata && kata !== cleaned && romajiInput) terms.add(kata);

  // Chạy phân tích chia thể trên cả bản gốc lẫn bản hiragana
  collectRootsFromForm(cleaned, roots, labels);
  if (hira && hira !== cleaned) {
    collectRootsFromForm(hira, roots, labels);
  }

  // Tạo bản hiragana cho mọi root kanji/mixed vừa đoán được (VD: 食べる -> たべる)
  const rootList = Array.from(roots);
  for (const r of rootList) {
    addCandidate(terms, r);
    const rHira = toHiragana(r, { passRomaji: true });
    if (rHira && rHira !== r) addCandidate(terms, rHira);
  }

  return {
    cleanedQuery: cleaned,
    hiraganaCandidate: hira,
    katakanaCandidate: kata,
    terms: Array.from(terms).slice(0, 14),
    rootGuesses: rootList.slice(0, 8),
    detectedFormLabelVi: labels[0] ?? null,
  };
}

export function safeToRomaji(input: string): string {
  try {
    return toRomaji(input);
  } catch {
    return input;
  }
}
