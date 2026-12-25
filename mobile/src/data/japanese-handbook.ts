export interface KanaCell {
  kana: string;
  romaji: string;
  group?: 'seion' | 'dakuten' | 'handakuten' | 'yoon';
}

export interface KanaRow {
  rowLabel: string;
  cells: (KanaCell | null)[];
}

export const HIRAGANA_SEION_ROWS: KanaRow[] = [
  {
    rowLabel: 'A',
    cells: [
      { kana: 'あ', romaji: 'a' },
      { kana: 'い', romaji: 'i' },
      { kana: 'う', romaji: 'u' },
      { kana: 'え', romaji: 'e' },
      { kana: 'お', romaji: 'o' },
    ],
  },
  {
    rowLabel: 'K',
    cells: [
      { kana: 'か', romaji: 'ka' },
      { kana: 'き', romaji: 'ki' },
      { kana: 'く', romaji: 'ku' },
      { kana: 'け', romaji: 'ke' },
      { kana: 'こ', romaji: 'ko' },
    ],
  },
  {
    rowLabel: 'S',
    cells: [
      { kana: 'さ', romaji: 'sa' },
      { kana: 'し', romaji: 'shi' },
      { kana: 'す', romaji: 'su' },
      { kana: 'せ', romaji: 'se' },
      { kana: 'そ', romaji: 'so' },
    ],
  },
  {
    rowLabel: 'T',
    cells: [
      { kana: 'た', romaji: 'ta' },
      { kana: 'ち', romaji: 'chi' },
      { kana: 'つ', romaji: 'tsu' },
      { kana: 'て', romaji: 'te' },
      { kana: 'と', romaji: 'to' },
    ],
  },
  {
    rowLabel: 'N',
    cells: [
      { kana: 'な', romaji: 'na' },
      { kana: 'に', romaji: 'ni' },
      { kana: 'ぬ', romaji: 'nu' },
      { kana: 'ね', romaji: 'ne' },
      { kana: 'の', romaji: 'no' },
    ],
  },
  {
    rowLabel: 'H',
    cells: [
      { kana: 'は', romaji: 'ha' },
      { kana: 'ひ', romaji: 'hi' },
      { kana: 'ふ', romaji: 'fu' },
      { kana: 'へ', romaji: 'he' },
      { kana: 'ほ', romaji: 'ho' },
    ],
  },
  {
    rowLabel: 'M',
    cells: [
      { kana: 'ま', romaji: 'ma' },
      { kana: 'み', romaji: 'mi' },
      { kana: 'む', romaji: 'mu' },
      { kana: 'め', romaji: 'me' },
      { kana: 'も', romaji: 'mo' },
    ],
  },
  {
    rowLabel: 'Y',
    cells: [
      { kana: 'や', romaji: 'ya' },
      null,
      { kana: 'ゆ', romaji: 'yu' },
      null,
      { kana: 'よ', romaji: 'yo' },
    ],
  },
  {
    rowLabel: 'R',
    cells: [
      { kana: 'ら', romaji: 'ra' },
      { kana: 'り', romaji: 'ri' },
      { kana: 'る', romaji: 'ru' },
      { kana: 'れ', romaji: 're' },
      { kana: 'ろ', romaji: 'ro' },
    ],
  },
  {
    rowLabel: 'W/N',
    cells: [
      { kana: 'わ', romaji: 'wa' },
      null,
      null,
      null,
      { kana: 'を', romaji: 'o (wo)' },
    ],
  },
  {
    rowLabel: 'N-end',
    cells: [{ kana: 'ん', romaji: 'n' }, null, null, null, null],
  },
];

export const KATAKANA_SEION_ROWS: KanaRow[] = [
  {
    rowLabel: 'A',
    cells: [
      { kana: 'ア', romaji: 'a' },
      { kana: 'イ', romaji: 'i' },
      { kana: 'ウ', romaji: 'u' },
      { kana: 'エ', romaji: 'e' },
      { kana: 'オ', romaji: 'o' },
    ],
  },
  {
    rowLabel: 'K',
    cells: [
      { kana: 'カ', romaji: 'ka' },
      { kana: 'キ', romaji: 'ki' },
      { kana: 'ク', romaji: 'ku' },
      { kana: 'ケ', romaji: 'ke' },
      { kana: 'コ', romaji: 'ko' },
    ],
  },
  {
    rowLabel: 'S',
    cells: [
      { kana: 'サ', romaji: 'sa' },
      { kana: 'シ', romaji: 'shi' },
      { kana: 'ス', romaji: 'su' },
      { kana: 'セ', romaji: 'se' },
      { kana: 'ソ', romaji: 'so' },
    ],
  },
  {
    rowLabel: 'T',
    cells: [
      { kana: 'タ', romaji: 'ta' },
      { kana: 'チ', romaji: 'chi' },
      { kana: 'ツ', romaji: 'tsu' },
      { kana: 'テ', romaji: 'te' },
      { kana: 'ト', romaji: 'to' },
    ],
  },
  {
    rowLabel: 'N',
    cells: [
      { kana: 'ナ', romaji: 'na' },
      { kana: 'ニ', romaji: 'ni' },
      { kana: 'ヌ', romaji: 'nu' },
      { kana: 'ネ', romaji: 'ne' },
      { kana: 'ノ', romaji: 'no' },
    ],
  },
  {
    rowLabel: 'H',
    cells: [
      { kana: 'ハ', romaji: 'ha' },
      { kana: 'ヒ', romaji: 'hi' },
      { kana: 'フ', romaji: 'fu' },
      { kana: 'ヘ', romaji: 'he' },
      { kana: 'ホ', romaji: 'ho' },
    ],
  },
  {
    rowLabel: 'M',
    cells: [
      { kana: 'マ', romaji: 'ma' },
      { kana: 'ミ', romaji: 'mi' },
      { kana: 'ム', romaji: 'mu' },
      { kana: 'メ', romaji: 'me' },
      { kana: 'モ', romaji: 'mo' },
    ],
  },
  {
    rowLabel: 'Y',
    cells: [
      { kana: 'ヤ', romaji: 'ya' },
      null,
      { kana: 'ユ', romaji: 'yu' },
      null,
      { kana: 'ヨ', romaji: 'yo' },
    ],
  },
  {
    rowLabel: 'R',
    cells: [
      { kana: 'ラ', romaji: 'ra' },
      { kana: 'リ', romaji: 'ri' },
      { kana: 'ル', romaji: 'ru' },
      { kana: 'レ', romaji: 're' },
      { kana: 'ロ', romaji: 'ro' },
    ],
  },
  {
    rowLabel: 'W',
    cells: [
      { kana: 'ワ', romaji: 'wa' },
      null,
      null,
      null,
      { kana: 'ヲ', romaji: 'o (wo)' },
    ],
  },
  {
    rowLabel: 'N-end',
    cells: [{ kana: 'ン', romaji: 'n' }, null, null, null, null],
  },
];

