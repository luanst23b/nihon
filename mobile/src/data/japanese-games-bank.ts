import {
  GATE_GAME_BANK,
  LANTERN_GAME_BANK,
} from '@/src/data/game-banks';
import {
  BASIC_NUMBERS,
  COUNTER_TABLES,
  HOURS_LIST,
  MINUTES_LIST,
  MONTH_DAYS_LIST,
  MONTHS_OF_YEAR,
  TIME_CATEGORIES,
  WEEKDAYS_LIST,
} from '@/src/data/japanese-handbook';
import { MINNA_VERB_FORMS } from '@/src/data/minna-verb-forms';
import type { GameDifficulty } from '@/src/lib/game-adaptive-ai';
import { shuffleItems } from '@/src/lib/utils';
import type { JlptLevel } from '@/src/types';

export type OmikujiLuckRank = '大吉' | '中吉' | '小吉' | '吉';

export interface OmikujiQuestion {
  id: string;
  kind: 'vocab' | 'grammar';
  difficulty: GameDifficulty;
  luck: OmikujiLuckRank;
  stickNumber: string;
  promptJa: string;
  readingJa?: string;
  subHintJa: string;
  targetOption: string;
  options: [string, string, string, string];
  pureJaTarget: string;
  pureJaOptions: [string, string, string, string];
  meaningVi: string;
  explanationJa: string;
  audioText: string;
}

export interface BaccaratCard {
  id: string;
  displayJa: string;
  readingJa: string;
  hintVi: string;
  modValue: number; // 0..9 in mod-10 scoring
  suitJa: '桜' | '竹' | '鶴' | '松';
}

export type BaccaratWinner = 'player' | 'banker' | 'tie';

export interface BaccaratRound {
  id: string;
  level: JlptLevel;
  difficulty: GameDifficulty;
  playerCards: [BaccaratCard, BaccaratCard];
  bankerCards: [BaccaratCard, BaccaratCard];
  playerTotal: number;
  bankerTotal: number;
  winner: BaccaratWinner;
  isNatural: boolean;
  explanationJa: string;
  explanationVi: string;
  audioJa: string;
}

export type ChohanTileCombo =
  | 'red4'
  | 'red3white1'
  | 'red2white2'
  | 'red1white3'
  | 'white4';

export type ChohanParity = 'cho' | 'han';

export interface ChohanRound {
  id: string;
  level: JlptLevel;
  difficulty: GameDifficulty;
  redCount: 0 | 1 | 2 | 3 | 4;
  whiteCount: 0 | 1 | 2 | 3 | 4;
  combo: ChohanTileCombo;
  parity: ChohanParity;
  clueJa: string;
  hintVi: string;
  explanationJa: string;
  audioJa: string;
}

const LUCKS: OmikujiLuckRank[] = ['大吉', '中吉', '吉', '小吉'];
const STICK_NUMS = [
  '第一番',
  '第二番',
  '第三番',
  '第四番',
  '第五番',
  '第六番',
  '第七番',
  '第八番',
  '第九番',
  '第十番',
  '第十一番',
  '第十二番',
];

function pickDistractors(
  target: string,
  pool: readonly string[],
  seed: number,
  count = 3,
): [string, string, string, string] {
  const uniquePool = Array.from(
    new Set(pool.map((s) => s.trim()).filter((s) => s && s !== target)),
  );
  const picked: string[] = [];
  for (let i = 0; i < uniquePool.length && picked.length < count; i += 1) {
    picked.push(uniquePool[(seed * 7 + i * 3) % uniquePool.length]);
  }
  while (picked.length < count) {
    picked.push(`${target} (${picked.length + 2})`);
  }
  const all = [target, picked[0], picked[1], picked[2]];
  const shift = seed % 4;
  const rotated = [...all.slice(shift), ...all.slice(0, shift)];
  return [rotated[0], rotated[1], rotated[2], rotated[3]];
}

// Curated seed Omikuji slips (handcrafted core across N5-N1)
const CURATED_OMIKUJI_CORE: Record<
  JlptLevel,
  Omit<OmikujiQuestion, 'difficulty'>[]
