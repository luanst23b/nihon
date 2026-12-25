import {
  BASIC_NUMBERS,
  HIRAGANA_SEION_ROWS,
  HUNDRED_THOUSAND_NUMBERS,
  KATAKANA_SEION_ROWS,
} from './japanese-handbook';
import { shuffleItems } from '../lib/utils';

export interface KanaSeionCard {
  id: string;
  rowLabel: string;
  hiragana: string;
  katakana: string;
  romaji: string;
  hiraStrokes: number;
  kataStrokes: number;
  exampleHira: string;
  exampleKata: string;
  exampleMeaningVi: string;
  tipVi: string;
  lookalikeIds?: string[];
}

export interface LessonZeroFlashcard {
  id: string;
  kind: 'hiragana' | 'katakana' | 'number';
  frontChar: string;
  readingLabel: string;
  audioText: string;
  pairLabel?: string;
  exampleText: string;
  exampleMeaningVi: string;
  tipVi: string;
  irregular?: boolean;
}

export interface LessonZeroWriteItem {
  id: string;
  kind: 'hiragana' | 'katakana' | 'number';
  char: string;
  readingLabel: string;
  audioText: string;
  strokeCount: number;
  tipVi: string;
}

export interface LessonZeroQuizItem {
  id: string;
  kind: 'hiragana' | 'katakana' | 'number';
  promptChar: string;
  promptAudio: string;
  correctAnswer: string;
  options: [string, string, string, string];
  pairInfo: string;
  exampleInfo: string;
  tipVi: string;
}

