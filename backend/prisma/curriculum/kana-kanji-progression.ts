import type { CurriculumLessonSeed, DialogueLineItem, VocabSeedItem } from './types';
import { FULL_KANJI_SEED } from './kanji-n5-n4-seed';
import { N3_N2_N1_KANJI_SEED } from './kanji-n3-n2-n1-seed';

export interface ProgressionVocabItem extends VocabSeedItem {
  /** Keeps original Kanji word for Pitch Accent lookup when simplified to Kana */
  pitchLookupWord?: string;
}

const KANJI_CHAR_RE = /[\u4e00-\u9faf々]/;

export const KANJI_STROKE_MAP: ReadonlyMap<string, number> = (() => {
  const map = new Map<string, number>();
  for (const k of [...FULL_KANJI_SEED, ...N3_N2_N1_KANJI_SEED]) {
    if (!map.has(k.char)) {
      map.set(k.char, k.strokeCount);
    }
  }
  return map;
})();

/**
 * Progressive Kanji stroke ceiling per lesson:
 * - Bài 01–10: 0 (100% pure Hiragana & Katakana, NO Kanji)
 * - Bài 11–25: gradual ramp from 1–4 strokes up to 20 strokes
 * - Bài 26–80: unrestricted full JLPT N4–N1 Kanji
 */
export function getMaxKanjiStrokesForLesson(lessonOrder: number): number {
  if (lessonOrder <= 10) return 0;
  if (lessonOrder <= 12) return 4;
  if (lessonOrder <= 14) return 5;
  if (lessonOrder <= 16) return 6;
  if (lessonOrder === 17) return 7;
  if (lessonOrder === 18) return 8;
  if (lessonOrder === 19) return 9;
  if (lessonOrder === 20) return 10;
  if (lessonOrder === 21) return 11;
  if (lessonOrder === 22) return 12;
  if (lessonOrder === 23) return 14;
  if (lessonOrder === 24) return 15;
  return 99;
}

export function getWordMaxStrokes(word: string): number {
  let maxS = 0;
  for (const ch of word) {
    if (KANJI_CHAR_RE.test(ch)) {
      maxS = Math.max(maxS, KANJI_STROKE_MAP.get(ch) ?? 99);
    }
  }
  return maxS;
}

export function wordFitsKanjiStrokeCap(word: string, maxStrokes: number): boolean {
  if (maxStrokes <= 0) return !KANJI_CHAR_RE.test(word);
  return getWordMaxStrokes(word) <= maxStrokes;
}

/**
 * Ordered context-aware Kanji phrase -> pure Hiragana/Katakana dictionary
 * covering all vocabulary, grammar, dialogues, passages, and quizzes in Bài 01–10.
 * Longer & context-specific expressions MUST precede single-character entries.
 */