> = {
  N5: [
    {
      id: 'omi-n5-1',
      kind: 'vocab',
      luck: '大吉',
      stickNumber: '第一番',
      promptJa: 'さくら',
      readingJa: 'さくら（桜）',
      subHintJa: '春に さく ピンクの 花',
      targetOption: 'Hoa anh đào',
      options: ['Hoa anh đào', 'Hoa hướng dương', 'Lá phong đỏ', 'Cây thông'],
      pureJaTarget: '春に さく ピンクの 花',
      pureJaOptions: [
        '春に さく ピンクの 花',
        '夏に 海へ 行く こと',
        '冬に 降る 白い ゆき',
        '秋に 食べる 赤い 果物',
      ],
      meaningVi: 'Hoa anh đào — loài hoa màu hồng nở vào mùa xuân',
      explanationJa: '「さくら（桜）」は 春の 代表的な 花です。',
      audioText: 'さくらが きれいに さいて います。',
    },
    {
      id: 'omi-n5-2',
      kind: 'vocab',
      luck: '中吉',
      stickNumber: '第二番',
      promptJa: 'としょかん',
      readingJa: 'としょかん（図書館）',
      subHintJa: '本を 借りたり 読んだり する 所',
      targetOption: 'Thư viện',
      options: ['Thư viện', 'Bảo tàng', 'Bưu điện', 'Bệnh viện'],
      pureJaTarget: '本を 借りたり 読んだり する 所',
      pureJaOptions: [
        '本を 借りたり 読んだり する 所',
        '切手を 買って 手紙を 出す 所',
        '病気を みて もらう 所',
        '電車に 乗る ために 待つ 所',
      ],
      meaningVi: 'Thư viện — nơi đọc và mượn sách',
      explanationJa: '「としょかん」では 静かに 本を 読みます。',
      audioText: 'きのう としょかんで 本を 借りました。',
    },
    {
      id: 'omi-n5-3',
      kind: 'vocab',
      luck: '吉',
      stickNumber: '第三番',
      promptJa: 'やくそく',
      readingJa: 'やくそく（約束）',
      subHintJa: '人と 日時や ことを 決める こと',
      targetOption: 'Lời hứa / Cuộc hẹn',
      options: ['Lời hứa / Cuộc hẹn', 'Bữa tối', 'Món quà', 'Chuyến du lịch'],
      pureJaTarget: '人と 日時や ことを 決める こと',
      pureJaOptions: [
        '人と 日時や ことを 決める こと',
        '夜に 家族で 食べる ごはん',
        'お祝いに わたす プレゼント',
        '遠い 町へ 遊びに 行く こと',
      ],
      meaningVi: 'Lời hứa / Cuộc hẹn đã định trước',
      explanationJa: '大切な 「やくそく」は 必ず 守りましょう。',
      audioText: 'あした 友だちと やくそくが あります。',
    },
    {
      id: 'omi-n5-4',
      kind: 'vocab',
      luck: '小吉',
      stickNumber: '第四番',
      promptJa: 'でんしゃ',
      readingJa: 'でんしゃ（電車）',
      subHintJa: '電気で 線路の 上を 走る 乗り物',
      targetOption: 'Tàu điện',
      options: ['Tàu điện', 'Xe đạp', 'Máy bay', 'Thuyền buồm'],
      pureJaTarget: '電気で 走る 乗り物',
      pureJaOptions: [
        '電気で 走る 乗り物',
        '空を 高く 飛ぶ 乗り物',
        '自分の 足で こぐ 乗り物',
        '海や 川を 渡る 乗り物',
      ],
      meaningVi: 'Tàu điện — phương tiện chạy bằng điện trên đường ray',
      explanationJa: '日本の えきには 毎日 たくさんの 「でんしゃ」が 来ます。',
      audioText: '毎日 でんしゃで 学校へ 行きます。',
    },
    {
      id: 'omi-n5-5',
      kind: 'grammar',
      luck: '大吉',
      stickNumber: '第五番',
      promptJa: 'この へやに （　） は いけません。',
      readingJa: '～てはいけません（禁止）',
      subHintJa: '「入ってはいけません」＝ Không được vào',
      targetOption: '入って',
      options: ['入って', '入ります', '入る', '入った'],
      pureJaTarget: '入って',
      pureJaOptions: ['入って', '入ります', '入る', '入った'],
      meaningVi: 'Không được phép vào căn phòng này (V てはいけません).',
      explanationJa: '「V て形 ＋ はいけません」は 強い 禁止を 表します。',
      audioText: 'この へやに 入っては いけません。',
    },
    {
      id: 'omi-n5-6',
      kind: 'grammar',
      luck: '中吉',
      stickNumber: '第六番',
      promptJa: 'あさごはんを （　） 、かいしゃへ 行きます。',
      readingJa: '～てから（順序）',
      subHintJa: 'ある 動作の あとで 次を する',
      targetOption: '食べてから',
      options: ['食べてから', '食べながら', '食べるまで', '食べたり'],
      pureJaTarget: '食べてから',
      pureJaOptions: ['食べてから', '食べながら', '食べるまで', '食べたり'],
      meaningVi: 'Sau khi ăn sáng xong thì tôi đi đến công ty (V てから).',
      explanationJa: '「食べてから」は 食事が 終わった あとで 行く 意味です。',
      audioText: 'あさごはんを 食べてから、かいしゃへ 行きます。',
    },
    {
      id: 'omi-n5-7',
      kind: 'grammar',
      luck: '吉',
      stickNumber: '第七番',
      promptJa: 'なつやすみに きょうとへ （　） と おもって います。',
      readingJa: '～ようと思っている（予定・意志）',
      subHintJa: '自分の 考えや 計画を 言う',
      targetOption: '行こう',
      options: ['行こう', '行く', '行って', '行った'],
      pureJaTarget: '行こう',
      pureJaOptions: ['行こう', '行く', '行って', '行った'],
      meaningVi: 'Tôi đang dự định đi Kyoto vào kỳ nghỉ hè (V 意向形 + と思う).',
      explanationJa: '意向形「行こう」＋「と思っています」で 計画を 伝えます。',
      audioText: 'なつやすみに きょうとへ 行こうと おもって います。',
    },
    {
      id: 'omi-n5-8',
      kind: 'grammar',
      luck: '小吉',
      stickNumber: '第八番',
      promptJa: 'まいにち れんしゅうして、ひらがなが （　） に なりました。',
      readingJa: '～ようになる（変化）',
      subHintJa: 'できなかった ことが できる 変化',
      targetOption: '書けるよう',
      options: ['書けるよう', '書くよう', '書いたよう', '書いてよう'],
      pureJaTarget: '書けるよう',
      pureJaOptions: ['書けるよう', '書くよう', '書いたよう', '書いてよう'],
      meaningVi: 'Nhờ luyện tập mỗi ngày, tôi đã viết được chữ Hiragana.',
      explanationJa: '可能動詞「書ける」＋「ようになる」で 能力の 変化です。',
      audioText: 'まいにち れんしゅうして、ひらがなが 書けるように なりました。',
    },
  ],
  N4: [
    {
      id: 'omi-n4-1',
      kind: 'vocab',
      luck: '大吉',
      stickNumber: '第一番',
      promptJa: '経験',
      readingJa: 'けいけん',
      subHintJa: '実際に 自分で やってみた こと',
      targetOption: 'Kinh nghiệm / Trải nghiệm',
      options: ['Kinh nghiệm / Trải nghiệm', 'Thí nghiệm', 'Kinh tế', 'Luyện tập'],
      pureJaTarget: '実際に 自分で やってみた こと',
      pureJaOptions: [
        '実際に 自分で やってみた こと',
        'お金や 物の 動きの しくみ',
        '理科の 授業で 試す テスト',
        '同じ 動きを 何度も 繰り返す こと',
      ],
      meaningVi: 'Kinh nghiệm — điều bản thân đã trực tiếp trải qua',
      explanationJa: '「経験」は 人生を 豊かに する 宝物です。',
      audioText: '日本で 働いた 経験が あります。',
    },
    {
      id: 'omi-n4-2',
      kind: 'vocab',
      luck: '中吉',
      stickNumber: '第二番',
      promptJa: '準備',
      readingJa: 'じゅんび',
      subHintJa: '始まる 前に 前もって 整える こと',
      targetOption: 'Chuẩn bị',
      options: ['Chuẩn bị', 'Dọn dẹp', 'Hủy bỏ', 'Đặt trước'],
      pureJaTarget: '始まる 前に 前もって 用意する こと',
      pureJaOptions: [
        '始まる 前に 前もって 用意する こと',
        'いらなくなった 物を 片付ける こと',
        '決まっていた 予定を やめる こと',
        'レストランの 席を 先に 取ること',
      ],
      meaningVi: 'Chuẩn bị trước khi sự việc bắt đầu',
      explanationJa: '「準備」が しっかり できていれば 安心ですね。',
      audioText: '旅行の 準備は もう 終わりました。',
    },
    {
      id: 'omi-n4-3',
      kind: 'vocab',
      luck: '吉',
      stickNumber: '第三番',
      promptJa: '丁寧',
      readingJa: 'ていねい',
      subHintJa: '言葉や 態度が 礼儀正しく 細かい こと',
      targetOption: 'Lễ phép / Cẩn thận',
      options: ['Lễ phép / Cẩn thận', 'Vội vàng', 'Ồn ào', 'Nguy hiểm'],
      pureJaTarget: '言葉や やり方が 礼儀正しく 細かい こと',
      pureJaOptions: [
        '言葉や やり方が 礼儀正しく 細かい こと',
        '時間が なくて あわてる 様子',
        '周りが うるさくて 落ち着かない 様子',
        'けがを しそうで 危ない 状態',
      ],
      meaningVi: 'Lễ phép, tỉ mỉ, chu đáo',
      explanationJa: '「丁寧な」日本語を 話すと 相手に 好印象を 与えます。',
      audioText: '先生は とても 丁寧に 教えて くれます。',
    },
    {
      id: 'omi-n4-4',
      kind: 'vocab',
      luck: '小吉',
      stickNumber: '第四番',
      promptJa: '習慣',
      readingJa: 'しゅうかん',
      subHintJa: '長い 間 毎日 決まって している こと',
      targetOption: 'Thói quen / Tập quán',
      options: ['Thói quen / Tập quán', 'Cuối tuần', 'Kỷ niệm', 'Thời khóa biểu'],
      pureJaTarget: '長い 間 決まって 繰り返している こと',
      pureJaOptions: [
        '長い 間 決まって 繰り返している こと',
        '土曜日と 日曜日の 二日間',
        '昔の 楽しかった 大切な 記憶',
        '学校の 授業の 時間を 書いた 表',
      ],
      meaningVi: 'Thói quen / Tập quán duy trì đều đặn',
      explanationJa: '毎日 五分でも 読む 「習慣」を つけましょう。',
      audioText: '毎朝 散歩するのが 私の 習慣です。',
    },
    {
      id: 'omi-n4-5',
      kind: 'grammar',
      luck: '大吉',
      stickNumber: '第五番',
      promptJa: '好きな 音楽を （　） 、掃除を して います。',
      readingJa: '～ながら（同時進行）',
      subHintJa: '二つの 動作を 一緒に する',
      targetOption: '聞きながら',
      options: ['聞きながら', '聞いてから', '聞いたあとで', '聞くために'],
      pureJaTarget: '聞きながら',
      pureJaOptions: ['聞きながら', '聞いてから', '聞いたあとで', '聞くために'],
      meaningVi: 'Tôi vừa nghe nhạc mình thích vừa dọn dẹp (V ます bỏ ます + ながら).',
      explanationJa: '「V ます形（ますなし）＋ ながら」は 同時の 動作です。',
      audioText: '好きな 音楽を 聞きながら、掃除を して います。',
    },
    {
      id: 'omi-n4-6',
      kind: 'grammar',
      luck: '中吉',
      stickNumber: '第六番',
      promptJa: '雨が 降りそうだから、傘を 持って （　） ほうが いい。',
      readingJa: '～たほうがいい（助言）',
      subHintJa: '相手に やさしく アドバイスする',
      targetOption: '行った',
      options: ['行った', '行って', '行くよう', '行ける'],
      pureJaTarget: '行った',
      pureJaOptions: ['行った', '行って', '行くよう', '行ける'],
      meaningVi: 'Trời sắp mưa nên bạn nên mang theo ô đi (V たほうがいい).',
      explanationJa: '肯定の 助言は 普通「V た形 ＋ ほうがいい」を 使います。',
      audioText: '雨が 降りそうだから、傘を 持って 行った ほうが いい。',
    },
    {
      id: 'omi-n4-7',
      kind: 'grammar',
      luck: '吉',
      stickNumber: '第七番',
      promptJa: '先生は もう 帰った （　） ですよ。電気も 消えて います。',
      readingJa: '～はず（当然の推量）',
      subHintJa: '理由が あって きっと そうだと思う',
      targetOption: 'はず',
      options: ['はず', 'まま', 'ばかり', 'ところ'],
      pureJaTarget: 'はず',
      pureJaOptions: ['はず', 'まま', 'ばかり', 'ところ'],
      meaningVi: 'Thầy giáo chắc hẳn đã về rồi, đèn cũng tắt cả rồi mà.',
      explanationJa: '「電気が 消えている」という 根拠から 「帰ったはず」と 推量します。',
      audioText: '先生は もう 帰った はずですよ。',
    },
    {
      id: 'omi-n4-8',
      kind: 'grammar',
      luck: '小吉',
      stickNumber: '第八番',
      promptJa: '日本語で 短い 手紙を 書く （　） が できます。',
      readingJa: '～ことができる（可能）',
      subHintJa: '能力や 可能性を 表す 形',
      targetOption: 'こと',
      options: ['こと', 'もの', 'はず', 'ため'],
      pureJaTarget: 'こと',
      pureJaOptions: ['こと', 'もの', 'はず', 'ため'],
      meaningVi: 'Tôi có thể viết được bức thư ngắn bằng tiếng Nhật.',
      explanationJa: '「辞書形 ＋ ことが できます」で できる 能力を 表します。',
      audioText: '日本語で 短い 手紙を 書く ことが できます。',
    },
  ],
  N3: [
    {
      id: 'omi-n3-1',
      kind: 'vocab',
      luck: '大吉',
      stickNumber: '第一番',
      promptJa: '印象',
      readingJa: 'いんしょう',
      subHintJa: '見たり 聞いたり して 心に 残る 感じ',
      targetOption: 'Ấn tượng',
      options: ['Ấn tượng', 'Hiện tượng', 'Tưởng tượng', 'Đối tượng'],
      pureJaTarget: '心の中に 強く 残る 感じ',
      pureJaOptions: [
        '心の中に 強く 残る 感じ',
        '目の前に 実際に 起きた 出来事',
        '頭の中で 自由に 思い描く こと',
        '目標や 観察の 相手と なる もの',
      ],
      meaningVi: 'Ấn tượng đọng lại trong lòng sau khi gặp gỡ/trải nghiệm',
      explanationJa: '「第一印象」が 良いと 会話も 弾みます。',
      audioText: '京都の 景色は とても 印象に 残りました。',
    },
    {
      id: 'omi-n3-2',
      kind: 'vocab',
      luck: '中吉',
      stickNumber: '第二番',
      promptJa: '責任',
      readingJa: 'せきにん',
      subHintJa: '自分が 引き受けて 最後まで 果たすべき つとめ',
      targetOption: 'Trách nhiệm',
      options: ['Trách nhiệm', 'Xác nhận', 'Tin tưởng', 'Nhiệm kỳ'],
      pureJaTarget: '自分が 引き受けて 果たすべき つとめ',
      pureJaOptions: [
        '自分が 引き受けて 果たすべき つとめ',
        '間違いが ないか 確かめる こと',
        '相手を 信じて まかせる こと',
        '決められた 仕事の 期間',
      ],
      meaningVi: 'Trách nhiệm phải gánh vác và hoàn thành',
      explanationJa: '「責任を 持つ」姿勢が 信頼に つながります。',
      audioText: '最後まで 責任を 持って やり遂げます。',
    },
    {
      id: 'omi-n3-3',
      kind: 'vocab',
      luck: '吉',
      stickNumber: '第三番',
      promptJa: '効果',
      readingJa: 'こうか',
      subHintJa: '薬や 練習などを した あとに 出る よい ききめ',
      targetOption: 'Hiệu quả / Tác dụng',
      options: ['Hiệu quả / Tác dụng', 'Nguyên nhân', 'Thủ tục', 'Quá trình'],
      pureJaTarget: 'やった あとに 現れる よい ききめ',
      pureJaOptions: [
        'やった あとに 現れる よい ききめ',
        '何かが 起きる もとに なった わけ',
        '手続きに 必要な 書類の 順番',
        '結果に 至るまでの 途中の 道筋',
      ],
      meaningVi: 'Hiệu quả, công hiệu rõ rệt sau khi áp dụng',
      explanationJa: '声に 出して 読む 練習は 「効果」が 高いですよ。',
      audioText: '毎日の 音読は 発音に 効果が あります。',
    },
    {
      id: 'omi-n3-4',
      kind: 'vocab',
      luck: '小吉',
      stickNumber: '第四番',
      promptJa: '努力',
      readingJa: 'どりょく',
      subHintJa: '目標を 達成するため 力を 尽くして 頑張ること',
      targetOption: 'Nỗ lực / Cố gắng',
      options: ['Nỗ lực / Cố gắng', 'Năng lực', 'Áp lực', 'Hợp tác'],
      pureJaTarget: '目標のため 一生懸命 頑張ること',
      pureJaOptions: [
        '目標のため 一生懸命 頑張ること',
        '物事を 上手に やりこなす 力',
        '外から かかってくる 重い 負担',
        'みんなで 力を 合わせて 動くこと',
      ],
      meaningVi: 'Sự nỗ lực hết mình hướng tới mục tiêu',
      explanationJa: '小さな 「努力」の 積み重ねが 大吉を 呼びます。',
      audioText: '努力を 続ければ 必ず 上達します。',
    },
    {
      id: 'omi-n3-5',
      kind: 'grammar',
      luck: '大吉',
      stickNumber: '第五番',
      promptJa: '何度 間違えても、諦めずに 続ける （　） だ。',
      readingJa: '～べきだ（義務・当然）',
      subHintJa: 'そうするのが 正しいと 強く 勧める',
      targetOption: 'べき',
      options: ['べき', 'わけ', 'ほど', 'ばかり'],
      pureJaTarget: 'べき',
      pureJaOptions: ['べき', 'わけ', 'ほど', 'ばかり'],
      meaningVi: 'Dù sai bao nhiêu lần đi nữa cũng nên kiên trì không bỏ cuộc.',
      explanationJa: '「辞書形 ＋ べきだ」は 「〜するのが 当然だ」の 意味です。',
      audioText: '何度 間違えても、諦めずに 続ける べきだ。',
    },
    {
      id: 'omi-n3-6',
      kind: 'grammar',
      luck: '中吉',
      stickNumber: '第六番',
      promptJa: '練習を 重ねる （　） 、発音が 自然に なってきた。',
      readingJa: '～につれて（比例変化）',
      subHintJa: 'Aが 進むと 同時に Bも 変わる',
      targetOption: 'につれて',
      options: ['につれて', 'おかげで', 'かわりに', 'ついでに'],
      pureJaTarget: 'につれて',
      pureJaOptions: ['につれて', 'おかげで', 'かわりに', 'ついでに'],
      meaningVi: 'Càng tích lũy luyện tập thì phát âm càng trở nên tự nhiên hơn.',
      explanationJa: '「につれて」は 一方の 変化に 伴う 自然な 変化です。',
      audioText: '練習を 重ねる につれて、発音が 自然に なってきた。',
    },
    {
      id: 'omi-n3-7',
      kind: 'grammar',
      luck: '吉',
      stickNumber: '第七番',
      promptJa: '日本へ 来た （　） の 頃は、電車の 乗り方が 分からなかった。',
      readingJa: '～たばかり（直後）',
      subHintJa: 'その 出来事から あまり 時間が 経っていない',
      targetOption: 'ばかり',
      options: ['ばかり', 'とおり', '最中', 'せいで'],
      pureJaTarget: 'ばかり',
      pureJaOptions: ['ばかり', 'とおり', '最中', 'せいで'],
      meaningVi: 'Hồi mới sang Nhật tôi chưa biết cách đi tàu điện.',
      explanationJa: '「V た ＋ ばかり」は 「〜した 直後」を 表します。',
      audioText: '日本へ 来た ばかりの 頃は、電車の 乗り方が 分からなかった。',
    },
    {
      id: 'omi-n3-8',
      kind: 'grammar',
      luck: '小吉',
      stickNumber: '第八番',
      promptJa: 'その 店は 少し 遠い （　） 、毎日 行列が できている。',
      readingJa: '～にもかかわらず（逆接）',
      subHintJa: '予想と 反対の 結果が 起きる',
      targetOption: 'にもかかわらず',
      options: ['にもかかわらず', 'おかげで', 'せいで', 'ばかりに'],
      pureJaTarget: 'にもかかわらず',
      pureJaOptions: ['にもかかわらず', 'おかげで', 'せいで', 'ばかりに'],
      meaningVi: 'Dẫu quán đó hơi xa nhưng ngày nào cũng có hàng dài người xếp hàng.',
      explanationJa: '「にもかかわらず」は 「〜なのに」と いう 強い 逆接です。',
      audioText: 'その 店は 少し 遠い にもかかわらず、毎日 行列が できている。',
    },
  ],
  N2: [
    {
      id: 'omi-n2-1',
      kind: 'vocab',
      luck: '大吉',
      stickNumber: '第一番',
      promptJa: '把握',
      readingJa: 'はあく',
      subHintJa: '全体の 状況を しっかり 理解して つかむこと',
      targetOption: 'Nắm bắt / Thấu hiểu',
      options: ['Nắm bắt / Thấu hiểu', 'Từ chối', 'Giả định', 'Trì hoãn'],
      pureJaTarget: '状況の 本質を しっかり 理解して つかむこと',
      pureJaOptions: [
        '状況の 本質を しっかり 理解して つかむこと',
        '相手の 頼みを きっぱり 断ること',
        'もし こうだったらと 仮に 考えてみること',
        '約束の 期日を あとへ 延ばすこと',
      ],
      meaningVi: 'Nắm bắt chính xác tình hình, bản chất vấn đề',
      explanationJa: '「現状を 把握する」ことは 問題解決の 第一歩です。',
      audioText: '全体の 状況を しっかり 把握しましょう。',
    },
    {
      id: 'omi-n2-2',
      kind: 'vocab',
      luck: '中吉',
      stickNumber: '第二番',
      promptJa: '克服',
      readingJa: 'こくふく',
      subHintJa: '弱点や 困難を 努力して 乗り越えること',
      targetOption: 'Khắc phục / Vượt qua',
      options: ['Khắc phục / Vượt qua', 'Phục tùng', 'Tái phát', 'Phân tích'],
      pureJaTarget: '苦手な ことや 困難に 打ち勝つこと',
      pureJaOptions: [
        '苦手な ことや 困難に 打ち勝つこと',
        '相手の 命令に 黙って 従うこと',
        '直った はずの 症状が また 出ること',
        '複雑な 内容を 細かく 分けて 調べること',
      ],
      meaningVi: 'Khắc phục, vượt qua điểm yếu hay khó khăn',
      explanationJa: '弱点を 「克服」すれば 実力は 一気に 伸びます。',
      audioText: '苦手な 発音を 見事に 克服しました。',
    },
    {
      id: 'omi-n2-3',
      kind: 'vocab',
      luck: '吉',
      stickNumber: '第三番',
      promptJa: '傾向',
      readingJa: 'けいこう',
      subHintJa: '全体として そちらへ 向かいやすい 動きや 様子',
      targetOption: 'Khuynh hướng / Xu thế',
      options: ['Khuynh hướng / Xu thế', 'Kế hoạch', 'Kinh nghiệm', 'Nguyên tắc'],
      pureJaTarget: '全体が ある 方向へ 向かいやすい 動き',
      pureJaOptions: [
        '全体が ある 方向へ 向かいやすい 動き',
        '将来の 行動を 先に 決めた 予定',
        '過去に 実際に 体験した 知識',
        '例外なく 守るべき 基本の ルール',
      ],
      meaningVi: 'Khuynh hướng, xu hướng chung hay nghiêng về một phía',
      explanationJa: '「最近の 傾向」を 読めば 試験対策も 万全です。',
      audioText: '出題の 傾向を 分析して みます。',
    },
    {
      id: 'omi-n2-4',
      kind: 'vocab',
      luck: '小吉',
      stickNumber: '第四番',
      promptJa: '維持',
      readingJa: 'いじ',
      subHintJa: '今の 良い 状態を 崩さず 保ち続けること',
      targetOption: 'Duy trì',
      options: ['Duy trì', 'Phá hủy', 'Cải cách', 'Chuyển đổi'],
      pureJaTarget: '今の 状態を そのまま 保ち続けること',
      pureJaOptions: [
        '今の 状態を そのまま 保ち続けること',
        'あった ものを すっかり 壊してしまうこと',
        '古い 制度を 新しく 変えていくこと',
        'ある 方法から 別の やり方へ 変えること',
      ],
      meaningVi: 'Duy trì trạng thái ổn định lâu dài',
      explanationJa: '健康や 学習の ペースを 「維持」しましょう。',
      audioText: '高い モチベーションを 維持して います。',
    },
    {
      id: 'omi-n2-5',
      kind: 'grammar',
      luck: '大吉',
      stickNumber: '第五番',
      promptJa: '毎日 コツコツ 続けた （　） 、ついに N2に 合格した。',
      readingJa: '～甲斐があって（報われる）',
      subHintJa: '苦労した 価値が あって 良い 結果が出た',
      targetOption: '甲斐があって',
      options: ['甲斐があって', 'せいで', 'ばかりに', 'ものなら'],
      pureJaTarget: '甲斐があって',
      pureJaOptions: ['甲斐があって', 'せいで', 'ばかりに', 'ものなら'],
      meaningVi: 'Bõ công kiên trì từng chút mỗi ngày, cuối cùng cũng đỗ N2.',
      explanationJa: '「V た ＋ 甲斐があって」は 「努力が 報われて」の 意味です。',
      audioText: '毎日 コツコツ 続けた 甲斐があって、ついに N2に 合格した。',
    },
    {
      id: 'omi-n2-6',
      kind: 'grammar',
      luck: '中吉',
      stickNumber: '第六番',
      promptJa: '準備不足 だった （　） 、本番では 堂々と スピーチした。',
      readingJa: '～とはいえ（譲歩・逆接）',
      subHintJa: '確かに そうだが 実際には 違う面がある',
      targetOption: 'とはいえ',
      options: ['とはいえ', 'だけに', 'ばかりか', 'うちに'],
      pureJaTarget: 'とはいえ',
      pureJaOptions: ['とはいえ', 'だけに', 'ばかりか', 'うちに'],
      meaningVi: 'Tuy nói là chưa chuẩn bị kỹ, nhưng lên sân khấu vẫn phát biểu đĩnh đạc.',
      explanationJa: '「とはいえ」は 「そうは 言っても」と 認めた 上での 逆接です。',
      audioText: '準備不足 だった とはいえ、本番では 堂々と スピーチした。',
    },
    {
      id: 'omi-n2-7',
      kind: 'grammar',
      luck: '吉',
      stickNumber: '第七番',
      promptJa: '新しい 企画を 進めるかどうかは、予算 （　） 決まる。',
      readingJa: '～次第だ（条件による決定）',
      subHintJa: 'それが どうなるかに すべて かかっている',
      targetOption: '次第で',
      options: ['次第で', 'わりに', 'どころか', 'つつ'],
      pureJaTarget: '次第で',
      pureJaOptions: ['次第で', 'わりに', 'どころか', 'つつ'],
      meaningVi: 'Có triển khai dự án mới hay không sẽ phụ thuộc vào ngân sách.',
      explanationJa: '「名詞 ＋ 次第で」は 「その 条件によって」と いう 表現です。',
      audioText: '新しい 企画を 進めるかどうかは、予算 次第で 決まる。',
    },
    {
      id: 'omi-n2-8',
      kind: 'grammar',
      luck: '小吉',
      stickNumber: '第八番',
      promptJa: 'ホームに 着いた （　） 、目の前で ドアが 閉まった。',
      readingJa: '～途端に（直後の急変）',
      subHintJa: 'ある 動作をした まさに その 瞬間',
      targetOption: '途端に',
      options: ['途端に', '最中に', 'うちに', 'ついでに'],
      pureJaTarget: '途端に',
      pureJaOptions: ['途端に', '最中に', 'うちに', 'ついでに'],
      meaningVi: 'Ngay khoảnh khắc vừa đặt chân lên sân ga thì cửa tàu đóng sầm lại.',
      explanationJa: '「V た ＋ 途端に」は 直後の 意外な 変化を 表します。',
      audioText: 'ホームに 着いた 途端に、目の前で ドアが 閉まった。',
    },
  ],
  N1: [
    {
      id: 'omi-n1-1',
      kind: 'vocab',
      luck: '大吉',
      stickNumber: '第一番',
      promptJa: '網羅',
      readingJa: 'もうら',
      subHintJa: '必要な 内容を 一つも 漏らさず すべて 集めること',
      targetOption: 'Bao quát / Tổng hợp đầy đủ',
      options: ['Bao quát / Tổng hợp đầy đủ', 'Bỏ sót', 'Thu hẹp lại', 'Phóng đại'],
      pureJaTarget: '必要な 項目を 漏れなく すべて 取り入れること',
      pureJaOptions: [
        '必要な 項目を 漏れなく すべて 取り入れること',
        '大事な 部分を うっかり 見落とすこと',
        '扱う 範囲を 狭く 限定すること',
        '実際の 規模より 大げさに 見せること',
      ],
      meaningVi: 'Bao quát, tập hợp toàn bộ không bỏ sót điểm nào',
      explanationJa: '「N5からN1まで 網羅する」のように 使います。',
      audioText: '重要語彙を すみずみまで 網羅して います。',
    },
    {
      id: 'omi-n1-2',
      kind: 'vocab',
      luck: '中吉',
      stickNumber: '第二番',
      promptJa: '懸念',
      readingJa: 'けねん',
      subHintJa: '悪い 結果に ならないかと 心に 掛かって 心配すること',
      targetOption: 'Lo ngại / Quan ngại',
      options: ['Lo ngại / Quan ngại', 'Kỳ vọng', 'Khâm phục', 'Thờ ơ'],
      pureJaTarget: '今後の 悪影響を 気掛かりに 思い 心配すること',
      pureJaOptions: [
        '今後の 悪影響を 気掛かりに 思い 心配すること',
        '良い 結果が 出ると 楽しみに 待つこと',
        '優れた 才能に 心から 感心すること',
        '周囲の 変化に 全く 関心を 持たないこと',
      ],
      meaningVi: 'Mối lo ngại, quan ngại về rủi ro sắp tới',
      explanationJa: '「懸念が 残る」「懸念を 払拭する」が 定番の 言い回しです。',
      audioText: '人手不足の 悪化が 懸念されて います。',
    },
    {
      id: 'omi-n1-3',
      kind: 'vocab',
      luck: '吉',
      stickNumber: '第三番',
      promptJa: '妥協',
      readingJa: 'だきょう',
      subHintJa: '意見が 合わないとき お互いに 少しずつ 譲り合うこと',
      targetOption: 'Thỏa hiệp / Nhượng bộ',
      options: ['Thỏa hiệp / Nhượng bộ', 'Đối đầu', 'Độc lập', 'Tranh cãi'],
      pureJaTarget: '対立する 双方が 互いに 譲り合って 折り合いを つけること',
      pureJaOptions: [
        '対立する 双方が 互いに 譲り合って 折り合いを つけること',
        '自分の 意見を 曲げず 激しく 争うこと',
        '誰の 助けも 借りずに 独りで 立つこと',
        '結論が 出ないまま 議論を 続けること',
      ],
      meaningVi: 'Thỏa hiệp, hai bên cùng nhượng bộ để đạt tiếng nói chung',
      explanationJa: '「品質には 一切 妥協しない」は かっこいい 表現ですね。',
      audioText: '学習の 質には 一切 妥協しません。',
    },
    {
      id: 'omi-n1-4',
      kind: 'vocab',
      luck: '小吉',
      stickNumber: '第四番',
      promptJa: '画期的',
      readingJa: 'かっきてき',
      subHintJa: 'これまでに なかった 新しい 時代を 開くほど 素晴らしいこと',
      targetOption: 'Mang tính đột phá',
      options: ['Mang tính đột phá', 'Lỗi thời', 'Tạm bợ', 'Bình thường'],
      pureJaTarget: '従来の 常識を 覆し 新しい 時代を 開くほど 優れている',
      pureJaOptions: [
        '従来の 常識を 覆し 新しい 時代を 開くほど 優れている',
        '今の 時代に 合わなく なって 古びている',
        'その場を しのぐため 一時的に 作った',
        'どこにでも 見られて 特に 珍しくない',
      ],
      meaningVi: 'Mang tính bước ngoặt, đột phá chưa từng có',
      explanationJa: '「画期的な 技術」「画期的な 方法」と よく 使います。',
      audioText: '画期的な 記憶法が ついに 誕生しました。',
    },
    {
      id: 'omi-n1-5',
      kind: 'grammar',
      luck: '大吉',
      stickNumber: '第五番',
      promptJa: '親しい 仲 （　） 、最低限の 礼儀は 忘れては いけない。',
      readingJa: '～といえども（文語的逆接）',
      subHintJa: 'たとえ そうであっても 例外ではない',
      targetOption: 'といえども',
      options: ['といえども', 'とあって', 'ならでは', 'ばかりに'],
      pureJaTarget: 'といえども',
      pureJaOptions: ['といえども', 'とあって', 'ならでは', 'ばかりに'],
      meaningVi: 'Dẫu là mối quan hệ thân thiết đi chăng nữa, lễ nghĩa tối thiểu vẫn không được quên.',
      explanationJa: '「名詞 ＋ といえども」は 「〜であっても」の 格調高い 表現です。',
      audioText: '親しい 仲 といえども、最低限の 礼儀は 忘れては いけない。',
    },
    {
      id: 'omi-n1-6',
      kind: 'grammar',
      luck: '中吉',
      stickNumber: '第六番',
      promptJa: 'このまま 圧勝するか （　） 、土壇場で 大逆転された。',
      readingJa: '～と思いきや（予想外の結末）',
      subHintJa: '当然 そうなると思ったのに 違った',
      targetOption: 'と思いきや',
      options: ['と思いきや', 'ともなく', 'とはいえ', 'まじき'],
      pureJaTarget: 'と思いきや',
      pureJaOptions: ['と思いきや', 'ともなく', 'とはいえ', 'まじき'],
      meaningVi: 'Cứ ngỡ sẽ thắng áp đảo luôn, ai ngờ lại bị lội ngược dòng phút chót.',
      explanationJa: '「〜と思いきや」は 「〜かと 思ったら 意外にも」です。',
      audioText: 'このまま 圧勝するかと 思いきや、土壇場で 大逆転された。',
    },
    {
      id: 'omi-n1-7',
      kind: 'grammar',
      luck: '吉',
      stickNumber: '第七番',
      promptJa: '老舗の 京都 （　） の 繊細な 和菓子を 味わった。',
      readingJa: '～ならではの（唯一無二）',
      subHintJa: 'そこにしか 出せない 特別な 良さ',
      targetOption: 'ならでは',
      options: ['ならでは', '極まりない', '余儀なく', 'につけ'],
      pureJaTarget: 'ならでは',
      pureJaOptions: ['ならでは', '極まりない', '余儀なく', 'につけ'],
      meaningVi: 'Thưởng thức bánh wagashi tinh tế đặc trưng chỉ Kyoto lâu đời mới có.',
      explanationJa: '「A ならではの B」で 「Aでなければ できない B」を 表します。',
      audioText: '老舗の 京都 ならではの 繊細な 和菓子を 味わった。',
    },
    {
      id: 'omi-n1-8',
      kind: 'grammar',
      luck: '小吉',
      stickNumber: '第八番',
      promptJa: '記念すべき 初優勝 （　） 、地元は お祝いムード一色だ。',
      readingJa: '～とあって（特別な理由）',
      subHintJa: 'めったにない 特別な 事情だから 当然だ',
      targetOption: 'とあって',
      options: ['とあって', 'と思いきや', 'どころか', 'ともなく'],
      pureJaTarget: 'とあって',
      pureJaOptions: ['とあって', 'と思いきや', 'どころか', 'ともなく'],
      meaningVi: 'Chính vì là chức vô địch đầu tiên đáng nhớ nên cả quê hương ngập tràn không khí chúc mừng.',
      explanationJa: '「とあって」は 特別な 事情から 起こる 納得の 反応を 述べます。',
      audioText: '記念すべき 初優勝 とあって、地元は お祝いムード一色だ。',
    },
  ],
};