export const HIRAGANA_DAKUTEN_ROWS: KanaRow[] = [
  {
    rowLabel: 'G',
    cells: [
      { kana: 'が', romaji: 'ga' },
      { kana: 'ぎ', romaji: 'gi' },
      { kana: 'ぐ', romaji: 'gu' },
      { kana: 'げ', romaji: 'ge' },
      { kana: 'ご', romaji: 'go' },
    ],
  },
  {
    rowLabel: 'Z',
    cells: [
      { kana: 'ざ', romaji: 'za' },
      { kana: 'じ', romaji: 'ji' },
      { kana: 'ず', romaji: 'zu' },
      { kana: 'ぜ', romaji: 'ze' },
      { kana: 'ぞ', romaji: 'zo' },
    ],
  },
  {
    rowLabel: 'D',
    cells: [
      { kana: 'だ', romaji: 'da' },
      { kana: 'ぢ', romaji: 'ji (di)' },
      { kana: 'づ', romaji: 'zu (du)' },
      { kana: 'で', romaji: 'de' },
      { kana: 'ど', romaji: 'do' },
    ],
  },
  {
    rowLabel: 'B',
    cells: [
      { kana: 'ば', romaji: 'ba' },
      { kana: 'び', romaji: 'bi' },
      { kana: 'ぶ', romaji: 'bu' },
      { kana: 'べ', romaji: 'be' },
      { kana: 'ぼ', romaji: 'bo' },
    ],
  },
  {
    rowLabel: 'P',
    cells: [
      { kana: 'ぱ', romaji: 'pa' },
      { kana: 'ぴ', romaji: 'pi' },
      { kana: 'ぷ', romaji: 'pu' },
      { kana: 'ぺ', romaji: 'pe' },
      { kana: 'ぽ', romaji: 'po' },
    ],
  },
];

export const KATAKANA_DAKUTEN_ROWS: KanaRow[] = [
  {
    rowLabel: 'G',
    cells: [
      { kana: 'ガ', romaji: 'ga' },
      { kana: 'ギ', romaji: 'gi' },
      { kana: 'グ', romaji: 'gu' },
      { kana: 'ゲ', romaji: 'ge' },
      { kana: 'ゴ', romaji: 'go' },
    ],
  },
  {
    rowLabel: 'Z',
    cells: [
      { kana: 'ザ', romaji: 'za' },
      { kana: 'ジ', romaji: 'ji' },
      { kana: 'ズ', romaji: 'zu' },
      { kana: 'ゼ', romaji: 'ze' },
      { kana: 'ゾ', romaji: 'zo' },
    ],
  },
  {
    rowLabel: 'D',
    cells: [
      { kana: 'ダ', romaji: 'da' },
      { kana: 'ヂ', romaji: 'ji (di)' },
      { kana: 'ヅ', romaji: 'zu (du)' },
      { kana: 'デ', romaji: 'de' },
      { kana: 'ド', romaji: 'do' },
    ],
  },
  {
    rowLabel: 'B',
    cells: [
      { kana: 'バ', romaji: 'ba' },
      { kana: 'ビ', romaji: 'bi' },
      { kana: 'ブ', romaji: 'bu' },
      { kana: 'ベ', romaji: 'be' },
      { kana: 'ボ', romaji: 'bo' },
    ],
  },
  {
    rowLabel: 'P',
    cells: [
      { kana: 'パ', romaji: 'pa' },
      { kana: 'ピ', romaji: 'pi' },
      { kana: 'プ', romaji: 'pu' },
      { kana: 'ペ', romaji: 'pe' },
      { kana: 'ポ', romaji: 'po' },
    ],
  },
];

export const HIRAGANA_YOON_ROWS: KanaRow[] = [
  { rowLabel: 'Ky', cells: [{ kana: 'きゃ', romaji: 'kya' }, { kana: 'きゅ', romaji: 'kyu' }, { kana: 'きょ', romaji: 'kyo' }] },
  { rowLabel: 'Sh', cells: [{ kana: 'しゃ', romaji: 'sha' }, { kana: 'しゅ', romaji: 'shu' }, { kana: 'しょ', romaji: 'sho' }] },
  { rowLabel: 'Ch', cells: [{ kana: 'ちゃ', romaji: 'cha' }, { kana: 'ちゅ', romaji: 'chu' }, { kana: 'ちょ', romaji: 'cho' }] },
  { rowLabel: 'Ny', cells: [{ kana: 'にゃ', romaji: 'nya' }, { kana: 'にゅ', romaji: 'nyu' }, { kana: 'にょ', romaji: 'nyo' }] },
  { rowLabel: 'Hy', cells: [{ kana: 'ひゃ', romaji: 'hya' }, { kana: 'ひゅ', romaji: 'hyu' }, { kana: 'ひょ', romaji: 'hyo' }] },
  { rowLabel: 'My', cells: [{ kana: 'みゃ', romaji: 'mya' }, { kana: 'みゅ', romaji: 'myu' }, { kana: 'みょ', romaji: 'myo' }] },
  { rowLabel: 'Ry', cells: [{ kana: 'りゃ', romaji: 'rya' }, { kana: 'りゅ', romaji: 'ryu' }, { kana: 'りょ', romaji: 'ryo' }] },
  { rowLabel: 'Gy', cells: [{ kana: 'ぎゃ', romaji: 'gya' }, { kana: 'ぎゅ', romaji: 'gyu' }, { kana: 'ぎょ', romaji: 'gyo' }] },
  { rowLabel: 'J', cells: [{ kana: 'じゃ', romaji: 'ja' }, { kana: 'じゅ', romaji: 'ju' }, { kana: 'じょ', romaji: 'jo' }] },
  { rowLabel: 'By', cells: [{ kana: 'びゃ', romaji: 'bya' }, { kana: 'びゅ', romaji: 'byu' }, { kana: 'びょ', romaji: 'byo' }] },
  { rowLabel: 'Py', cells: [{ kana: 'ぴゃ', romaji: 'pya' }, { kana: 'ぴゅ', romaji: 'pyu' }, { kana: 'ぴょ', romaji: 'pyo' }] },
];

export const KATAKANA_YOON_ROWS: KanaRow[] = [
  { rowLabel: 'Ky', cells: [{ kana: 'キャ', romaji: 'kya' }, { kana: 'キュ', romaji: 'kyu' }, { kana: 'キョ', romaji: 'kyo' }] },
  { rowLabel: 'Sh', cells: [{ kana: 'シャ', romaji: 'sha' }, { kana: 'シュ', romaji: 'shu' }, { kana: 'ショ', romaji: 'sho' }] },
  { rowLabel: 'Ch', cells: [{ kana: 'チャ', romaji: 'cha' }, { kana: 'チュ', romaji: 'chu' }, { kana: 'チョ', romaji: 'cho' }] },
  { rowLabel: 'Ny', cells: [{ kana: 'ニャ', romaji: 'nya' }, { kana: 'ニュ', romaji: 'nyu' }, { kana: 'ニョ', romaji: 'nyo' }] },
  { rowLabel: 'Hy', cells: [{ kana: 'ヒャ', romaji: 'hya' }, { kana: 'ヒュ', romaji: 'hyu' }, { kana: 'ヒョ', romaji: 'hyo' }] },
  { rowLabel: 'My', cells: [{ kana: 'ミャ', romaji: 'mya' }, { kana: 'ミュ', romaji: 'myu' }, { kana: 'ミョ', romaji: 'myo' }] },
  { rowLabel: 'Ry', cells: [{ kana: 'リャ', romaji: 'rya' }, { kana: 'リュ', romaji: 'ryu' }, { kana: 'リョ', romaji: 'ryo' }] },
  { rowLabel: 'Gy', cells: [{ kana: 'ギャ', romaji: 'gya' }, { kana: 'ギュ', romaji: 'gyu' }, { kana: 'ギョ', romaji: 'gyo' }] },
  { rowLabel: 'J', cells: [{ kana: 'ジャ', romaji: 'ja' }, { kana: 'ジュ', romaji: 'ju' }, { kana: 'ジョ', romaji: 'jo' }] },
  { rowLabel: 'By', cells: [{ kana: 'ビャ', romaji: 'bya' }, { kana: 'ビュ', romaji: 'byu' }, { kana: 'ビョ', romaji: 'byo' }] },
  { rowLabel: 'Py', cells: [{ kana: 'ピャ', romaji: 'pya' }, { kana: 'ピュ', romaji: 'pyu' }, { kana: 'ピョ', romaji: 'pyo' }] },
];