const EARLY_KANA_PHRASES: readonly [string, string][] = [
  // Multi-clause dates, times & amounts
  ['午前九時十五分', 'ごぜん くじ じゅうごふん'],
  ['午後九時十五分', 'ごご くじ じゅうごふん'],
  ['午前十時半', 'ごぜん じゅうじはん'],
  ['八時十五分', 'はちじ じゅうごふん'],
  ['六千八百円', 'ろくせん はっぴゃくえん'],
  ['三月十四日', 'さんがつ じゅうよっか'],
  ['五月十日', 'ごがつ とおか'],
  ['十月五日', 'じゅうがつ いつか'],
  ['二十五歳', 'にじゅうごさい'],
  ['十二時半', 'じゅうにじはん'],
  ['千五百円', 'せんごひゃくえん'],
  ['地下一階', 'ちか いっかい'],
  ['午前九時', 'ごぜん くじ'],
  ['午後二時', 'ごご にじ'],
  ['二十歳', 'はたち'],
  ['二千円', 'にせんえん'],
  ['九時間', 'くじかん'],
  ['何時間', 'なんじかん'],
  ['六時半', 'ろくじはん'],
  ['十一時', 'じゅういちじ'],
  ['十二時', 'じゅうにじ'],
  ['一時', 'いちじ'],
  ['二時', 'にじ'],
  ['三時', 'さんじ'],
  ['四時', 'よじ'],
  ['五時', 'ごじ'],
  ['六時', 'ろくじ'],
  ['七時', 'しちじ'],
  ['八時', 'はちじ'],
  ['九時', 'くじ'],
  ['十時', 'じゅうじ'],
  ['何時', 'なんじ'],
  ['何歳', 'なんさい'],
  ['何番', 'なんばん'],
  ['何階', 'なんがい'],
  ['何（なん）で', 'なんで'],
  ['何（なん）', 'なん'],
  ['何（なに）', 'なに'],
  ['何ですか', 'なんですか'],
  ['何の', 'なんの'],
  ['何で', 'なんで'],
  ['何を', 'なにを'],
  ['何も', 'なにも'],
  ['初めまして', 'はじめまして'],
  ['お世話になります', 'おせわになります'],
  ['留学生', 'りゅうがくせい'],
  ['パワー電気', 'パワーでんき'],
  ['電気', 'でんき'],
  ['日本製', 'にほんせい'],
  ['お気持ち', 'おきもち'],
  ['気持ち', 'きもち'],
  ['駐車場', 'ちゅうしゃじょう'],
  ['三千', 'さんぜん'],
  ['１２万', 'じゅうにまん'],
  ['何曜日', 'なんようび'],
  ['曜日', 'ようび'],
  ['会議', 'かいぎ'],
  ['彼女', 'かのじょ'],
  ['彼', 'かれ'],
  ['普通電車', 'ふつうでんしゃ'],
  ['普通', 'ふつう'],
  ['急行', 'きゅうこう'],
  ['特急', 'とっきゅう'],
  ['速い', 'はやい'],
  ['次の', 'つぎの'],
  ['番線', 'ばんせん'],
  ['紅茶', 'こうちゃ'],
  ['お酒', 'おさけ'],
  ['会話', 'かいわ'],
  ['お店', 'おみせ'],
  ['お花見', 'おはなみ'],
  ['花見', 'はなみ'],
  ['帰りません', 'かえりません'],
  ['資料', 'しりょう'],
  ['切符', 'きっぷ'],
  ['旅行', 'りょこう'],
  ['教えました', 'おしえました'],
  ['暑い', 'あつい'],
  ['寒い', 'さむい'],
  ['近い', 'ちかい'],
  ['広くない', 'ひろくない'],
  ['古くて', 'ふるくて'],
  ['古い', 'ふるい'],
  ['大好き', 'だいすき'],
  ['歌舞伎', 'かぶき'],
  ['書けます', 'かけます'],
  ['買い物', 'かいもの'],
  ['行けません', 'いけません'],
  ['両替', 'りょうがえ'],
  ['動物園', 'どうぶつえん'],
  ['大きな', 'おおきな'],
  ['二頭', 'にとう'],
  ['建物', 'たてもの'],
  ['電池', 'でんち'],
  ['花屋', 'はなや'],
  ['本屋', 'ほんや'],
  ['タクシー乗り場', 'タクシーのりば'],
  ['乗り場', 'のりば'],
  ['乗りば', 'のりば'],
  ['千葉県', 'ちばけん'],
  ['一番', 'いちばん'],
  ['三段目', 'さんだんめ'],
  ['段目', 'だんめ'],
  ['製', 'せい'],
  ['万', 'まん'],
  ['次', 'つぎ'],
  ['店', 'みせ'],
  ['手', 'て'],
  ['夏', 'なつ'],
  ['冬', 'ふゆ'],
  ['寮', 'りょう'],
  ['夫', 'おっと'],
  ['妻', 'つま'],
  ['象', 'ぞう'],
  ['隅', 'すみ'],
  ['屋', 'や'],
  ['一階', 'いっかい'],
  ['二階', 'にかい'],
  ['三階', 'さんがい'],
  ['一人', 'ひとり'],
  ['二人', 'ふたり'],
  ['三人', 'さんにん'],
  ['三日', 'みっか'],
  ['九月', 'くがつ'],
  ['時半', 'じはん'],

  // Longer compounds & fixed phrases
  ['自動販売機', 'じどうはんばいき'],
  ['電話番号', 'でんわばんごう'],
  ['時計売り場', 'とけいうりば'],
  ['靴売り場', 'くつうりば'],
  ['売り場', 'うりば'],
  ['ベトナム人', 'ベトナムじん'],
  ['日本人', 'にほんじん'],
  ['アメリカ人', 'アメリカじん'],
  ['韓国人', 'かんこくじん'],
  ['中国人', 'ちゅうごくじん'],
  ['日本語', 'にほんご'],
  ['日本料理', 'にほんりょうり'],
  ['英語', 'えいご'],
  ['日本', 'にほん'],
  ['会社員', 'かいしゃいん'],
  ['銀行員', 'ぎんこういん'],
  ['研究者', 'けんきゅうしゃ'],
  ['会議室', 'かいぎしつ'],
  ['事務所', 'じむしょ'],
  ['喫茶店', 'きっさてん'],
  ['図書館', 'としょかん'],
  ['美術館', 'びじゅつかん'],
  ['郵便局', 'ゆうびんきょく'],
  ['冷蔵庫', 'れいぞうこ'],
  ['新幹線', 'しんかんせん'],
  ['地下鉄', 'ちかてつ'],
  ['飛行機', 'ひこうき'],
  ['自動車', 'じどうしゃ'],
  ['自転車', 'じてんしゃ'],
  ['誕生日', 'たんじょうび'],
  ['年賀状', 'ねんがじょう'],
  ['消しゴム', 'けしゴム'],
  ['お手洗い', 'おてあらい'],
  ['お土産', 'おみやげ'],
  ['お名前', 'おなまえ'],
  ['お国', 'おくに'],
  ['お寺', 'おてら'],
  ['お茶', 'おちゃ'],
  ['お金', 'おかね'],
  ['ご主人', 'ごしゅじん'],
  ['奥さん', 'おくさん'],
  ['お元気', 'おげんき'],
  ['お願い', 'おねがい'],
  ['願いします', 'ねがいします'],
  ['朝ご飯', 'あさごはん'],
  ['朝ごはん', 'あさごはん'],
  ['昼ご飯', 'ひるごはん'],
  ['昼ごはん', 'ひるごはん'],
  ['晩ご飯', 'ばんごはん'],
  ['晩ごはん', 'ばんごはん'],
  ['ご飯', 'ごはん'],
  ['昼休み', 'ひるやすみ'],
  ['食べ物', 'たべもの'],
  ['飲み物', 'のみもの'],
  ['果物', 'くだもの'],
  ['荷物', 'にもつ'],
  ['男の人', 'おとこのひと'],
  ['女の人', 'おんなのひと'],
  ['男の子', 'おとこのこ'],
  ['女の子', 'おんなのこ'],
  ['あの人', 'あのひと'],
  ['この人', 'このひと'],
  ['あの方', 'あのかた'],
  ['どんな人', 'どんなひと'],
  ['ハンサムな人', 'ハンサムなひと'],
  ['皆さん', 'みなさん'],
  ['日曜日', 'にちようび'],
  ['月曜日', 'げつようび'],
  ['火曜日', 'かようび'],
  ['水曜日', 'すいようび'],
  ['木曜日', 'もくようび'],
  ['金曜日', 'きんようび'],
  ['土曜日', 'どようび'],
  ['桜大学', 'さくらだいがく'],
  ['桜病院', 'さくらびょういん'],
  ['富士山', 'ふじさん'],
  ['東京', 'とうきょう'],
  ['大阪', 'おおさか'],
  ['京都', 'きょうと'],
  ['奈良', 'なら'],
  ['田中', 'たなか'],
  ['山田', 'やまだ'],
  ['佐藤', 'さとう'],

  // Standard 2-kanji nouns
  ['大学', 'だいがく'],
  ['高校', 'こうこう'],
  ['学校', 'がっこう'],
  ['学生', 'がくせい'],
  ['先生', 'せんせい'],
  ['教師', 'きょうし'],
  ['社員', 'しゃいん'],
  ['会社', 'かいしゃ'],
  ['医者', 'いしゃ'],
  ['病院', 'びょういん'],
  ['銀行', 'ぎんこう'],
  ['駅前', 'えきまえ'],
  ['教室', 'きょうしつ'],
  ['食堂', 'しょくどう'],
  ['受付', 'うけつけ'],
  ['地下', 'ちか'],
  ['名刺', 'めいし'],
  ['名前', 'なまえ'],
  ['手帳', 'てちょう'],
  ['手紙', 'てがみ'],
  ['辞書', 'じしょ'],
  ['雑誌', 'ざっし'],
  ['新聞', 'しんぶん'],
  ['鉛筆', 'えんぴつ'],
  ['時計', 'とけい'],
  ['本屋', 'ほんや'],
  ['電車', 'でんしゃ'],
  ['電話', 'でんわ'],
  ['部屋', 'へや'],
  ['階段', 'かいだん'],
  ['午前', 'ごぜん'],
  ['午後', 'ごご'],
  ['毎日', 'まいにち'],
  ['毎朝', 'まいあさ'],
  ['毎晩', 'まいばん'],
  ['今朝', 'けさ'],
  ['今日', 'きょう'],
  ['今晩', 'こんばん'],
  ['今週', 'こんしゅう'],
  ['今月', 'こんげつ'],
  ['今年', 'ことし'],
  ['昨日', 'きのう'],
  ['明日', 'あした'],
  ['先週', 'せんしゅう'],
  ['先月', 'せんげつ'],
  ['去年', 'きょねん'],
  ['来週', 'らいしゅう'],
  ['来月', 'らいげつ'],
  ['来年', 'らいねん'],
  ['週末', 'しゅうまつ'],
  ['家族', 'かぞく'],
  ['友達', 'ともだち'],
  ['友だち', 'ともだち'],
  ['恋人', 'こいびと'],
  ['実家', 'じっか'],
  ['先輩', 'せんぱい'],
  ['兄弟', 'きょうだい'],
  ['宿題', 'しゅくだい'],
  ['写真', 'しゃしん'],
  ['牛乳', 'ぎゅうにゅう'],
  ['映画', 'えいが'],
  ['音楽', 'おんがく'],
  ['料理', 'りょうり'],
  ['野球', 'やきゅう'],
  ['野菜', 'やさい'],
  ['漢字', 'かんじ'],
  ['平仮名', 'ひらがな'],
  ['時間', 'じかん'],
  ['用事', 'ようじ'],
  ['約束', 'やくそく'],
  ['天気', 'てんき'],
  ['人気', 'にんき'],
  ['病気', 'びょうき'],
  ['生活', 'せいかつ'],
  ['仕事', 'しごと'],
  ['授業', 'じゅぎょう'],
  ['試験', 'しけん'],
  ['予定', 'よてい'],
  ['財布', 'さいふ'],
  ['公園', 'こうえん'],
  ['徒歩', 'とほ'],
  ['納豆', 'なっとう'],
  ['復習', 'ふくしゅう'],
  ['勉強', 'べんきょう'],
  ['確認', 'かくにん'],
  ['子ども', 'こども'],
  ['真ん中', 'まんなか'],
  ['全部', 'ぜんぶ'],

  // Verbs & verbal nouns (longest / conjugated forms first)
  ['分かりました', 'わかりました'],
  ['分かりません', 'わかりません'],
  ['分かります', 'わかります'],
  ['分かり', 'わかり'],
  ['行きませんでした', 'いきませんでした'],
  ['行けませんか', 'いけませんか'],
  ['行きません', 'いきません'],
  ['行きました', 'いきました'],
  ['行きます', 'いきます'],
  ['行けます', 'いけます'],
  ['行って', 'いって'],
  ['行き', 'いき'],
  ['来ませんでした', 'きませんでした'],
  ['来ません', 'きません'],
  ['来ました', 'きました'],
  ['来ます', 'きます'],
  ['来て', 'きて'],
  ['帰りました', 'かえりました'],
  ['帰ります', 'かえります'],
  ['歩きます', 'あるきます'],
  ['歩いて', 'あるいて'],
  ['歩きで', 'あるきで'],
  ['上がります', 'あがります'],
  ['入りました', 'はいりました'],
  ['入ります', 'はいります'],
  ['入って', 'はいって'],
  ['起きました', 'おきました'],
  ['起きます', 'おきます'],
  ['起き', 'おき'],
  ['寝ています', 'ねています'],
  ['寝ました', 'ねました'],
  ['寝ません', 'ねません'],
  ['寝ます', 'ねます'],
  ['寝て', 'ねて'],
  ['働きました', 'はたらきました'],
  ['働きません', 'はたらきません'],
  ['働きます', 'はたらきます'],
  ['休みました', 'やすみました'],
  ['休みます', 'やすみます'],
  ['休み', 'やすみ'],
  ['始まります', 'はじまります'],
  ['終わりました', 'おわりました'],
  ['終わります', 'おわります'],
  ['食べましょう', 'たべましょう'],
  ['食べました', 'たべました'],
  ['食べません', 'たべません'],
  ['食べます', 'たべます'],
  ['食べて', 'たべて'],
  ['飲みましょう', 'のみましょう'],
  ['飲みました', 'のみました'],
  ['飲みません', 'のみません'],
  ['飲みます', 'のみます'],
  ['飲めました', 'のめました'],
  ['吸います', 'すいます'],
  ['見ましょう', 'みましょう'],
  ['見せます', 'みせます'],
  ['見せて', 'みせて'],
  ['見ました', 'みました'],
  ['見ません', 'みません'],
  ['見ます', 'みます'],
  ['見て', 'みて'],
  ['見に', 'みに'],
  ['聞きました', 'ききました'],
  ['聞きます', 'ききます'],
  ['聞いて', 'きいて'],
  ['読みました', 'よみました'],
  ['読みます', 'よみます'],
  ['書きました', 'かきました'],
  ['書きます', 'かきます'],
  ['書いて', 'かいて'],
  ['撮りました', 'とりました'],
  ['撮りません', 'とりません'],
  ['撮ります', 'とります'],
  ['撮る', 'とる'],
  ['買いました', 'かいました'],
  ['買います', 'かいます'],
  ['買いに', 'かいに'],
  ['会いました', 'あいました'],
  ['会います', 'あいます'],
  ['切ります', 'きります'],
  ['送りました', 'おくりました'],
  ['送りません', 'おくりません'],
  ['送ります', 'おくります'],
  ['貸しました', 'かしました'],
  ['貸します', 'かします'],
  ['貸して', 'かして'],
  ['借りました', 'かりました'],
  ['借ります', 'かります'],
  ['教えます', 'おしえます'],
  ['習いました', 'ならいました'],
  ['習います', 'ならいます'],
  ['覚えます', 'おぼえます'],
  ['勉強しました', 'べんきょうしました'],
  ['勉強しません', 'べんきょうしません'],
  ['勉強します', 'べんきょうします'],
  ['練習します', 'れんしゅうします'],
  ['旅行します', 'りょこうします'],
  ['確認しましょう', 'かくにんしましょう'],
  ['確認します', 'かくにんします'],
  ['連絡いたします', 'れんらくいたします'],
  ['帰国します', 'きこくします'],
  ['準備しましょう', 'じゅんびしましょう'],
  ['失礼します', 'しつれいします'],
  ['失礼ですが', 'しつれいですが'],
  ['失礼', 'しつれい'],
  ['申します', 'もうします'],
  ['助かりました', 'たすかりました'],
  ['届きました', 'とどきました'],
  ['咲きます', 'さきます'],
  ['開けます', 'あけます'],
  ['貼ります', 'はります'],
  ['作ります', 'つくります'],
  ['使います', 'つかいます'],
  ['待ちましょう', 'まちましょう'],
  ['待っています', 'まっています'],
  ['曲がって', 'まがって'],
  ['描く', 'かく'],
  ['着ています', 'きています'],
  ['急いで', 'いそいで'],

  // Adjectives & adverbs
  ['難しくない', 'むずかしくない'],
  ['難しい', 'むずかしい'],
  ['面白くない', 'おもしろくない'],
  ['面白い', 'おもしろい'],
  ['楽しい', 'たのしい'],
  ['易しい', 'やさしい'],
  ['新しい', 'あたらしい'],
  ['忙しくない', 'いそがしくない'],
  ['忙しい', 'いそがしい'],
  ['冷たい', 'つめたい'],
  ['大きい', 'おおきい'],
  ['小さい', 'ちいさい'],
  ['高くない', 'たかくない'],
  ['高い', 'たかい'],
  ['安い', 'やすい'],
  ['低い', 'ひくい'],
  ['悪い', 'わるい'],
  ['古い', 'ふるい'],
  ['早かった', 'はやかった'],
  ['早い', 'はやい'],
  ['早く', 'はやく'],
  ['広い', 'ひろい'],
  ['狭い', 'せまい'],
  ['細かい', 'こまかい'],
  ['白い', 'しろい'],
  ['黒い', 'くろい'],
  ['赤い', 'あかい'],
  ['青い', 'あおい'],
  ['綺麗', 'きれい'],
  ['上手', 'じょうず'],
  ['下手', 'へた'],
  ['好き', 'すき'],
  ['嫌い', 'きらい'],
  ['静か', 'しずか'],
  ['親切', 'しんせつ'],
  ['有名', 'ゆうめい'],
  ['便利', 'べんり'],
  ['元気', 'げんき'],
  ['大変', 'たいへん'],
  ['残念', 'ざんねん'],
  ['少し', 'すこし'],
  ['真ん中', 'まんなか'],
  ['後ろ', 'うしろ'],
  ['近く', 'ちかく'],

  // Single-Kanji nouns, numbers & pronouns (fallbacks after compounds)
  ['わたしは', 'わたしは'],
  ['私', 'わたし'],
  ['誰', 'だれ'],
  ['何', 'なに'],
  ['今', 'いま'],
  ['人', 'ひと'],
  ['方', 'かた'],
  ['本', 'ほん'],
  ['机', 'つくえ'],
  ['椅子', 'いす'],
  ['傘', 'かさ'],
  ['鞄', 'かばん'],
  ['鍵', 'かぎ'],
  ['靴', 'くつ'],
  ['車', 'くるま'],
  ['駅', 'えき'],
  ['国', 'くに'],
  ['場', 'ば'],
  ['階', 'かい'],
  ['円', 'えん'],
  ['歳', 'さい'],
  ['時', 'じ'],
  ['分', 'ふん'],
  ['半', 'はん'],
  ['朝', 'あさ'],
  ['昼', 'ひる'],
  ['夜', 'よる'],
  ['晩', 'ばん'],
  ['父', 'ちち'],
  ['母', 'はは'],
  ['兄', 'あに'],
  ['姉', 'あね'],
  ['弟', 'おとうと'],
  ['花', 'はな'],
  ['水', 'みず'],
  ['茶', 'ちゃ'],
  ['卵', 'たまご'],
  ['肉', 'にく'],
  ['魚', 'さかな'],
  ['箸', 'はし'],
  ['紙', 'かみ'],
  ['金', 'かね'],
  ['犬', 'いぬ'],
  ['猫', 'ねこ'],
  ['木', 'き'],
  ['山', 'やま'],
  ['川', 'かわ'],
  ['空', 'そら'],
  ['桜', 'さくら'],
  ['春', 'はる'],
  ['島', 'しま'],
  ['寺', 'てら'],
  ['町', 'まち'],
  ['家', 'いえ'],
  ['庭', 'にわ'],
  ['箱', 'はこ'],
  ['棚', 'たな'],
  ['窓', 'まど'],
  ['穴', 'あな'],
  ['上', 'うえ'],
  ['下', 'した'],
  ['中', 'なか'],
  ['外', 'そと'],
  ['前', 'まえ'],
  ['右', 'みぎ'],
  ['左', 'ひだり'],
  ['隣', 'となり'],
  ['間', 'あいだ'],
  ['横', 'よこ'],
  ['男', 'おとこ'],
  ['女', 'おんな'],
  ['子', 'こ'],
  ['船', 'ふね'],
  ['絵', 'え'],
  ['歌', 'うた'],
  ['字', 'じ'],
  ['語', 'ご'],
  ['物', 'もの'],
  ['所', 'ところ'],
  ['暇', 'ひま'],
  ['頭', 'あたま'],
  ['足', 'あし'],
  ['日', 'ひ'],
  ['月', 'つき'],
  ['六', 'ろく'],
  ['十', 'じゅう'],
  ['二', 'ふた'],
];

