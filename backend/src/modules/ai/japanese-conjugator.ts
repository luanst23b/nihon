export interface ConjugationResult {
  input: string;
  group: 'Nhóm 1 (五段)' | 'Nhóm 2 (一段)' | 'Nhóm 3 (Bất quy tắc)';
  masu: string;
  dictionary: string;
  te: string;
  nai: string;
  ta: string;
  potential: string;
  volitional: string;
  conditionalBa: string;
  passive: string;
  causative: string;
}

const I_TO_U: Record<string, string> = {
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

const I_TO_A: Record<string, string> = {
  い: 'わ',
  き: 'か',
  ぎ: 'が',
  し: 'さ',
  ち: 'た',
  に: 'な',
  び: 'ば',
  み: 'ま',
  り: 'ら',
};

const I_TO_E: Record<string, string> = {
  い: 'え',
  き: 'け',
  ぎ: 'げ',
  し: 'せ',
  ち: 'て',
  に: 'ね',
  び: 'べ',
  み: 'め',
  り: 'れ',
};

const I_TO_O: Record<string, string> = {
  い: 'お',
  き: 'こ',
  ぎ: 'ご',
  し: 'そ',
  ち: 'と',
  に: 'の',
  び: 'ぼ',
  み: 'も',
  り: 'ろ',
};

const E_ROW = new Set([
  'え',
  'け',
  'げ',
  'せ',
  'ぜ',
  'て',
  'で',
  'ね',
  'へ',
  'べ',
  'ぺ',
  'め',
  'れ',
  'べ',
  'ね',
  '見',
  '寝',
  '出',
  '着',
  '似',
]);

// Group 2 stems that must match exact stem (1-kana stems like い/み/き/に so 書きます・行きます・買います・飲みます stay Group 1!)
const GROUP_2_EXACT_STEMS = new Set([
  '見',
  'み',
  '着',
  'き',
  'い',
  '似',
  'に',
  '寝',
  'ね',
  '出',
  'で',
]);

// Multi-character Group 2 -i stems safe to match with endsWith
const GROUP_2_SUFFIX_STEMS = new Set([
  '起き',
  'おき',
  '降り',
  'おり',
  '借り',
  'かり',
  '浴び',
  'あび',
  '出来',
  'でき',
  '過ぎ',
  'すぎ',
  '足り',
  'たり',
  '信じ',
  'しんじ',
  '閉じ',
  'とじ',
  '感じ',
  'かんじ',
  '落ち',
  'おち',
  '伸び',
  'のび',
]);

const U_TO_I: Record<string, string> = {
  う: 'い',
  く: 'き',
  ぐ: 'ぎ',
  す: 'し',
  つ: 'ち',
  ぬ: 'に',
  ぶ: 'び',
  む: 'み',
  る: 'り',
};

const GROUP_2_DICT_I = new Set([
  '見る',
  'みる',
  '起きる',
  'おきる',
  '降りる',
  'おりる',
  '借りる',
  'かりる',
  '浴びる',
  'あびる',
  '着る',
  'きる',
  'いる',
  '居る',
  'できる',
  '出来る',
  '過ぎる',
  'すぎる',
  '足りる',
  'たりる',
  '信じる',
  '閉じる',
  '感じる',
  '落ちる',
]);

export function conjugateJapaneseVerb(
  rawWord: string,
): ConjugationResult | null {
  const word = rawWord.trim();
  if (!word) return null;

  // Group 3: する / します & 来る / 来ます
  if (
    word === 'します' ||
    word === 'する' ||
    word.endsWith('します') ||
    word.endsWith('する')
  ) {
    const isCompound = word.length > (word.endsWith('します') ? 3 : 2);
    const stem = word.endsWith('します')
      ? word.slice(0, -3)
      : word.slice(0, -2);
    // Avoid misclassifying Group 1 -shimasu like 話します / 貸します / 出します / 消します / 押します
    const singleCharBefore = stem.slice(-1);
    const knownGroup1Shi = [
      '話',
      'はな',
      '貸',
      'か',
      '出',
      'だ',
      '消',
      'け',
      '押',
      'お',
      '返',
      'かえ',
      '直',
      'なお',
      '探',
      'さが',
      '渡',
      'わた',
      '壊',
      'こわ',
    ];
    if (
      !isCompound ||
      (!['は', 'か', 'だ', 'け', 'お'].includes(singleCharBefore) &&
        !knownGroup1Shi.some((g) => stem.endsWith(g)) &&
        stem.length >= 2)
    ) {
      return {
        input: word,
        group: 'Nhóm 3 (Bất quy tắc)',
        masu: `${stem}します`,
        dictionary: `${stem}する`,
        te: `${stem}して`,
        nai: `${stem}しない`,
        ta: `${stem}した`,
        potential: `${stem}できる`,
        volitional: `${stem}しよう`,
        conditionalBa: `${stem}すれば`,
        passive: `${stem}される`,
        causative: `${stem}させる`,
      };
    }
  }

  if (
    word === '来ます' ||
    word === 'きます' ||
    word === '来る' ||
    word === 'くる'
  ) {
    const usesKanji = word.startsWith('来');
    const k = usesKanji ? '来' : 'き';
    return {
      input: word,
      group: 'Nhóm 3 (Bất quy tắc)',
      masu: `${k}ます`,
      dictionary: usesKanji ? '来る (くる)' : 'くる',
      te: usesKanji ? '来て (きて)' : 'きて',
      nai: usesKanji ? '来ない (こない)' : 'こない',
      ta: usesKanji ? '来た (きた)' : 'きた',
      potential: usesKanji ? '来られる (こられる)' : 'こられる',
      volitional: usesKanji ? '来よう (こよう)' : 'こよう',
      conditionalBa: usesKanji ? '来れば (くれば)' : 'くれば',
      passive: usesKanji ? '来られる (こられる)' : 'こられる',
      causative: usesKanji ? '来させる (こさせる)' : 'こさせる',
    };
  }

  // Handle ます form input
  let masuStem = '';
  let isGroup2 = false;

  if (word.endsWith('ます')) {
    masuStem = word.slice(0, -2);
    if (!masuStem) return null;
    const lastChar = masuStem.slice(-1);
    if (
      E_ROW.has(lastChar) ||
      GROUP_2_EXACT_STEMS.has(masuStem) ||
      Array.from(GROUP_2_SUFFIX_STEMS).some((ex) => masuStem.endsWith(ex))
    ) {
      // Special check: 帰ります (かえります), 切ります (きります), 入ります (はいります), 知ります (しります) are Group 1!
      const group1Exceptions = [
        '帰り',
        'かえり',
        '切り',
        'きり',
        '入り',
        'はいり',
        '知り',
        'しり',
        '走り',
        'はしり',
      ];
      isGroup2 = !group1Exceptions.some((g1) => masuStem.endsWith(g1));
    }
  } else if (word.length >= 2) {
    // Try dictionary form
    const last = word.slice(-1);
    if (last === 'る') {
      const pre = word.slice(-2, -1);
      if (E_ROW.has(pre) || GROUP_2_DICT_I.has(word)) {
        masuStem = word.slice(0, -1);
        isGroup2 = true;
      } else {
        masuStem = `${word.slice(0, -1)}り`;
        isGroup2 = false;
      }
    } else if (U_TO_I[last]) {
      masuStem = `${word.slice(0, -1)}${U_TO_I[last]}`;
      isGroup2 = false;
    } else {
      return null;
    }
  } else {
    return null;
  }

  if (isGroup2) {
    return {
      input: word,
      group: 'Nhóm 2 (一段)',
      masu: `${masuStem}ます`,
      dictionary: `${masuStem}る`,
      te: `${masuStem}て`,
      nai: `${masuStem}ない`,
      ta: `${masuStem}た`,
      potential: `${masuStem}られる`,
      volitional: `${masuStem}よう`,
      conditionalBa: `${masuStem}れば`,
      passive: `${masuStem}られる`,
      causative: `${masuStem}させる`,
    };
  }

  // Group 1
  const lastI = masuStem.slice(-1);
  const prefix = masuStem.slice(0, -1);
  if (!I_TO_U[lastI]) return null;

  // Exception あります -> ない
  const isArimasu =
    masuStem === 'あり' || masuStem === '在り' || masuStem === '有り';
  // Exception 行きます -> 行って / 行った
  const isIkimasu = masuStem === '行き' || masuStem === 'いき';

  let teEnd = '';
  let taEnd = '';
  if (isIkimasu) {
    teEnd = 'って';
    taEnd = 'った';
  } else if (lastI === 'い' || lastI === 'ち' || lastI === 'り') {
    teEnd = 'って';
    taEnd = 'った';
  } else if (lastI === 'み' || lastI === 'び' || lastI === 'に') {
    teEnd = 'んで';
    taEnd = 'んだ';
  } else if (lastI === 'き') {
    teEnd = 'いて';
    taEnd = 'いた';
  } else if (lastI === 'ぎ') {
    teEnd = 'いで';
    taEnd = 'いだ';
  } else if (lastI === 'し') {
    teEnd = 'して';
    taEnd = 'した';
  }

  return {
    input: word,
    group: 'Nhóm 1 (五段)',
    masu: `${masuStem}ます`,
    dictionary: `${prefix}${I_TO_U[lastI]}`,
    te: `${prefix}${teEnd}`,
    nai: isArimasu ? 'ない' : `${prefix}${I_TO_A[lastI]}ない`,
    ta: `${prefix}${taEnd}`,
    potential: `${prefix}${I_TO_E[lastI]}る`,
    volitional: `${prefix}${I_TO_O[lastI]}う`,
    conditionalBa: `${prefix}${I_TO_E[lastI]}ば`,
    passive: `${prefix}${I_TO_A[lastI]}れる`,
    causative: `${prefix}${I_TO_A[lastI]}せる`,
  };
}