export const KANA_RULES = [
  {
    title: 'Âm ngắt (っ / ッ)',
    desc: 'Gấp đôi phụ âm đứng ngay sau, ngắt nhẹ 1 nhịp.',
    examples: [
      { jp: 'きって', romaji: 'kitte', vi: 'con tem' },
      { jp: 'ざっし', romaji: 'zasshi', vi: 'tạp chí' },
      { jp: 'カップ', romaji: 'kappu', vi: 'cái cốc' },
    ],
  },
  {
    title: 'Trường âm (Kéo dài nguyên âm)',
    desc: 'Hiragana thêm あ/い/う/え/お; Katakana dùng dấu gạch ngang 「ー」.',
    examples: [
      { jp: 'おかあさん', romaji: 'okaasan', vi: 'mẹ' },
      { jp: 'せんせい', romaji: 'sensei', vi: 'giáo viên' },
      { jp: 'コーヒー', romaji: 'koohii', vi: 'cà phê' },
    ],
  },
];

export interface NumberEntry {
  value: string;
  kanji: string;
  reading: string;
  romaji: string;
  irregular?: boolean;
  noteVi?: string;
}

export const BASIC_NUMBERS: NumberEntry[] = [
  { value: '0', kanji: '零', reading: 'れい / ゼロ', romaji: 'rei / zero' },
  { value: '1', kanji: '一', reading: 'いち', romaji: 'ichi' },
  { value: '2', kanji: '二', reading: 'に', romaji: 'ni' },
  { value: '3', kanji: '三', reading: 'さん', romaji: 'san' },
  { value: '4', kanji: '四', reading: 'よん / し', romaji: 'yon / shi', irregular: true, noteVi: 'Đọc よん khi đứng một mình' },
  { value: '5', kanji: '五', reading: 'ご', romaji: 'go' },
  { value: '6', kanji: '六', reading: 'ろく', romaji: 'roku' },
  { value: '7', kanji: '七', reading: 'なな / しち', romaji: 'nana / shichi', irregular: true, noteVi: 'なな phổ biến hơn khi đếm' },
  { value: '8', kanji: '八', reading: 'はち', romaji: 'hachi' },
  { value: '9', kanji: '九', reading: 'きゅう / く', romaji: 'kyuu / ku', irregular: true, noteVi: 'きゅう phổ biến khi đếm số' },
  { value: '10', kanji: '十', reading: 'じゅう', romaji: 'juu' },
  { value: '11', kanji: '十一', reading: 'じゅういち', romaji: 'juuichi' },
  { value: '20', kanji: '二十', reading: 'にじゅう', romaji: 'nijuu' },
  { value: '99', kanji: '九十九', reading: 'きゅうじゅうきゅう', romaji: 'kyuujuukyuu' },
];

export const HUNDRED_THOUSAND_NUMBERS: NumberEntry[] = [
  { value: '100', kanji: '百', reading: 'ひゃく', romaji: 'hyaku' },
  { value: '200', kanji: '二百', reading: 'にひゃく', romaji: 'nihyaku' },
  { value: '300', kanji: '三百', reading: 'さんびゃく', romaji: 'sanbyaku', irregular: true, noteVi: 'Biến âm びゃく' },
  { value: '400', kanji: '四百', reading: 'よんひゃく', romaji: 'yonhyaku' },
  { value: '500', kanji: '五百', reading: 'ごひゃく', romaji: 'gohyaku' },
  { value: '600', kanji: '六百', reading: 'ろっぴゃく', romaji: 'roppyaku', irregular: true, noteVi: 'Biến âm っぴゃく' },
  { value: '700', kanji: '七百', reading: 'ななひゃく', romaji: 'nanahyaku' },
  { value: '800', kanji: '八百', reading: 'はっぴゃく', romaji: 'happyaku', irregular: true, noteVi: 'Biến âm っぴゃく' },
  { value: '900', kanji: '九百', reading: 'きゅうひゃく', romaji: 'kyuuhyaku' },
  { value: '1.000', kanji: '千', reading: 'せん', romaji: 'sen' },
  { value: '2.000', kanji: '二千', reading: 'にせん', romaji: 'nisen' },
  { value: '3.000', kanji: '三千', reading: 'さんぜん', romaji: 'sanzen', irregular: true, noteVi: 'Biến âm ぜん' },
  { value: '4.000', kanji: '四千', reading: 'よんせん', romaji: 'yonsen' },
  { value: '8.000', kanji: '八千', reading: 'はっせん', romaji: 'hassen', irregular: true, noteVi: 'Biến âm っせん' },
  { value: '10.000', kanji: '一万', reading: 'いちまん', romaji: 'ichiman', noteVi: '1 Vạn = 10 nghìn' },
  { value: '100.000', kanji: '十万', reading: 'じゅうまん', romaji: 'juuman' },
  { value: '1.000.000', kanji: '百万', reading: 'ひゃくまん', romaji: 'hyakuman' },
  { value: '100 triệu', kanji: '一億', reading: 'いちおく', romaji: 'ichioku' },
];

export const ORDINAL_ITEMS = [
  { jp: '第1', reading: 'だいいち', vi: 'Thứ nhất / Số 1 (văn trang trọng)' },
  { jp: '第2', reading: 'だいに', vi: 'Thứ hai' },
  { jp: '第3', reading: 'だいさん', vi: 'Thứ ba' },
  { jp: '第25課', reading: 'だいにじゅうごか', vi: 'Bài số 25 (Sơ cấp)' },
  { jp: '1番', reading: 'いちばん', vi: 'Số 1 / Nhất (trong xếp hạng)' },
  { jp: '2番', reading: 'にばん', vi: 'Số 2' },
  { jp: '1番目', reading: 'いちばんめ', vi: 'Cái thứ nhất' },
  { jp: '2番目', reading: 'にばんめ', vi: 'Cái thứ hai' },
  { jp: '1つ目', reading: 'ひとつめ', vi: 'Cái đầu tiên (đếm chung + め)' },
  { jp: '2つ目', reading: 'ふたつめ', vi: 'Cái thứ hai' },
];

export interface TimeWordEntry {
  jp: string;
  reading: string;
  vi: string;
  period?: string;
}