const SORTED_EARLY_KANA_PHRASES = [...EARLY_KANA_PHRASES].sort(
  (a, b) => b[0].length - a[0].length,
);

const KATAKANA_SPAN_RE = /[\u30A0-\u30FFー]+/g;
const HAS_KATAKANA_RE = /[\u30A0-\u30FF]/;

function katakanaToHiragana(text: string): string {
  let out = '';
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code >= 0x30a1 && code <= 0x30f6) {
      out += String.fromCharCode(code - 0x60);
    } else {
      out += ch;
    }
  }
  return out;
}

/**
 * Converts a word containing Kanji to kana using its dictionary `reading` while
 * preserving every Katakana span from the original `rawWord` (e.g.
 * `消しゴム` + `けしごむ` -> `けしゴム`, `ローマ字` + `ろーまじ` -> `ローマじ`,
 * `シャワーを浴びます` + `しゃわーをあびます` -> `シャワーをあびます`). Words
 * without Kanji (`わたし`, `ベトナム`, `ノート`, ...) are returned untouched.
 */
export function toKanaPreservingKatakana(
  rawWord: string,
  reading: string,
): string {
  if (!rawWord) return reading;
  if (!KANJI_CHAR_RE.test(rawWord)) return rawWord;
  if (!HAS_KATAKANA_RE.test(rawWord)) return reading;

  const kataSpans = rawWord.match(KATAKANA_SPAN_RE);
  if (kataSpans && reading) {
    let cursor = 0;
    let built = '';
    let matchedAll = true;
    for (const span of kataSpans) {
      const hiraSpan = katakanaToHiragana(span);
      const idx = reading.indexOf(hiraSpan, cursor);
      if (idx === -1) {
        matchedAll = false;
        break;
      }
      built += reading.slice(cursor, idx) + span;
      cursor = idx + hiraSpan.length;
    }
    if (matchedAll) {
      return built + reading.slice(cursor);
    }
  }

  const phraseConverted = toPureKanaForEarlyLesson(rawWord);
  if (!KANJI_CHAR_RE.test(phraseConverted)) {
    return phraseConverted;
  }
  return reading;
}