// Curated Hiragana-first & easy-Kanji N5 core vocabulary entries for rich non-repeating N5 generation
const N5_CORE_WORDS: [string, string, string, string][] = [
  ['せんせい', '先生', 'Giáo viên', '学校で 教える 人'],
  ['がくせい', '学生', 'Học sinh / Sinh viên', '学校で 勉強する 人'],
  ['ともだち', '友だち', 'Bạn bè', '仲が よい 人'],
  ['かぞく', '家族', 'Gia đình', 'お父さんや お母さんなど'],
  ['あさごはん', '朝ごはん', 'Bữa sáng', '朝に 食べる しょくじ'],
  ['ひるごはん', '昼ごはん', 'Bữa trưa', 'ひるに 食べる しょくじ'],
  ['ばんごはん', '晩ごはん', 'Bữa tối', 'よるに 食べる しょくじ'],
  ['みず', '水', 'Nước', 'つめたくて のむ もの'],
  ['おちゃ', 'お茶', 'Trà', '日本の みどりの のみもの'],
  ['りんご', 'りんご', 'Quả táo', '赤くて あまい くだもの'],
  ['みかん', 'みかん', 'Quả quýt', '冬に 食べる オレンジの くだもの'],
  ['さかな', '魚', 'Cá', '海や 川で およぐ いきもの'],
  ['にく', '肉', 'Thịt', 'ぎゅう・とりなどの たべもの'],
  ['やさい', '野菜', 'Rau củ', 'からだに いい みどりの たべもの'],
  ['つくえ', '机', 'Cái bàn', '本や ノートを おく もの'],
  ['いす', 'いす', 'Cái ghế', 'すわる ための もの'],
  ['とけい', '時計', 'Đồng hồ', '時間を みる もの'],
  ['かばん', 'かばん', 'Cặp sách / Túi xách', 'ノートや 本を 入れる もの'],
  ['えんぴつ', 'えんぴつ', 'Bút chì', '字や えを 書く もの'],
  ['てがみ', '手紙', 'Bức thư', '友だちに 思いや 文を 送る もの'],
  ['しんぶん', '新聞', 'Tờ báo', 'まいにちの ニュースを 読む かみ'],
  ['えいが', '映画', 'Bộ phim', 'スクリーンで みる おはなし'],
  ['おんがく', '音楽', 'Âm nhạc', '耳で 聞いて たのしむ うた'],
  ['てんき', '天気', 'Thời tiết', 'はれや あめなどの そらの ようす'],
  ['あめ', '雨', 'Mưa', 'そらから ふってくる 水'],
  ['ゆき', '雪', 'Tuyết', '冬に ふってくる 白い もの'],
  ['やま', '山', 'Ngọn núi', 'とても 高くて 木が ある ところ'],
  ['かわ', '川', 'Con sông', '水が ながれる ところ'],
  ['うみ', '海', 'Biển cả', 'ひろくて 青い 水の ところ'],
  ['えき', '駅', 'Nhà ga', 'でんしゃに のる ところ'],
  ['みせ', '店', 'Cửa hàng', 'ものを 買う ところ'],
  ['へや', '部屋', 'Căn phòng', '家の 中の すみか'],
  ['くつ', 'くつ', 'Giày dép', 'あしに はく もの'],
  ['ぼうし', 'ぼうし', 'Cái mũ', 'あたまに かぶる もの'],
  ['おおきい', '大きい', 'To lớn', 'サイズが とても ひろい ようす'],
  ['ちいさい', '小さい', 'Nhỏ bé', 'サイズが すくない ようす'],
  ['あたらしい', '新しい', 'Mới mẻ', 'できた ばかりの ようす'],
  ['ふるい', '古い', 'Cũ kỹ', '長い 時間が たった ようす'],
  ['あつい', '暑い', 'Nóng bức', '夏のように 気温が 高い ようす'],
  ['さむい', '寒い', 'Lạnh giá', '冬のように 気温が ひくい ようす'],
  ['たのしい', '楽しい', 'Vui vẻ', 'こころが わくわく する ようす'],
  ['おいしい', '美味しい', 'Ngon miệng', 'たべものが とても いい あじ'],
  ['やさしい', 'やさしい', 'Hiền lành / Dễ', 'かんたんで わかりやすい こと'],
  ['むずかしい', 'むずかしい', 'Khó khăn', 'すぐには できない こと'],
  ['はやい', '早い', 'Sớm / Nhanh', '時間が まにあう・スピードがある'],
  ['おそい', '遅い', 'Muộn / Chậm', '時間が すぎた・ゆっくりな ようす'],
  ['きれい', 'きれい', 'Đẹp / Sạch sẽ', 'うつくしくて ごみが ない こと'],
  ['しずか', '静か', 'Yên tĩnh', 'おとが あまり しない ようす'],
  ['げんき', '元気', 'Khỏe mạnh / Năng động', 'からだも こころも いっぱいな ようす'],
  ['すき', '好き', 'Thích', 'もっと やりたいと 思う こと'],
];