export const TIME_CATEGORIES: { title: string; items: TimeWordEntry[] }[] = [
  {
    title: 'Ngày (Quá khứ → Hiện tại → Tương lai)',
    items: [
      { jp: '一昨日', reading: 'おととい', vi: 'Hôm kia' },
      { jp: '昨日', reading: 'きのう', vi: 'Hôm qua' },
      { jp: '今日', reading: 'きょう', vi: 'Hôm nay' },
      { jp: '明日', reading: 'あした', vi: 'Ngày mai' },
      { jp: '明後日', reading: 'あさって', vi: 'Ngày kia' },
      { jp: '毎日', reading: 'まいにち', vi: 'Mỗi ngày / Hàng ngày' },
    ],
  },
  {
    title: 'Sáng · Trưa · Chiều · Tối · Đêm',
    items: [
      { jp: '朝', reading: 'あさ', vi: 'Buổi sáng' },
      { jp: '今朝', reading: 'けさ', vi: 'Sáng nay' },
      { jp: '毎朝', reading: 'まいあさ', vi: 'Mỗi sáng' },
      { jp: '昼', reading: 'ひる', vi: 'Buổi trưa / Ban ngày' },
      { jp: '夕方', reading: 'ゆうがた', vi: 'Chiều tối (hoàng hôn)' },
      { jp: '晩 / 夜', reading: 'ばん / よる', vi: 'Buổi tối / Ban đêm' },
      { jp: '今晩', reading: 'こんばん', vi: 'Tối nay' },
      { jp: '昨夜 / ゆうべ', reading: 'ゆうべ', vi: 'Tối hôm qua' },
      { jp: '毎晩', reading: 'まいばん', vi: 'Mỗi tối' },
      { jp: '午前 / 午後', reading: 'ごぜん / ごご', vi: 'Buổi sáng (AM) / Chiều (PM)' },
    ],
  },
  {
    title: 'Tuần · Tháng · Năm',
    items: [
      { jp: '先々週', reading: 'せんせんしゅう', vi: '2 tuần trước' },
      { jp: '先週', reading: 'せんしゅう', vi: 'Tuần trước' },
      { jp: '今週', reading: 'こんしゅう', vi: 'Tuần này' },
      { jp: '来週', reading: 'らいしゅう', vi: 'Tuần sau' },
      { jp: '再来週', reading: 'さらいしゅう', vi: '2 tuần nữa' },
      { jp: '毎週', reading: 'まいしゅう', vi: 'Hàng tuần' },
      { jp: '先月', reading: 'せんげつ', vi: 'Tháng trước' },
      { jp: '今月', reading: 'こんげつ', vi: 'Tháng này' },
      { jp: '来月', reading: 'らいげつ', vi: 'Tháng sau' },
      { jp: '毎月', reading: 'まいつき', vi: 'Hàng tháng' },
      { jp: '一昨年', reading: 'おととし', vi: 'Năm kia (2 năm trước)' },
      { jp: '去年', reading: 'きょねん', vi: 'Năm ngoái' },
      { jp: '今年', reading: 'ことし', vi: 'Năm nay' },
      { jp: '来年', reading: 'らいねん', vi: 'Năm sau' },
      { jp: '再来年', reading: 'さらいねん', vi: '2 năm sau nữa' },
      { jp: '毎年', reading: 'まいとし / まいねん', vi: 'Mỗi năm / Hàng năm' },
    ],
  },
];

export const MONTHS_OF_YEAR: NumberEntry[] = [
  { value: 'Tháng 1', kanji: '一月', reading: 'いちがつ', romaji: 'ichigatsu' },
  { value: 'Tháng 2', kanji: '二月', reading: 'にがつ', romaji: 'nigatsu' },
  { value: 'Tháng 3', kanji: '三月', reading: 'さんがつ', romaji: 'sangatsu' },
  { value: 'Tháng 4', kanji: '四月', reading: 'しがつ', romaji: 'shigatsu', irregular: true },
  { value: 'Tháng 5', kanji: '五月', reading: 'ごがつ', romaji: 'gogatsu' },
  { value: 'Tháng 6', kanji: '六月', reading: 'ろくがつ', romaji: 'rokugatsu' },
  { value: 'Tháng 7', kanji: '七月', reading: 'しちがつ', romaji: 'shichigatsu', irregular: true },
  { value: 'Tháng 8', kanji: '八月', reading: 'はちがつ', romaji: 'hachigatsu' },
  { value: 'Tháng 9', kanji: '九月', reading: 'くがつ', romaji: 'kugatsu', irregular: true },
  { value: 'Tháng 10', kanji: '十月', reading: 'じゅうがつ', romaji: 'juugatsu' },
  { value: 'Tháng 11', kanji: '十一月', reading: 'じゅういちがつ', romaji: 'juuichigatsu' },
  { value: 'Tháng 12', kanji: '十二月', reading: 'じゅうにがつ', romaji: 'juunigatsu' },
  { value: 'Tháng mấy?', kanji: '何月', reading: 'なんがつ', romaji: 'nangatsu' },
];

export const HOURS_LIST: NumberEntry[] = [
  { value: '1 giờ', kanji: '一時', reading: 'いちじ', romaji: 'ichiji' },
  { value: '2 giờ', kanji: '二時', reading: 'にじ', romaji: 'niji' },
  { value: '3 giờ', kanji: '三時', reading: 'さんじ', romaji: 'sanji' },
  { value: '4 giờ', kanji: '四時', reading: 'よじ', romaji: 'yoji', irregular: true },
  { value: '5 giờ', kanji: '五時', reading: 'ごじ', romaji: 'goji' },
  { value: '6 giờ', kanji: '六時', reading: 'ろくじ', romaji: 'rokuji' },
  { value: '7 giờ', kanji: '七時', reading: 'しちじ', romaji: 'shichiji', irregular: true },
  { value: '8 giờ', kanji: '八時', reading: 'はちじ', romaji: 'hachiji' },
  { value: '9 giờ', kanji: '九時', reading: 'くじ', romaji: 'kuji', irregular: true },
  { value: '10 giờ', kanji: '十時', reading: 'じゅうじ', romaji: 'juuji' },
  { value: '11 giờ', kanji: '十一時', reading: 'じゅういちじ', romaji: 'juuichiji' },
  { value: '12 giờ', kanji: '十二時', reading: 'じゅうにじ', romaji: 'juuniji' },
  { value: 'Nửa / Rưỡi', kanji: '半', reading: 'はん', romaji: 'han (VD: 9時半 くじはん)' },
  { value: 'Kém / Khoảng', kanji: '前 / ごろ', reading: '〜まえ / 〜ごろ', romaji: 'kém phút / vào khoảng' },
  { value: 'Mấy giờ?', kanji: '何時', reading: 'なんじ', romaji: 'nanji' },
];

export const MINUTES_LIST: NumberEntry[] = [
  { value: '1 phút', kanji: '一分', reading: 'いっぷん', romaji: 'ippun', irregular: true },
  { value: '2 phút', kanji: '二分', reading: 'にふん', romaji: 'nifun' },
  { value: '3 phút', kanji: '三分', reading: 'さんぷん', romaji: 'sanpun', irregular: true },
  { value: '4 phút', kanji: '四分', reading: 'よんぷん', romaji: 'yonpun', irregular: true },
  { value: '5 phút', kanji: '五分', reading: 'ごふん', romaji: 'gofun' },
  { value: '6 phút', kanji: '六分', reading: 'ろっぷん', romaji: 'roppun', irregular: true },
  { value: '7 phút', kanji: '七分', reading: 'ななふん', romaji: 'nanafun' },
  { value: '8 phút', kanji: '八分', reading: 'はっぷん', romaji: 'happun', irregular: true },
  { value: '9 phút', kanji: '九分', reading: 'きゅうふん', romaji: 'kyuufun' },
  { value: '10 phút', kanji: '十分', reading: 'じゅっぷん / じっぷん', romaji: 'juppun', irregular: true },
  { value: '15 phút', kanji: '十五分', reading: 'じゅうごふん', romaji: 'juugofun' },
  { value: '30 phút', kanji: '三十分', reading: 'さんじゅっぷん / はん', romaji: 'sanjuppun / han' },
  { value: 'Mấy phút?', kanji: '何分', reading: 'なんぷん', romaji: 'nanpun', irregular: true },
];