export const KANA_SEION_CARDS: KanaSeionCard[] = [
  { id: 'a', rowLabel: 'A', hiragana: 'あ', katakana: 'ア', romaji: 'a', hiraStrokes: 3, kataStrokes: 2, exampleHira: 'あめ (ame)', exampleKata: 'アイス (aisu)', exampleMeaningVi: 'cơn mưa · kem', tipVi: 'あ giống chữ "a" uốn tròn bên dưới; ア như chữ A nghiêng mất nét ngang dưới.', lookalikeIds: ['o', 'me'] },
  { id: 'i', rowLabel: 'A', hiragana: 'い', katakana: 'イ', romaji: 'i', hiraStrokes: 2, kataStrokes: 2, exampleHira: 'いぬ (inu)', exampleKata: 'インク (inku)', exampleMeaningVi: 'con chó · mực viết', tipVi: 'い có 2 nét cong đối diện nhau (trái dài, phải ngắn); イ giống chữ i nghiêng có móc.', lookalikeIds: ['ri', 'ko'] },
  { id: 'u', rowLabel: 'A', hiragana: 'う', katakana: 'ウ', romaji: 'u', hiraStrokes: 2, kataStrokes: 3, exampleHira: 'うみ (umi)', exampleKata: 'ウール (uuru)', exampleMeaningVi: 'biển cả · len', tipVi: 'う có dấu phẩy trên đầu nét cong chữ C; phân biệt ウ (có chấm đỉnh) với ワ/フ.', lookalikeIds: ['wa', 'fu', 'ra'] },
  { id: 'e', rowLabel: 'A', hiragana: 'え', katakana: 'エ', romaji: 'e', hiraStrokes: 2, kataStrokes: 3, exampleHira: 'えき (eki)', exampleKata: 'エレベーター', exampleMeaningVi: 'nhà ga · thang máy', tipVi: 'え viết liền như số 2 uốn lưng; エ giống chữ I in hoa 3 nét.', lookalikeIds: ['n', 'ko'] },
  { id: 'o', rowLabel: 'A', hiragana: 'お', katakana: 'オ', romaji: 'o', hiraStrokes: 3, kataStrokes: 3, exampleHira: 'おちゃ (ocha)', exampleKata: 'オレンジ (orenji)', exampleMeaningVi: 'trà · quả cam', tipVi: 'お có dấu chấm nhỏ bên phải (khác あ); オ giống dấu cộng + phẩy trái.', lookalikeIds: ['a', 'su', 'mu'] },

  { id: 'ka', rowLabel: 'K', hiragana: 'か', katakana: 'カ', romaji: 'ka', hiraStrokes: 3, kataStrokes: 2, exampleHira: 'かさ (kasa)', exampleKata: 'カメラ (kamera)', exampleMeaningVi: 'cái ô · máy ảnh', tipVi: 'Hira か là Katakana カ thêm 1 nét chấm bên phải.', lookalikeIds: ['ki', 'ya'] },
  { id: 'ki', rowLabel: 'K', hiragana: 'き', katakana: 'キ', romaji: 'ki', hiraStrokes: 4, kataStrokes: 3, exampleHira: 'きって (kitte)', exampleKata: 'キー (kii)', exampleMeaningVi: 'tem thư · chìa khóa', tipVi: 'き có 2 nét ngang + 1 nét xiên + bụng cong dưới; キ chỉ lấy 3 nét đầu.', lookalikeIds: ['sa', 'chi'] },
  { id: 'ku', rowLabel: 'K', hiragana: 'く', katakana: 'ク', romaji: 'ku', hiraStrokes: 1, kataStrokes: 2, exampleHira: 'くつ (kutsu)', exampleKata: 'クラス (kurasu)', exampleMeaningVi: 'đôi giày · lớp học', tipVi: 'く chỉ 1 nét mở mỏ chim sang phải; phân biệt ク (không đóng) với タ và ケ.', lookalikeIds: ['he', 'ta', 'ke', 'wa'] },
  { id: 'ke', rowLabel: 'K', hiragana: 'け', katakana: 'ケ', romaji: 'ke', hiraStrokes: 3, kataStrokes: 3, exampleHira: 'けいたい', exampleKata: 'ケーキ (keeki)', exampleMeaningVi: 'điện thoại · bánh ngọt', tipVi: 'け gần giống chữ H cong chân; ケ viết góc cạnh 3 nét.', lookalikeIds: ['ku', 'ha', 'wa'] },
  { id: 'ko', rowLabel: 'K', hiragana: 'こ', katakana: 'コ', romaji: 'ko', hiraStrokes: 2, kataStrokes: 2, exampleHira: 'こども (kodomo)', exampleKata: 'コーヒー (koohii)', exampleMeaningVi: 'trẻ em · cà phê', tipVi: 'こ là 2 nét cong song song trên-dưới; コ là góc vuông xoay phải.', lookalikeIds: ['ni', 'yo', 'ro'] },

  { id: 'sa', rowLabel: 'S', hiragana: 'さ', katakana: 'サ', romaji: 'sa', hiraStrokes: 3, kataStrokes: 3, exampleHira: 'さくら (sakura)', exampleKata: 'サラダ (sarada)', exampleMeaningVi: 'hoa anh đào · salad', tipVi: 'さ chỉ có 1 nét ngang (khác き có 2 nét ngang); サ nét dọc phải dài và cong trái.', lookalikeIds: ['ki', 'chi'] },
  { id: 'shi', rowLabel: 'S', hiragana: 'し', katakana: 'シ', romaji: 'shi', hiraStrokes: 1, kataStrokes: 3, exampleHira: 'しろ (shiro)', exampleKata: 'シャツ (shatsu)', exampleMeaningVi: 'màu trắng · áo sơ mi', tipVi: 'Chú ý kinh điển: シ (2 chấm xếp dọc, nét thứ 3 hất TỪ DƯỚI LÊN) ≠ ツ (từ trên xuống)!', lookalikeIds: ['tsu', 'so', 'n'] },
  { id: 'su', rowLabel: 'S', hiragana: 'す', katakana: 'ス', romaji: 'su', hiraStrokes: 2, kataStrokes: 2, exampleHira: 'すし (sushi)', exampleKata: 'スポーツ', exampleMeaningVi: 'sushi · thể thao', tipVi: 'す có vòng xoắn nhỏ ở thân dọc; ス gồm nét gập trên + chân đá phải.', lookalikeIds: ['mu', 'nu', 'se'] },
  { id: 'se', rowLabel: 'S', hiragana: 'せ', katakana: 'セ', romaji: 'se', hiraStrokes: 3, kataStrokes: 2, exampleHira: 'せんせい (sensei)', exampleKata: 'セーター (seetaa)', exampleMeaningVi: 'giáo viên · áo len', tipVi: 'Nét ngang đi qua trước rồi sổ phải ngắn → sổ trái dài bo cong đáy.', lookalikeIds: ['he', 'sa'] },
  { id: 'so', rowLabel: 'S', hiragana: 'そ', katakana: 'ソ', romaji: 'so', hiraStrokes: 1, kataStrokes: 2, exampleHira: 'そら (sora)', exampleKata: 'ソファ (sofa)', exampleMeaningVi: 'bầu trời · ghế sofa', tipVi: 'そ viết liền 1 nét Z+C; ソ (nét phẩy đứng dốc, nét dài hất TỪ TRÊN XUỐNG ≠ ン hất lên)!', lookalikeIds: ['n', 'shi', 'tsu'] },

  { id: 'ta', rowLabel: 'T', hiragana: 'た', katakana: 'タ', romaji: 'ta', hiraStrokes: 4, kataStrokes: 3, exampleHira: 'たまご (tamago)', exampleKata: 'タクシー', exampleMeaningVi: 'quả trứng · xe taxi', tipVi: 'た = dấu cộng bên trái + chữ こ nhỏ bên phải; タ = chữ ク có thêm 1 gạch chắn giữa.', lookalikeIds: ['na', 'ku', 'nu'] },
  { id: 'chi', rowLabel: 'T', hiragana: 'ち', katakana: 'チ', romaji: 'chi', hiraStrokes: 2, kataStrokes: 3, exampleHira: 'ちず (chizu)', exampleKata: 'チーズ (chiizu)', exampleMeaningVi: 'bản đồ · phô mai', tipVi: 'ち giống số 5 có bụng hướng sang phải (khác ら quay bụng ngược lại); チ nét ngang đầu cong nhẹ.', lookalikeIds: ['ra', 'sa', 'te'] },
  { id: 'tsu', rowLabel: 'T', hiragana: 'つ', katakana: 'ツ', romaji: 'tsu', hiraStrokes: 1, kataStrokes: 3, exampleHira: 'つくえ (tsukue)', exampleKata: 'ツアー (tsuaa)', exampleMeaningVi: 'cái bàn · tour du lịch', tipVi: 'つ 1 nét cong úp; ツ có 2 chấm xếp NGANG trên đỉnh + nét phẩy dài quét từ trên xuống.', lookalikeIds: ['shi', 'so', 'u'] },
  { id: 'te', rowLabel: 'T', hiragana: 'て', katakana: 'テ', romaji: 'te', hiraStrokes: 1, kataStrokes: 3, exampleHira: 'てがみ (tegami)', exampleKata: 'テーブル (teeburu)', exampleMeaningVi: 'bức thư · bàn ăn', tipVi: 'て viết 1 nét kéo ngang rồi vòng xuống hình chữ C; テ gồm 2 gạch ngang + sổ cong.', lookalikeIds: ['chi', 'to'] },
  { id: 'to', rowLabel: 'T', hiragana: 'と', katakana: 'ト', romaji: 'to', hiraStrokes: 2, kataStrokes: 2, exampleHira: 'とけい (tokei)', exampleKata: 'トイレ (toire)', exampleMeaningVi: 'đồng hồ · nhà vệ sinh', tipVi: 'と như chữ C có cái gai nhỏ đâm từ trên vào; ト là cột đứng + nhánh nghiêng phải.', lookalikeIds: ['te', 'ko'] },

  { id: 'na', rowLabel: 'N', hiragana: 'な', katakana: 'ナ', romaji: 'na', hiraStrokes: 4, kataStrokes: 2, exampleHira: 'なつ (natsu)', exampleKata: 'ナイフ (naifu)', exampleMeaningVi: 'mùa hè · con dao', tipVi: 'な có 4 nét (thập + chấm + vòng nút đáy); ナ giữ 2 nét chéo đầu rất gọn.', lookalikeIds: ['ta', 'me'] },
  { id: 'ni', rowLabel: 'N', hiragana: 'に', katakana: 'ニ', romaji: 'ni', hiraStrokes: 3, kataStrokes: 2, exampleHira: 'にほん (nihon)', exampleKata: 'ニュース', exampleMeaningVi: 'Nhật Bản · tin tức', tipVi: 'に là cột đứng trái + cặp こ nhỏ bên phải; ニ chính là 2 gạch ngang = số Nhị (二).', lookalikeIds: ['ko', 'ha'] },
  { id: 'nu', rowLabel: 'N', hiragana: 'ぬ', katakana: 'ヌ', romaji: 'nu', hiraStrokes: 2, kataStrokes: 2, exampleHira: 'ぬの (nuno)', exampleKata: 'ヌードル', exampleMeaningVi: 'vải vóc · mì sợi', tipVi: 'Cẩn thận nhầm ぬ vs め: ぬ có nút thắt vòng tròn ở đuôi, め thì kết thúc mượt không thắt nút!', lookalikeIds: ['me', 'ne', 'su'] },
  { id: 'ne', rowLabel: 'N', hiragana: 'ね', katakana: 'ネ', romaji: 'ne', hiraStrokes: 2, kataStrokes: 4, exampleHira: 'ねこ (neko)', exampleKata: 'ネクタイ', exampleMeaningVi: 'con mèo · cà vạt', tipVi: 'Bộ 3 hay nhầm わ・れ・ね: ね có vòng nút nhỏ ở đuôi (giống đuôi mèo!).', lookalikeIds: ['wa', 're', 'nu'] },
  { id: 'no', rowLabel: 'N', hiragana: 'の', katakana: 'ノ', romaji: 'no', hiraStrokes: 1, kataStrokes: 1, exampleHira: 'のみもの', exampleKata: 'ノート (nooto)', exampleMeaningVi: 'đồ uống · quyển vở', tipVi: 'の viết 1 nét xoắn vòng tròn kín; ノ chỉ là 1 nét phẩy chéo duy nhất.', lookalikeIds: ['me', 'nu', 'a'] },

  { id: 'ha', rowLabel: 'H', hiragana: 'は', katakana: 'ハ', romaji: 'ha', hiraStrokes: 3, kataStrokes: 2, exampleHira: 'はな (hana)', exampleKata: 'ハンバーガー', exampleMeaningVi: 'bông hoa · hamburger', tipVi: 'は chỉ 1 gạch ngang (khác ほ có 2 gạch ngang); ハ như chữ 八 (số 8).', lookalikeIds: ['ho', 'ma', 'ni'] },
  { id: 'hi', rowLabel: 'H', hiragana: 'ひ', katakana: 'ヒ', romaji: 'hi', hiraStrokes: 1, kataStrokes: 2, exampleHira: 'ひと (hito)', exampleKata: 'ヒント (hinto)', exampleMeaningVi: 'con người · gợi ý', tipVi: 'ひ giống miệng đang cười hì hì 1 nét; ヒ gồm gạch ngang nhích lên + nét L.', lookalikeIds: ['shi', 'se'] },
  { id: 'fu', rowLabel: 'H', hiragana: 'ふ', katakana: 'フ', romaji: 'fu', hiraStrokes: 4, kataStrokes: 1, exampleHira: 'ふじさん', exampleKata: 'フルーツ', exampleMeaningVi: 'núi Phú Sĩ · trái cây', tipVi: 'ふ trông như đỉnh núi Phú Sĩ; フ là góc nhọn 1 nét (khác ワ có thêm cột dọc trái).', lookalikeIds: ['wa', 'u', 'ra'] },
  { id: 'he', rowLabel: 'H', hiragana: 'へ', katakana: 'ヘ', romaji: 'he', hiraStrokes: 1, kataStrokes: 1, exampleHira: 'へや (heya)', exampleKata: 'ヘルメット', exampleMeaningVi: 'căn phòng · mũ bảo hiểm', tipVi: 'へ và ヘ nhìn gần như y hệt nhau (1 nét gập chéo lên rồi xuống dốc dài).', lookalikeIds: ['ku', 'fu'] },
  { id: 'ho', rowLabel: 'H', hiragana: 'ほ', katakana: 'ホ', romaji: 'ho', hiraStrokes: 4, kataStrokes: 4, exampleHira: 'ほん (hon)', exampleKata: 'ホテル (hoteru)', exampleMeaningVi: 'quyển sách · khách sạn', tipVi: 'ほ có 2 nét ngang chạm đầu cột dọc (đừng nhầm với は chỉ có 1 nét ngang!).', lookalikeIds: ['ha', 'ma'] },

  { id: 'ma', rowLabel: 'M', hiragana: 'ま', katakana: 'マ', romaji: 'ma', hiraStrokes: 3, kataStrokes: 2, exampleHira: 'まち (machi)', exampleKata: 'マップ (mappu)', exampleMeaningVi: 'thành phố · bản đồ', tipVi: 'ま có 2 nét ngang + nút vòng đáy; マ giống góc trên của chữ ま.', lookalikeIds: ['ho', 'ha', 'mu'] },
  { id: 'mi', rowLabel: 'M', hiragana: 'み', katakana: 'ミ', romaji: 'mi', hiraStrokes: 2, kataStrokes: 3, exampleHira: 'みず (mizu)', exampleKata: 'ミルク (miruku)', exampleMeaningVi: 'nước lọc · sữa tươi', tipVi: 'み giống số 21 viết nối; ミ là 3 gạch nghiêng song song từ trên xuống.', lookalikeIds: ['ni', 'me'] },
  { id: 'mu', rowLabel: 'M', hiragana: 'む', katakana: 'ム', romaji: 'mu', hiraStrokes: 3, kataStrokes: 2, exampleHira: 'むら (mura)', exampleKata: 'ゲーム (geemu)', exampleMeaningVi: 'ngôi làng · trò chơi', tipVi: 'む có chấm nhỏ bên phải (khác す); ム hình tam giác khuyết cạnh trái.', lookalikeIds: ['su', 'ma'] },
  { id: 'me', rowLabel: 'M', hiragana: 'め', katakana: 'メ', romaji: 'me', hiraStrokes: 2, kataStrokes: 2, exampleHira: 'めがね (megane)', exampleKata: 'メニュー', exampleMeaningVi: 'kính mắt · thực đơn', tipVi: 'め kết thúc mở trơn (KHÔNG thắt nút tròn ở đuôi như ぬ); メ giống dấu nhân lệch.', lookalikeIds: ['nu', 'no'] },
  { id: 'mo', rowLabel: 'M', hiragana: 'も', katakana: 'モ', romaji: 'mo', hiraStrokes: 3, kataStrokes: 3, exampleHira: 'もも (momo)', exampleKata: 'モデル (moderu)', exampleMeaningVi: 'quả đào · người mẫu', tipVi: 'Cả も lẫn モ đều viết 2 nét ngang trước (Hira viết chữ L móc trước, Kata ngang trước).', lookalikeIds: ['ma', 'ho'] },

  { id: 'ya', rowLabel: 'Y', hiragana: 'や', katakana: 'ヤ', romaji: 'ya', hiraStrokes: 3, kataStrokes: 2, exampleHira: 'やま (yama)', exampleKata: 'ヤング (yangu)', exampleMeaningVi: 'ngọn núi · tuổi trẻ', tipVi: 'Đầu nét 1 cong, nét 2 chấm nhỏ trên đỉnh, nét 3 sổ chéo; ヤ bỏ chấm.', lookalikeIds: ['ka', 'yu'] },
  { id: 'yu', rowLabel: 'Y', hiragana: 'ゆ', katakana: 'ユ', romaji: 'yu', hiraStrokes: 2, kataStrokes: 2, exampleHira: 'ゆき (yuki)', exampleKata: 'ユニフォーム', exampleMeaningVi: 'tuyết rơi · đồng phục', tipVi: 'ゆ giống hình con cá (viết 1 nét vòng to rồi gạch cắt dọc); ユ giống đáy chữ L+gạch ngang.', lookalikeIds: ['ya', 'yo', 'ko'] },
  { id: 'yo', rowLabel: 'Y', hiragana: 'よ', katakana: 'ヨ', romaji: 'yo', hiraStrokes: 2, kataStrokes: 3, exampleHira: 'よる (yoru)', exampleKata: 'ヨーロッパ', exampleMeaningVi: 'ban đêm · châu Âu', tipVi: 'よ viết nét ngang nhỏ ở bên phải trước rồi sổ xuống thắt nút; ヨ là chữ E xoay ngược.', lookalikeIds: ['ma', 'ko', 'yu'] },

  { id: 'ra', rowLabel: 'R', hiragana: 'ら', katakana: 'ラ', romaji: 'ra', hiraStrokes: 2, kataStrokes: 2, exampleHira: 'らいげつ', exampleKata: 'ラーメン', exampleMeaningVi: 'tháng sau · mì ramen', tipVi: 'ら giống số 5 nghiêng mềm mại; ラ có gạch ngang ngắn trên đỉnh trước rồi フ.', lookalikeIds: ['chi', 'fu', 'wa'] },
  { id: 'ri', rowLabel: 'R', hiragana: 'り', katakana: 'リ', romaji: 'ri', hiraStrokes: 2, kataStrokes: 2, exampleHira: 'りんご (ringo)', exampleKata: 'リズム (rizumu)', exampleMeaningVi: 'quả táo · nhịp điệu', tipVi: 'り có móc ở nét trái và nối mềm; リ nét trái thẳng, nét phải dài uốn trái.', lookalikeIds: ['i', 'n'] },
  { id: 'ru', rowLabel: 'R', hiragana: 'る', katakana: 'ル', romaji: 'ru', hiraStrokes: 1, kataStrokes: 2, exampleHira: 'るす (rusu)', exampleKata: 'ルール (ruuru)', exampleMeaningVi: 'vắng nhà · quy tắc', tipVi: 'Phân biệt る vs ろ: る có vòng tròn nhỏ cuộn ở đuôi (giống 3 cuộn), ろ không cuộn.', lookalikeIds: ['ro', 're'] },
  { id: 're', rowLabel: 'R', hiragana: 'れ', katakana: 'レ', romaji: 're', hiraStrokes: 2, kataStrokes: 1, exampleHira: 'れきし (rekishi)', exampleKata: 'レストラン', exampleMeaningVi: 'lịch sử · nhà hàng', tipVi: 'Trong bộ わ・れ・ね: れ có đuôi hất ra ngoài sang phải (không gập vào trong như わ).', lookalikeIds: ['wa', 'ne', 'ru'] },
  { id: 'ro', rowLabel: 'R', hiragana: 'ろ', katakana: 'ロ', romaji: 'ro', hiraStrokes: 1, kataStrokes: 3, exampleHira: 'ろうか (rouka)', exampleKata: 'ロボット', exampleMeaningVi: 'hành lang · robot', tipVi: 'ろ giống số 3 trơn mượt (khác る); ロ là hình vuông chữ Khẩu (3 nét, không phải 4).', lookalikeIds: ['ru', 'ko'] },

  { id: 'wa', rowLabel: 'W', hiragana: 'わ', katakana: 'ワ', romaji: 'wa', hiraStrokes: 2, kataStrokes: 2, exampleHira: 'わたし (watashi)', exampleKata: 'ワイン (wain)', exampleMeaningVi: 'tôi · rượu vang', tipVi: 'わ uốn tròn gập vào trong; ワ có cột dọc trái + mái nghiêng (khác ク có gạch chéo ngắn, ウ có chấm đỉnh).', lookalikeIds: ['ne', 're', 'u', 'ku'] },
  { id: 'wo', rowLabel: 'W', hiragana: 'を', katakana: 'ヲ', romaji: 'wo (o)', hiraStrokes: 3, kataStrokes: 3, exampleHira: 'みずを のむ', exampleKata: 'ヲ (trợ từ cổ)', exampleMeaningVi: 'uống nước (trợ từ を)', tipVi: 'Đọc là "o" và dùng làm trợ từ tân ngữ を; hình dáng tựa ち kèm chữ C dưới đáy.', lookalikeIds: ['chi', 'te', 'wa'] },
  { id: 'n', rowLabel: 'N', hiragana: 'ん', katakana: 'ン', romaji: 'n', hiraStrokes: 1, kataStrokes: 2, exampleHira: 'ほん (hon)', exampleKata: 'パン (pan)', exampleMeaningVi: 'quyển sách · bánh mì', tipVi: 'Phân biệt ン vs ソ: ン nét dưới hất TỪ DƯỚI LÊN trên (giống mũi tên đi lên bên cạnh 1 chấm ngang)!', lookalikeIds: ['so', 'shi', 'tsu'] },
];