/**
 * Strips ALL Kanji from Japanese text in Lessons 1–10 and outputs clean Hiragana & Katakana.
 */
export function toPureKanaForEarlyLesson(text: string): string {
  if (!text || !KANJI_CHAR_RE.test(text)) return text;

  let out = text
    .replace(/(\d+)時(\d+)分/g, '$1じ$2ふん')
    .replace(/(\d+)時半/g, '$1じはん')
    .replace(/(\d+)時/g, '$1じ')
    .replace(/(\d+)分/g, '$1ふん')
    .replace(/1階/g, 'いっかい')
    .replace(/2階/g, 'にかい')
    .replace(/3階/g, 'さんがい')
    .replace(/(\d+)階/g, '$1かい')
    .replace(/(\d+)歳/g, '$1さい')
    .replace(/([\d,]+)円/g, '$1えん');

  for (const [kanjiForm, kanaForm] of SORTED_EARLY_KANA_PHRASES) {
    if (out.includes(kanjiForm)) {
      out = out.split(kanjiForm).join(kanaForm);
    }
  }

  out = out.replace(/([ぁ-んー]{2,})（\1）/g, '$1');
  return out;
}

export function cleanEarlyDialogueLines(
  lines: DialogueLineItem[],
): DialogueLineItem[] {
  return lines.map((line) => {
    const mergedText = line.segments
      .map((seg) => {
        if (!KANJI_CHAR_RE.test(seg.text)) return seg.text;
        return seg.reading
          ? toKanaPreservingKatakana(seg.text, seg.reading)
          : toPureKanaForEarlyLesson(seg.text);
      })
      .join('');
    return {
      ...line,
      segments: [{ text: toPureKanaForEarlyLesson(mergedText) }],
    };
  });
}