export const WEEKDAYS_LIST = [
  { jp: '月曜日', reading: 'げつようび', vi: 'Thứ Hai', hint: 'Nguyệt (Mặt trăng)' },
  { jp: '火曜日', reading: 'かようび', vi: 'Thứ Ba', hint: 'Hỏa (Lửa)' },
  { jp: '水曜日', reading: 'すいようび', vi: 'Thứ Tư', hint: 'Thủy (Nước)' },
  { jp: '木曜日', reading: 'もくようび', vi: 'Thứ Năm', hint: 'Mộc (Cây)' },
  { jp: '金曜日', reading: 'きんようび', vi: 'Thứ Sáu', hint: 'Kim (Vàng)' },
  { jp: '土曜日', reading: 'どようび', vi: 'Thứ Bảy', hint: 'Thổ (Đất)' },
  { jp: '日曜日', reading: 'にちようび', vi: 'Chủ Nhật', hint: 'Nhật (Mặt trời)' },
  { jp: '何曜日', reading: 'なんようび', vi: 'Thứ mấy?' },
];

export const MONTH_DAYS_LIST: NumberEntry[] = [
  { value: 'Mùng 1', kanji: '一日', reading: 'ついたち', romaji: 'tsuitachi', irregular: true },
  { value: 'Mùng 2', kanji: '二日', reading: 'ふつか', romaji: 'futsuka', irregular: true },
  { value: 'Mùng 3', kanji: '三日', reading: 'みっか', romaji: 'mikka', irregular: true },
  { value: 'Mùng 4', kanji: '四日', reading: 'よっか', romaji: 'yokka', irregular: true },
  { value: 'Mùng 5', kanji: '五日', reading: 'いつか', romaji: 'itsuka', irregular: true },
  { value: 'Mùng 6', kanji: '六日', reading: 'むいか', romaji: 'muika', irregular: true },
  { value: 'Mùng 7', kanji: '七日', reading: 'なのか', romaji: 'nanoka', irregular: true },
  { value: 'Mùng 8', kanji: '八日', reading: 'ようか', romaji: 'youka', irregular: true },
  { value: 'Mùng 9', kanji: '九日', reading: 'ここのか', romaji: 'kokonoka', irregular: true },
  { value: 'Mùng 10', kanji: '十日', reading: 'とおか', romaji: 'tooka', irregular: true },
  { value: 'Ngày 11', kanji: '十一日', reading: 'じゅういちにち', romaji: 'juuichinichi' },
  { value: 'Ngày 14', kanji: '十四日', reading: 'じゅうよっか', romaji: 'juuyokka', irregular: true },
  { value: 'Ngày 19', kanji: '十九日', reading: 'じゅうくにち', romaji: 'juukunichi' },
  { value: 'Ngày 20', kanji: '二十日', reading: 'はつか', romaji: 'hatsuka', irregular: true },
  { value: 'Ngày 24', kanji: '二十四日', reading: 'にじゅうよっか', romaji: 'nijuuyokka', irregular: true },
  { value: 'Ngày 30', kanji: '三十日', reading: 'さんじゅうにち', romaji: 'sanjuunichi' },
  { value: 'Ngày 31', kanji: '三十一日', reading: 'さんじゅういちにち', romaji: 'sanjuuichinichi' },
  { value: 'Ngày mấy?', kanji: '何日', reading: 'なんにち', romaji: 'nannichi' },
];

export const DURATION_GROUPS: {
  title: string;
  suffix: string;
  question: string;
  items: NumberEntry[];
}[] = [
  {
    title: 'Khoảng Tiếng đồng hồ (〜時間)',
    suffix: 'じかん',
    question: '何時間 (なんじかん — mấy tiếng?)',
    items: [
      { value: '1 tiếng', kanji: '一時間', reading: 'いちじかん', romaji: 'ichijikan' },
      { value: '2 tiếng', kanji: '二時間', reading: 'にじかん', romaji: 'nijikan' },
      { value: '3 tiếng', kanji: '三時間', reading: 'さんじかん', romaji: 'sanjikan' },
      { value: '4 tiếng', kanji: '四時間', reading: 'よじかん', romaji: 'yojikan', irregular: true },
      { value: '7 tiếng', kanji: '七時間', reading: 'しちじかん / ななじかん', romaji: 'shichijikan' },
      { value: '9 tiếng', kanji: '九時間', reading: 'くじかん', romaji: 'kujikan', irregular: true },
    ],
  },
  {
    title: 'Khoảng Phút (〜分間)',
    suffix: 'ふんかん / ぷんかん',
    question: '何分間 (なんぷんかん — mấy phút?)',
    items: [
      { value: '1 phút', kanji: '一分間', reading: 'いっぷんかん', romaji: 'ippunkan', irregular: true },
      { value: '3 phút', kanji: '三分間', reading: 'さんぷんかん', romaji: 'sanpunkan', irregular: true },
      { value: '5 phút', kanji: '五分間', reading: 'ごふんかん', romaji: 'gofunkan' },
      { value: '10 phút', kanji: '十分間', reading: 'じゅっぷんかん', romaji: 'juppunkan', irregular: true },
      { value: '15 phút', kanji: '十五分間', reading: 'じゅうごふんかん', romaji: 'juugofunkan' },
      { value: '30 phút', kanji: '三十分間', reading: 'さんじゅっぷんかん', romaji: 'sanjuppunkan' },
    ],
  },
  {
    title: 'Khoảng Ngày (〜日間)',
    suffix: 'にちかん (1 ngày: いちにち)',
    question: '何日 / 何日間 (なんにちかん — mấy ngày?)',
    items: [
      { value: '1 ngày', kanji: '一日', reading: 'いちにち', romaji: 'ichinichi', irregular: true },
      { value: '2 ngày', kanji: '二日間', reading: 'ふつかかん', romaji: 'futsukakan', irregular: true },
      { value: '3 ngày', kanji: '三日間', reading: 'みっかかん', romaji: 'mikkakan', irregular: true },
      { value: '4 ngày', kanji: '四日間', reading: 'よっかかん', romaji: 'yokkakan', irregular: true },
      { value: '7 ngày', kanji: '七日間', reading: 'なのかかん', romaji: 'nanokakan', irregular: true },
      { value: '10 ngày', kanji: '十日間', reading: 'とおかかん', romaji: 'tookakan', irregular: true },
    ],
  },
  {
    title: 'Khoảng Tuần (〜週間)',
    suffix: 'しゅうかん',
    question: '何週間 (なんしゅうかん — mấy tuần?)',
    items: [
      { value: '1 tuần', kanji: '一週間', reading: 'いっしゅうかん', romaji: 'isshuukan', irregular: true },
      { value: '2 tuần', kanji: '二週間', reading: 'にしゅうかん', romaji: 'nishuukan' },
      { value: '4 tuần', kanji: '四週間', reading: 'よんしゅうかん', romaji: 'yonshuukan' },
      { value: '8 tuần', kanji: '八週間', reading: 'はっしゅうかん', romaji: 'hasshuukan', irregular: true },
      { value: '10 tuần', kanji: '十週間', reading: 'じゅっしゅうかん', romaji: 'jusshuukan', irregular: true },
    ],
  },
  {
    title: 'Khoảng Tháng (〜か月)',
    suffix: 'かげつ',
    question: '何か月 (なんかげつ — mấy tháng?)',
    items: [
      { value: '1 tháng', kanji: '一か月', reading: 'いっかげつ', romaji: 'ikkagetsu', irregular: true },
      { value: '2 tháng', kanji: '二か月', reading: 'にかげつ', romaji: 'nikagetsu' },
      { value: '3 tháng', kanji: '三か月', reading: 'さんかげつ', romaji: 'sankagetsu' },
      { value: '6 tháng', kanji: '六か月', reading: 'ろっかげつ', romaji: 'rokkagetsu', irregular: true },
      { value: '8 tháng', kanji: '八か月', reading: 'はっかげつ', romaji: 'hakkagetsu', irregular: true },
      { value: '10 tháng', kanji: '十か月', reading: 'じゅっかげつ', romaji: 'jukkagetsu', irregular: true },
      { value: '12 tháng', kanji: '十二か月', reading: 'じゅうにかげつ', romaji: 'juunikagetsu' },
    ],
  },
  {
    title: 'Khoảng Năm (〜年間)',
    suffix: 'ねんかん',
    question: '何年間 / どのくらい (bao lâu?)',
    items: [
      { value: '1 năm', kanji: '一年間', reading: 'いちねんかん', romaji: 'ichinenkan' },
      { value: '2 năm', kanji: '二年間', reading: 'にねんかん', romaji: 'ninenkan' },
      { value: '3 năm', kanji: '三年間', reading: 'さんねんかん', romaji: 'sannenkan' },
      { value: '4 năm', kanji: '四年間', reading: 'よねんかん', romaji: 'yonenkan', irregular: true },
      { value: '5 năm', kanji: '五年間', reading: 'ごねんかん', romaji: 'gonenkan' },
      { value: '10 năm', kanji: '十年間', reading: 'じゅうねんかん', romaji: 'juunenkan' },
    ],
  },
];