const EXTRA_LEVEL_VOCAB: Record<
  JlptLevel,
  [string, string, string, string][]
> = {
  N5: N5_CORE_WORDS,
  N4: [
    ['あんぜん', '安全', 'An toàn', 'あぶなくなくて 安心な こと'],
    ['べんり', '便利', 'Tiện lợi', '使いやすくて 助かる こと'],
    ['きけん', '危険', 'Nguy hiểm', 'けがをしそうで あぶない こと'],
    ['しっぱい', '失敗', 'Thất bại', 'うまく いかない こと'],
    ['せいこう', '成功', 'Thành công', 'ねらいどおり うまく いく こと'],
    ['れんらく', '連絡', 'Liên lạc', 'でんわや メールで 知らせる こと'],
    ['あんない', '案内', 'Hướng dẫn / Dẫn đường', '道や 場所を 教える こと'],
    ['よやく', '予約', 'Đặt trước', '先に 席や 時間を おさえる こと'],
    ['せつめい', '説明', 'Giải thích', 'わかりやすく 話す こと'],
    ['しつもん', '質問', 'Câu hỏi', 'わからない ことを 聞く こと'],
    ['へんじ', '返事', 'Câu trả lời / Hồi âm', '呼ばれて 答える こと'],
    ['おくりもの', '贈り物', 'Quà tặng', 'お祝いに あげる もの'],
    ['きせつ', '季節', 'Mùa trong năm', '春・夏・秋・冬の 4つの 時期'],
    ['くうこう', '空港', 'Sân bay', 'ひこうきが とびたつ 場所'],
    ['びじゅつかん', '美術館', 'Bảo tàng mỹ thuật', 'きれいな えや 作品を みる 所'],
    ['けしき', '景色', 'Phong cảnh', '目の前に 広がる ながめ'],
    ['ゆめ', '夢', 'Ước mơ / Giấc mơ', '将来 なりたい 大きな ねがい'],
    ['しょうらい', '将来', 'Tương lai', 'これから 先の 時間'],
    ['しゃかい', '社会', 'Xã hội', 'みんなが くらす 世の中'],
    ['きまり', '決まり', 'Quy tắc / Luật lệ', 'みんなが 守る ルール'],
  ],
  N3: [
    ['いけん', '意見', 'Ý kiến', 'ある 事柄に 対する 自分の 考え'],
    ['けっか', '結果', 'Kết quả', '行った あとに 出た まとめ'],
    ['りゆう', '理由', 'Lý do', 'そう なった もとの わけ'],
    ['きぼう', '希望', 'Hy vọng / Nguyện vọng', 'こう なって ほしいと 望む こと'],
    ['しんぱい', '心配', 'Lo lắng', '気がかりで 落ち着かない 気持ち'],
    ['あんしん', '安心', 'An tâm', '心配が なく ほっと する こと'],
    ['まんぞく', '満足', 'Hài lòng', '十分で 不満が ない 状態'],
    ['きょうみ', '興味', 'Hứng thú / Quan tâm', 'もっと 知りたいと 惹かれる 心'],
    ['かち', '価値', 'Giá trị', 'どれほど 大切で 役に立つか'],
    ['たいせつ', '大切', 'Quan trọng / Quý giá', 'なくしては ならない 大事な こと'],
    ['かんけい', '関係', 'Quan hệ / Liên quan', '二つの ものの つながり'],
    ['きかい', '機会', 'Cơ hội', 'ちょうど よい タイミング'],
    ['けいかく', '計画', 'Kế hoạch', '目標までの 手順を 決める こと'],
    ['じっけん', '実験', 'Thí nghiệm', '仮説を 実際に 試して 調べる こと'],
    ['きおく', '記憶', 'Ký ức / Trí nhớ', '覚えた ことを 頭に 残す こと'],
    ['ひみつ', '秘密', 'Bí mật', '他の 人に 隠して 言わない こと'],
  ],
  N2: [
    ['ぶんせき', '分析', 'Phân tích', '要素を 細かく 分けて 調べる こと'],
    ['ひかく', '比較', 'So sánh', '二つ 以上を 比べて 違いを 見る こと'],
    ['はんだん', '判断', 'Phán đoán / Quyết định', '事情を 見て 良し悪しを 決める こと'],
    ['かいけつ', '解決', 'Giải quyết', '問題や 困った 点を 片付ける こと'],
    ['えいきょう', '影響', 'Ảnh hưởng', '他の ものに 作用や 変化を 与える こと'],
    ['げんしょう', '現象', 'Hiện tượng', '自然や 社会に 目に見えて 現れる こと'],
    ['たいしょう', '対象', 'Đối tượng', '働きかけや 調査の 相手の もの'],
    ['しゅうせい', '修正', 'Chỉnh sửa', '誤りを 正しく 直す こと'],
    ['てきよう', '適用', 'Áp dụng', '規則や 法を あてはめて 使う こと'],
    ['じつげん', '実現', 'Hiện thực hóa', '計画や 理想を 本当に かなえる こと'],
    ['かくほ', '確保', 'Đảm bảo / Giữ vững', '必要な 分を 確実に おさえる こと'],
    ['きょうちょう', '強調', 'Nhấn mạnh', '大事な 部分を 特に 強く 示す こと'],
    ['ほしょう', '保証', 'Bảo đảm', '間違いや 欠陥が ないと 約束する こと'],
    ['せんたく', '選択', 'Lựa chọn', 'いくつもの 中から 一つを 選ぶ こと'],
  ],
  N1: [
    ['だきょう', '妥協', 'Thỏa hiệp', '双方が 譲り合って まとめる こと'],
    ['けねん', '懸念', 'Quan ngại', '悪影響を 気掛かりに 思う こと'],
    ['かっきてき', '画期的', 'Đột phá', '新しい 時代を 開くほど 優れている'],
    ['もうら', '網羅', 'Bao quát đầy đủ', '漏れなく すべて 取り入れる こと'],
    ['ほんしつ', '本質', 'Bản chất', '表面ではなく 根本の 性質'],
    ['矛盾', '矛盾', 'Mâu thuẫn (むじゅん)', '二つの ことが 食い違って 合わない こと'],
    ['そんちょう', '尊重', 'Tôn trọng', '相手の 価値や 意見を 大事に すること'],
    ['しんとう', '浸透', 'Thấm nhuần / Lan tỏa', '考えや 習慣が 広く 染みわたる こと'],
    ['しゅし', '趣旨', 'Mục đích / Ý chính', '話や 規則の 中心となる 狙い'],
    ['てってい', '徹底', 'Triệt để', '中途半端にせず 最後まで やり抜く こと'],
    ['ぼっしゅう', '没収', 'Tịch thu', '規則違反の ものを 取り上げる こと'],
    ['かんよ', '関与', 'Can dự / Tham gia', 'ある 事柄に 関係して かかわること'],
    ['じゅりつ', '樹立', 'Thiết lập (kỷ lục/chế độ)', '新しい 記録や 制度を 打ち立てること'],
    ['しゅうそく', '収束', 'Lắng xuống / Chấm dứt', '混乱や 流行が おさまって いくこと'],
  ],
};