/**
 * Curated standalone N5 Kanji reinforcement entries for basic Kanji that mostly appeared
 * in compounds or early Bài 01–10 so every N5 Kanji unlocks cleanly at its proper stroke step.
 */
const STANDALONE_N5_REINFORCEMENT: VocabSeedItem[] = [
  { word: '木', reading: 'き', romaji: 'ki', sinoVi: 'MỘC', meaningVi: 'Cây cối, gỗ', exampleJp: '公園に大きな木があります。', exampleVi: 'Trong công viên có cái cây lớn.' },
  { word: '犬', reading: 'いぬ', romaji: 'inu', sinoVi: 'KHUYỂN', meaningVi: 'Con chó', exampleJp: '庭に白い犬がいます。', exampleVi: 'Ngoài sân có con chó trắng.' },
  { word: '牛', reading: 'うし', romaji: 'ushi', sinoVi: 'NGƯU', meaningVi: 'Con bò', exampleJp: '田舎で牛を見ました。', exampleVi: 'Tôi đã thấy con bò ở vùng quê.' },
  { word: '午前', reading: 'ごぜん', romaji: 'gozen', sinoVi: 'NGỌ TIỀN', meaningVi: 'Buổi sáng (AM)', exampleJp: '午前十時に会議があります。', exampleVi: 'Có cuộc họp lúc 10 giờ sáng.' },
  { word: '午後', reading: 'ごご', romaji: 'gogo', sinoVi: 'NGỌ HẬU', meaningVi: 'Buổi chiều (PM)', exampleJp: '午後は図書館へ行きます。', exampleVi: 'Buổi chiều tôi đi thư viện.' },
  { word: '友人', reading: 'ゆうじん', romaji: 'yuujin', sinoVi: 'HỮU NHÂN', meaningVi: 'Bạn bè', exampleJp: '週末、友人と食事します。', exampleVi: 'Cuối tuần tôi đi ăn cùng bạn.' },
  { word: '公', reading: 'おおやけ', romaji: 'ooyake', sinoVi: 'CÔNG', meaningVi: 'Công cộng, chung', exampleJp: '公の場で話します。', exampleVi: 'Phát biểu nơi công cộng.' },
  { word: '千円', reading: 'せんえん', romaji: 'senen', sinoVi: 'THIÊN VIÊN', meaningVi: 'Một nghìn yên', exampleJp: 'この本は千円です。', exampleVi: 'Quyển sách này giá một nghìn yên.' },
  { word: '一台', reading: 'いちだい', romaji: 'ichidai', sinoVi: 'NHẤT ĐÀI', meaningVi: 'Một chiếc (máy móc, xe)', exampleJp: '自転車が一台あります。', exampleVi: 'Có một chiếc xe đạp.' },
  { word: '一枚', reading: 'いちまい', romaji: 'ichimai', sinoVi: 'NHẤT MAI', meaningVi: 'Một tờ, một tấm (mỏng)', exampleJp: '写真を一枚撮りました。', exampleVi: 'Tôi đã chụp một tấm ảnh.' },
  { word: '写す', reading: 'うつす', romaji: 'utsusu', sinoVi: 'TẢ', meaningVi: 'Chép lại, chụp lại', exampleJp: 'ノートに文を写してください。', exampleVi: 'Hãy chép câu văn vào vở.' },
  { word: '局', reading: 'きょく', romaji: 'kyoku', sinoVi: 'CỤC', meaningVi: 'Cục, bưu cục, đài', exampleJp: '局に資料を提出します。', exampleVi: 'Nộp tài liệu lên cục/phòng ban.' },
  { word: '美しい', reading: 'うつくしい', romaji: 'utsukushii', sinoVi: 'MỸ', meaningVi: 'Đẹp đẽ', exampleJp: '日本の自然は美しいです。', exampleVi: 'Thiên nhiên Nhật Bản thật đẹp.' },
  { word: '封', reading: 'ふう', romaji: 'fuu', sinoVi: 'PHONG', meaningVi: 'Niêm phong, bao bì', exampleJp: '手紙に封をしました。', exampleVi: 'Tôi đã dán kín phong bì thư.' },
  { word: '桜', reading: 'さくら', romaji: 'sakura', sinoVi: 'ANH', meaningVi: 'Hoa anh đào', exampleJp: '春に桜がきれいに咲きます。', exampleVi: 'Mùa xuân hoa anh đào nở rất đẹp.' },
  { word: '日本語', reading: 'にほんご', romaji: 'nihongo', sinoVi: 'NHẬT BẢN NGỮ', meaningVi: 'Tiếng Nhật', exampleJp: '日本語の会話が上手になりました。', exampleVi: 'Hội thoại tiếng Nhật đã giỏi lên rồi.' },
  { word: '季節', reading: 'きせつ', romaji: 'kisetsu', sinoVi: 'QUÝ TIẾT', meaningVi: 'Mùa trong năm', exampleJp: 'どの季節が一番好きですか。', exampleVi: 'Bạn thích mùa nào nhất?' },
  { word: '図書館', reading: 'としょかん', romaji: 'toshokan', sinoVi: 'ĐỒ THƯ QUÁN', meaningVi: 'Thư viện', exampleJp: '図書館で静かに本を読みます。', exampleVi: 'Đọc sách yên tĩnh ở thư viện.' },
];

