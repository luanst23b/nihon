import type { JlptLevel } from '../lib/curriculum-meta';

export type MinnaVerbGroup = 1 | 2 | 3;

export interface MinnaVerbRow {
  id: string;
  level: JlptLevel;
  group: MinnaVerbGroup;
  lesson: number;
  kanjiMasu: string;
  masu: string;
  te: string;
  dict: string;
  nai: string;
  ta: string;
  meaningVi: string;
}

/**
 * Minna no Nihongo & JLPT N5 -> N1 Verb Conjugation Handbook (Nhóm I, II, III)
 * Columns matched directly to Minna Appendix (Thể ます | Thể て | Nguyên dạng | Thể ない | Thể た | Nghĩa | Bài).
 */
const MINNA_N5_VERBS: Omit<MinnaVerbRow, 'level'>[] = [
  // === NHÓM I (五段動詞 — Trang 172–175 sách Minna) ===
  { id: 'm1-kiku', group: 1, lesson: 6, kanjiMasu: '聞きます', masu: 'ききます', te: 'きいて', dict: 'きく', nai: 'きかない', ta: 'きいた', meaningVi: 'nghe; hỏi [giáo viên]' },
  { id: 'm1-kiru', group: 1, lesson: 7, kanjiMasu: '切ります', masu: 'きります', te: 'きって', dict: 'きる', nai: 'きらない', ta: 'きった', meaningVi: 'cắt (giấy, tóc)' },
  { id: 'm1-kesu', group: 1, lesson: 14, kanjiMasu: '消します', masu: 'けします', te: 'けして', dict: 'けす', nai: 'けさない', ta: 'けした', meaningVi: 'tắt (điện), xóa' },
  { id: 'm1-sawaru', group: 1, lesson: 23, kanjiMasu: '触ります', masu: 'さわります', te: 'さわって', dict: 'さわる', nai: 'さわらない', ta: 'さわった', meaningVi: 'chạm, sờ [vào cửa]' },
  { id: 'm1-shiru', group: 1, lesson: 15, kanjiMasu: '知ります', masu: 'しります', te: 'しって', dict: 'しる', nai: 'しらない', ta: 'しった', meaningVi: 'biết' },
  { id: 'm1-suu', group: 1, lesson: 6, kanjiMasu: '吸います', masu: 'すいます', te: 'すって', dict: 'すう', nai: 'すわない', ta: 'すった', meaningVi: 'hút [thuốc lá]' },
  { id: 'm1-sumu', group: 1, lesson: 15, kanjiMasu: '住みます', masu: 'すみます', te: 'すんで', dict: 'すむ', nai: 'すまない', ta: 'すんだ', meaningVi: 'sống, cư trú' },
  { id: 'm1-suwaru', group: 1, lesson: 14, kanjiMasu: '座ります', masu: 'すわります', te: 'すわって', dict: 'すわる', nai: 'すわらない', ta: 'すわった', meaningVi: 'ngồi' },
  { id: 'm1-dasu', group: 1, lesson: 14, kanjiMasu: '出します', masu: 'だします', te: 'だして', dict: 'だす', nai: 'ださない', ta: 'だした', meaningVi: 'lấy ra, gửi [thư], nộp' },
  { id: 'm1-tatsu', group: 1, lesson: 14, kanjiMasu: '立ちます', masu: 'たちます', te: 'たって', dict: 'たつ', nai: 'たたない', ta: 'たった', meaningVi: 'đứng dậy' },
  { id: 'm1-tsukau', group: 1, lesson: 14, kanjiMasu: '使います', masu: 'つかいます', te: 'つかって', dict: 'つかう', nai: 'つかわない', ta: 'つかった', meaningVi: 'dùng, sử dụng' },
  { id: 'm1-tsuku', group: 1, lesson: 14, kanjiMasu: '着きます', masu: 'つきます', te: 'ついて', dict: 'つく', nai: 'つかない', ta: 'ついた', meaningVi: 'tới nơi, đến' },
  { id: 'm1-tsukuru', group: 1, lesson: 18, kanjiMasu: '作ります・造ります', masu: 'つくります', te: 'つくって', dict: 'つくる', nai: 'つくらない', ta: 'つくった', meaningVi: 'làm, chế tạo, sản xuất' },
  { id: 'm1-tsureteiku', group: 1, lesson: 24, kanjiMasu: '連れて行きます', masu: 'つれていきます', te: 'つれていって', dict: 'つれていく', nai: 'つれていかない', ta: 'つれていった', meaningVi: 'dẫn đi' },
  { id: 'm1-tetsudau', group: 1, lesson: 14, kanjiMasu: '手伝います', masu: 'てつだいます', te: 'てつだって', dict: 'てつだう', nai: 'てつだわない', ta: 'てつだった', meaningVi: 'giúp đỡ' },
  { id: 'm1-tomaru', group: 1, lesson: 19, kanjiMasu: '泊まります', masu: 'とまります', te: 'とまって', dict: 'とまる', nai: 'とまらない', ta: 'とまった', meaningVi: 'trọ lại [ở khách sạn]' },
  { id: 'm1-toru1', group: 1, lesson: 14, kanjiMasu: '取ります', masu: 'とります', te: 'とって', dict: 'とる', nai: 'とらない', ta: 'とった', meaningVi: 'lấy; thêm tuổi [としをとる]' },
  { id: 'm1-toru2', group: 1, lesson: 6, kanjiMasu: '撮ります', masu: 'とります', te: 'とって', dict: 'とる', nai: 'とらない', ta: 'とった', meaningVi: 'chụp [ảnh]' },
  { id: 'm1-naosu', group: 1, lesson: 24, kanjiMasu: '直します', masu: 'なおします', te: 'なおして', dict: 'なおす', nai: 'なおさない', ta: 'なおした', meaningVi: 'sửa chữa' },
  { id: 'm1-nakusu', group: 1, lesson: 17, kanjiMasu: 'なくします', masu: 'なくします', te: 'なくして', dict: 'なくす', nai: 'なくさない', ta: 'なくした', meaningVi: 'làm mất' },
  { id: 'm1-narau', group: 1, lesson: 7, kanjiMasu: '習います', masu: 'ならいます', te: 'ならって', dict: 'ならう', nai: 'ならわない', ta: 'ならった', meaningVi: 'học tập (từ ai đó)' },
  { id: 'm1-naru', group: 1, lesson: 19, kanjiMasu: 'なります', masu: 'なります', te: 'なって', dict: 'なる', nai: 'ならない', ta: 'なった', meaningVi: 'trở thành' },
  { id: 'm1-nugu', group: 1, lesson: 17, kanjiMasu: '脱ぎます', masu: 'ぬぎます', te: 'ぬいで', dict: 'ぬぐ', nai: 'ぬがない', ta: 'ぬいだ', meaningVi: 'cởi (quần áo, giày)' },
  { id: 'm1-noboru', group: 1, lesson: 19, kanjiMasu: '登ります・上ります', masu: 'のぼります', te: 'のぼって', dict: 'のぼる', nai: 'のぼらない', ta: 'のぼった', meaningVi: 'leo (núi), lên (dốc)' },
  { id: 'm1-nomu', group: 1, lesson: 6, kanjiMasu: '飲みます', masu: 'のみます', te: 'のんで', dict: 'のむ', nai: 'のまない', ta: 'のんだ', meaningVi: 'uống [nước, thuốc]' },
  { id: 'm1-noru', group: 1, lesson: 16, kanjiMasu: '乗ります', masu: 'のります', te: 'のって', dict: 'のる', nai: 'のらない', ta: 'のった', meaningVi: 'lên [tàu điện], đi xe' },
  { id: 'm1-hairu', group: 1, lesson: 13, kanjiMasu: '入ります', masu: 'はいります', te: 'はいって', dict: 'はいる', nai: 'はいらない', ta: 'はいった', meaningVi: 'vào [quán cà phê / ĐH / bồn tắm]' },
  { id: 'm1-haku', group: 1, lesson: 22, kanjiMasu: 'はきます', masu: 'はきます', te: 'はいて', dict: 'はく', nai: 'はかない', ta: 'はいた', meaningVi: 'mặc (quần, váy), đi (giày)' },
  { id: 'm1-hataraku', group: 1, lesson: 4, kanjiMasu: '働きます', masu: 'はたらきます', te: 'はたらいて', dict: 'はたらく', nai: 'はたらかない', ta: 'はたらいた', meaningVi: 'làm việc' },
  { id: 'm1-hanasu', group: 1, lesson: 14, kanjiMasu: '話します', masu: 'はなします', te: 'はなして', dict: 'はなす', nai: 'はなさない', ta: 'はなした', meaningVi: 'nói, nói chuyện' },
  { id: 'm1-harau', group: 1, lesson: 17, kanjiMasu: '払います', masu: 'はらいます', te: 'はらって', dict: 'はらう', nai: 'はらわない', ta: 'はらった', meaningVi: 'trả tiền' },
  { id: 'm1-hiku-inst', group: 1, lesson: 18, kanjiMasu: '弾きます', masu: 'ひきます', te: 'ひいて', dict: 'ひく', nai: 'ひかない', ta: 'ひいた', meaningVi: 'chơi (nhạc cụ, piano)' },
  { id: 'm1-hiku-pull', group: 1, lesson: 23, kanjiMasu: '引きます', masu: 'ひきます', te: 'ひいて', dict: 'ひく', nai: 'ひかない', ta: 'ひいた', meaningVi: 'kéo' },
  { id: 'm1-furu', group: 1, lesson: 14, kanjiMasu: '降ります', masu: 'ふります', te: 'ふって', dict: 'ふる', nai: 'ふらない', ta: 'ふった', meaningVi: 'rơi (mưa, tuyết)' },
  { id: 'm1-magaru', group: 1, lesson: 23, kanjiMasu: '曲がります', masu: 'まがります', te: 'まがって', dict: 'まがる', nai: 'まがらない', ta: 'まがった', meaningVi: 'rẽ, quẹo [phải / trái]' },
  { id: 'm1-matsu', group: 1, lesson: 14, kanjiMasu: '待ちます', masu: 'まちます', te: 'まって', dict: 'まつ', nai: 'またない', ta: 'まった', meaningVi: 'đợi, chờ' },
  { id: 'm1-mawasu', group: 1, lesson: 23, kanjiMasu: '回します', masu: 'まわします', te: 'まわして', dict: 'まわす', nai: 'まわさない', ta: 'まわした', meaningVi: 'vặn, xoay' },
  { id: 'm1-motsu', group: 1, lesson: 14, kanjiMasu: '持ちます', masu: 'もちます', te: 'もって', dict: 'もつ', nai: 'もたない', ta: 'もった', meaningVi: 'mang, cầm' },
  { id: 'm1-motteiku', group: 1, lesson: 17, kanjiMasu: '持って行きます', masu: 'もっていきます', te: 'もっていって', dict: 'もっていく', nai: 'もっていかない', ta: 'もっていった', meaningVi: 'mang đi, mang theo' },
  { id: 'm1-morau', group: 1, lesson: 7, kanjiMasu: 'もらいます', masu: 'もらいます', te: 'もらって', dict: 'もらう', nai: 'もらわない', ta: 'もらった', meaningVi: 'nhận' },
  { id: 'm1-yakunitatsu', group: 1, lesson: 21, kanjiMasu: '役に立ちます', masu: 'やくにたちます', te: 'やくにたって', dict: 'やくにたつ', nai: 'やくにたたない', ta: 'やくにたった', meaningVi: 'hữu ích, giúp ích' },
  { id: 'm1-yasumu', group: 1, lesson: 4, kanjiMasu: '休みます', masu: 'やすみます', te: 'やすんで', dict: 'やすむ', nai: 'やすまない', ta: 'やすんだ', meaningVi: 'nghỉ ngơi, nghỉ [làm việc]' },
  { id: 'm1-yobu', group: 1, lesson: 14, kanjiMasu: '呼びます', masu: 'よびます', te: 'よんで', dict: 'よぶ', nai: 'よばない', ta: 'よんだ', meaningVi: 'gọi' },
  { id: 'm1-yomu', group: 1, lesson: 6, kanjiMasu: '読みます', masu: 'よみます', te: 'よんで', dict: 'よむ', nai: 'よまない', ta: 'よんだ', meaningVi: 'đọc' },
  { id: 'm1-wakaru', group: 1, lesson: 9, kanjiMasu: '分かります', masu: 'わかります', te: 'わかって', dict: 'わかる', nai: 'わからない', ta: 'わかった', meaningVi: 'hiểu, nắm được' },
  { id: 'm1-wataru', group: 1, lesson: 23, kanjiMasu: '渡ります', masu: 'わたります', te: 'わたって', dict: 'わたる', nai: 'わたらない', ta: 'わたった', meaningVi: 'qua, đi qua [cầu, đường]' },
  { id: 'm1-iku', group: 1, lesson: 5, kanjiMasu: '行きます', masu: 'いきます', te: 'いって', dict: 'いく', nai: 'いかない', ta: 'いった', meaningVi: 'đi (ngoại lệ て/た: いって)' },
  { id: 'm1-kaeru', group: 1, lesson: 5, kanjiMasu: '帰ります', masu: 'かえります', te: 'かえって', dict: 'かえる', nai: 'かえらない', ta: 'かえった', meaningVi: 'về (nhà, nước)' },
  { id: 'm1-kaku', group: 1, lesson: 6, kanjiMasu: '書きます', masu: 'かきます', te: 'かいて', dict: 'かく', nai: 'かかない', ta: 'かいた', meaningVi: 'viết' },
  { id: 'm1-kau', group: 1, lesson: 6, kanjiMasu: '買います', masu: 'かいます', te: 'かって', dict: 'かう', nai: 'かわない', ta: 'かった', meaningVi: 'mua' },
  { id: 'm1-aru', group: 1, lesson: 10, kanjiMasu: 'あります', masu: 'あります', te: 'あって', dict: 'ある', nai: 'ない', ta: 'あった', meaningVi: 'có (đồ vật — ngoại lệ ない)' },

  // === NHÓM II (一段動詞 — Trang 176–179 sách Minna) ===
  { id: 'm2-akeru', group: 2, lesson: 14, kanjiMasu: '開けます', masu: 'あけます', te: 'あけて', dict: 'あける', nai: 'あけない', ta: 'あけた', meaningVi: 'mở (cửa)' },
  { id: 'm2-ageru', group: 2, lesson: 7, kanjiMasu: 'あげます', masu: 'あげます', te: 'あげて', dict: 'あげる', nai: 'あげない', ta: 'あげた', meaningVi: 'cho, tặng' },
  { id: 'm2-atsumeru', group: 2, lesson: 18, kanjiMasu: '集めます', masu: 'あつめます', te: 'あつめて', dict: 'あつめる', nai: 'あつめない', ta: 'あつめた', meaningVi: 'sưu tầm, thu thập, tập hợp' },
  { id: 'm2-abiru', group: 2, lesson: 16, kanjiMasu: '浴びます', masu: 'あびます', te: 'あびて', dict: 'あびる', nai: 'あびない', ta: 'あびた', meaningVi: 'tắm [vòi hoa sen]' },
  { id: 'm2-iru', group: 2, lesson: 10, kanjiMasu: 'います', masu: 'います', te: 'いて', dict: 'いる', nai: 'いない', ta: 'いた', meaningVi: 'ở, có [người và động vật]' },
  { id: 'm2-ireru', group: 2, lesson: 16, kanjiMasu: '入れます', masu: 'いれます', te: 'いれて', dict: 'いれる', nai: 'いれない', ta: 'いれた', meaningVi: 'cho vào, bỏ vào' },
  { id: 'm2-umareru', group: 2, lesson: 22, kanjiMasu: '生まれます', masu: 'うまれます', te: 'うまれて', dict: 'うまれる', nai: 'うまれない', ta: 'うまれた', meaningVi: 'sinh ra' },
  { id: 'm2-okiru', group: 2, lesson: 4, kanjiMasu: '起きます', masu: 'おきます', te: 'おきて', dict: 'おきる', nai: 'おきない', ta: 'おきた', meaningVi: 'dậy, thức dậy' },
  { id: 'm2-oshieru', group: 2, lesson: 7, kanjiMasu: '教えます', masu: 'おしえます', te: 'おしえて', dict: 'おしえる', nai: 'おしえない', ta: 'おしえた', meaningVi: 'dạy; nói, cho biết [địa chỉ]' },
  { id: 'm2-oboeru', group: 2, lesson: 17, kanjiMasu: '覚えます', masu: 'おぼえます', te: 'おぼえて', dict: 'おぼえる', nai: 'おぼえない', ta: 'おぼえた', meaningVi: 'nhớ, học thuộc' },
  { id: 'm2-oriru', group: 2, lesson: 16, kanjiMasu: '降ります', masu: 'おります', te: 'おりて', dict: 'おりる', nai: 'おりない', ta: 'おりた', meaningVi: 'xuống [tàu, xe]' },
  { id: 'm2-kaeru', group: 2, lesson: 18, kanjiMasu: '変えます・換えます', masu: 'かえます', te: 'かえて', dict: 'かえる', nai: 'かえない', ta: 'かえた', meaningVi: 'đổi, trao đổi, thay đổi' },
  { id: 'm2-kakeru', group: 2, lesson: 7, kanjiMasu: 'かけます', masu: 'かけます', te: 'かけて', dict: 'かける', nai: 'かけない', ta: 'かけた', meaningVi: 'gọi [điện thoại]; đeo [kính]' },
  { id: 'm2-kariru', group: 2, lesson: 7, kanjiMasu: '借ります', masu: 'かります', te: 'かりて', dict: 'かりる', nai: 'かりない', ta: 'かりた', meaningVi: 'mượn, vay' },
  { id: 'm2-kangaeru', group: 2, lesson: 25, kanjiMasu: '考えます', masu: 'かんがえます', te: 'かんがえて', dict: 'かんがえる', nai: 'かんがえない', ta: 'かんがえた', meaningVi: 'nghĩ, suy nghĩ' },
  { id: 'm2-kiru', group: 2, lesson: 22, kanjiMasu: '着ます', masu: 'きます', te: 'きて', dict: 'きる', nai: 'きない', ta: 'きた', meaningVi: 'mặc (áo sơ mi, áo khoác)' },
  { id: 'm2-kiwotsukeru', group: 2, lesson: 21, kanjiMasu: '気をつけます', masu: 'きをつけます', te: 'きをつけて', dict: 'きをつける', nai: 'きをつけない', ta: 'きをつけた', meaningVi: 'chú ý, bảo trọng' },
  { id: 'm2-kureru', group: 2, lesson: 24, kanjiMasu: 'くれます', masu: 'くれます', te: 'くれて', dict: 'くれる', nai: 'くれない', ta: 'くれた', meaningVi: 'cho, tặng (cho tôi)' },
  { id: 'm2-shimeru', group: 2, lesson: 14, kanjiMasu: '閉めます', masu: 'しめます', te: 'しめて', dict: 'しめる', nai: 'しめない', ta: 'しめた', meaningVi: 'đóng (cửa, cửa sổ)' },
  { id: 'm2-shiraberu', group: 2, lesson: 20, kanjiMasu: '調べます', masu: 'しらべます', te: 'しらべて', dict: 'しらべる', nai: 'しらべない', ta: 'しらべた', meaningVi: 'tìm hiểu, kiểm tra, điều tra' },
  { id: 'm2-suteru', group: 2, lesson: 18, kanjiMasu: '捨てます', masu: 'すてます', te: 'すてて', dict: 'すてる', nai: 'すてない', ta: 'すてた', meaningVi: 'vứt, bỏ đi' },
  { id: 'm2-taberu', group: 2, lesson: 6, kanjiMasu: '食べます', masu: 'たべます', te: 'たべて', dict: 'たべる', nai: 'たべない', ta: 'たべた', meaningVi: 'ăn' },
  { id: 'm2-tariru', group: 2, lesson: 25, kanjiMasu: '足ります', masu: 'たります', te: 'たりて', dict: 'たりる', nai: 'たりない', ta: 'たりた', meaningVi: 'đủ' },
  { id: 'm2-tsukareru', group: 2, lesson: 13, kanjiMasu: '疲れます', masu: 'つかれます', te: 'つかれて', dict: 'つかれる', nai: 'つかれない', ta: 'つかれた', meaningVi: 'mệt' },
  { id: 'm2-tsukeru', group: 2, lesson: 14, kanjiMasu: 'つけます', masu: 'つけます', te: 'つけて', dict: 'つける', nai: 'つけない', ta: 'つけた', meaningVi: 'bật (điện, điều hòa)' },
  { id: 'm2-dekakeru', group: 2, lesson: 17, kanjiMasu: '出かけます', masu: 'でかけます', te: 'でかけて', dict: 'でかける', nai: 'でかけない', ta: 'でかけた', meaningVi: 'ra ngoài' },
  { id: 'm2-dekiru', group: 2, lesson: 18, kanjiMasu: 'できます', masu: 'できます', te: 'できて', dict: 'できる', nai: 'できない', ta: 'できた', meaningVi: 'có thể, hoàn thành' },
  { id: 'm2-deru', group: 2, lesson: 14, kanjiMasu: '出ます', masu: 'でます', te: 'でて', dict: 'でる', nai: 'でない', ta: 'でた', meaningVi: 'ra, ra khỏi [quán], tốt nghiệp [ĐH]' },
  { id: 'm2-tomeru', group: 2, lesson: 14, kanjiMasu: '止めます', masu: 'とめます', te: 'とめて', dict: 'とめる', nai: 'とめない', ta: 'とめた', meaningVi: 'dừng, đỗ' },
  { id: 'm2-neru', group: 2, lesson: 4, kanjiMasu: '寝ます', masu: 'ねます', te: 'ねて', dict: 'ねる', nai: 'ねない', ta: 'ねた', meaningVi: 'ngủ, đi ngủ' },
  { id: 'm2-norikaeru', group: 2, lesson: 16, kanjiMasu: '乗り換えます', masu: 'のりかえます', te: 'のりかえて', dict: 'のりかえる', nai: 'のりかえない', ta: 'のりかえた', meaningVi: 'chuyển, đổi (tàu xe)' },
  { id: 'm2-hajimeru', group: 2, lesson: 16, kanjiMasu: '始めます', masu: 'はじめます', te: 'はじめて', dict: 'はじめる', nai: 'はじめない', ta: 'はじめた', meaningVi: 'bắt đầu' },
  { id: 'm2-makeru', group: 2, lesson: 21, kanjiMasu: '負けます', masu: 'まけます', te: 'まけて', dict: 'まける', nai: 'まけない', ta: 'まけた', meaningVi: 'thua' },
  { id: 'm2-miseru', group: 2, lesson: 14, kanjiMasu: '見せます', masu: 'みせます', te: 'みせて', dict: 'みせる', nai: 'みせない', ta: 'みせた', meaningVi: 'cho xem, trình' },
  { id: 'm2-miru', group: 2, lesson: 6, kanjiMasu: '見ます', masu: 'みます', te: 'みて', dict: 'みる', nai: 'みない', ta: 'みた', meaningVi: 'nhìn, xem' },
  { id: 'm2-mukaeru', group: 2, lesson: 13, kanjiMasu: '迎えます', masu: 'むかえます', te: 'むかえて', dict: 'むかえる', nai: 'むかえない', ta: 'むかえた', meaningVi: 'đón' },
  { id: 'm2-yameru', group: 2, lesson: 21, kanjiMasu: 'やめます', masu: 'やめます', te: 'やめて', dict: 'やめる', nai: 'やめない', ta: 'やめた', meaningVi: 'bỏ, thôi [việc công ty]' },
  { id: 'm2-wasureru', group: 2, lesson: 17, kanjiMasu: '忘れます', masu: 'わすれます', te: 'わすれて', dict: 'わすれる', nai: 'わすれない', ta: 'わすれた', meaningVi: 'quên' },

  // === NHÓM III (不規則動詞 — Bất quy tắc) ===
  { id: 'm3-kuru', group: 3, lesson: 5, kanjiMasu: '来ます', masu: 'きます', te: 'きて', dict: 'くる', nai: 'こない', ta: 'きた', meaningVi: 'đến' },
  { id: 'm3-shimasu', group: 3, lesson: 6, kanjiMasu: 'します', masu: 'します', te: 'して', dict: 'する', nai: 'しない', ta: 'した', meaningVi: 'làm, chơi, thực hiện' },
  { id: 'm3-benkyou', group: 3, lesson: 4, kanjiMasu: '勉強します', masu: 'べんきょうします', te: 'べんきょうして', dict: 'べんきょうする', nai: 'べんきょうしない', ta: 'べんきょうした', meaningVi: 'học bài' },
  { id: 'm3-kaimono', group: 3, lesson: 13, kanjiMasu: '買い物します', masu: 'かいものします', te: 'かいものして', dict: 'かいものする', nai: 'かいものしない', ta: 'かいものした', meaningVi: 'mua sắm' },
  { id: 'm3-sanpo', group: 3, lesson: 13, kanjiMasu: '散歩します', masu: 'さんぽします', te: 'さんぽして', dict: 'さんぽする', nai: 'さんぽしない', ta: 'さんぽした', meaningVi: 'đi dạo' },
  { id: 'm3-kopii', group: 3, lesson: 14, kanjiMasu: 'コピーします', masu: 'コピーします', te: 'コピーして', dict: 'コピーする', nai: 'コピーしない', ta: 'コピーした', meaningVi: 'photo, sao chép' },
  { id: 'm3-unten', group: 3, lesson: 18, kanjiMasu: '運転します', masu: 'うんてんします', te: 'うんてんして', dict: 'うんてんする', nai: 'うんてんしない', ta: 'うんてんした', meaningVi: 'lái xe' },
  { id: 'm3-yoyaku', group: 3, lesson: 18, kanjiMasu: '予約します', masu: 'よやくします', te: 'よやくして', dict: 'よやくする', nai: 'よやくしない', ta: 'よやくした', meaningVi: 'đặt trước (vé, phòng)' },
];