function buildOmikujiBank(): Record<JlptLevel, OmikujiQuestion[]> {
  const levels: JlptLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];
  const bank: Record<JlptLevel, OmikujiQuestion[]> = {
    N5: [],
    N4: [],
    N3: [],
    N2: [],
    N1: [],
  };
  const seen = new Set<string>();

  const pushCard = (level: JlptLevel, q: OmikujiQuestion) => {
    const key = `${level}:${q.kind}:${q.promptJa}:${q.targetOption}`;
    if (seen.has(key)) return;
    seen.add(key);
    bank[level].push(q);
  };

  // 1) Curated core items first (balanced mix of easy/medium/hard)
  for (const lvl of levels) {
    CURATED_OMIKUJI_CORE[lvl].forEach((item, idx) => {
      const difficulty: GameDifficulty =
        idx % 3 === 0 ? 'easy' : idx % 3 === 1 ? 'medium' : 'hard';
      pushCard(lvl, { ...item, difficulty });
    });
  }

  // 2) Harvest Time, Weekday, Number & Counter entries into N5 (Hiragana-first!) & N4
  const handbookVocabEntries: {
    level: JlptLevel;
    difficulty: GameDifficulty;
    promptJa: string;
    readingJa: string;
    meaningVi: string;
    subHintJa: string;
  }[] = [];

  for (const b of BASIC_NUMBERS) {
    handbookVocabEntries.push({
      level: 'N5',
      difficulty: 'easy',
      promptJa: b.reading.split('/')[0].trim(),
      readingJa: `${b.reading}（${b.kanji}）`,
      meaningVi: `Số ${b.value}`,
      subHintJa: `かずの「${b.value}」`,
    });
  }
  for (const cat of TIME_CATEGORIES) {
    for (const item of cat.items) {
      handbookVocabEntries.push({
        level: 'N5',
        difficulty: 'easy',
        promptJa: item.reading.split('/')[0].trim(),
        readingJa: `${item.reading}（${item.jp}）`,
        meaningVi: item.vi,
        subHintJa: `じかんの ことば：${item.reading}`,
      });
    }
  }
  for (const m of MONTHS_OF_YEAR) {
    handbookVocabEntries.push({
      level: 'N5',
      difficulty: 'medium',
      promptJa: m.reading,
      readingJa: `${m.reading}（${m.kanji}）`,
      meaningVi: m.value,
      subHintJa: `いちねんの「${m.value}」`,
    });
  }
  for (const h of HOURS_LIST) {
    handbookVocabEntries.push({
      level: 'N5',
      difficulty: 'medium',
      promptJa: h.reading,
      readingJa: `${h.reading}（${h.kanji}）`,
      meaningVi: h.value,
      subHintJa: `とけいの「${h.value}」`,
    });
  }
  for (const min of MINUTES_LIST) {
    handbookVocabEntries.push({
      level: 'N5',
      difficulty: 'hard',
      promptJa: min.reading.split('/')[0].trim(),
      readingJa: `${min.reading}（${min.kanji}）`,
      meaningVi: min.value,
      subHintJa: `ふんの いいかた`,
    });
  }
  for (const wd of WEEKDAYS_LIST) {
    handbookVocabEntries.push({
      level: 'N5',
      difficulty: 'easy',
      promptJa: wd.reading,
      readingJa: `${wd.reading}（${wd.jp}）`,
      meaningVi: wd.vi,
      subHintJa: `ようび：${wd.reading}`,
    });
  }
  for (const md of MONTH_DAYS_LIST) {
    handbookVocabEntries.push({
      level: 'N4',
      difficulty: md.irregular ? 'hard' : 'medium',
      promptJa: md.kanji,
      readingJa: md.reading,
      meaningVi: md.value,
      subHintJa: `ひづけの 読み方：${md.reading}`,
    });
  }
  for (const cCat of COUNTER_TABLES) {
    for (const cItem of cCat.items) {
      handbookVocabEntries.push({
        level: cCat.id === 'tsu' || cCat.id === 'nin' ? 'N5' : 'N4',
        difficulty: cItem.irregular ? 'hard' : 'medium',
        promptJa: cCat.id === 'tsu' ? cItem.reading : cItem.jp,
        readingJa: `${cItem.reading} (${cCat.title})`,
        meaningVi: `${cItem.num} (${cCat.title.toLowerCase()})`,
        subHintJa: `${cCat.suffixReading}・${cItem.reading}`,
      });
    }
  }

  // Merge curated level vocab
  for (const lvl of levels) {
    for (const [kana, kanji, meaningVi, pureDef] of EXTRA_LEVEL_VOCAB[lvl]) {
      handbookVocabEntries.push({
        level: lvl,
        difficulty: lvl === 'N5' ? 'easy' : 'medium',
        promptJa: lvl === 'N5' ? kana : kanji,
        readingJa: lvl === 'N5' ? `${kana}（${kanji}）` : kana,
        meaningVi,
        subHintJa: pureDef,
      });
    }
  }

  // Pool of meanings and pureJa definitions per level for clean distractors
  const viPool = handbookVocabEntries.map((e) => e.meaningVi);
  const purePool = handbookVocabEntries.map((e) => e.subHintJa);

  handbookVocabEntries.forEach((entry, idx) => {
    pushCard(entry.level, {
      id: `omi-hb-${entry.level.toLowerCase()}-${idx + 1}`,
      kind: 'vocab',
      difficulty: entry.difficulty,
      luck: LUCKS[idx % LUCKS.length],
      stickNumber: STICK_NUMS[idx % STICK_NUMS.length],
      promptJa: entry.promptJa,
      readingJa: entry.readingJa,
      subHintJa: entry.subHintJa,
      targetOption: entry.meaningVi,
      options: pickDistractors(entry.meaningVi, viPool, idx + 3),
      pureJaTarget: entry.subHintJa,
      pureJaOptions: pickDistractors(entry.subHintJa, purePool, idx + 5),
      meaningVi: `${entry.promptJa} (${entry.readingJa}) = ${entry.meaningVi}`,
      explanationJa: `「${entry.promptJa}」は「${entry.readingJa}」と 読みます。`,
      audioText: entry.promptJa,
    });
  });

  // 3) Generate Grammar + Meaning cards from MINNA_VERB_FORMS (N5 uses Hiragana, N4-N1 uses Kanji+Kana)
  const verbMeanings = MINNA_VERB_FORMS.map((v) => v.meaningVi);
  const allTeForms = MINNA_VERB_FORMS.map((v) => v.te);
  const allNaiForms = MINNA_VERB_FORMS.map((v) => v.nai);
  const allTaForms = MINNA_VERB_FORMS.map((v) => v.ta);
  const allDictForms = MINNA_VERB_FORMS.map((v) => v.dict);

  MINNA_VERB_FORMS.forEach((verb, idx) => {
    const lvl: JlptLevel = verb.level;
    const isBeginner = lvl === 'N5';
    const baseWord = isBeginner ? verb.masu : verb.kanjiMasu;
    const teMeaning = `Chia thể て của 「${baseWord}」 (${verb.meaningVi})`;

    // A) Meaning question
    const pureVerbDef = `「${verb.masu}」（辞書形：${verb.dict}）`;
    pushCard(lvl, {
      id: `omi-vm-${verb.id}`,
      kind: 'vocab',
      difficulty: isBeginner ? 'easy' : 'medium',
      luck: LUCKS[idx % LUCKS.length],
      stickNumber: STICK_NUMS[idx % STICK_NUMS.length],
      promptJa: baseWord,
      readingJa: `${verb.masu} / ${verb.dict}`,
      subHintJa: pureVerbDef,
      targetOption: verb.meaningVi,
      options: pickDistractors(verb.meaningVi, verbMeanings, idx + 11),
      pureJaTarget: verb.dict,
      pureJaOptions: pickDistractors(verb.dict, allDictForms, idx + 13),
      meaningVi: `${baseWord} (${verb.dict}) = ${verb.meaningVi}`,
      explanationJa: `「${baseWord}」の 辞書形は「${verb.dict}」です。`,
      audioText: verb.masu,
    });

    // B) Te-form grammar drill
    pushCard(lvl, {
      id: `omi-vte-${verb.id}`,
      kind: 'grammar',
      difficulty: isBeginner ? 'medium' : 'hard',
      luck: LUCKS[(idx + 1) % LUCKS.length],
      stickNumber: STICK_NUMS[(idx + 1) % STICK_NUMS.length],
      promptJa: `「${baseWord}」 の て形（〜て ください）： （　） ください。`,
      readingJa: `Nhóm ${verb.group} · ${verb.dict}`,
      subHintJa: `Nhóm ${verb.group}: ${verb.masu} → ${verb.te}`,
      targetOption: verb.te,
      options: pickDistractors(verb.te, allTeForms, idx + 17),
      pureJaTarget: verb.te,
      pureJaOptions: pickDistractors(verb.te, allTeForms, idx + 17),
      meaningVi: teMeaning,
      explanationJa: `「${baseWord}」の て形は「${verb.te}」です。`,
      audioText: `${verb.te} ください。`,
    });

    // C) Nai-form grammar drill
    pushCard(lvl, {
      id: `omi-vnai-${verb.id}`,
      kind: 'grammar',
      difficulty: isBeginner ? 'medium' : 'hard',
      luck: LUCKS[(idx + 2) % LUCKS.length],
      stickNumber: STICK_NUMS[(idx + 2) % STICK_NUMS.length],
      promptJa: `「${baseWord}」 の ない形（phủ định）： （　） 。`,
      readingJa: `Nhóm ${verb.group} · ${verb.dict}`,
      subHintJa: `${verb.masu} → ${verb.nai}`,
      targetOption: verb.nai,
      options: pickDistractors(verb.nai, allNaiForms, idx + 19),
      pureJaTarget: verb.nai,
      pureJaOptions: pickDistractors(verb.nai, allNaiForms, idx + 19),
      meaningVi: `Thể phủ định ない của 「${baseWord}」 (${verb.meaningVi})`,
      explanationJa: `「${baseWord}」の ない形は「${verb.nai}」です。`,
      audioText: `${verb.nai}です。`,
    });

    // D) Ta-form grammar drill
    pushCard(lvl, {
      id: `omi-vta-${verb.id}`,
      kind: 'grammar',
      difficulty: 'hard',
      luck: LUCKS[(idx + 3) % LUCKS.length],
      stickNumber: STICK_NUMS[(idx + 3) % STICK_NUMS.length],
      promptJa: `きのう 「${baseWord}」 の た形（quá khứ）： （　） ことが あります。`,
      readingJa: `Nhóm ${verb.group} · ${verb.dict}`,
      subHintJa: `${verb.masu} → ${verb.ta}`,
      targetOption: verb.ta,
      options: pickDistractors(verb.ta, allTaForms, idx + 23),
      pureJaTarget: verb.ta,
      pureJaOptions: pickDistractors(verb.ta, allTaForms, idx + 23),
      meaningVi: `Thể quá khứ た của 「${baseWord}」 (${verb.meaningVi})`,
      explanationJa: `「${baseWord}」の た形は「${verb.ta}」です。`,
      audioText: `${verb.ta} ことが あります。`,
    });
  });

  // 4) Also import Lantern & Gate grammar/kanji items into N4..N1 (and Hiragana forms into N5)
  for (const lvl of levels) {
    for (const lan of LANTERN_GAME_BANK[lvl] ?? []) {
      const prompt = lvl === 'N5' ? lan.readingHint : lan.target;
      pushCard(lvl, {
        id: `omi-lan-${lan.id}`,
        kind: 'vocab',
        difficulty: lvl === 'N5' ? 'easy' : 'medium',
        luck: '中吉',
        stickNumber: STICK_NUMS[bank[lvl].length % STICK_NUMS.length],
        promptJa: prompt,
        readingJa: `${lan.readingHint}（${lan.target}）`,
        subHintJa: `読み：${lan.readingHint}`,
        targetOption: lan.promptVi,
        options: pickDistractors(lan.promptVi, viPool, bank[lvl].length + 7),
        pureJaTarget: lan.audioText,
        pureJaOptions: pickDistractors(
          lan.audioText,
          LANTERN_GAME_BANK[lvl].map((l) => l.audioText),
          bank[lvl].length + 3,
        ),
        meaningVi: `${lan.target} (${lan.readingHint}) = ${lan.promptVi}`,
        explanationJa: `「${lan.target}」は「${lan.readingHint}」と 読みます。`,
        audioText: lan.audioText,
      });
    }

    for (const g of GATE_GAME_BANK[lvl] ?? []) {
      const allGates = GATE_GAME_BANK[lvl].map((item) => item.correctGate);
      pushCard(lvl, {
        id: `omi-gate-${g.id}`,
        kind: 'grammar',
        difficulty: 'hard',
        luck: '大吉',
        stickNumber: STICK_NUMS[bank[lvl].length % STICK_NUMS.length],
        promptJa: `${g.beforeBlank} （　） ${g.afterBlank}`,
        readingJa: g.translationVi,
        subHintJa: `正しい 助詞・表現を 選ぼう`,
        targetOption: g.correctGate,
        options: pickDistractors(g.correctGate, allGates, bank[lvl].length + 5),
        pureJaTarget: g.correctGate,
        pureJaOptions: pickDistractors(
          g.correctGate,
          allGates,
          bank[lvl].length + 5,
        ),
        meaningVi: g.explanationVi,
        explanationJa: g.explanationVi,
        audioText: `${g.beforeBlank}${g.correctGate}${g.afterBlank}`,
      });
    }
  }

  // 5) Ensure each level reaches at least 200+ (300+ for N5) via clean authentic Japanese sentence patterns
  //    using N5->N1 vocab pairs (e.g. N1 は N2 です / N が すきです / N を ください)
  const minTargetByLevel: Record<JlptLevel, number> = {
    N5: 300,
    N4: 220,
    N3: 200,
    N2: 180,
    N1: 180,
  };

  for (const lvl of levels) {
    const minNeeded = minTargetByLevel[lvl];
    const lvlVerbs = MINNA_VERB_FORMS.filter((v) =>
      lvl === 'N5' ? v.level === 'N5' : v.level === lvl || v.level === 'N5',
    );
    let genIdx = 0;
    while (bank[lvl].length < minNeeded && genIdx < 400) {
      const v = lvlVerbs[genIdx % lvlVerbs.length];
      const baseW = lvl === 'N5' ? v.masu : v.kanjiMasu;
      const patternCycle = genIdx % 4;
      if (patternCycle === 0) {
        pushCard(lvl, {
          id: `omi-pat-${lvl.toLowerCase()}-masen-${genIdx}`,
          kind: 'grammar',
          difficulty: 'easy',
          luck: LUCKS[genIdx % LUCKS.length],
          stickNumber: STICK_NUMS[genIdx % STICK_NUMS.length],
          promptJa: `いっしょに 「${baseW}」 → Mời rủ lịch sự: （　） か。`,
          readingJa: `～ませんか (${v.meaningVi})`,
          subHintJa: `相手を さそう 言い方`,
          targetOption: v.masu.replace(/ます$/, 'ませんか'),
          options: pickDistractors(
            v.masu.replace(/ます$/, 'ませんか'),
            [
              v.masu.replace(/ます$/, 'ました'),
              v.te,
              v.nai,
              v.dict,
            ],
            genIdx + 1,
          ),
          pureJaTarget: v.masu.replace(/ます$/, 'ませんか'),
          pureJaOptions: pickDistractors(
            v.masu.replace(/ます$/, 'ませんか'),
            [v.masu.replace(/ます$/, 'ました'), v.te, v.nai, v.dict],
            genIdx + 1,
          ),
          meaningVi: `Cùng làm "${v.meaningVi}" với tôi không? (V ませんか)`,
          explanationJa: `「V ませんか」で ていねいに 相手を 誘います。`,
          audioText: `${v.masu.replace(/ます$/, 'ませんか')}。`,
        });
      } else if (patternCycle === 1) {
        pushCard(lvl, {
          id: `omi-pat-${lvl.toLowerCase()}-mashou-${genIdx}`,
          kind: 'grammar',
          difficulty: 'medium',
          luck: LUCKS[genIdx % LUCKS.length],
          stickNumber: STICK_NUMS[genIdx % STICK_NUMS.length],
          promptJa: `Hãy cùng 「${baseW}」 nào! → （　） ！`,
          readingJa: `～ましょう (${v.meaningVi})`,
          subHintJa: `「いっしょに ～ましょう」`,
          targetOption: v.masu.replace(/ます$/, 'ましょう'),
          options: pickDistractors(
            v.masu.replace(/ます$/, 'ましょう'),
            [v.masu.replace(/ます$/, 'ません'), v.te, v.ta, v.dict],
            genIdx + 2,
          ),
          pureJaTarget: v.masu.replace(/ます$/, 'ましょう'),
          pureJaOptions: pickDistractors(
            v.masu.replace(/ます$/, 'ましょう'),
            [v.masu.replace(/ます$/, 'ません'), v.te, v.ta, v.dict],
            genIdx + 2,
          ),
          meaningVi: `Cùng nhau "${v.meaningVi}" nào! (V ましょう)`,
          explanationJa: `「V ましょう」は 一緒に 行動する 提案です。`,
          audioText: `${v.masu.replace(/ます$/, 'ましょう')}。`,
        });
      } else if (patternCycle === 2) {
        pushCard(lvl, {
          id: `omi-pat-${lvl.toLowerCase()}-tai-${genIdx}`,
          kind: 'grammar',
          difficulty: 'medium',
          luck: LUCKS[genIdx % LUCKS.length],
          stickNumber: STICK_NUMS[genIdx % STICK_NUMS.length],
          promptJa: `わたしは 「${baseW}」 → Muốn làm: （　） です。`,
          readingJa: `～たいです (${v.meaningVi})`,
          subHintJa: `自分の 希望を 伝える 形`,
          targetOption: v.masu.replace(/ます$/, 'たい'),
          options: pickDistractors(
            v.masu.replace(/ます$/, 'たい'),
            [v.te, v.nai, v.ta, v.dict],
            genIdx + 3,
          ),
          pureJaTarget: v.masu.replace(/ます$/, 'たい'),
          pureJaOptions: pickDistractors(
            v.masu.replace(/ます$/, 'たい'),
            [v.te, v.nai, v.ta, v.dict],
            genIdx + 3,
          ),
          meaningVi: `Tôi muốn "${v.meaningVi}" (V ます bỏ ます + たいです).`,
          explanationJa: `「V たいです」は 自分の 希望を 表します。`,
          audioText: `${v.masu.replace(/ます$/, 'たい')}です。`,
        });
      } else {
        pushCard(lvl, {
          id: `omi-pat-${lvl.toLowerCase()}-teiru-${genIdx}`,
          kind: 'grammar',
          difficulty: 'hard',
          luck: LUCKS[genIdx % LUCKS.length],
          stickNumber: STICK_NUMS[genIdx % STICK_NUMS.length],
          promptJa: `いま 「${baseW}」 → Đang diễn ra: （　） います。`,
          readingJa: `～ています (${v.meaningVi})`,
          subHintJa: `現在の 進行・状態`,
          targetOption: v.te,
          options: pickDistractors(v.te, [v.masu, v.nai, v.ta, v.dict], genIdx + 4),
          pureJaTarget: v.te,
          pureJaOptions: pickDistractors(
            v.te,
            [v.masu, v.nai, v.ta, v.dict],
            genIdx + 4,
          ),
          meaningVi: `Đang thực hiện "${v.meaningVi}" (V ています).`,
          explanationJa: `「V て ＋ います」は 今 行っている 動作です。`,
          audioText: `${v.te} います。`,
        });
      }
      genIdx += 1;
    }
  }

  for (const lvl of levels) {
    const easy = bank[lvl].filter((c) => c.difficulty === 'easy');
    const med = bank[lvl].filter((c) => c.difficulty === 'medium');
    const hard = bank[lvl].filter((c) => c.difficulty === 'hard');
    const mixed: OmikujiQuestion[] = [];
    const maxLen = Math.max(easy.length, med.length, hard.length);
    for (let idx = 0; idx < maxLen; idx += 1) {
      if (idx < easy.length) mixed.push(easy[idx]);
      if (idx < med.length) mixed.push(med[idx]);
      if (idx < hard.length) mixed.push(hard[idx]);
    }
    bank[lvl] = mixed;
  }

  return bank;
}