function extractKanjiChars(text: string): string[] {
  const out: string[] = [];
  for (const ch of text) {
    if (KANJI_CHAR_RE.test(ch)) out.push(ch);
  }
  return out;
}

/**
 * Transforms a single Lesson 01–10 to 100% pure Hiragana & Katakana (zero Kanji),
 * or passes through Lessons 11–80 cleanly. Batch helper `applyProgressiveCurriculum`
 * should be called over all lessons together so displaced/gated N5 Kanji re-unlock
 * smoothly across Bài 11–25.
 */
export function stripEarlyLessonToKana(
  lesson: CurriculumLessonSeed,
): CurriculumLessonSeed & { vocabulary: ProgressionVocabItem[] } {
  if (lesson.order > 10) {
    return {
      ...lesson,
      vocabulary: lesson.vocabulary.map((v) => ({
        ...v,
        pitchLookupWord: v.word,
      })),
    };
  }

  return {
    ...lesson,
    title: toPureKanaForEarlyLesson(lesson.title),
    summary: toPureKanaForEarlyLesson(lesson.summary),
    cultureTip: toPureKanaForEarlyLesson(lesson.cultureTip),
    objectives: lesson.objectives.map(toPureKanaForEarlyLesson),
    dialogue: cleanEarlyDialogueLines(lesson.dialogue),
    dialogues: lesson.dialogues?.map((scene) => ({
      ...scene,
      title: toPureKanaForEarlyLesson(scene.title),
      context: toPureKanaForEarlyLesson(scene.context),
      lines: cleanEarlyDialogueLines(scene.lines),
    })),
    passage: lesson.passage
      ? {
          ...lesson.passage,
          titleJp: toPureKanaForEarlyLesson(lesson.passage.titleJp),
          titleVi: toPureKanaForEarlyLesson(lesson.passage.titleVi),
          paragraphs: lesson.passage.paragraphs.map((p) => ({
            jp: toPureKanaForEarlyLesson(p.jp),
            vi: toPureKanaForEarlyLesson(p.vi),
          })),
        }
      : undefined,
    vocabulary: lesson.vocabulary.map((v) => ({
      ...v,
      pitchLookupWord: v.word,
      word: toKanaPreservingKatakana(v.word, v.reading),
      sinoVi: '',
      exampleJp: toPureKanaForEarlyLesson(v.exampleJp),
    })),
    grammar: lesson.grammar.map((g) => ({
      ...g,
      pattern: toPureKanaForEarlyLesson(g.pattern),
      structure: toPureKanaForEarlyLesson(g.structure),
      meaningVi: toPureKanaForEarlyLesson(g.meaningVi),
      explanation: toPureKanaForEarlyLesson(g.explanation),
      examples: g.examples.map((ex) => ({
        jp: toPureKanaForEarlyLesson(ex.jp),
        vi: toPureKanaForEarlyLesson(ex.vi),
      })),
      exercises: g.exercises.map((ex) => ({
        ...ex,
        prompt: toPureKanaForEarlyLesson(ex.prompt),
        hint: ex.hint ? toPureKanaForEarlyLesson(ex.hint) : undefined,
        options: Array.from(
          new Set(ex.options.map((o) => toPureKanaForEarlyLesson(o))),
        ),
        correctAnswer: toPureKanaForEarlyLesson(ex.correctAnswer),
        explanation: toPureKanaForEarlyLesson(ex.explanation),
      })),
    })),
  };
}