export const LESSON_ZERO_WRITING_NUMBERS: LessonZeroWriteItem[] = [
  { id: 'num-0', kind: 'number', char: '零', readingLabel: 'れい / ゼロ (0)', audioText: 'れい', strokeCount: 13, tipVi: 'Số 0 viết theo bộ Vũ (雨) ở trên + 令 bên dưới; đời thường đọc là ゼロ hoặc れい.' },
  { id: 'num-1', kind: 'number', char: '一', readingLabel: 'いち (1)', audioText: 'いち', strokeCount: 1, tipVi: '1 nét ngang từ trái sang phải, hơi chếch nhẹ lên.' },
  { id: 'num-2', kind: 'number', char: '二', readingLabel: 'に (2)', audioText: 'に', strokeCount: 2, tipVi: '2 nét ngang: nét trên ngắn hơn, nét dưới dài hơn.' },
  { id: 'num-3', kind: 'number', char: '三', readingLabel: 'さん (3)', audioText: 'さん', strokeCount: 3, tipVi: '3 nét ngang: trên vừa, giữa ngắn nhất, đáy dài nhất.' },
  { id: 'num-4', kind: 'number', char: '四', readingLabel: 'よん / し (4)', audioText: 'よん', strokeCount: 5, tipVi: 'Viết khung trái-trên trước → 2 nét cong bên trong → đóng nét đáy cuối cùng.' },
  { id: 'num-5', kind: 'number', char: '五', readingLabel: 'ご (5)', audioText: 'ご', strokeCount: 4, tipVi: 'Nét ngang trên → sổ nghiêng xuống → nét gập giữa → nét ngang đáy.' },
  { id: 'num-6', kind: 'number', char: '六', readingLabel: 'ろく (6)', audioText: 'ろく', strokeCount: 4, tipVi: 'Chấm đỉnh → ngang dài → phẩy trái → chấm nghiêng phải.' },
  { id: 'num-7', kind: 'number', char: '七', readingLabel: 'なな / しち (7)', audioText: 'なな', strokeCount: 2, tipVi: 'Nét ngang chếch lên trước → nét sổ cong gập sang phải.' },
  { id: 'num-8', kind: 'number', char: '八', readingLabel: 'はち (8)', audioText: 'はち', strokeCount: 2, tipVi: 'Nét phẩy trái ngắn trước → nét mác phải dài hơn tạo mái mở.' },
  { id: 'num-9', kind: 'number', char: '九', readingLabel: 'きゅう / く (9)', audioText: 'きゅう', strokeCount: 2, tipVi: 'Nét phẩy cong từ trên xuống → nét ngang gập móc lên.' },
  { id: 'num-10', kind: 'number', char: '十', readingLabel: 'じゅう (10)', audioText: 'じゅう', strokeCount: 2, tipVi: 'Luôn viết nét NGANG trước, nét SỔ DỌC cắt giữa sau.' },
  { id: 'num-100', kind: 'number', char: '百', readingLabel: 'ひゃく (100)', audioText: 'ひゃく', strokeCount: 6, tipVi: 'Nét ngang trên → phẩy ngắn → chữ Nhật (日) ở dưới.' },
  { id: 'num-1000', kind: 'number', char: '千', readingLabel: 'せん (1.000)', audioText: 'せん', strokeCount: 3, tipVi: 'Phẩy ngang ngắn trên đỉnh → ngang dài → sổ dọc chính giữa.' },
  { id: 'num-10000', kind: 'number', char: '万', readingLabel: 'まん (10.000)', audioText: 'いちまん', strokeCount: 3, tipVi: 'Nét ngang trên → gập móc phải → nét phẩy dài từ giữa xuống trái.' },
];