export const OMIKUJI_GAME_BANK: Record<JlptLevel, OmikujiQuestion[]> =
  buildOmikujiBank();

const BACCARAT_CARDS_BY_LEVEL: Record<JlptLevel, BaccaratCard[]> = {
  // N5 intentionally stays Hiragana + easy Kanji (一〜十)
  N5: [
    { id: 'b-n5-1', displayJa: 'いち', readingJa: 'いち (一)', hintVi: '1', modValue: 1, suitJa: '桜' },
    { id: 'b-n5-2', displayJa: 'に', readingJa: 'に (二)', hintVi: '2', modValue: 2, suitJa: '竹' },
    { id: 'b-n5-3', displayJa: 'さん', readingJa: 'さん (三)', hintVi: '3', modValue: 3, suitJa: '鶴' },
    { id: 'b-n5-4', displayJa: 'よん', readingJa: 'よん (四)', hintVi: '4', modValue: 4, suitJa: '松' },
    { id: 'b-n5-5', displayJa: 'ご', readingJa: 'ご (五)', hintVi: '5', modValue: 5, suitJa: '桜' },
    { id: 'b-n5-6', displayJa: 'ろく', readingJa: 'ろく (六)', hintVi: '6', modValue: 6, suitJa: '竹' },
    { id: 'b-n5-7', displayJa: 'なな', readingJa: 'なな (七)', hintVi: '7', modValue: 7, suitJa: '鶴' },
    { id: 'b-n5-8', displayJa: 'はち', readingJa: 'はち (八)', hintVi: '8', modValue: 8, suitJa: '松' },
    { id: 'b-n5-9', displayJa: 'きゅう', readingJa: 'きゅう (九)', hintVi: '9', modValue: 9, suitJa: '桜' },
    { id: 'b-n5-0', displayJa: 'じゅう', readingJa: 'じゅう (十)', hintVi: '10 → 0 điểm', modValue: 0, suitJa: '竹' },
    { id: 'b-n5-k1', displayJa: '一', readingJa: 'いち', hintVi: '1', modValue: 1, suitJa: '鶴' },
    { id: 'b-n5-k2', displayJa: '二', readingJa: 'に', hintVi: '2', modValue: 2, suitJa: '松' },
    { id: 'b-n5-k3', displayJa: '三', readingJa: 'さん', hintVi: '3', modValue: 3, suitJa: '桜' },
    { id: 'b-n5-k5', displayJa: '五', readingJa: 'ご', hintVi: '5', modValue: 5, suitJa: '竹' },
    { id: 'b-n5-k8', displayJa: '八', readingJa: 'はち', hintVi: '8', modValue: 8, suitJa: '鶴' },
  ],
  N4: [
    { id: 'b-n4-1', displayJa: '一つ', readingJa: 'ひとつ', hintVi: '1 cái', modValue: 1, suitJa: '桜' },
    { id: 'b-n4-2', displayJa: '二つ', readingJa: 'ふたつ', hintVi: '2 cái', modValue: 2, suitJa: '竹' },
    { id: 'b-n4-3', displayJa: '三つ', readingJa: 'みっつ', hintVi: '3 cái', modValue: 3, suitJa: '鶴' },
    { id: 'b-n4-4', displayJa: '四つ', readingJa: 'よっつ', hintVi: '4 cái', modValue: 4, suitJa: '松' },
    { id: 'b-n4-5', displayJa: '五つ', readingJa: 'いつつ', hintVi: '5 cái', modValue: 5, suitJa: '桜' },
    { id: 'b-n4-6', displayJa: '六つ', readingJa: 'むっつ', hintVi: '6 cái', modValue: 6, suitJa: '竹' },
    { id: 'b-n4-7', displayJa: '七つ', readingJa: 'ななつ', hintVi: '7 cái', modValue: 7, suitJa: '鶴' },
    { id: 'b-n4-8', displayJa: '八つ', readingJa: 'やっつ', hintVi: '8 cái', modValue: 8, suitJa: '松' },
    { id: 'b-n4-9', displayJa: '九つ', readingJa: 'ここのつ', hintVi: '9 cái', modValue: 9, suitJa: '桜' },
    { id: 'b-n4-0', displayJa: '十', readingJa: 'とお', hintVi: '10 → 0 điểm', modValue: 0, suitJa: '竹' },
    { id: 'b-n4-h1', displayJa: '一人', readingJa: 'ひとり', hintVi: '1 người', modValue: 1, suitJa: '鶴' },
    { id: 'b-n4-h2', displayJa: '二人', readingJa: 'ふたり', hintVi: '2 người', modValue: 2, suitJa: '松' },
  ],
  N3: [
    { id: 'b-n3-1', displayJa: '一日', readingJa: 'ついたち', hintVi: 'Mùng 1', modValue: 1, suitJa: '桜' },
    { id: 'b-n3-2', displayJa: '二本', readingJa: 'にほん', hintVi: '2 cây', modValue: 2, suitJa: '竹' },
    { id: 'b-n3-3', displayJa: '三枚', readingJa: 'さんまい', hintVi: '3 tờ', modValue: 3, suitJa: '鶴' },
    { id: 'b-n3-4', displayJa: '四日', readingJa: 'よっか', hintVi: 'Mùng 4', modValue: 4, suitJa: '松' },
    { id: 'b-n3-5', displayJa: '五回', readingJa: 'ごかい', hintVi: '5 lần', modValue: 5, suitJa: '桜' },
    { id: 'b-n3-6', displayJa: '六本', readingJa: 'ろっぽん', hintVi: '6 cây', modValue: 6, suitJa: '竹' },
    { id: 'b-n3-7', displayJa: '七日', readingJa: 'なのか', hintVi: 'Mùng 7', modValue: 7, suitJa: '鶴' },
    { id: 'b-n3-8', displayJa: '八日', readingJa: 'ようか', hintVi: 'Mùng 8', modValue: 8, suitJa: '松' },
    { id: 'b-n3-9', displayJa: '九日', readingJa: 'ここのか', hintVi: 'Mùng 9', modValue: 9, suitJa: '桜' },
    { id: 'b-n3-0', displayJa: '十日', readingJa: 'とおか', hintVi: 'Mùng 10 → 0', modValue: 0, suitJa: '竹' },
  ],
  N2: [
    { id: 'b-n2-1', displayJa: '一冊', readingJa: 'いっさつ', hintVi: '1 cuốn', modValue: 1, suitJa: '桜' },
    { id: 'b-n2-2', displayJa: '二人', readingJa: 'ふたり', hintVi: '2 người', modValue: 2, suitJa: '竹' },
    { id: 'b-n2-3', displayJa: '三匹', readingJa: 'さんびき', hintVi: '3 con', modValue: 3, suitJa: '鶴' },
    { id: 'b-n2-4', displayJa: '四階', readingJa: 'よんかい', hintVi: 'Tầng 4', modValue: 4, suitJa: '松' },
    { id: 'b-n2-5', displayJa: '五軒', readingJa: 'ごけん', hintVi: '5 căn', modValue: 5, suitJa: '桜' },
    { id: 'b-n2-6', displayJa: '六足', readingJa: 'ろくそく', hintVi: '6 đôi', modValue: 6, suitJa: '竹' },
    { id: 'b-n2-7', displayJa: '七分', readingJa: 'ななふん', hintVi: '7 phút', modValue: 7, suitJa: '鶴' },
    { id: 'b-n2-8', displayJa: '八軒', readingJa: 'はっけん', hintVi: '8 căn', modValue: 8, suitJa: '松' },
    { id: 'b-n2-9', displayJa: '九歳', readingJa: 'きゅうさい', hintVi: '9 tuổi', modValue: 9, suitJa: '桜' },
    { id: 'b-n2-0', displayJa: '百円', readingJa: 'ひゃくえん', hintVi: '100 → 0', modValue: 0, suitJa: '竹' },
  ],
  N1: [
    { id: 'b-n1-1', displayJa: '壱', readingJa: 'いち', hintVi: 'Đại tự 1', modValue: 1, suitJa: '桜' },
    { id: 'b-n1-2', displayJa: '弐', readingJa: 'に', hintVi: 'Đại tự 2', modValue: 2, suitJa: '竹' },
    { id: 'b-n1-3', displayJa: '参', readingJa: 'さん', hintVi: 'Đại tự 3', modValue: 3, suitJa: '鶴' },
    { id: 'b-n1-4', displayJa: '肆', readingJa: 'し', hintVi: 'Đại tự 4', modValue: 4, suitJa: '松' },
    { id: 'b-n1-5', displayJa: '伍', readingJa: 'ご', hintVi: 'Đại tự 5', modValue: 5, suitJa: '桜' },
    { id: 'b-n1-6', displayJa: '陸', readingJa: 'ろく', hintVi: 'Đại tự 6', modValue: 6, suitJa: '竹' },
    { id: 'b-n1-7', displayJa: '漆', readingJa: 'しち', hintVi: 'Đại tự 7', modValue: 7, suitJa: '鶴' },
    { id: 'b-n1-8', displayJa: '捌', readingJa: 'はち', hintVi: 'Đại tự 8', modValue: 8, suitJa: '松' },
    { id: 'b-n1-9', displayJa: '玖', readingJa: 'きゅう', hintVi: 'Đại tự 9', modValue: 9, suitJa: '桜' },
    { id: 'b-n1-0', displayJa: '拾', readingJa: 'じゅう', hintVi: 'Đại tự 10 → 0', modValue: 0, suitJa: '竹' },
  ],
};

function cardValueNameJa(val: number): string {
  const names = [
    'ゼロ',
    'いち',
    'に',
    'さん',
    'よん',
    'ご',
    'ろく',
    'なな',
    'はち',
    'きゅう',
  ];
  return names[val] ?? String(val);
}

function buildAllBaccaratBank(): Record<JlptLevel, BaccaratRound[]> {
  const targets: Record<JlptLevel, number> = {
    N5: 300,
    N4: 220,
    N3: 200,
    N2: 180,
    N1: 180,
  };
  const levels: JlptLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];
  const bank: Record<JlptLevel, BaccaratRound[]> = {
    N5: [],
    N4: [],
    N3: [],
    N2: [],
    N1: [],
  };

  for (const level of levels) {
    const deck = BACCARAT_CARDS_BY_LEVEL[level];
    const n = deck.length;
    const seen = new Set<string>();
    const target = targets[level];
    const tieNeed = Math.floor(target * 0.2);
    const playerNeed = Math.ceil((target - tieNeed) / 2);
    const bankerNeed = target - tieNeed - playerNeed;

    const buckets: Record<BaccaratWinner, BaccaratRound[]> = {
      player: [],
      banker: [],
      tie: [],
    };
    const needByWinner: Record<BaccaratWinner, number> = {
      player: playerNeed,
      banker: bankerNeed,
      tie: tieNeed,
    };

    outer: for (let step = 0; step < 5; step += 1) {
      for (let i = 0; i < n; i += 1) {
        for (let j = 0; j < n; j += 1) {
          if (i === j) continue;
          for (let k = 0; k < n; k += 1) {
            if (
              buckets.player.length >= needByWinner.player &&
              buckets.banker.length >= needByWinner.banker &&
              buckets.tie.length >= needByWinner.tie
            ) {
              break outer;
            }
            const l = (i * 3 + j * 5 + k * 7 + step * 11 + 1) % n;
            if (k === l || (i === k && j === l)) continue;
            const pc1 = deck[i];
            const pc2 = deck[j];
            const bc1 = deck[k];
            const bc2 = deck[l];
            const sig = `${pc1.id}|${pc2.id}|${bc1.id}|${bc2.id}`;
            if (seen.has(sig)) continue;
            seen.add(sig);

            const rawP = pc1.modValue + pc2.modValue;
            const rawB = bc1.modValue + bc2.modValue;
            const playerTotal = rawP % 10;
            const bankerTotal = rawB % 10;
            const winner: BaccaratWinner =
              playerTotal > bankerTotal
                ? 'player'
                : bankerTotal > playerTotal
                  ? 'banker'
                  : 'tie';
            if (buckets[winner].length >= needByWinner[winner]) continue;

            const isNatural = playerTotal >= 8 || bankerTotal >= 8;
            const difficulty: GameDifficulty =
              winner === 'tie' ||
              (Math.abs(playerTotal - bankerTotal) <= 1 &&
                (rawP >= 10 || rawB >= 10))
                ? 'hard'
                : rawP >= 10 || rawB >= 10
                  ? 'medium'
                  : 'easy';

            const winnerLabelJa =
              winner === 'player'
                ? '子（コ）の 勝ち！'
                : winner === 'banker'
                  ? '親（オヤ）の 勝ち！'
                  : '引き分け（タイ）！';
            const explanationJa = `${winnerLabelJa} 子: ${pc1.displayJa}＋${pc2.displayJa}＝${playerTotal} ／ 親: ${bc1.displayJa}＋${bc2.displayJa}＝${bankerTotal}`;
            const explanationVi =
              winner === 'player'
                ? `Bên 子 (Ko) thắng ${playerTotal} so với ${bankerTotal}!`
                : winner === 'banker'
                  ? `Bên 親 (Oya) thắng ${bankerTotal} so với ${playerTotal}!`
                  : `Hòa nhau cùng ${playerTotal} điểm!`;
            const audioJa = `${winnerLabelJa} 子は ${cardValueNameJa(playerTotal)}、親は ${cardValueNameJa(bankerTotal)} です。`;

            buckets[winner].push({
              id: `bac-${level.toLowerCase()}-${winner}-${buckets[winner].length + 1}`,
              level,
              difficulty,
              playerCards: [pc1, pc2],
              bankerCards: [bc1, bc2],
              playerTotal,
              bankerTotal,
              winner,
              isNatural,
              explanationJa,
              explanationVi,
              audioJa,
            });
          }
        }
      }
    }

    // Interleave player, banker, and tie evenly across the whole deck (including first 50 Free rounds)
    const maxLen = Math.max(
      buckets.player.length,
      buckets.banker.length,
      buckets.tie.length,
    );
    const merged: BaccaratRound[] = [];
    for (let idx = 0; idx < maxLen; idx += 1) {
      if (idx < buckets.player.length) merged.push(buckets.player[idx]);
      if (idx < buckets.banker.length) merged.push(buckets.banker[idx]);
      if (idx < buckets.tie.length) merged.push(buckets.tie[idx]);
    }
    bank[level] = merged.map((item, idx) => ({
      ...item,
      id: `bac-${level.toLowerCase()}-${idx + 1}`,
    }));
  }
  return bank;
}