export interface CounterItem {
  num: string;
  jp: string;
  reading: string;
  irregular?: boolean;
}

export interface CounterCategory {
  id: string;
  title: string;
  suffixKanji: string;
  suffixReading: string;
  usedForVi: string;
  questionWord: string;
  exampleJp: string;
  exampleVi: string;
  items: CounterItem[];
}

export const COUNTER_TABLES: CounterCategory[] = [
  {
    id: 'tsu',
    title: 'Đồ vật nói chung',
    suffixKanji: '〜つ',
    suffixReading: 'Thuần Nhật (1–10)',
    usedForVi: 'Đồ vật nói chung, táo, bàn ghế, cái, món đồ (1 đến 10)',
    questionWord: 'いくつ (Mấy cái?)',
    exampleJp: 'りんごを四つ買いました。',
    exampleVi: 'Tôi đã mua 4 quả táo.',
    items: [
      { num: '1', jp: '一つ', reading: 'ひとつ' },
      { num: '2', jp: '二つ', reading: 'ふたつ' },
      { num: '3', jp: '三つ', reading: 'みっつ' },
      { num: '4', jp: '四つ', reading: 'よっつ' },
      { num: '5', jp: '五つ', reading: 'いつつ' },
      { num: '6', jp: '六つ', reading: 'むっつ' },
      { num: '7', jp: '七つ', reading: 'ななつ' },
      { num: '8', jp: '八つ', reading: 'やっつ' },
      { num: '9', jp: '九つ', reading: 'ここのつ' },
      { num: '10', jp: '十', reading: 'とお' },
      { num: '?', jp: '幾つ', reading: 'いくつ', irregular: true },
    ],
  },
  {
    id: 'nin',
    title: 'Đếm Người',
    suffixKanji: '〜人',
    suffixReading: 'にん (1, 2 người đặc biệt)',
    usedForVi: 'Người, thành viên gia đình, bạn bè, khách hàng',
    questionWord: '何人 (なんにん — Mấy người?)',
    exampleJp: '家族は四人です。',
    exampleVi: 'Gia đình tôi có 4 người.',
    items: [
      { num: '1', jp: '一人', reading: 'ひとり', irregular: true },
      { num: '2', jp: '二人', reading: 'ふたり', irregular: true },
      { num: '3', jp: '三人', reading: 'さんにん' },
      { num: '4', jp: '四人', reading: 'よにん', irregular: true },
      { num: '5', jp: '五人', reading: 'ごにん' },
      { num: '6', jp: '六人', reading: 'ろくにん' },
      { num: '7', jp: '七人', reading: 'しちにん / ななにん' },
      { num: '8', jp: '八人', reading: 'はちにん' },
      { num: '9', jp: '九人', reading: 'きゅうにん' },
      { num: '10', jp: '十人', reading: 'じゅうにん' },
      { num: '?', jp: '何人', reading: 'なんにん' },
    ],
  },
  {
    id: 'ordinal',
    title: 'Số thứ tự',
    suffixKanji: '第〜 / 〜番 / 〜番目',
    suffixReading: 'だい / ばん / ばんめ',
    usedForVi: 'Thứ hạng, số thứ tự, số hiệu, lượt thứ mấy',
    questionWord: '何番 / 何番目 (なんばんめ — Thứ mấy?)',
    exampleJp: '一番目の角を右へ曲がってください。',
    exampleVi: 'Hãy rẽ phải ở góc phố thứ nhất.',
    items: [
      { num: '#1', jp: '一番', reading: 'いちばん' },
      { num: '#2', jp: '二番', reading: 'にばん' },
      { num: '#3', jp: '三番', reading: 'さんばん' },
      { num: '#4', jp: '四番', reading: 'よんばん' },
      { num: 'Thứ 1', jp: '一番目', reading: 'いちばんめ' },
      { num: 'Thứ 2', jp: '二番目', reading: 'にばんめ' },
      { num: 'Cái 1', jp: '一つ目', reading: 'ひとつめ' },
      { num: 'Số 1', jp: '第一', reading: 'だいいち' },
      { num: 'Số 2', jp: '第二', reading: 'だいに' },
      { num: 'Số 3', jp: '第三', reading: 'だいさん' },
      { num: '?', jp: '何番目', reading: 'なんばんめ' },
    ],
  },
  {
    id: 'mai',
    title: 'Vật mỏng',
    suffixKanji: '〜枚',
    suffixReading: 'まい',
    usedForVi: 'Giấy, vé, ảnh, đĩa phẳng, tem thư, áo sơ mi mỏng',
    questionWord: '何枚 (なんまい — Mấy tờ/tấm?)',
    exampleJp: '切手を五枚ください。',
    exampleVi: 'Cho tôi 5 con tem.',
    items: [
      { num: '1', jp: '一枚', reading: 'いちまい' },
      { num: '2', jp: '二枚', reading: 'にまい' },
      { num: '3', jp: '三枚', reading: 'さんまい' },
      { num: '4', jp: '四枚', reading: 'よんまい' },
      { num: '5', jp: '五枚', reading: 'ごまい' },
      { num: '6', jp: '六枚', reading: 'ろくまい' },
      { num: '7', jp: '七枚', reading: 'ななまい' },
      { num: '8', jp: '八枚', reading: 'はちまい' },
      { num: '9', jp: '九枚', reading: 'きゅうまい' },
      { num: '10', jp: '十枚', reading: 'じゅうまい' },
      { num: '?', jp: '何枚', reading: 'なんまい' },
    ],
  },
  {
    id: 'dai',
    title: 'Máy móc & Xe cộ',
    suffixKanji: '〜台',
    suffixReading: 'だい',
    usedForVi: 'Ô tô, xe đạp, máy tính, điện thoại, TV, tủ lạnh',
    questionWord: '何台 (なんだい — Mấy chiếc?)',
    exampleJp: 'パソコンが二台あります。',
    exampleVi: 'Có 2 chiếc máy tính.',
    items: [
      { num: '1', jp: '一台', reading: 'いちだい' },
      { num: '2', jp: '二台', reading: 'にだい' },
      { num: '3', jp: '三台', reading: 'さんだい' },
      { num: '4', jp: '四台', reading: 'よんだい' },
      { num: '5', jp: '五台', reading: 'ごだい' },
      { num: '6', jp: '六台', reading: 'ろくだい' },
      { num: '7', jp: '七台', reading: 'ななだい' },
      { num: '8', jp: '八台', reading: 'はちだい' },
      { num: '9', jp: '九台', reading: 'きゅうだい' },
      { num: '10', jp: '十台', reading: 'じゅうだい' },
      { num: '?', jp: '何台', reading: 'なんだい' },
    ],
  },
  {
    id: 'sai',
    title: 'Tuổi tác',
    suffixKanji: '〜歳',
    suffixReading: 'さい',
    usedForVi: 'Đếm số tuổi (lưu ý 20 tuổi đọc はたち)',
    questionWord: '何歳 / おいくつ (Mấy tuổi?)',
    exampleJp: '妹は二十歳です。',
    exampleVi: 'Em gái tôi 20 tuổi.',
    items: [
      { num: '1', jp: '一歳', reading: 'いっさい', irregular: true },
      { num: '2', jp: '二歳', reading: 'にさい' },
      { num: '3', jp: '三歳', reading: 'さんさい' },
      { num: '4', jp: '四歳', reading: 'よんさい' },
      { num: '5', jp: '五歳', reading: 'ごさい' },
      { num: '8', jp: '八歳', reading: 'はっさい', irregular: true },
      { num: '10', jp: '十歳', reading: 'じゅっさい', irregular: true },
      { num: '20', jp: '二十歳', reading: 'はたち', irregular: true },
      { num: '?', jp: '何歳', reading: 'なんさい' },
    ],
  },
  {
    id: 'satsu',
    title: 'Sách, Vở & Tạp chí',
    suffixKanji: '〜冊',
    suffixReading: 'さつ',
    usedForVi: 'Sách giáo khoa, vở ghi chép, tạp chí, tiểu thuyết, từ điển',
    questionWord: '何冊 (なんさつ — Mấy quyển?)',
    exampleJp: '辞書を二冊持っています。',
    exampleVi: 'Tôi có 2 quyển từ điển.',
    items: [
      { num: '1', jp: '一冊', reading: 'いっさつ', irregular: true },
      { num: '2', jp: '二冊', reading: 'にさつ' },
      { num: '3', jp: '三冊', reading: 'さんさつ' },
      { num: '4', jp: '四冊', reading: 'よんさつ' },
      { num: '5', jp: '五冊', reading: 'ごさつ' },
      { num: '6', jp: '六冊', reading: 'ろくさつ' },
      { num: '7', jp: '七冊', reading: 'ななさつ' },
      { num: '8', jp: '八冊', reading: 'はっさつ', irregular: true },
      { num: '9', jp: '九冊', reading: 'きゅうさつ' },
      { num: '10', jp: '十冊', reading: 'じゅっさつ', irregular: true },
      { num: '?', jp: '何冊', reading: 'なんさつ' },
    ],
  },
  {
    id: 'chaku',
    title: 'Quần áo',
    suffixKanji: '〜着',
    suffixReading: 'ちゃく',
    usedForVi: 'Bộ quần áo, áo khoác, vest, váy đầm',
    questionWord: '何着 (なんちゃく — Mấy bộ?)',
    exampleJp: 'スーツを二着買いました。',
    exampleVi: 'Tôi đã mua 2 bộ vest.',
    items: [
      { num: '1', jp: '一着', reading: 'いっちゃく', irregular: true },
      { num: '2', jp: '二着', reading: 'にちゃく' },
      { num: '3', jp: '三着', reading: 'さんちゃく' },
      { num: '4', jp: '四着', reading: 'よんちゃく' },
      { num: '5', jp: '五着', reading: 'ごちゃく' },
      { num: '6', jp: '六着', reading: 'ろくちゃく' },
      { num: '7', jp: '七着', reading: 'ななちゃく' },
      { num: '8', jp: '八着', reading: 'はっちゃく', irregular: true },
      { num: '9', jp: '九着', reading: 'きゅうちゃく' },
      { num: '10', jp: '十着', reading: 'じゅっちゃく', irregular: true },
      { num: '?', jp: '何着', reading: 'なんちゃく' },
    ],
  },
  {
    id: 'kai_times',
    title: 'Số lần',
    suffixKanji: '〜回',
    suffixReading: 'かい',
    usedForVi: 'Số lần làm việc gì đó, số lượt, vòng đấu',
    questionWord: '何回 (なんかい — Mấy lần?)',
    exampleJp: '一日に三回薬を飲みます。',
    exampleVi: 'Mỗi ngày uống thuốc 3 lần.',
    items: [
      { num: '1', jp: '一回', reading: 'いっかい', irregular: true },
      { num: '2', jp: '二回', reading: 'にかい' },
      { num: '3', jp: '三回', reading: 'さんかい' },
      { num: '4', jp: '四回', reading: 'よんかい' },
      { num: '5', jp: '五回', reading: 'ごかい' },
      { num: '6', jp: '六回', reading: 'ろっかい', irregular: true },
      { num: '7', jp: '七回', reading: 'ななかい' },
      { num: '8', jp: '八回', reading: 'はっかい', irregular: true },
      { num: '9', jp: '九回', reading: 'きゅうかい' },
      { num: '10', jp: '十回', reading: 'じゅっかい', irregular: true },
      { num: '?', jp: '何回', reading: 'なんかい' },
    ],
  },
  {
    id: 'ko',
    title: 'Vật nhỏ tròn/vuông',
    suffixKanji: '〜個',
    suffixReading: 'こ',
    usedForVi: 'Kẹo, quả tròn nhỏ, hộp cơm nhỏ, cục tẩy, pin',
    questionWord: '何個 (なんこ — Mấy cái/viên?)',
    exampleJp: 'たまごを六個買います。',
    exampleVi: 'Tôi mua 6 quả trứng.',
    items: [
      { num: '1', jp: '一個', reading: 'いっこ', irregular: true },
      { num: '2', jp: '二個', reading: 'にこ' },
      { num: '3', jp: '三個', reading: 'さんこ' },
      { num: '4', jp: '四個', reading: 'よんこ' },
      { num: '5', jp: '五個', reading: 'ごこ' },
      { num: '6', jp: '六個', reading: 'ろっこ', irregular: true },
      { num: '7', jp: '七個', reading: 'ななこ' },
      { num: '8', jp: '八個', reading: 'はっこ', irregular: true },
      { num: '9', jp: '九個', reading: 'きゅうこ' },
      { num: '10', jp: '十個', reading: 'じゅっこ', irregular: true },
      { num: '?', jp: '何個', reading: 'なんこ' },
    ],
  },
  {
    id: 'soku',
    title: 'Giày, Dép & Tất',
    suffixKanji: '〜足',
    suffixReading: 'そく / ぞく',
    usedForVi: 'Đôi giày, đôi dép, đôi tất/vớ',
    questionWord: '何足 (なんぞく — Mấy đôi?)',
    exampleJp: '靴下を三足買いました。',
    exampleVi: 'Tôi đã mua 3 đôi tất.',
    items: [
      { num: '1', jp: '一足', reading: 'いっそく', irregular: true },
      { num: '2', jp: '二足', reading: 'にそく' },
      { num: '3', jp: '三足', reading: 'さんぞく', irregular: true },
      { num: '4', jp: '四足', reading: 'よんそく' },
      { num: '5', jp: '五足', reading: 'ごそく' },
      { num: '6', jp: '六足', reading: 'ろくそく' },
      { num: '7', jp: '七足', reading: 'ななそく' },
      { num: '8', jp: '八足', reading: 'はっそく', irregular: true },
      { num: '9', jp: '九足', reading: 'きゅうそく' },
      { num: '10', jp: '十足', reading: 'じゅっそく', irregular: true },
      { num: '?', jp: '何足', reading: 'なんぞく', irregular: true },
    ],
  },
  {
    id: 'ken',
    title: 'Nhà & Cửa hàng',
    suffixKanji: '〜軒',
    suffixReading: 'けん / げん',
    usedForVi: 'Ngôi nhà, quán ăn, tiệm bánh, cửa hiệu',
    questionWord: '何軒 (なんげん — Mấy căn/tiệm?)',
    exampleJp: 'この通りに喫茶店が三軒あります。',
    exampleVi: 'Trên con phố này có 3 quán cà phê.',
    items: [
      { num: '1', jp: '一軒', reading: 'いっけん', irregular: true },
      { num: '2', jp: '二軒', reading: 'にけん' },
      { num: '3', jp: '三軒', reading: 'さんげん', irregular: true },
      { num: '4', jp: '四軒', reading: 'よんけん' },
      { num: '5', jp: '五軒', reading: 'ごけん' },
      { num: '6', jp: '六軒', reading: 'ろっけん', irregular: true },
      { num: '7', jp: '七軒', reading: 'ななけん' },
      { num: '8', jp: '八軒', reading: 'はっけん', irregular: true },
      { num: '9', jp: '九軒', reading: 'きゅうけん' },
      { num: '10', jp: '十軒', reading: 'じゅっけん', irregular: true },
      { num: '?', jp: '何軒', reading: 'なんげん', irregular: true },
    ],
  },
  {
    id: 'kai_floor',
    title: 'Tầng của 1 căn nhà',
    suffixKanji: '〜階',
    suffixReading: 'かい / がい',
    usedForVi: 'Số tầng lầu trong tòa nhà, trung tâm thương mại',
    questionWord: '何階 (なんがい — Tầng mấy?)',
    exampleJp: 'レストランは三階にあります。',
    exampleVi: 'Nhà hàng ở tầng 3.',
    items: [
      { num: '1', jp: '一階', reading: 'いっかい', irregular: true },
      { num: '2', jp: '二階', reading: 'にかい' },
      { num: '3', jp: '三階', reading: 'さんがい', irregular: true },
      { num: '4', jp: '四階', reading: 'よんかい' },
      { num: '5', jp: '五階', reading: 'ごかい' },
      { num: '6', jp: '六階', reading: 'ろっかい', irregular: true },
      { num: '7', jp: '七階', reading: 'ななかい' },
      { num: '8', jp: '八階', reading: 'はっかい', irregular: true },
      { num: '9', jp: '九階', reading: 'きゅうかい' },
      { num: '10', jp: '十階', reading: 'じゅっかい', irregular: true },
      { num: '?', jp: '何階', reading: 'なんがい', irregular: true },
    ],
  },
  {
    id: 'hon',
    title: 'Vật thon dài',
    suffixKanji: '〜本',
    suffixReading: 'ほん / ぽん / ぼん',
    usedForVi: 'Bút, ô (dù), chai nước, chuối, cây, đường phố, phim',
    questionWord: '何本 (なんぼん — Mấy cây/cái?)',
    exampleJp: '傘を一本忘れました。',
    exampleVi: 'Tôi đã để quên 1 chiếc ô.',
    items: [
      { num: '1', jp: '一本', reading: 'いっぽん', irregular: true },
      { num: '2', jp: '二本', reading: 'にほん' },
      { num: '3', jp: '三本', reading: 'さんぼん', irregular: true },
      { num: '4', jp: '四本', reading: 'よんほん' },
      { num: '5', jp: '五本', reading: 'ごほん' },
      { num: '6', jp: '六本', reading: 'ろっぽん', irregular: true },
      { num: '7', jp: '七本', reading: 'ななほん' },
      { num: '8', jp: '八本', reading: 'はっぽん', irregular: true },
      { num: '9', jp: '九本', reading: 'きゅうほん' },
      { num: '10', jp: '十本', reading: 'じゅっぽん', irregular: true },
      { num: '?', jp: '何本', reading: 'なんぼん', irregular: true },
    ],
  },
  {
    id: 'hai',
    title: 'Đồ uống (Ly · Cốc · Bát)',
    suffixKanji: '〜杯',
    suffixReading: 'はい / ぱい / ばい',
    usedForVi: 'Cốc nước, ly cà phê, tách trà, bát cơm/mì',
    questionWord: '何杯 (なんばい — Mấy ly/cốc?)',
    exampleJp: 'コーヒーを二杯飲みました。',
    exampleVi: 'Tôi đã uống 2 cốc cà phê.',
    items: [
      { num: '1', jp: '一杯', reading: 'いっぱい', irregular: true },
      { num: '2', jp: '二杯', reading: 'にはい' },
      { num: '3', jp: '三杯', reading: 'さんばい', irregular: true },
      { num: '4', jp: '四杯', reading: 'よんはい' },
      { num: '5', jp: '五杯', reading: 'ごはい' },
      { num: '6', jp: '六杯', reading: 'ろっぱい', irregular: true },
      { num: '7', jp: '七杯', reading: 'ななはい' },
      { num: '8', jp: '八杯', reading: 'はっぱい', irregular: true },
      { num: '9', jp: '九杯', reading: 'きゅうはい' },
      { num: '10', jp: '十杯', reading: 'じゅっぱい', irregular: true },
      { num: '?', jp: '何杯', reading: 'なんばい', irregular: true },
    ],
  },
  {
    id: 'hiki',
    title: 'Động vật nhỏ & Côn trùng',
    suffixKanji: '〜匹',
    suffixReading: 'ひき / ぴき / びき',
    usedForVi: 'Chó nhỏ, mèo, cá, chuột, bướm, côn trùng các loại',
    questionWord: '何匹 (なんびき — Mấy con?)',
    exampleJp: 'うちで猫を二匹飼っています。',
    exampleVi: 'Nhà tôi đang nuôi 2 con mèo.',
    items: [
      { num: '1', jp: '一匹', reading: 'いっぴき', irregular: true },
      { num: '2', jp: '二匹', reading: 'にひき' },
      { num: '3', jp: '三匹', reading: 'さんびき', irregular: true },
      { num: '4', jp: '四匹', reading: 'よんひき' },
      { num: '5', jp: '五匹', reading: 'ごひき' },
      { num: '6', jp: '六匹', reading: 'ろっぴき', irregular: true },
      { num: '7', jp: '七匹', reading: 'ななひき' },
      { num: '8', jp: '八匹', reading: 'はっぴき', irregular: true },
      { num: '9', jp: '九匹', reading: 'きゅうひき' },
      { num: '10', jp: '十匹', reading: 'じゅっぴき', irregular: true },
      { num: '?', jp: '何匹', reading: 'なんびき', irregular: true },
    ],
  },
  {
    id: 'large_animals_birds',
    title: 'Động vật lớn & Chim',
    suffixKanji: '〜頭 / 〜羽',
    suffixReading: 'とう (lớn) · わ (chim/thỏ)',
    usedForVi: '〜頭: voi, bò, ngựa; 〜羽: chim, gà, thỏ',
    questionWord: '何頭 (なんとう) / 何羽 (なんわ)',
    exampleJp: '動物園に象が三頭います。',
    exampleVi: 'Trong sở thú có 3 con voi.',
    items: [
      { num: '1 lớn', jp: '一頭', reading: 'いっとう', irregular: true },
      { num: '2 lớn', jp: '二頭', reading: 'にとう' },
      { num: '3 lớn', jp: '三頭', reading: 'さんとう' },
      { num: '1 chim', jp: '一羽', reading: 'いちわ' },
      { num: '3 chim', jp: '三羽', reading: 'さんわ / さんば', irregular: true },
      { num: '6 chim', jp: '六羽', reading: 'ろくわ / ろっぱ', irregular: true },
    ],
  },
];