export const LESSON_ZERO_ALL_NUMBERS = [
  ...BASIC_NUMBERS,
  ...HUNDRED_THOUSAND_NUMBERS.filter((n) =>
    ['100', '300', '600', '800', '1.000', '3.000', '8.000', '10.000'].includes(
      n.value,
    ),
  ),
];

export function getLessonZeroFlashcards(
  scope: 'all' | 'hiragana' | 'katakana' | 'numbers',
): LessonZeroFlashcard[] {
  const hiraCards: LessonZeroFlashcard[] = KANA_SEION_CARDS.map((k) => ({
    id: `fc-hira-${k.id}`,
    kind: 'hiragana',
    frontChar: k.hiragana,
    readingLabel: k.romaji,
    audioText: k.hiragana,
    pairLabel: `Katakana tương ứng: ${k.katakana}`,
    exampleText: k.exampleHira,
    exampleMeaningVi: k.exampleMeaningVi,
    tipVi: `${k.hiraStrokes} nét · ${k.tipVi}`,
  }));

  const kataCards: LessonZeroFlashcard[] = KANA_SEION_CARDS.map((k) => ({
    id: `fc-kata-${k.id}`,
    kind: 'katakana',
    frontChar: k.katakana,
    readingLabel: k.romaji,
    audioText: k.katakana,
    pairLabel: `Hiragana tương ứng: ${k.hiragana}`,
    exampleText: k.exampleKata,
    exampleMeaningVi: k.exampleMeaningVi,
    tipVi: `${k.kataStrokes} nét · ${k.tipVi}`,
  }));

  const numberCards: LessonZeroFlashcard[] = LESSON_ZERO_ALL_NUMBERS.map(
    (n) => ({
      id: `fc-num-${n.value}`,
      kind: 'number',
      frontChar: n.kanji,
      readingLabel: `${n.reading} (${n.romaji})`,
      audioText: n.reading.split('/')[0].trim(),
      pairLabel: `Giá trị số: ${n.value}`,
      exampleText: `${n.kanji} = ${n.value}`,
      exampleMeaningVi: n.noteVi ?? `Cách đếm chuẩn số ${n.value}`,
      tipVi: n.irregular
        ? `Biến âm / đọc kép cần nhớ kỹ: ${n.noteVi ?? n.reading}`
        : `Đọc chuẩn: ${n.reading} (${n.romaji})`,
      irregular: n.irregular,
    }),
  );

  if (scope === 'hiragana') return hiraCards;
  if (scope === 'katakana') return kataCards;
  if (scope === 'numbers') return numberCards;

  // Mixed Hiragana + Katakana interleaved by syllable row order
  const mixed: LessonZeroFlashcard[] = [];
  for (let i = 0; i < hiraCards.length; i += 1) {
    mixed.push(hiraCards[i]);
    if (kataCards[i]) mixed.push(kataCards[i]);
  }
  return mixed;
}