const JLPT_UPPER_VERBS: MinnaVerbRow[] = [
  // === JLPT N4 (Minna II Bài 26–50) ===
  { id: 'n4-sagasu', level: 'N4', group: 1, lesson: 26, kanjiMasu: '探します・捜します', masu: 'さがします', te: 'さがして', dict: 'さがす', nai: 'さがさない', ta: 'さがした', meaningVi: 'tìm kiếm' },
  { id: 'n4-kau-pet', level: 'N4', group: 1, lesson: 27, kanjiMasu: '飼います', masu: 'かいます', te: 'かって', dict: 'かう', nai: 'かわない', ta: 'かった', meaningVi: 'nuôi (thú cưng)' },
  { id: 'n4-tateru', level: 'N4', group: 2, lesson: 27, kanjiMasu: '建てます', masu: 'たてます', te: 'たてて', dict: 'たてる', nai: 'たてない', ta: 'たてた', meaningVi: 'xây dựng (nhà, công trình)' },
  { id: 'n4-ureru', level: 'N4', group: 2, lesson: 28, kanjiMasu: '売れます', masu: 'うれます', te: 'うれて', dict: 'うれる', nai: 'うれない', ta: 'うれた', meaningVi: 'bán chạy, được mua' },
  { id: 'n4-odoru', level: 'N4', group: 1, lesson: 28, kanjiMasu: '踊ります', masu: 'おどります', te: 'おどって', dict: 'おどる', nai: 'おどらない', ta: 'おどった', meaningVi: 'nhảy múa, khiêu vũ' },
  { id: 'n4-kowareru', level: 'N4', group: 2, lesson: 29, kanjiMasu: '壊れます', masu: 'こわれます', te: 'こわれて', dict: 'こわれる', nai: 'こわれない', ta: 'こわれた', meaningVi: 'bị hỏng, vỡ (tự động từ)' },
  { id: 'n4-otosu', level: 'N4', group: 1, lesson: 29, kanjiMasu: '落とします', masu: 'おとします', te: 'おとして', dict: 'おとす', nai: 'おとさない', ta: 'おとした', meaningVi: 'làm rơi, đánh mất' },
  { id: 'n4-haru', level: 'N4', group: 1, lesson: 30, kanjiMasu: '張ります・貼ります', masu: 'はります', te: 'はって', dict: 'はる', nai: 'はらない', ta: 'はった', meaningVi: 'dán, giăng lên' },
  { id: 'n4-katazukeru', level: 'N4', group: 2, lesson: 30, kanjiMasu: '片付けます', masu: 'かたづけます', te: 'かたづけて', dict: 'かたづける', nai: 'かたづけない', ta: 'かたづけた', meaningVi: 'dọn dẹp, thu gọn' },
  { id: 'n4-tsuzukeru', level: 'N4', group: 2, lesson: 31, kanjiMasu: '続けます', masu: 'つづけます', te: 'つづけて', dict: 'つづける', nai: 'つづけない', ta: 'つづけた', meaningVi: 'tiếp tục' },
  { id: 'n4-mitsukeru', level: 'N4', group: 2, lesson: 31, kanjiMasu: '見つけます', masu: 'みつけます', te: 'みつけて', dict: 'みつける', nai: 'みつけない', ta: 'みつけた', meaningVi: 'tìm thấy' },
  { id: 'n4-undousuru', level: 'N4', group: 3, lesson: 32, kanjiMasu: '運動します', masu: 'うんどうします', te: 'うんどうして', dict: 'うんどうする', nai: 'うんどうしない', ta: 'うんどうした', meaningVi: 'tập thể dục, vận động' },
  { id: 'n4-saku', level: 'N4', group: 1, lesson: 35, kanjiMasu: '咲きます', masu: 'さきます', te: 'さいて', dict: 'さく', nai: 'さかない', ta: 'さいた', meaningVi: 'nở (hoa)' },
  { id: 'n4-kawaru', level: 'N4', group: 1, lesson: 35, kanjiMasu: '変わります', masu: 'かわります', te: 'かわって', dict: 'かわる', nai: 'かわらない', ta: 'かわった', meaningVi: 'thay đổi (tự động từ)' },
  { id: 'n4-nareru', level: 'N4', group: 2, lesson: 46, kanjiMasu: '慣れます', masu: 'なれます', te: 'なれて', dict: 'なれる', nai: 'なれない', ta: 'なれた', meaningVi: 'quen với' },
  { id: 'n4-atsumaru', level: 'N4', group: 1, lesson: 47, kanjiMasu: '集まります', masu: 'あつまります', te: 'あつまって', dict: 'あつまる', nai: 'あつまらない', ta: 'あつまった', meaningVi: 'tụ họp, tập trung' },
  { id: 'n4-soudan', level: 'N4', group: 3, lesson: 26, kanjiMasu: '相談します', masu: 'そうだんします', te: 'そうだんして', dict: 'そうだんする', nai: 'そうだんしない', ta: 'そうだんした', meaningVi: 'trao đổi, hỏi ý kiến' },

  // === JLPT N3 (Bài 51–60) ===
  { id: 'n3-kimeru', level: 'N3', group: 2, lesson: 51, kanjiMasu: '決めます', masu: 'きめます', te: 'きめて', dict: 'きめる', nai: 'きめない', ta: 'きめた', meaningVi: 'quyết định' },
  { id: 'n3-susumeru', level: 'N3', group: 2, lesson: 52, kanjiMasu: '進めます', masu: 'すすめます', te: 'すすめて', dict: 'すすめる', nai: 'すすめない', ta: 'すすめた', meaningVi: 'xúc tiến, đẩy nhanh' },
  { id: 'n3-shinjiru', level: 'N3', group: 2, lesson: 53, kanjiMasu: '信じます', masu: 'しんじます', te: 'しんじて', dict: 'しんじる', nai: 'しんじない', ta: 'しんじた', meaningVi: 'tin tưởng' },
  { id: 'n3-akirameru', level: 'N3', group: 2, lesson: 54, kanjiMasu: '諦めます', masu: 'あきらめます', te: 'あきらめて', dict: 'あきらめる', nai: 'あきらめない', ta: 'あきらめた', meaningVi: 'từ bỏ' },
  { id: 'n3-mamoru', level: 'N3', group: 1, lesson: 55, kanjiMasu: '守ります', masu: 'まもります', te: 'まもって', dict: 'まもる', nai: 'まもらない', ta: 'まもった', meaningVi: 'bảo vệ, tuân thủ' },
  { id: 'n3-kotowaru', level: 'N3', group: 1, lesson: 56, kanjiMasu: '断ります', masu: 'ことわります', te: 'ことわって', dict: 'ことわる', nai: 'ことわらない', ta: 'ことわった', meaningVi: 'từ chối' },
  { id: 'n3-kagiru', level: 'N3', group: 1, lesson: 57, kanjiMasu: '限ります', masu: 'かぎります', te: 'かぎって', dict: 'かぎる', nai: 'かぎらない', ta: 'かぎった', meaningVi: 'giới hạn (Nhóm I đặc biệt)' },
  { id: 'n3-heru', level: 'N3', group: 1, lesson: 58, kanjiMasu: '減ります', masu: 'へります', te: 'へって', dict: 'へる', nai: 'へらない', ta: 'へった', meaningVi: 'giảm sút (Nhóm I đặc biệt)' },
  { id: 'n3-tanomu', level: 'N3', group: 1, lesson: 58, kanjiMasu: '頼みます', masu: 'たのみます', te: 'たのんで', dict: 'たのむ', nai: 'たのまない', ta: 'たのんだ', meaningVi: 'nhờ vả, tin cậy' },
  { id: 'n3-sankasuru', level: 'N3', group: 3, lesson: 59, kanjiMasu: '参加します', masu: 'さんかします', te: 'さんかして', dict: 'さんかする', nai: 'さんかしない', ta: 'さんかした', meaningVi: 'tham gia' },
  { id: 'n3-junbisuru', level: 'N3', group: 3, lesson: 60, kanjiMasu: '準備します', masu: 'じゅんびします', te: 'じゅんびして', dict: 'じゅんびする', nai: 'じゅんびしない', ta: 'じゅんびした', meaningVi: 'chuẩn bị' },
  { id: 'n3-chuuisuru', level: 'N3', group: 3, lesson: 60, kanjiMasu: '注意します', masu: 'ちゅういします', te: 'ちゅういして', dict: 'ちゅういする', nai: 'ちゅういしない', ta: 'ちゅういした', meaningVi: 'chú ý, nhắc nhở' },

  // === JLPT N2 (Bài 61–70) ===
  { id: 'n2-sasaeru', level: 'N2', group: 2, lesson: 61, kanjiMasu: '支えます', masu: 'ささえます', te: 'ささえて', dict: 'ささえる', nai: 'ささえない', ta: 'ささえた', meaningVi: 'chống đỡ, hỗ trợ' },
  { id: 'n2-kakaeru', level: 'N2', group: 2, lesson: 62, kanjiMasu: '抱えます', masu: 'かかえます', te: 'かかえて', dict: 'かかえる', nai: 'かかえない', ta: 'かかえた', meaningVi: 'ôm ấp, gánh vác vấn đề' },
  { id: 'n2-mitomeru', level: 'N2', group: 2, lesson: 63, kanjiMasu: '認めます', masu: 'みとめます', te: 'みとめて', dict: 'みとめる', nai: 'みとめない', ta: 'みとめた', meaningVi: 'công nhận, thừa nhận' },
  { id: 'n2-aratameru', level: 'N2', group: 2, lesson: 64, kanjiMasu: '改めます', masu: 'あらためます', te: 'あらためて', dict: 'あらためる', nai: 'あらためない', ta: 'あらためた', meaningVi: 'chỉnh sửa, cải thiện' },
  { id: 'n2-fusegu', level: 'N2', group: 1, lesson: 65, kanjiMasu: '防ぎます', masu: 'ふせぎます', te: 'ふせいで', dict: 'ふせぐ', nai: 'ふせがない', ta: 'ふせいだ', meaningVi: 'phòng ngừa, ngăn chặn' },
  { id: 'n2-nigiru', level: 'N2', group: 1, lesson: 66, kanjiMasu: '握ります', masu: 'にぎります', te: 'にぎって', dict: 'にぎる', nai: 'にぎらない', ta: 'にぎった', meaningVi: 'nắm chặt (Nhóm I đặc biệt)' },
  { id: 'n2-uragiru', level: 'N2', group: 1, lesson: 67, kanjiMasu: '裏切ります', masu: 'うらぎります', te: 'うらぎって', dict: 'うらぎる', nai: 'うらぎらない', ta: 'うらぎった', meaningVi: 'phản bội (Nhóm I đặc biệt)' },
  { id: 'n2-aseru', level: 'N2', group: 1, lesson: 68, kanjiMasu: '焦ります', masu: 'あせります', te: 'あせって', dict: 'あせる', nai: 'あせらない', ta: 'あせった', meaningVi: 'sốt ruột, vội vã (Nhóm I đặc biệt)' },
  { id: 'n2-hakaru', level: 'N2', group: 1, lesson: 68, kanjiMasu: '測ります', masu: 'はかります', te: 'はかって', dict: 'はかる', nai: 'はからない', ta: 'はかった', meaningVi: 'đo lường, đánh giá' },
  { id: 'n2-haakusuru', level: 'N2', group: 3, lesson: 69, kanjiMasu: '把握します', masu: 'はあくします', te: 'はあくして', dict: 'はあくする', nai: 'はあくしない', ta: 'はあくした', meaningVi: 'nắm bắt rõ' },
  { id: 'n2-kokufukusuru', level: 'N2', group: 3, lesson: 69, kanjiMasu: '克服します', masu: 'こくふくします', te: 'こくふくして', dict: 'こくふくする', nai: 'こくふくしない', ta: 'こくふくした', meaningVi: 'khắc phục, vượt qua' },
  { id: 'n2-koukensuru', level: 'N2', group: 3, lesson: 70, kanjiMasu: '貢献します', masu: 'こうけんします', te: 'こうけんして', dict: 'こうけんする', nai: 'こうけんしない', ta: 'こうけんした', meaningVi: 'cống hiến, đóng góp' },

  // === JLPT N1 (Bài 71–80) ===
  { id: 'n1-kuwadateru', level: 'N1', group: 2, lesson: 71, kanjiMasu: '企てます', masu: 'くわだてます', te: 'くわだてて', dict: 'くわだてる', nai: 'くわだてない', ta: 'くわだてた', meaningVi: 'mưu tính, đề xướng kế hoạch' },
  { id: 'n1-samatageru', level: 'N1', group: 2, lesson: 72, kanjiMasu: '妨げます', masu: 'さまたげます', te: 'さまたげて', dict: 'さまたげる', nai: 'さまたげない', ta: 'さまたげた', meaningVi: 'cản trở, quấy rầy' },
  { id: 'n1-uttaeru', level: 'N1', group: 2, lesson: 73, kanjiMasu: '訴えます', masu: 'うったえます', te: 'うったえて', dict: 'うったえる', nai: 'うったえない', ta: 'うったえた', meaningVi: 'khiếu nại, kêu gọi mạnh mẽ' },
  { id: 'n1-kutsugaeru', level: 'N1', group: 1, lesson: 73, kanjiMasu: '覆ります', masu: 'くつがえります', te: 'くつがえって', dict: 'くつがえる', nai: 'くつがえらない', ta: 'くつがえった', meaningVi: 'bị lật ngược (Nhóm I đặc biệt)' },
  { id: 'n1-saegiru', level: 'N1', group: 1, lesson: 74, kanjiMasu: '遮ります', masu: 'さえぎります', te: 'さえぎって', dict: 'さえぎる', nai: 'さえぎらない', ta: 'さえぎった', meaningVi: 'che chắn, ngắt lời (Nhóm I đặc biệt)' },
  { id: 'n1-yomigaeru', level: 'N1', group: 1, lesson: 75, kanjiMasu: '蘇ります', masu: 'よみがえります', te: 'よみがえって', dict: 'よみがえる', nai: 'よみがえらない', ta: 'よみがえった', meaningVi: 'hồi sinh, sống lại (Nhóm I đặc biệt)' },
  { id: 'n1-azakeru', level: 'N1', group: 1, lesson: 76, kanjiMasu: '嘲ります', masu: 'あざけります', te: 'あざけって', dict: 'あざける', nai: 'あざけらない', ta: 'あざけった', meaningVi: 'chế giễu, nhạo báng (Nhóm I đặc biệt)' },
  { id: 'n1-tsuchikau', level: 'N1', group: 1, lesson: 77, kanjiMasu: '培います', masu: 'つちかいます', te: 'つちかって', dict: 'つちかう', nai: 'つちかわない', ta: 'つちかった', meaningVi: 'bồi đắp, nuôi dưỡng' },
  { id: 'n1-tsuranuku', level: 'N1', group: 1, lesson: 78, kanjiMasu: '貫きます', masu: 'つらぬきます', te: 'つらぬいて', dict: 'つらぬく', nai: 'つらぬかない', ta: 'つらぬいた', meaningVi: 'xuyên suốt, kiên trì đến cùng' },
  { id: 'n1-unagasu', level: 'N1', group: 1, lesson: 78, kanjiMasu: '促します', masu: 'うながします', te: 'うながして', dict: 'うながす', nai: 'うながさない', ta: 'うながした', meaningVi: 'thúc giục, khuyến khích' },
  { id: 'n1-tetteisuru', level: 'N1', group: 3, lesson: 79, kanjiMasu: '徹底します', masu: 'てっていします', te: 'てっていして', dict: 'てっていする', nai: 'てっていしない', ta: 'てっていした', meaningVi: 'triệt để, thực hiện đến cùng' },
  { id: 'n1-dakyousuru', level: 'N1', group: 3, lesson: 80, kanjiMasu: '妥協します', masu: 'だきょうします', te: 'だきょうして', dict: 'だきょうする', nai: 'だきょうしない', ta: 'だきょうした', meaningVi: 'thỏa hiệp, nhượng bộ' },
];

export const MINNA_VERB_FORMS: MinnaVerbRow[] = [
  ...MINNA_N5_VERBS.map((row) => ({ level: 'N5' as const, ...row })),
  ...JLPT_UPPER_VERBS,
];