export const BACCARAT_GAME_BANK: Record<JlptLevel, BaccaratRound[]> =
  buildAllBaccaratBank();

export function buildBaccaratRounds(level: JlptLevel): BaccaratRound[] {
  return shuffleItems(BACCARAT_GAME_BANK[level] ?? BACCARAT_GAME_BANK.N5);
}

function makeChohanRound(
  id: string,
  level: JlptLevel,
  difficulty: GameDifficulty,
  redCount: 0 | 1 | 2 | 3 | 4,
  clueJa: string,
  hintVi: string,
): ChohanRound {
  const whiteCount = (4 - redCount) as 0 | 1 | 2 | 3 | 4;
  const comboMap: Record<number, ChohanTileCombo> = {
    4: 'red4',
    3: 'red3white1',
    2: 'red2white2',
    1: 'red1white3',
    0: 'white4',
  };
  const parity: ChohanParity = redCount % 2 === 0 ? 'cho' : 'han';
  const countWord = ['ゼロ', 'ひとつ', 'ふたつ', 'みっつ', 'よっつ'];
  const parityJa = parity === 'cho' ? '丁（ちょう・偶数）' : '半（はん・奇数）';
  const explanationJa = `${parityJa}！ 赤が ${countWord[redCount]}、白が ${countWord[whiteCount]} です。`;
  const audioJa =
    parity === 'cho'
      ? `ちょう！赤が ${countWord[redCount]}、白が ${countWord[whiteCount]} です。`
      : `はん！赤が ${countWord[redCount]}、白が ${countWord[whiteCount]} です。`;

  return {
    id,
    level,
    difficulty,
    redCount,
    whiteCount,
    combo: comboMap[redCount],
    parity,
    clueJa,
    hintVi,
    explanationJa,
    audioJa,
  };
}

// Verified 1..4 mora/character words for exact 文字数 clues (programmatically length-checked below)
const EXACT_LENGTH_KANA_WORDS: { word: string; len: 1 | 2 | 3 | 4; meaning: string }[] = [
  { word: 'き', len: 1, meaning: 'Cây (木)' },
  { word: 'て', len: 1, meaning: 'Bàn tay (手)' },
  { word: 'め', len: 1, meaning: 'Đôi mắt (目)' },
  { word: 'ひ', len: 1, meaning: 'Ngọn lửa (火)' },
  { word: 'は', len: 1, meaning: 'Răng / Lá (歯・葉)' },
  { word: 'か', len: 1, meaning: 'Muỗi (蚊)' },
  { word: 'ねこ', len: 2, meaning: 'Con mèo' },
  { word: 'いぬ', len: 2, meaning: 'Con chó' },
  { word: 'ゆめ', len: 2, meaning: 'Giấc mơ' },
  { word: 'ほし', len: 2, meaning: 'Ngôi sao' },
  { word: 'はな', len: 2, meaning: 'Hoa' },
  { word: 'やま', len: 2, meaning: 'Núi' },
  { word: 'かわ', len: 2, meaning: 'Sông' },
  { word: 'あめ', len: 2, meaning: 'Mưa' },
  { word: 'そら', len: 2, meaning: 'Bầu trời' },
  { word: 'うみ', len: 2, meaning: 'Biển' },
  { word: 'みず', len: 2, meaning: 'Nước' },
  { word: 'くも', len: 2, meaning: 'Đám mây' },
  { word: 'かぜ', len: 2, meaning: 'Gió' },
  { word: 'とり', len: 2, meaning: 'Con chim' },
  { word: 'ふね', len: 2, meaning: 'Con thuyền' },
  { word: 'さくら', len: 3, meaning: 'Hoa anh đào' },
  { word: 'くるま', len: 3, meaning: 'Ô tô' },
  { word: 'でんわ', len: 3, meaning: 'Điện thoại' },
  { word: 'りんご', len: 3, meaning: 'Quả táo' },
  { word: 'みかん', len: 3, meaning: 'Quả quýt' },
  { word: 'バナナ', len: 3, meaning: 'Quả chuối' },
  { word: 'つくえ', len: 3, meaning: 'Cái bàn' },
  { word: 'たまご', len: 3, meaning: 'Quả trứng' },
  { word: 'こころ', len: 3, meaning: 'Trái tim' },
  { word: 'みどり', len: 3, meaning: 'Màu xanh lá' },
  { word: 'てがみ', len: 3, meaning: 'Bức thư' },
  { word: 'かぞく', len: 3, meaning: 'Gia đình' },
  { word: 'ともだち', len: 4, meaning: 'Bạn bè' },
  { word: 'えんぴつ', len: 4, meaning: 'Bút chì' },
  { word: 'せんせい', len: 4, meaning: 'Thầy cô' },
  { word: 'がくせい', len: 4, meaning: 'Học sinh' },
  { word: 'しんぶん', len: 4, meaning: 'Tờ báo' },
  { word: 'おんがく', len: 4, meaning: 'Âm nhạc' },
  { word: 'りょうり', len: 4, meaning: 'Nấu ăn' },
  { word: 'まいにち', len: 4, meaning: 'Mỗi ngày' },
  { word: 'あさって', len: 4, meaning: 'Ngày kia' },
  { word: 'たべもの', len: 4, meaning: 'Đồ ăn' },
  { word: 'のみもの', len: 4, meaning: 'Đồ uống' },
  { word: 'くだもの', len: 4, meaning: 'Hoa quả' },
  { word: 'がっこう', len: 4, meaning: 'Trường học' },
  { word: 'しゃしん', len: 4, meaning: 'Bức ảnh' },
  { word: 'けしゴム', len: 4, meaning: 'Cục tẩy' },
];

// Verified exact 1..4 stroke Kanji bank for N4..N1 stroke count clues
const VERIFIED_STROKE_KANJI: { char: string; strokes: 1 | 2 | 3 | 4; reading: string }[] = [
  { char: '一', strokes: 1, reading: 'いち' },
  { char: '二', strokes: 2, reading: 'に' },
  { char: '人', strokes: 2, reading: 'ひと' },
  { char: '入', strokes: 2, reading: 'いり' },
  { char: '八', strokes: 2, reading: 'はち' },
  { char: '十', strokes: 2, reading: 'じゅう' },
  { char: '九', strokes: 2, reading: 'きゅう' },
  { char: '七', strokes: 2, reading: 'しち' },
  { char: '力', strokes: 2, reading: 'ちから' },
  { char: '刀', strokes: 2, reading: 'かたな' },
  { char: '丁', strokes: 2, reading: 'ちょう' },
  { char: '山', strokes: 3, reading: 'やま' },
  { char: '川', strokes: 3, reading: 'かわ' },
  { char: '口', strokes: 3, reading: 'くち' },
  { char: '大', strokes: 3, reading: 'おお' },
  { char: '小', strokes: 3, reading: 'ちい' },
  { char: '女', strokes: 3, reading: 'おんな' },
  { char: '子', strokes: 3, reading: 'こ' },
  { char: '土', strokes: 3, reading: 'つち' },
  { char: '上', strokes: 3, reading: 'うえ' },
  { char: '下', strokes: 3, reading: 'した' },
  { char: '千', strokes: 3, reading: 'せん' },
  { char: '万', strokes: 3, reading: 'まん' },
  { char: '夕', strokes: 3, reading: 'ゆう' },
  { char: '工', strokes: 3, reading: 'こう' },
  { char: '木', strokes: 4, reading: 'き' },
  { char: '火', strokes: 4, reading: 'ひ' },
  { char: '水', strokes: 4, reading: 'みず' },
  { char: '日', strokes: 4, reading: 'ひ' },
  { char: '月', strokes: 4, reading: 'つき' },
  { char: '円', strokes: 4, reading: 'えん' },
  { char: '手', strokes: 4, reading: 'て' },
  { char: '中', strokes: 4, reading: 'なか' },
  { char: '今', strokes: 4, reading: 'いま' },
  { char: '友', strokes: 4, reading: 'とも' },
  { char: '天', strokes: 4, reading: 'てん' },
  { char: '五', strokes: 4, reading: 'ご' },
  { char: '六', strokes: 4, reading: 'ろく' },
  { char: '少', strokes: 4, reading: 'すこ' },
  { char: '心', strokes: 4, reading: 'こころ' },
  { char: '文', strokes: 4, reading: 'ぶん' },
  { char: '犬', strokes: 4, reading: 'いぬ' },
  { char: '王', strokes: 4, reading: 'おう' },
  { char: '元', strokes: 4, reading: 'もと' },
];