export function getLessonZeroWriteItems(
  script: 'hiragana' | 'katakana' | 'numbers',
): LessonZeroWriteItem[] {
  if (script === 'numbers') return LESSON_ZERO_WRITING_NUMBERS;
  if (script === 'katakana') {
    return KANA_SEION_CARDS.map((k) => ({
      id: `w-kata-${k.id}`,
      kind: 'katakana',
      char: k.katakana,
      readingLabel: `${k.romaji} · Katakana`,
      audioText: k.katakana,
      strokeCount: k.kataStrokes,
      tipVi: k.tipVi,
    }));
  }
  return KANA_SEION_CARDS.map((k) => ({
    id: `w-hira-${k.id}`,
    kind: 'hiragana',
    char: k.hiragana,
    readingLabel: `${k.romaji} · Hiragana`,
    audioText: k.hiragana,
    strokeCount: k.hiraStrokes,
    tipVi: k.tipVi,
  }));
}

export function buildLessonZeroQuiz(
  scope: 'hiragana' | 'katakana' | 'mixed' | 'numbers',
  count = 12,
): LessonZeroQuizItem[] {
  if (scope === 'numbers') {
    const pool = LESSON_ZERO_ALL_NUMBERS;
    const selected = shuffleItems(pool).slice(0, Math.min(count, pool.length));
    return selected.map((item) => {
      const correct = `${item.value} · ${item.reading}`;
      const distractors = shuffleItems(
        pool.filter((p) => p.value !== item.value),
      )
        .slice(0, 3)
        .map((p) => `${p.value} · ${p.reading}`);
      const options = shuffleItems([correct, ...distractors]) as [
        string,
        string,
        string,
        string,
      ];
      return {
        id: `q-num-${item.value}`,
        kind: 'number',
        promptChar: item.kanji,
        promptAudio: item.reading.split('/')[0].trim(),
        correctAnswer: correct,
        options,
        pairInfo: `Số đếm chuẩn: ${item.value} (${item.romaji})`,
        exampleInfo: item.noteVi ?? `${item.kanji} đọc là ${item.reading}`,
        tipVi: item.irregular
          ? `Lưu ý biến âm đặc biệt: ${item.noteVi ?? item.reading}`
          : 'Đọc theo quy tắc ghép số cơ bản.',
      };
    });
  }

  type KanaSource = {
    id: string;
    kind: 'hiragana' | 'katakana';
    char: string;
    card: KanaSeionCard;
  };

  const hiraPool: KanaSource[] = KANA_SEION_CARDS.map((card) => ({
    id: `hira-${card.id}`,
    kind: 'hiragana',
    char: card.hiragana,
    card,
  }));
  const kataPool: KanaSource[] = KANA_SEION_CARDS.map((card) => ({
    id: `kata-${card.id}`,
    kind: 'katakana',
    char: card.katakana,
    card,
  }));

  const sourcePool =
    scope === 'hiragana'
      ? hiraPool
      : scope === 'katakana'
        ? kataPool
        : [...hiraPool, ...kataPool];

  const chosen = shuffleItems(sourcePool).slice(
    0,
    Math.min(count, sourcePool.length),
  );
  const byId = new Map(KANA_SEION_CARDS.map((c) => [c.id, c]));

  return chosen.map((entry, idx) => {
    const { card } = entry;
    const correct = card.romaji;
    const distractorRomajis: string[] = [];

    // Prioritize notorious lookalike pairs so learners build true distinction
    for (const lookId of card.lookalikeIds ?? []) {
      const target = byId.get(lookId);
      if (
        target &&
        target.romaji !== correct &&
        !distractorRomajis.includes(target.romaji)
      ) {
        distractorRomajis.push(target.romaji);
      }
    }

    for (const candidate of shuffleItems(KANA_SEION_CARDS)) {
      if (distractorRomajis.length >= 3) break;
      if (
        candidate.romaji !== correct &&
        !distractorRomajis.includes(candidate.romaji)
      ) {
        distractorRomajis.push(candidate.romaji);
      }
    }

    const options = shuffleItems([
      correct,
      ...distractorRomajis.slice(0, 3),
    ]) as [string, string, string, string];

    return {
      id: `q-${entry.id}-${idx}`,
      kind: entry.kind,
      promptChar: entry.char,
      promptAudio: entry.char,
      correctAnswer: correct,
      options,
      pairInfo:
        entry.kind === 'hiragana'
          ? `Hiragana ${card.hiragana} ↔ Katakana ${card.katakana}`
          : `Katakana ${card.katakana} ↔ Hiragana ${card.hiragana}`,
      exampleInfo: `${entry.kind === 'hiragana' ? card.exampleHira : card.exampleKata} — ${card.exampleMeaningVi}`,
      tipVi: card.tipVi,
    };
  });
}

// Keep reference counts directly synchronized with handbook tables
export const LESSON_ZERO_SEION_COUNT =
  HIRAGANA_SEION_ROWS.flatMap((r) => r.cells).filter(Boolean).length +
  KATAKANA_SEION_ROWS.flatMap((r) => r.cells).filter(Boolean).length;