/**
 * Applies the full two-stage curriculum rule across all 80 enriched lessons:
 * 1) Bài 01–10: Pure Hiragana & Katakana (ZERO Kanji in vocab, grammar, dialogue, tests).
 * 2) Bài 11–25: Strict stroke-count cap ramping smoothly from 1–4 strokes up to 20 strokes,
 *    automatically unlocking every displaced/gated N5 Kanji at its earliest fitting step.
 */
export function applyProgressiveCurriculum(
  lessons: CurriculumLessonSeed[],
): (CurriculumLessonSeed & { vocabulary: ProgressionVocabItem[] })[] {
  // Snapshot all raw Kanji vocab candidates from Bài 01–25 before stripping/gating
  const candidatePool: VocabSeedItem[] = [];
  for (const l of lessons) {
    if (l.order <= 25) {
      for (const v of l.vocabulary) {
        if (KANJI_CHAR_RE.test(v.word) && !v.word.includes('～')) {
          candidatePool.push(v);
        }
      }
    }
  }
  candidatePool.push(...STANDALONE_N5_REINFORCEMENT);

  // Strip Bài 01–10 and stroke-gate Bài 11–25
  const result = lessons.map((lesson) => {
    if (lesson.order <= 10) return stripEarlyLessonToKana(lesson);

    if (lesson.order <= 25) {
      const maxStrokes = getMaxKanjiStrokesForLesson(lesson.order);
      const gatedVocab: ProgressionVocabItem[] = lesson.vocabulary.map((v) => {
        if (wordFitsKanjiStrokeCap(v.word, maxStrokes)) {
          return { ...v, pitchLookupWord: v.word };
        }
        return {
          ...v,
          pitchLookupWord: v.word,
          word: toKanaPreservingKatakana(v.word, v.reading),
          sinoVi: '',
        };
      });
      return { ...lesson, vocabulary: gatedVocab };
    }

    return {
      ...lesson,
      vocabulary: lesson.vocabulary.map((v) => ({
        ...v,
        pitchLookupWord: v.word,
      })),
    };
  });

  // Collect Kanji already active inside Bài 11–25 vocabulary words
  const coveredIn11to25 = new Set<string>();
  const allN5TargetKanji = new Set<string>();
  for (const v of candidatePool) {
    for (const ch of extractKanjiChars(v.word)) {
      if (KANJI_STROKE_MAP.has(ch)) allN5TargetKanji.add(ch);
    }
  }
  for (const l of result) {
    if (l.order >= 11 && l.order <= 25) {
      for (const v of l.vocabulary) {
        for (const ch of extractKanjiChars(v.word)) coveredIn11to25.add(ch);
      }
    }
  }

  // Sort candidate words by lowest maxStroke first, then shortest word length
  const sortedCandidates = [...candidatePool].sort(
    (a, b) =>
      getWordMaxStrokes(a.word) - getWordMaxStrokes(b.word) ||
      a.word.length - b.word.length,
  );

  const byOrder = new Map(result.map((l) => [l.order, l]));
  const lessonWordSet = new Map<number, Set<string>>();
  for (const l of result) {
    lessonWordSet.set(l.order, new Set(l.vocabulary.map((v) => v.word)));
  }

  // Re-unlock every missing N5 curriculum Kanji at the earliest balanced lesson (11..25)
  // where ALL characters inside the chosen word satisfy that lesson's stroke ceiling.
  const pairOffset = { s4: 0, s5: 0, s6: 0, s14: 0, s16: 0 };
  for (const ch of allN5TargetKanji) {
    if (coveredIn11to25.has(ch)) continue;

    // Prefer a candidate word containing `ch` that does not require absurdly high strokes
    const match = sortedCandidates.find(
      (cand) =>
        cand.word.includes(ch) &&
        getWordMaxStrokes(cand.word) <= 20,
    );
    if (!match) continue;

    const maxS = getWordMaxStrokes(match.word);
    let targetOrder = 25;
    if (maxS <= 4) {
      targetOrder = pairOffset.s4 % 2 === 0 ? 11 : 12;
      pairOffset.s4 += 1;
    } else if (maxS <= 5) {
      targetOrder = pairOffset.s5 % 2 === 0 ? 13 : 14;
      pairOffset.s5 += 1;
    } else if (maxS <= 6) {
      targetOrder = pairOffset.s6 % 2 === 0 ? 15 : 16;
      pairOffset.s6 += 1;
    } else if (maxS <= 7) {
      targetOrder = 17;
    } else if (maxS <= 8) {
      targetOrder = 18;
    } else if (maxS <= 9) {
      targetOrder = 19;
    } else if (maxS <= 10) {
      targetOrder = 20;
    } else if (maxS <= 11) {
      targetOrder = 21;
    } else if (maxS <= 12) {
      targetOrder = 22;
    } else if (maxS <= 14) {
      targetOrder = pairOffset.s14 % 2 === 0 ? 23 : 24;
      pairOffset.s14 += 1;
    } else if (maxS <= 15) {
      targetOrder = 24;
    } else {
      targetOrder = 25;
    }

    const targetLesson = byOrder.get(targetOrder);
    const seen = lessonWordSet.get(targetOrder);
    if (!targetLesson || !seen || seen.has(match.word)) {
      // Mark chars in match covered even if already present in that lesson
      for (const kch of extractKanjiChars(match.word)) coveredIn11to25.add(kch);
      continue;
    }

    // Replace downgraded Kana twin in targetLesson if present, otherwise append
    const kanaIdx = targetLesson.vocabulary.findIndex(
      (v) => v.word === match.reading && v.meaningVi === match.meaningVi,
    );
    const enrichedItem: ProgressionVocabItem = {
      ...match,
      pitchLookupWord: match.word,
    };
    if (kanaIdx >= 0) {
      targetLesson.vocabulary[kanaIdx] = enrichedItem;
    } else {
      targetLesson.vocabulary.push(enrichedItem);
    }
    seen.add(match.word);
    for (const kch of extractKanjiChars(match.word)) {
      coveredIn11to25.add(kch);
    }
  }

  return result;
}