function buildAllChohanBank(): Record<JlptLevel, ChohanRound[]> {
  const levels: JlptLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];
  const bank: Record<JlptLevel, ChohanRound[]> = {
    N5: [],
    N4: [],
    N3: [],
    N2: [],
    N1: [],
  };
  const seenClues = new Set<string>();

  const pushClue = (
    level: JlptLevel,
    difficulty: GameDifficulty,
    redCount: 0 | 1 | 2 | 3 | 4,
    clueJa: string,
    hintVi: string,
  ) => {
    if (seenClues.has(`${level}:${clueJa}`)) return;
    seenClues.add(`${level}:${clueJa}`);
    bank[level].push(
      makeChohanRound(
        `cho-${level.toLowerCase()}-${bank[level].length + 1}`,
        level,
        difficulty,
        redCount,
        clueJa,
        hintVi,
      ),
    );
  };

  // Verified word-length clues across N5 (easy/medium) & N4
  const jaNumWords = ['ゼロ', 'ひとつ', 'ふたつ', 'みっつ', 'よっつ'] as const;
  const kanaNumWords = ['れい', 'いち', 'に', 'さん', 'よん'] as const;

  for (const w of EXACT_LENGTH_KANA_WORDS) {
    if ([...w.word].length !== w.len) continue;
    const white = (4 - w.len) as 0 | 1 | 2 | 3 | 4;
    pushClue(
      'N5',
      w.len <= 2 ? 'easy' : 'medium',
      w.len,
      `「${w.word}」の もじの かずと おなじだけ 赤が あります。`,
      `Từ 「${w.word}」 (${w.meaning}) có ${w.len} chữ → ${w.len} Đỏ, ${white} Trắng`,
    );
    pushClue(
      'N5',
      'medium',
      white,
      `「${w.word}」の ひらがなの かずだけ 白が あります！（ぜんぶで よっつ）`,
      `Từ 「${w.word}」 (${w.meaning}) có ${w.len} chữ Trắng → còn ${white} Đỏ`,
    );
    pushClue(
      'N4',
      'medium',
      w.len,
      `「${w.word}」（${w.meaning}）の 文字数と同じ枚数の赤が入っています。`,
      `Số chữ của 「${w.word}」 = ${w.len} Đỏ`,
    );
  }

  // Easy & Medium Hiragana arithmetic & counter clues for N5 (targeting 300+ unique)
  const n5Subjects = [
    'きょうの おさらには、',
    'つぼの なかには、',
    'てーぶるの うえの さらは、',
    'ただしい こたえは、',
    'よく きいてね！',
    'こまは ぜんぶで よっつ。',
    'いま つぼに はいっているのは、',
    'つぎの しょうぶ！',
    'はるせんせいの ヒント：',
    'ちゅうもく！',
    'さあ かぞえよう！',
    'かくれているのは、',
    'こんどの おだいは、',
    'れんしゅうだい：',
    'テストだよ！',
    'おみごと？',
  ];
  const counts: (0 | 1 | 2 | 3 | 4)[] = [0, 1, 2, 3, 4];
  for (const prefix of n5Subjects) {
    for (const r of counts) {
      const w = (4 - r) as 0 | 1 | 2 | 3 | 4;
      pushClue(
        'N5',
        'easy',
        r,
        `${prefix} 赤が ${jaNumWords[r]}、白が ${jaNumWords[w]} です。`,
        `Đỏ ${jaNumWords[r]} (${r}), Trắng ${jaNumWords[w]} (${w})`,
      );
      if (bank.N5.length < 300) {
        pushClue(
          'N5',
          'hard',
          r,
          `${prefix} 白が ${kanaNumWords[w]}まい。では 赤は なんまい？`,
          `Trắng ${w} miếng → còn ${r} Đỏ`,
        );
      }
    }
  }

  // Exact arithmetic sums & differences for N5..N2
  for (let a = 0; a <= 4; a += 1) {
    for (let b = 0; b <= 4; b += 1) {
      const sum = a + b;
      if (sum <= 4) {
        const r = sum as 0 | 1 | 2 | 3 | 4;
        pushClue(
          'N5',
          'medium',
          r,
          `「${kanaNumWords[a]}」 たす 「${kanaNumWords[b]}」 ＝ 赤の かずです。`,
          `${a} + ${b} = ${r} Đỏ`,
        );
        pushClue(
          'N4',
          'easy',
          r,
          `${a}つ と ${b}つ を 足した 数が 赤の 枚数です。`,
          `${a} + ${b} = ${r} Đỏ`,
        );
        pushClue(
          'N2',
          'medium',
          ((4 - r) as 0 | 1 | 2 | 3 | 4),
          `白の 数は「${kanaNumWords[a]}」＋「${kanaNumWords[b]}」の 合計です。`,
          `Trắng = ${a} + ${b} = ${r} → Đỏ = ${4 - r}`,
        );
      }
      if (a >= b) {
        const diff = (a - b) as 0 | 1 | 2 | 3 | 4;
        pushClue(
          'N5',
          'hard',
          diff,
          `「${jaNumWords[a]}」 から 「${jaNumWords[b]}」 を ひくと 赤の かず！`,
          `${a} − ${b} = ${diff} Đỏ`,
        );
        pushClue(
          'N4',
          'hard',
          diff,
          `${a} から ${b} を 引いた 分だけ 赤い こまが あります。`,
          `${a} − ${b} = ${diff} Đỏ`,
        );
      }
    }
  }

  // Verified Kanji Stroke Count clues across N4, N3, N2, N1 (200+ each!)
  const strokePhrases = [
    (c: string) => `漢字「${c}」の 画数と 同じ 数だけ 赤が あります。`,
    (c: string) => `「${c}」を書く 画数が 赤の 枚数（合計 四つ）。`,
    (c: string) => `四つのうち「${c}」の 画数ぶん だけ 赤い こま！`,
    (c: string) => `「${c}」という 漢字の 画数 ＝ 赤の数。`,
  ];
  const whiteStrokePhrases = [
    (c: string) => `漢字「${c}」の 画数と 同じ 数だけ 白が あります！`,
    (c: string) => `「${c}」の 画数ぶん だけ 白い こま（残りは 赤）。`,
  ];

  for (const k of VERIFIED_STROKE_KANJI) {
    const r = k.strokes;
    const w = (4 - r) as 0 | 1 | 2 | 3 | 4;
    strokePhrases.forEach((fmt, pIdx) => {
      const targetLvl: JlptLevel =
        pIdx === 0 ? 'N3' : pIdx === 1 ? 'N4' : pIdx === 2 ? 'N2' : 'N1';
      pushClue(
        targetLvl,
        k.strokes >= 3 ? 'medium' : 'easy',
        r,
        fmt(k.char),
        `Chữ 「${k.char}」 có ${k.strokes} nét → ${r} Đỏ, ${w} Trắng`,
      );
    });
    whiteStrokePhrases.forEach((fmt, pIdx) => {
      const targetLvl: JlptLevel = pIdx === 0 ? 'N3' : 'N2';
      pushClue(
        targetLvl,
        'hard',
        w,
        fmt(k.char),
        `Chữ 「${k.char}」 có ${k.strokes} nét Trắng → còn ${w} Đỏ`,
      );
    });
  }

  // N4..N1 Relational, Calendar & Daiji clues to reach 200+ each cleanly
  const calendarClues: [JlptLevel, GameDifficulty, 0 | 1 | 2 | 3 | 4, string, string][] = [
    ['N4', 'medium', 1, '「ついたち」の 日付と 同じ 数の 赤が あります。', 'ついたち = Mùng 1 → 1 Đỏ'],
    ['N4', 'medium', 2, '「ふつか」の 日付と 同じ 数の 赤が あります。', 'ふつか = Mùng 2 → 2 Đỏ'],
    ['N4', 'medium', 3, '「みっか」の 日付と 同じ 数の 赤が あります。', 'みっか = Mùng 3 → 3 Đỏ'],
    ['N4', 'medium', 4, '「よっか」の 日付と 同じ 数の 赤が あります。', 'よっか = Mùng 4 → 4 Đỏ'],
    ['N4', 'hard', 2, '白と 赤は おなじ かずずつ 入っています。', '2 Đỏ 2 Trắng'],
    ['N3', 'hard', 3, '赤は 白より ふたつ 多い です（ぜんぶで 4つ）。', 'R - W = 2 → 3 Đỏ, 1 Trắng'],
    ['N3', 'hard', 1, '白は 赤より ふたつ 多い です（ぜんぶで 4つ）。', 'W - R = 2 → 1 Đỏ, 3 Trắng'],
    ['N2', 'medium', 2, '「赤と 白は 半々（はんはん）」です。', 'Chia đôi 2 Đỏ, 2 Trắng'],
    ['N2', 'hard', 3, '「白は ひとつ しか ありません」。', 'Chỉ có 1 Trắng → 3 Đỏ'],
    ['N2', 'hard', 1, '「赤は ひとつ しか ありません」。', 'Chỉ có 1 Đỏ → 3 Trắng'],
    ['N2', 'hard', 2, '「一石二鳥」の 「鳥」の 数だけ 赤が あります。', '二鳥 = 2 → 2 Đỏ'],
    ['N1', 'hard', 1, '「紅一点（こういってん）」のごとく 赤は ただ 一つ！', '1 Đỏ'],
    ['N1', 'hard', 4, '「四面」すべて 紅（くれない）に 染まって おる！', '4 Đỏ'],
    ['N1', 'hard', 0, '「零（れい）」と 同じく、赤き こまは 皆無（かいむ）なり！', '0 Đỏ, 4 Trắng'],
  ];
  for (const [lvl, diff, red, clue, hint] of calendarClues) {
    pushClue(lvl, diff, red, clue, hint);
  }

  // Ensure every N4..N1 hits >= 180-220 distinct authentic clues using varied counters & Daiji
  const counterUnitsByLevel: Record<
    Exclude<JlptLevel, 'N5'>,
    { label: string; words: readonly [number, string, string][] }[]
  > = {
    N4: [
      {
        label: '枚 (tờ)',
        words: [
          [0, 'ゼロ枚', '0 tờ'],
          [1, '一枚（いちまい）', '1 tờ'],
          [2, '二枚（にまい）', '2 tờ'],
          [3, '三枚（さんまい）', '3 tờ'],
          [4, '四枚（よんまい）', '4 tờ'],
        ],
      },
      {
        label: '本 (cây)',
        words: [
          [0, '一本も なく', '0 cây'],
          [1, '一本（いっぽん）ぶん', '1 cây'],
          [2, '二本（にほん）ぶん', '2 cây'],
          [3, '三本（さんぼん）ぶん', '3 cây'],
          [4, '四本（よんほん）ぶん', '4 cây'],
        ],
      },
      {
        label: '冊 (cuốn)',
        words: [
          [0, '一冊も なく', '0 cuốn'],
          [1, '一冊（いっさつ）', '1 cuốn'],
          [2, '二冊（にさつ）', '2 cuốn'],
          [3, '三冊（さんさつ）', '3 cuốn'],
          [4, '四冊（よんさつ）', '4 cuốn'],
        ],
      },
    ],
    N3: [
      {
        label: '回 (lần)',
        words: [
          [0, 'ゼロ回', '0 lần'],
          [1, '一回（いっかい）', '1 lần'],
          [2, '二回（にかい）', '2 lần'],
          [3, '三回（さんかい）', '3 lần'],
          [4, '四回（よんかい）', '4 lần'],
        ],
      },
      {
        label: '個 (cái nhỏ)',
        words: [
          [0, '一個も なく', '0 cái'],
          [1, '一個（いっこ）', '1 cái'],
          [2, '二個（にこ）', '2 cái'],
          [3, '三個（さんこ）', '3 cái'],
          [4, '四個（よんこ）', '4 cái'],
        ],
      },
      {
        label: '匹 (con vật)',
        words: [
          [0, '一匹も おらず', '0 con'],
          [1, '一匹（いっぴき）', '1 con'],
          [2, '二匹（にひき）', '2 con'],
          [3, '三匹（さんびき）', '3 con'],
          [4, '四匹（よんひき）', '4 con'],
        ],
      },
    ],
    N2: [
      {
        label: '軒 (căn nhà)',
        words: [
          [0, 'ゼロ軒', '0 căn'],
          [1, '一軒（いっけん）', '1 căn'],
          [2, '二軒（にけん）', '2 căn'],
          [3, '三軒（さんげん）', '3 căn'],
          [4, '四軒（よんけん）', '4 căn'],
        ],
      },
      {
        label: '足 (đôi giày)',
        words: [
          [0, '一足も なく', '0 đôi'],
          [1, '一足（いっそく）', '1 đôi'],
          [2, '二足（にそく）', '2 đôi'],
          [3, '三足（さんぞく）', '3 đôi'],
          [4, '四足（よんそく）', '4 đôi'],
        ],
      },
      {
        label: '杯 (ly/cốc)',
        words: [
          [0, '一杯も なく', '0 ly'],
          [1, '一杯（いっぱい）', '1 ly'],
          [2, '二杯（にはい）', '2 ly'],
          [3, '三杯（さんばい）', '3 ly'],
          [4, '四杯（よんはい）', '4 ly'],
        ],
      },
    ],
    N1: [
      {
        label: '大字 (Đại tự)',
        words: [
          [0, '「零（れい）」が 示す 数', 'Đại tự 0'],
          [1, '「壱（いち）」が 示す 数', 'Đại tự 1'],
          [2, '「弐（に）」が 示す 数', 'Đại tự 2'],
          [3, '「参（さん）」が 示す 数', 'Đại tự 3'],
          [4, '「肆（し）」が 示す 数', 'Đại tự 4'],
        ],
      },
      {
        label: '四字・漢文 (Hán văn)',
        words: [
          [0, '皆無（かいむ）すなわち ゼロ', 'Không có (0)'],
          [1, '唯一無二（ゆいいつむに）の 1', 'Duy nhất 1'],
          [2, '一対（いっつい）の 2', 'Một đôi (2)'],
          [3, '三顧の礼（さんこのれい）の 3', '3 lần (3)'],
          [4, '四方八方（しほうはっぽう）の 四', '4 phương (4)'],
        ],
      },
    ],
  };

  const levelTargets: Record<Exclude<JlptLevel, 'N5'>, number> = {
    N4: 220,
    N3: 200,
    N2: 180,
    N1: 180,
  };
  const frames = [
    (phrase: string, isRed: boolean) =>
      isRed
        ? `壺の 中には 赤い こまが ${phrase} 入って おります。`
        : `白い こまが ${phrase}。では 赤い こまは いくつ？`,
    (phrase: string, isRed: boolean) =>
      isRed
        ? `「赤は ${phrase}」と 記録に 書かれています。`
        : `「白が ${phrase}」である とき、赤い こまを 当てよう！`,
    (phrase: string, isRed: boolean) =>
      isRed
        ? `合言葉は 「赤・${phrase}」 です。`
        : `合言葉は 「白・${phrase}」。合計 四枚！`,
    (phrase: string, isRed: boolean) =>
      isRed
        ? `勝負！ 赤い 札は ${phrase} です。`
        : `勝負！ 白い 札は ${phrase} です。`,
    (phrase: string, isRed: boolean) =>
      isRed
        ? `今回 選ばれた 赤は ${phrase}。丁か 半か！`
        : `今回 出た 白は ${phrase}。赤の 偶奇を 読め！`,
    (phrase: string, isRed: boolean) =>
      isRed
        ? `読み上げ：「赤は ${phrase} なり！」`
        : `読み上げ：「白は ${phrase} なり！」`,
    (phrase: string, isRed: boolean) =>
      isRed
        ? `出題：赤い 玉は ${phrase} の はずです。`
        : `出題：白い 玉は ${phrase} の はずです。`,
    (phrase: string, isRed: boolean) =>
      isRed
        ? `ヒント：赤＝${phrase}、残りは 白。`
        : `ヒント：白＝${phrase}、残りは 赤。`,
  ];

  for (const lvl of ['N4', 'N3', 'N2', 'N1'] as const) {
    const unitGroups = counterUnitsByLevel[lvl];
    const targetCount = levelTargets[lvl];
    outer: for (const frame of frames) {
      for (const ug of unitGroups) {
        for (const isRed of [true, false]) {
          for (const [val, expr, vi] of ug.words) {
            if (bank[lvl].length >= targetCount) break outer;
            const redCount = (isRed ? val : 4 - val) as 0 | 1 | 2 | 3 | 4;
            const diff: GameDifficulty =
              isRed && val <= 2 ? 'easy' : isRed ? 'medium' : 'hard';
            pushClue(
              lvl,
              diff,
              redCount,
              frame(expr, isRed),
              `${isRed ? 'Đỏ' : 'Trắng'}: ${vi} → Còn lại ${redCount} Đỏ, ${4 - redCount} Trắng`,
            );
          }
        }
      }
    }
    // Top up any tiny gap with verified Kanji stroke combinations
    let kIdx = 0;
    while (bank[lvl].length < targetCount && kIdx < VERIFIED_STROKE_KANJI.length * 10) {
      const k = VERIFIED_STROKE_KANJI[kIdx % VERIFIED_STROKE_KANJI.length];
      const useWhite = kIdx >= VERIFIED_STROKE_KANJI.length;
      const red = (useWhite ? 4 - k.strokes : k.strokes) as 0 | 1 | 2 | 3 | 4;
      pushClue(
        lvl,
        useWhite ? 'hard' : 'medium',
        red,
        `第${(kIdx % 12) + 1}問：漢字「${k.char}」の 画数と同じだけ ${useWhite ? '白' : '赤'}があります！`,
        `Chữ 「${k.char}」 có ${k.strokes} nét ${useWhite ? 'Trắng' : 'Đỏ'} → ${red} Đỏ`,
      );
      kIdx += 1;
    }
  }

  for (const lvl of ['N5', 'N4', 'N3', 'N2', 'N1'] as const) {
    const easy = bank[lvl].filter((c) => c.difficulty === 'easy');
    const med = bank[lvl].filter((c) => c.difficulty === 'medium');
    const hard = bank[lvl].filter((c) => c.difficulty === 'hard');
    const mixed: ChohanRound[] = [];
    const maxLen = Math.max(easy.length, med.length, hard.length);
    for (let idx = 0; idx < maxLen; idx += 1) {
      if (idx < easy.length) mixed.push(easy[idx]);
      if (idx < med.length) mixed.push(med[idx]);
      if (idx < hard.length) mixed.push(hard[idx]);
    }
    bank[lvl] = mixed;
  }

  return bank;
}

export const CHOHAN_GAME_BANK: Record<JlptLevel, ChohanRound[]> =
  buildAllChohanBank();
