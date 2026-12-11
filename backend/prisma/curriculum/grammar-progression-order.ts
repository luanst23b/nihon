import { JlptLevel } from '@prisma/client';

export type GrammarDifficulty = 1 | 2 | 3;

export interface GrammarOrderSpec {
  difficulty: GrammarDifficulty;
  orderIndex: number;
}

export interface LessonGrammarRuleEntry {
  orderIndex: number;
  difficulty: GrammarDifficulty;
  /** Exact or distinctive normalized prefixes/variants matching raw & kana-stripped patterns */
  matchers: string[];
}

/**
 * Normalizes a Japanese grammar pattern string while PRESERVING parenthetical nuances
 * (used as first-pass exact matching so Bài 21 / Bài 30 variant cards never collide).
 */
export function normalizeGrammarExactKey(pattern: string): string {
  return pattern
    .replace(/[〜～]/g, '')
    .replace(/[-]/g, '')
    .replace(/[\s（）()・/／「」\[\]：:,、。!?！？+＋]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Normalizes a Japanese grammar pattern string stripping parenthetical annotations
 * (used as resilient fallback between raw seed and kana-stripped/shortened labels).
 */
export function normalizeGrammarKey(pattern: string): string {
  return pattern
    .replace(/[〜～]/g, '')
    .replace(/[-]/g, '')
    .replace(/[（(][^）)]*[）)]/g, '')
    .replace(/[\s・/／「」\[\]：:,、。!?！？+＋]/g, '')
    .toLowerCase()
    .trim();
}

function r(
  orderIndex: number,
  difficulty: GrammarDifficulty,
  ...matchers: string[]
): LessonGrammarRuleEntry {
  return { orderIndex, difficulty, matchers };
}

/**
 * Curated pedagogical progression for all 80 lessons (Bài 01–80).
 * Every lesson follows:
 *   1 (Cơ bản) -> 2 (Ứng dụng) -> 3 (Nâng cao)
 * with conjugation rules & foundational prerequisites strictly preceding derived patterns.
 */
export const LESSON_GRAMMAR_PROGRESSION: Record<
  number,
  LessonGrammarRuleEntry[]
> = {
  // === N5 (Bài 01–25) ===
  1: [
    r(1, 1, 'N1 は N2 です / じゃありません'),
    r(2, 1, 'N1 は N2 ですか'),
    r(3, 2, 'N1 も N2 です / N1 の N2'),
    r(4, 2, '～は だれ / どなた ですか'),
    r(5, 3, '～歳 / 何歳ですか / おいくつですか', '～さい / なんさいですか / おいくつですか'),
  ],
  2: [
    r(1, 1, 'これ / それ / あれ は N です'),
    r(2, 1, 'この / その / あの + N は ...'),
    r(3, 2, 'そうです / そうじゃありません (ちがいます)'),
    r(4, 2, 'N1 の N2 (Giải thích nội dung / Xuất xứ / Sở hữu)'),
    r(5, 3, 'S1ですか、S2ですか (Câu hỏi lựa chọn A hay B) & そうですか'),
  ],
  3: [
    r(1, 1, 'ここ / そこ / あそこ は [Địa điểm] です'),
    r(2, 1, '[N] は どこ / どちら ですか'),
    r(3, 2, 'こちら / そちら / あちら (Chỉ phương hướng & nơi chốn lịch sự)'),
    r(4, 2, '[N] は いくらですか'),
    r(5, 3, 'N1 は N2 (Nơi sản xuất / Xuất xứ) の N3 です'),
  ],
  4: [
    r(1, 1, '今 ～時 ～分 ですか (Hỏi và nói giờ phút)', 'いま ～じ ～ふん ですか (Hỏi và nói giờ phút)'),
    r(2, 1, 'Vます / Vません / Vました / Vませんでした'),
    r(3, 2, '[Mốc thời gian] に Vます'),
    r(4, 2, 'N1 から N2 まで'),
    r(5, 3, 'N1 と N2 (Nối hai danh từ) / ～ね (Xác nhận đồng cảm)'),
  ],
  5: [
    r(1, 1, '[Địa điểm] へ いきます / きます / かえります', '[Địa điểm] へ 行きます / 来ます / 帰ります'),
    r(2, 1, '[Phương tiện] で いきます', '[Phương tiện] で 行きます'),
    r(3, 2, '[Người] と Vます'),
    r(4, 2, 'いつ [Động từ] か (Hỏi thời điểm: Khi nào?)'),
    r(5, 3, '歩いて (Đi bộ) / 何で (Bằng phương tiện gì) / よ (Nhấn mạnh)', '歩いて (Đi bộ) / なんで (Bằng phương tiện gì) / よ (Nhấn mạnh)', 'あるいて (Đi bộ) / なんで (Bằng phương tiện gì) / よ (Nhấn mạnh)'),
  ],
  6: [
    r(1, 1, 'N を Vます'),
    r(2, 1, '何を Vますか / N を します (Hỏi làm gì & danh động từ)', 'なにを Vますか / N を します (Hỏi làm gì & danh động từ)'),
    r(3, 2, '[Địa điểm] で Vます'),
    r(4, 2, 'Vませんか / Vましょう'),
    r(5, 3, '何（なに） vs 何（なん） & Đáp lại lời mời (ええ / すみません、ちょっと…)', 'なに vs なん & Đáp lại lời mời (ええ / すみません、ちょっと…)', 'なに vs なに（なん） & Đáp lại lời mời (ええ / すみません、ちょっと…)'),
  ],
  7: [
    r(1, 1, '[Công cụ / Ngôn ngữ] で Vます'),
    r(2, 2, '[Từ/Câu] は [Ngôn ngữ] で 何ですか', '[Từ/Câu] は [Ngôn ngữ] で なんですか'),
    r(3, 2, '[Người nhận] に N を あげます / [Người cho] に N を もらいます'),
    r(4, 3, 'から もらいます / 借ります / 習います', 'から もらいます / かります / ならいます'),
    r(5, 3, 'もう Vましたか — はい、もう Vました / いいえ、まだです'),
  ],
  8: [
    r(1, 1, 'A-い (くないです) / A-な (じゃありません)'),
    r(2, 1, 'A-い + N / A-な + な + N'),
    r(3, 2, 'N は どうですか (Hỏi cảm nhận / đánh giá)'),
    r(4, 2, 'とても / あまり〜ない / どんな N'),
    r(5, 3, 'S1 が、S2 (Nhưng mà... - Mệnh đề tương phản)'),
  ],
  9: [
    r(1, 1, 'N が 好きです / 上手です / わかります / あります', 'N が すきです / じょうずです / わかります / あります'),
    r(2, 1, 'どんな N が 好きですか (Sở thích cụ thể)', 'どんな N が すきですか (Sở thích cụ thể)'),
    r(3, 2, 'よく / だいたい / 少し / ぜんぜん〜ない', 'よく / だいたい / すこし / ぜんぜん〜ない'),
    r(4, 2, '[Mệnh đề 1] から、[Mệnh đề 2]'),
    r(5, 3, 'どうしてですか (Hỏi lý do: Tại sao?)'),
  ],
  10: [
    r(1, 1, '[Nơi chốn] に [Đối tượng] が あります / います'),
    r(2, 1, '[Đối tượng] は [Nơi chốn] に あります / います'),
    r(3, 2, 'N1 の [Từ chỉ vị trí] に N2 が あります / います'),
    r(4, 2, 'N1 や N2 など'),
    r(5, 3, '[Nơi chốn] に だれも いません / なにも ありません'),
  ],
  11: [
    r(1, 1, 'Đếm người, đồ vật & lượng từ thông dụng (つ・人・台・枚・回)'),
    r(2, 1, 'N を [Lượng từ] Vます'),
    r(3, 2, 'Khoảng thời gian + Vます / だけ (Chỉ ~)'),
    r(4, 2, '[Khoảng thời gian] に [Số lần] Vます'),
    r(5, 3, '[Khoảng thời gian / Tiền] が かかります'),
  ],
  12: [
    r(1, 1, 'Quá khứ danh từ & tính từ (でした / かったです)'),
    r(2, 1, 'Tính từ đuôi い / な phủ định quá khứ'),
    r(3, 2, 'N1 は N2 より Aです / A と B と どちらが Aですか'),
    r(4, 2, '[Nhóm] の中で [N] が 一番 Aです'),
    r(5, 3, '何 / だれ / どこ / いつ が 一番 Aですか'),
  ],
  13: [
    r(1, 1, 'N が ほしいです / Vたいです'),
    r(2, 2, 'N が ほしいです vs Vたいです (Phân biệt mong muốn sở hữu và hành động)'),
    r(3, 2, '[Địa điểm] へ [V bỏ ます / Danh động từ] に 行きます'),
    r(4, 2, 'N / V bỏ ます + に 行きます / 来ます / 帰ります'),
    r(5, 3, 'どこか / なにか (Phạm vi bất định)'),
  ],
  14: [
    r(1, 1, 'Quy tắc chia Thể て (Nhóm 1, 2, 3)'),
    r(2, 1, 'Vて ください (Yêu cầu, nhờ vả lịch sự)'),
    r(3, 2, 'Vましょうか (Đề nghị giúp đỡ)'),
    r(4, 2, 'Vて います (Đang diễn ra)'),
    r(5, 3, 'N が V (Hiện tượng tự nhiên) & すみませんが (Mở đầu lịch sự)'),
  ],
  15: [
    r(1, 1, 'Vて もいいですか / Vて はいけません'),
    r(2, 1, 'N に 住みます / N で 働きます'),
    r(3, 2, 'Vて います (Trạng thái & Nghề nghiệp)'),
    r(4, 3, 'Vて いません / 知りません (Phủ định trạng thái & "Không biết")'),
    r(5, 3, 'Vて います (Nghề nghiệp, nơi sống & Kết quả kéo dài) vs Vます'),
  ],
  16: [
    r(1, 1, 'どれ / どの N (Chỉ định lựa chọn trong từ 3 vật trở lên)'),
    r(2, 1, 'A-い (くて) / A-な (で) / N (で)'),
    r(3, 2, 'V1て、V2て、V3ます / V1て から V2'),
    r(4, 2, 'N1 は N2 が Aです (Miêu tả bộ phận)'),
    r(5, 3, 'どうやって [Động từ] か (Hỏi cách thức / đường đi)'),
  ],
  17: [
    r(1, 1, 'Quy tắc thể ない & Vない でください'),
    r(2, 2, 'Vなければなりません (Nghĩa vụ bắt buộc)'),
    r(3, 2, 'Vなければなりません vs Vなくてもいいです (Nghĩa vụ vs Miễn trừ)'),
    r(4, 3, '[Tân ngữ] は (Nhấn mạnh chủ đề thay を)'),
    r(5, 3, 'N まで vs N までに (Phân biệt "đến" và "trước hạn")'),
  ],
  18: [
    r(1, 1, 'Thể từ điển Vる — Quy tắc chuyển từ thể ます sang Vる'),
    r(2, 1, 'Thể từ điển (Vる) & Vる ことができます'),
    r(3, 2, '趣味は [N / Vること] です'),
    r(4, 2, '[V1る / N の / Thời gian] まえに、V2'),
    r(5, 3, 'なかなか ～ない / ぜひ (Phó từ mức độ & mong muốn)'),
  ],
  19: [
    r(1, 1, 'Thể た (Ta-form) — Quy tắc chia giống hệt thể て'),
    r(2, 1, 'Vた ことがあります'),
    r(3, 2, 'V1たり、V2たり します'),
    r(4, 2, 'A-い (く) / A-な (に) / N (に) + なります'),
    r(5, 3, 'だんだん A-く / A-に なります (Biến đổi theo thời gian)'),
  ],
  20: [
    r(1, 1, 'Thể thông thường của Động từ (Vる・Vない・Vた・Vなかった)'),
    r(2, 1, 'Thể thông thường của Tính từ & Danh từ'),
    r(3, 2, 'Thể thông thường của động từ đặc biệt (ある・いる・している)'),
    r(4, 2, 'Câu hỏi thân mật (Lược か, lên giọng)'),
    r(5, 3, 'Lược bỏ trợ từ và だ trong hội thoại thân mật'),
  ],
  21: [
    r(1, 1, '[Thể thông thường] と 思います'),
    r(2, 2, 'Thể thông thường + と思います (Phủ định & So sánh quan điểm)'),
    r(3, 2, '「Lời nói」/ [Thể thông thường] と 言いました'),
    r(4, 2, 'N に ついて どう思いますか (Hỏi ý kiến về chủ đề N)'),
    r(5, 3, '[Thể thông thường (bỏ だ)] + でしょう？'),
  ],
  22: [
    r(1, 1, '[Mệnh đề thể thông thường] + 名詞 (Danh từ)'),
    r(2, 2, 'Mệnh đề bổ nghĩa có chủ ngữ riêng: [N が V(thể thông thường)] + N2'),
    r(3, 2, '[Mệnh đề Vる] + 時間 / 用事 / 約束 が あります'),
    r(4, 2, 'Động từ mặc & đeo trang phục (着ます・はきます・かぶります・かけます)'),
    r(5, 3, 'どんな人が ～ですか (Miêu tả nhận diện người qua trang phục)'),
  ],
  23: [
    r(1, 1, '[Vる / Vない / A / Nの] とき、...'),
    r(2, 2, '[Vる vs Vた] + とき (Phân biệt hành động trước và sau mốc thời điểm)'),
    r(3, 2, 'Chỉ đường: [Vị trí] を 渡ります / 曲がります / 歩きます'),
    r(4, 2, '[Vる / Vない] と、...'),
    r(5, 3, 'Vる と (Kết quả tất yếu — Tránh dùng với ý chí/mệnh lệnh)'),
  ],
  24: [
    r(1, 1, 'くれます vs あげます (Hướng cho về phía bản thân)'),
    r(2, 2, 'Vて あげます / Vて もらいます / Vて くれます'),
    r(3, 2, 'Tổng hợp vai trò trợ từ に và が trong cho nhận'),
    r(4, 3, '誰に Vて もらいましたか / 誰が Vて くれましたか'),
    r(5, 3, 'Vて あげます — Lưu ý phép lịch sự khi đề nghị giúp người trên'),
  ],
  25: [
    r(1, 1, '[Thể た] + ら、... (Điều kiện giả định)'),
    r(2, 2, 'Vたら (Sau khi xảy ra trong tương lai)'),
    r(3, 2, 'Vても / Aくても / Aな・Nでも (Nhượng bộ)'),
    r(4, 3, 'もし ～たら / いくら ～ても (Cặp phó từ nhấn mạnh giả định & nhượng bộ)'),
    r(5, 3, 'Tổng hợp phân biệt ～と (Bài 23) vs ～たら (Bài 25)'),
  ],

  // === N4 (Bài 26–50) ===
  26: [
    r(1, 1, '[Thể thông thường] + んです (Giải thích / Hỏi lý do)'),
    r(2, 1, '～んですか (Hỏi xác nhận điều vừa nhìn thấy / nghe thấy)'),
    r(3, 2, '[Từ hỏi] Vたら いいですか'),
    r(4, 2, 'Vて いただけませんか'),
    r(5, 3, '～んですが、Vて いただけませんか (Mở đầu lịch sự khi nhờ vả / xin lời khuyên)'),
  ],
  27: [
    r(1, 1, 'Thể khả năng (可能形): Nhóm 1, 2, 3'),
    r(2, 1, 'Thể khả năng + Trợ từ が (Thay を thành が)'),
    r(3, 2, 'N しか + Thể phủ định'),
    r(4, 3, '見えます / 聞こえます vs 見られます / 聞けます'),
    r(5, 3, 'は (Tương phản) — A は できますが、B は できません'),
  ],
  28: [
    r(1, 1, 'V1(bỏ ます) ながら V2'),
    r(2, 1, 'よく ～ます / いつも ～ています (Thói quen & công việc hiện tại)'),
    r(3, 2, 'Vて います (Thói quen lặp lại ở hiện tại)'),
    r(4, 2, '[Thể thông thường] し、[Thể thông thường] し'),
    r(5, 3, 'それに / それで (Từ nối thêm lý do và kết quả tự nhiên)'),
  ],
  29: [
    r(1, 1, '見つけます / 見つかります (Ngoại động từ & Tự động từ)'),
    r(2, 1, '[Tự động từ thể て] + います (Trạng thái hiện hữu)'),
    r(3, 2, 'Tự động từ vs Ngoại động từ (Nhấn mạnh trạng thái hiện tại)'),
    r(4, 2, 'Vて しまいます / Vて しまいました'),
    r(5, 3, 'どこかに / どこかで (Bất định trong sự cố quên/mất)'),
  ],
  30: [
    r(1, 1, '[Nơi chốn] に [Vật] が [Ngoại động từ thể て] + あります'),
    r(2, 1, 'まだ Vて いません'),
    r(3, 2, 'Vて おきます (Làm chuẩn bị trước / Giữ nguyên)'),
    r(4, 2, 'Vて おきます (Chuẩn bị trước 3 tình huống chính)'),
    r(5, 3, 'Vて あります vs Vて います (Phân biệt trạng thái có chủ ý và tự nhiên)'),
  ],
  31: [
    r(1, 1, 'Thể ý định (意向形) — Quy tắc chia đầy đủ 3 nhóm & Dùng rủ rê thân mật'),
    r(2, 2, 'Thể ý định (意向形) + と 思っています'),
    r(3, 2, 'Vる / Vない + つもりです'),
    r(4, 2, '[Vる / N の] + 予定です'),
    r(5, 3, 'まだ Vて いません (Diễn tả việc vẫn chưa thực hiện) & もうすぐ'),
  ],
  32: [
    r(1, 1, 'Vた / Vない + ほうがいいです'),
    r(2, 1, '[Thể thông thường (bỏ だ)] + でしょう / かもしれません'),
    r(3, 2, '数量詞 + で (Giới hạn tối đa / mốc thời gian)'),
    r(4, 2, 'Thể thông thường + でしょう vs かもしれません (Mức độ chắc chắn)'),
    r(5, 3, 'もしかしたら ～かもしれません / きっと ～でしょう'),
  ],
  33: [
    r(1, 1, 'Thể mệnh lệnh (命令形) & Thể cấm chỉ (Vる + な)'),
    r(2, 1, 'Vなさい (Cách nói ra lệnh nhẹ hơn mệnh lệnh — Giáo viên / Cha mẹ)'),
    r(3, 2, '〜と 書いてあります / 〜と 読みます'),
    r(4, 2, 'X は Y と いう 意味です'),
    r(5, 3, '[Câu trích dẫn] と 言って いました (Truyền đạt lại lời người khác nói)'),
  ],
  34: [
    r(1, 1, '[Vた / Vる / N の] + とおりに、V2'),
    r(2, 1, '[Vた / N の] + あとで、V2'),
    r(3, 2, 'V1ないで、V2'),
    r(4, 3, 'Phân biệt V1ないで vs V1なくて (Trạng thái vs Nguyên nhân)'),
    r(5, 3, 'Phân biệt Vた あとで (Bài 34) vs Vて から (Bài 16)'),
  ],
  35: [
    r(1, 1, 'Thể điều kiện Vば (条件形)'),
    r(2, 1, 'Quy tắc chia Thể điều kiện ば cho Động từ, Tính từ い/な & Danh từ'),
    r(3, 2, '[N / Thể thông thường] なら、...'),
    r(4, 2, 'Từ để hỏi + Vば いいですか (Hỏi xin lời khuyên: Làm thế nào thì được?)'),
    r(5, 3, 'Vば Vほど / Aければ Aほど'),
  ],
  36: [
    r(1, 1, 'N が できるようになります (Có thể làm được điều trước đây chưa làm được)'),
    r(2, 1, '[V khả năng / Vる / Vない] + ようになります'),
    r(3, 2, 'Vる / Vない + ようにしています'),
    r(4, 2, '[Động từ khả năng / Vない] + ように、...'),
    r(5, 3, 'Vない ように / ようにしてください (Mục đích tránh rủi ro & Nhắc nhở nhẹ nhàng)'),
  ],
  37: [
    r(1, 1, 'N1 は N2 に V(bị động)'),
    r(2, 2, '[Sự kiện / Công trình] が / は [Địa điểm] で / に V(bị động)'),
    r(3, 2, '[Sản phẩm / Tác phẩm] は [Tác giả] によって V(bị động)'),
    r(4, 3, 'N1 から 造られます (Sản xuất từ nguyên liệu thô đã biến đổi chất)'),
    r(5, 3, 'Bị động sở hữu / bị động gây phiền toái (迷惑の受身)'),
  ],
  38: [
    r(1, 1, 'Vる の は [Tính từ] です / Vる の が 好き・上手です'),
    r(2, 1, 'Vる の を 忘れました'),
    r(3, 2, '[Thể thông thường] + の を 知っていますか'),
    r(4, 3, 'Vる の は [Tính từ] です (Đánh giá tính chất hành động) vs Vこと'),
    r(5, 3, 'Aが Vしたのは N です (Câu chẻ nhấn mạnh thông tin)'),
  ],
  39: [
    r(1, 1, 'Vて / Vなくて / Aくて / Nで、[Cảm xúc / Kết quả]'),
    r(2, 1, 'N で、[Sự kiện / Thiên tai] & Aなくて / Nで'),
    r(3, 2, '[Thể thông thường] + ので、...'),
    r(4, 2, 'N の 途中で / Vる 途中で'),
    r(5, 3, 'Vて・Vなくて vs ので (Giới hạn nghiêm ngặt của vế sau Vて)'),
  ],
  40: [
    r(1, 1, '[Từ để hỏi ... Thể thông thường] + か (Câu hỏi lồng)'),
    r(2, 2, '[Thể thông thường (bỏ だ)] + かどうか'),
    r(3, 2, 'A/N + かどうか vs [Từ để hỏi] + か (Quy tắc lược だ trong câu hỏi lồng)'),
    r(4, 2, 'Vて みます'),
    r(5, 3, 'Vて みます — Chia trong lời mời và lời khuyên'),
  ],
  41: [
    r(1, 1, 'いただきます / くださいます / やります'),
    r(2, 1, 'Động từ cho nhận phân tầng kính trọng (さしあげます・あげます・やります)'),
    r(3, 2, 'Vて いただきます / Vて くださいます'),
    r(4, 2, 'Vて いただけますか / Vて いただけませんか'),
    r(5, 3, 'Vて くださいませんか / Vて いただけませんか (Cấp độ lịch sự khi nhờ)'),
  ],
  42: [
    r(1, 1, 'Vる ために / N の ために'),
    r(2, 2, 'N の ために (Vì lợi ích của N) vs Vる ために (Mục đích ý chí)'),
    r(3, 2, 'Vる のに [使います / 便利です / 時間がかかります]'),
    r(4, 2, 'Vる のに [Khoảng thời gian / Tiền] が かかります'),
    r(5, 3, 'Phân biệt ために vs ように'),
  ],
  43: [
    r(1, 1, '[V bỏ ます] + そうです / [A-い bỏ い / A-な] + そうです'),
    r(2, 2, 'Động từ bỏ ます + そうです (Sắp sửa xảy ra ngay trước mắt)'),
    r(3, 2, 'Bổ nghĩa danh từ với そうな N'),
    r(4, 2, 'Vて きます (Đi làm gì rồi quay lại)'),
    r(5, 3, 'そうです (Phủ định: ～そうもありません / ～そうにありません)'),
  ],
  44: [
    r(1, 1, '[V bỏ ます / A-い bỏ い / A-な] + すぎます'),
    r(2, 1, '[V bỏ ます] + やすいです / にくいです'),
    r(3, 2, 'N に します / A-く(に) します'),
    r(4, 2, 'V bỏ ます + すぎます (Quá mức ở thể quá khứ / Tính từ cảm quan)'),
    r(5, 3, 'Vて しまいます / A-く(に) します vs なります'),
  ],
  45: [
    r(1, 1, '[Vる / Vない / Vた / A-な(な) / N(の)] + 場合は'),
    r(2, 2, 'N の 場合は / Aな 場合は (Phòng ngừa & quy định theo tình huống)'),
    r(3, 2, '[Thể thông thường] + のに、...'),
    r(4, 3, 'のに (Phê phán, tiếc nuối hoặc ngạc nhiên trái với kỳ vọng)'),
    r(5, 3, 'Phân biệt ～のに (Mặc dù - Bài 45) vs ～のに (Mục đích - Bài 42) vs ～ので (Vì - Bài 39)'),
  ],
  46: [
    r(1, 1, 'Vる / Vている / Vた + ところです'),
    r(2, 1, 'Vた ばかりです'),
    r(3, 2, '[Thể thông thường] + はずです / はずがありません'),
    r(4, 2, 'はずがありません (Chắc chắn không thể có chuyện đó)'),
    r(5, 3, 'Vた ところです vs Vた ばかりです (Phân biệt "vừa mới" tức thì và tâm lý)'),
  ],
  47: [
    r(1, 1, '音がします / においがします / 味がします'),
    r(2, 1, '[Nguồn tin] によると、[Thể thông thường] + そうです'),
    r(3, 2, '[Thể thông thường] + ようです'),
    r(4, 2, 'どうやら ～ようです / まるで ～ようです (Phó từ & So sánh ví von)'),
    r(5, 3, 'Phân biệt ～そうです (Nghe nói - Bài 47) vs ～そうです (Trông có vẻ - Bài 43)'),
  ],
  48: [
    r(1, 1, 'Thể sai khiến (使役形): Bắt / Cho phép ai làm V'),
    r(2, 2, 'Quy tắc chia Thể sai khiến (使役形) & Trợ từ に vs を'),
    r(3, 2, '～を 楽しみにしています'),
    r(4, 2, 'V(sai khiến thể て) + くれませんか / ください (Xin phép thân mật / cấp dưới)'),
    r(5, 3, 'V(sai khiến thể て) + いただけませんか / ください'),
  ],
  49: [
    r(1, 1, 'Động từ Tôn kính ngữ đặc biệt'),
    r(2, 1, 'お [V bỏ ます] に なります'),
    r(3, 2, 'Thể bị động dùng làm Tôn kính ngữ (Vられます)'),
    r(4, 2, 'Kính ngữ của Vています (いらっしゃる) & Vてください (お～ください)'),
    r(5, 3, 'Các quy tắc cấm kỵ khi dùng Tôn kính ngữ (Không dùng cho mình & ご+N)'),
  ],
  50: [
    r(1, 1, 'Động từ Khiêm nhường ngữ đặc biệt (謙譲語)'),
    r(2, 1, 'お [V bỏ ます] します / ご [N] します'),
    r(3, 2, '～て おります / ～て ございます (Thể trang trọng 丁寧語)'),
    r(4, 2, 'お / ご [Động từ] いたします & ～て いただけますでしょうか'),
    r(5, 3, 'Phân biệt tổng hợp 3 hệ thống Kính ngữ: 尊敬語 – 謙譲語 – 丁寧語'),
  ],

  // === N3 (Bài 51–60) ===
  51: [
    r(1, 1, '〜つもりで / 〜つもりはない'),
    r(2, 1, '〜ことにする'),
    r(3, 2, '〜ことになる'),
    r(4, 2, '〜ようとする'),
    r(5, 3, '〜べきだ / 〜べきではない'),
  ],
  52: [
    r(1, 1, '〜ぎみだ'),
    r(2, 1, '〜がちだ / 〜がちの'),
    r(3, 2, '〜っぱなし'),
    r(4, 2, '〜ようになる (N3 mở rộng)'),
    r(5, 3, '〜ようにする'),
  ],
  53: [
    r(1, 1, '〜おかげで / 〜おかげだ'),
    r(2, 1, '〜せいで / 〜せいだ'),
    r(3, 2, '〜ために / 〜ため（に）'),
    r(4, 2, '〜かわりに'),
    r(5, 3, '〜によって / 〜によっては / 〜による'),
  ],
  54: [
    r(1, 1, '〜らしい / 〜みたいだ'),
    r(2, 1, '〜はずだ / 〜はずがない'),
    r(3, 2, '〜わけがない'),
    r(4, 2, '〜わけではない'),
    r(5, 3, '〜とは限らない'),
  ],
  55: [
    r(1, 1, '〜かける / 〜かけの'),
    r(2, 2, '〜ていく'),
    r(3, 2, '〜てくる'),
    r(4, 2, '〜たばかり / 〜ところだ'),
    r(5, 3, '〜つつある'),
  ],
  56: [
    r(1, 1, '〜としたら / 〜とすれば'),
    r(2, 2, '〜としても'),
    r(3, 2, '〜てはじめて'),
    r(4, 2, '〜ばいいのに / 〜たらよかったのに'),
    r(5, 3, '〜さえ〜ば / 〜さえ〜なら'),
  ],
  57: [
    r(1, 1, '〜ものの'),
    r(2, 2, '〜わりに（は）'),
    r(3, 2, '〜くせに'),
    r(4, 2, '〜といっても'),
    r(5, 3, '〜にもかかわらず'),
  ],
  58: [
    r(1, 1, '〜ほど / 〜ぐらい・〜くらい'),
    r(2, 2, '〜ばかりだ / 〜てばかりいる'),
    r(3, 2, '〜だけでなく / 〜ばかりでなく'),
    r(4, 2, '〜ほど〜ない'),
    r(5, 3, '〜きり / 〜っきり'),
  ],
  59: [
    r(1, 1, 'お + Vます + になる / ご + N + になる'),
    r(2, 1, 'お + Vます + する / いたす'),
    r(3, 2, '〜てあげる / 〜てさしあげる'),
    r(4, 2, '〜てくださる / 〜ていただく'),
    r(5, 3, '〜させていただく'),
  ],
  60: [
    r(1, 1, '〜について / 〜に関して'),
    r(2, 1, '〜にとって'),
    r(3, 2, '〜によると / 〜によれば'),
    r(4, 2, '〜と言われている / 〜とされている'),
    r(5, 3, '〜からこそ'),
  ],

  // === N2 (Bài 61–70) ===
  61: [
    r(1, 1, '〜たびに / 〜て以来（ていらい）'),
    r(2, 1, '〜うちに（N2 sắc thái chuyển biến）'),
    r(3, 2, '〜最中に（さいちゅうに）'),
    r(4, 2, '〜たとたん（に）'),
    r(5, 3, '〜か〜ないかのうちに'),
  ],
  62: [
    r(1, 1, '〜につき'),
    r(2, 2, '〜ものだから / 〜もので'),
    r(3, 2, '〜ことから'),
    r(4, 2, '〜あまり / 〜のあまり'),
    r(5, 3, '〜ゆえに / 〜ゆえの'),
  ],
  63: [
    r(1, 1, '〜限り（かぎり）'),
    r(2, 2, '〜上で（うえで）'),
    r(3, 2, '〜次第（しだい）'),
    r(4, 2, '〜ないことには'),
    r(5, 3, '〜てからでないと / 〜てからでなければ'),
  ],
  64: [
    r(1, 1, '〜一方で（いっぽうで）'),
    r(2, 2, '〜反面（はんめん）'),
    r(3, 2, '〜ながら（も）'),
    r(4, 2, '〜ものの（N2 nâng cao）'),
    r(5, 3, '〜にしては'),
  ],
  65: [
    r(1, 1, '〜をもとに（して）'),
    r(2, 1, '〜に基づいて（もとづいて）'),
    r(3, 2, '〜に応じて（おうじて）'),
    r(4, 2, '〜をめぐって / 〜をめぐる'),
    r(5, 3, '〜にかけては / 〜にわたって'),
  ],
  66: [
    r(1, 1, '〜てたまらない / 〜てしょうがない'),
    r(2, 2, '〜わけにはいかない / 〜ないわけにはいかない'),
    r(3, 2, '〜かねない'),
    r(4, 2, '〜かねる'),
    r(5, 3, '〜ざるを得ない'),
  ],
  67: [
    r(1, 1, '〜をはじめ（として）'),
    r(2, 1, '〜に限らず（にかぎらず）'),
    r(3, 2, '〜を問わず'),
    r(4, 2, '〜のみならず'),
    r(5, 3, '〜にかかわらず / 〜にもかかわらず'),
  ],
  68: [
    r(1, 1, '〜恐れがある（おそれがある）'),
    r(2, 1, '〜に違いない（にちがいない）'),
    r(3, 2, '〜に決まっている'),
    r(4, 2, '〜に相違ない（にそういない）'),
    r(5, 3, '〜まい'),
  ],
  69: [
    r(1, 1, '〜ばかりか'),
    r(2, 2, '〜どころではない'),
    r(3, 2, '〜どころか'),
    r(4, 3, '〜にほかならない'),
    r(5, 3, '〜はおろか'),
  ],
  70: [
    r(1, 1, '〜を通じて / 〜を通して'),
    r(2, 1, '〜に伴って（にともなって）'),
    r(3, 2, '〜を踏まえて（をふまえて）'),
    r(4, 2, '〜に際して（にさいして）'),
    r(5, 3, '〜にあたって / 〜にあたり'),
  ],

  // === N1 (Bài 71–80) ===
  71: [
    r(1, 1, '〜なり'),
    r(2, 2, '〜そばから'),
    r(3, 2, '〜が早いか / 〜や否や（やいなや）'),
    r(4, 3, '〜にしたところで / 〜としたところで'),
    r(5, 3, '〜たが最後（たがさいご）'),
  ],
  72: [
    r(1, 1, '〜とはいえ'),
    r(2, 2, '〜にしたって / 〜にしろ'),
    r(3, 2, '〜たところで'),
    r(4, 3, '〜ものを'),
    r(5, 3, '〜といえども'),
  ],
  73: [
    r(1, 1, '〜ようがない / 〜ようもない'),
    r(2, 2, '〜てやまない'),
    r(3, 2, '〜を禁じ得ない（をきんじえない）'),
    r(4, 3, '〜ないではすまない / 〜ずにはすまない'),
    r(5, 3, '〜ずにはおかない / 〜ないではおかない'),
  ],
  74: [
    r(1, 1, '〜あっての'),
    r(2, 2, '〜を皮切りに（して）（をかわきりに）'),
    r(3, 2, '〜に至って（にいたって） / 〜に至るまで'),
    r(4, 3, '〜ともなると / 〜ともなれば'),
    r(5, 3, '〜を余儀なくされる（をよぎなくされる）'),
  ],
  75: [
    r(1, 1, '〜に値する（にあたいする）'),
    r(2, 1, '〜にもまして'),
    r(3, 2, '〜に足る（にたる） / 〜に足りない'),
    r(4, 3, '〜たり得る / 〜得ない（うる・えない）'),
    r(5, 3, '〜ごとき / 〜ごとく / 〜ごとし'),
  ],
  76: [
    r(1, 1, '〜とあって'),
    r(2, 2, '〜とあれば'),
    r(3, 2, '〜ばこそ'),
    r(4, 3, '〜ならまだしも'),
    r(5, 3, '〜ともあろう（人が / ものが）'),
  ],
  77: [
    r(1, 1, '〜ずくめ'),
    r(2, 2, '〜の極み（のきわみ） / 〜の至り（のいたり）'),
    r(3, 2, '〜きらいがある'),
    r(4, 3, '〜極まりない（きわまりない） / 〜極まる'),
    r(5, 3, '〜いかん（で / によっては / にかかわらず）'),
  ],
  78: [
    r(1, 1, '〜といったらない / 〜といったらありはしない'),
    r(2, 2, '〜てしかるべきだ'),
    r(3, 2, '〜に堪えない（にたえない）'),
    r(4, 3, '〜ないまでも'),
    r(5, 3, '〜べくもない'),
  ],
  79: [
    r(1, 1, '〜に即して（にそくして）'),
    r(2, 2, '〜をよそに'),
    r(3, 2, '〜にかこつけて'),
    r(4, 3, '〜と相まって（とあいまって）'),
    r(5, 3, '〜をものともせずに'),
  ],
  80: [
    r(1, 1, '〜たりとも'),
    r(2, 2, '〜べく'),
    r(3, 3, '〜んがため（に）'),
    r(4, 3, '〜まじき'),
    r(5, 3, '〜べからず / 〜べからざる'),
  ],
};

/**
 * Resolves exact (difficulty, orderIndex) for a grammar pattern belonging to lessonOrder (1..80).
 * Falls back cleanly if an unknown custom pattern is ever added by an admin later.
 */
export function resolveLessonGrammarOrder(
  lessonOrder: number,
  pattern: string,
  fallbackIndex = 0,
): GrammarOrderSpec {
  const rules = LESSON_GRAMMAR_PROGRESSION[lessonOrder];
  if (rules) {
    const exactKey = normalizeGrammarExactKey(pattern);
    for (const rule of rules) {
      if (rule.matchers.some((m) => normalizeGrammarExactKey(m) === exactKey)) {
        return { difficulty: rule.difficulty, orderIndex: rule.orderIndex };
      }
    }

    const key = normalizeGrammarKey(pattern);
    for (const rule of rules) {
      if (rule.matchers.some((m) => normalizeGrammarKey(m) === key)) {
        return { difficulty: rule.difficulty, orderIndex: rule.orderIndex };
      }
    }
    for (const rule of rules) {
      if (
        rule.matchers.some((m) => {
          const mk = normalizeGrammarKey(m);
          return mk.length >= 4 && (key.includes(mk) || mk.includes(key));
        })
      ) {
        return { difficulty: rule.difficulty, orderIndex: rule.orderIndex };
      }
    }
  }
  const difficulty: GrammarDifficulty =
    fallbackIndex < 2 ? 1 : fallbackIndex < 4 ? 2 : 3;
  return { difficulty, orderIndex: fallbackIndex + 1 };
}

/**
 * Standalone JLPT bank tier classification (Cơ bản = 1, Ứng dụng = 2, Nâng cao = 3)
 * and pedagogical complexity rank within each level.
 */
const STANDALONE_TIER_OVERRIDES: Record<string, GrammarDifficulty> = {
  // N5 Standalone explicit tiers
  'くらいぐらい': 1,
  'ごろ': 1,
  'ずつ': 1,
  'だけ': 1,
  'まだですまだています': 1,
  'もう': 1,
  'そろそろ': 1,
  'もうすぐ': 1,
  'ちょうど': 1,
  'いつもたいていときどきたまに': 1,
  'ましょう': 1,
  'おご': 1,
  'たちかた': 1,
  '階': 1,
  'かいがい': 1,
  '週間か月年間': 1,
  'しゅうかんかげつねんかん': 1,
  'それから': 2,
  'でもしかし': 2,
  'だからですから': 2,
  'そして': 2,
  'nがいります': 2,
  '目': 2,
  'め': 2,
  'nに行く来る': 2,
  'nにいくくる': 2,
  'だれかのなにかのいつかの': 2,
  'ねよよね': 2,
  'vるのが下手苦手です': 2,
  'aくてもnでも': 3,
  '何でvsどうして': 3,
  'なんでvsどうして': 3,
  'nについて調べます話しますvsnのため': 3,

  // N4 Standalone explicit tiers
  'v始める': 1,
  'v終わる': 1,
  'v続ける': 1,
  'v忘れる': 1,
  'v出す': 1,
  'vてくる': 1,
  'vていく': 1,
  'nらしい': 1,
  'みたいだみたいなみたいに': 1,
  'ばかり': 1,
  'まま': 1,
  'aいさ': 1,
  'nというn': 1,
  'nが足りる足りない': 1,
  'nに合う合わない': 1,
  'もうもう': 1,
  'はずだった': 2,
  'vるところだった': 2,
  'vたところ': 2,
  'といいったらいい': 2,
  'vとするしない': 2,
  'v合う': 2,
  'とかとか': 2,
  'n1もn2もn1もならn2も': 2,
  'もも': 2,
  'しかない': 2,
  'と違ってと同じ': 2,
  'nに比べて': 2,
  'n1のかわりにvるかわりに': 2,
  'てすみませんなくてすみません': 2,
  'vてよかったvなくてよかった': 2,
  'vたらどうですか': 2,
  'nにvてほしいvないでほしい': 2,
  'てもかまいませんなくてもかまいません': 2,
  'vてもいいvちゃだめ': 2,
  'てくれないてもらえない': 2,
  'vづらい': 2,
  'nのことでvること': 2,
  'nのことvること': 2,
  'nが始まるvを始める': 2,
  'vてみたらvてみると': 2,
  'まったくちっとも少しもない': 2,
  '決してない': 3,
  'ほとんどないvsめったにない': 3,
  'ばよかったたらよかった': 3,
  'ちゃうじゃう': 3,
  'とくどく': 3,
  'なきゃなくちゃ': 3,
  'てばかりいないで': 3,
  'nによって': 3,
  'だけでなくも': 3,
  'nにとって': 3,
  'nというものnという意味': 3,
  'nがvるのが見える聞こえる': 3,
  'vるのをvたのを忘れる思い出す': 3,
  'vなければじゃなければ': 3,
  'v+n': 3,
  'と同じくらいほど': 3,
  'ために': 3,
  'nばかりではない': 3,
  '持って行くくるvs連れて行くくる': 3,
  'nに行くvますに行く': 3,
  'nになるvsnに決まる': 3,
};

function computeStandaloneDifficultyAndScore(item: {
  level: JlptLevel;
  pattern: string;
  structure?: string | null;
  meaningVi?: string;
}): { difficulty: GrammarDifficulty; score: number } {
  const key = normalizeGrammarKey(item.pattern);
  const pattern = item.pattern;
  const structure = item.structure ?? '';

  // 1. Determine explicit override first if specified
  let difficulty: GrammarDifficulty | undefined = STANDALONE_TIER_OVERRIDES[key];

  if (!difficulty) {
    // Pattern-level pedagogical tier classification across N3/N2/N1/remaining items
    const isComparisonTrap =
      /\bvs\b|phân biệt|trái ngược|so sánh|bẫy|đối lập|kép/i.test(
        `${pattern} ${structure} ${item.meaningVi ?? ''}`,
      );
    const isClassicalOrFormalAdvanced =
      /ざる|まじき|べからず|べからざる|べく|んがため|んばかり|ごとく|ごとし|ごとき|たるもの|といえども|いかなる|いわずもがな|うが.*まいが|うと.*まいと|かれ.*かれ|つ.*つ|だに|ずじまい|ずに.*ない|ずにはおかない|ずにはすまない|ないではすまない|ないとも限らない|ないものでもない|なくもない|なくして|ならいざ知らず|ことほどさように|いかんともしがたい|を余儀なく|を禁じ得ない|を顧みず|を免れない|をおいて|を以て|を尻目に|ものを|たが最後|かと思いきや|ときた日には|ばそれまでだ|たらそれまでだ|ようにも.*ない|よほど.*ない限り|もさることながら|ひとり.*にとどまらず|に堪え|に則って|に忍びない|に難くない|に及ばない|にひきかえ|ものとする|ともあろう|極まり|極まる/.test(
        pattern,
      );
    const isHighNuanceOrMultiClause =
      /といえば|といったら|というか|というより|と思うと|と思ったら|にしても|にしろ|にせよ|に越した|に限って|にかけて|に反して|はずみ|ものがある|ものか|もんか|よりほか|よりしかた|ときたら|とは$|も.*なら.*も|として.*ない|ようとしても|からして|ては.*では|ても不思議|てもおかしくない|てもしょうがない|てもしかたがない|くらいなら|ほうがましだ|だけましだ|わけではない|ないことはない|まい|まいか|にほかならない|はおろか|どころか|に相違ない|にあたって|をあたらない|にはあたらない|ものの|にしては|をかぎりに|をいいことに|を契機に|ところをみると|ところからみると|ともなく|ともなしに|ないものか|ようによっては|ようでは|ようじゃ|ことにはならない|ことは.*が|ずにはいられない|ないではいられない|ものの|てからというもの|てこそ|てでも|てまで|てはかなわない|てはいられない|たって|っぱなし|っ放し|っけ|っこない|っこ|がてら|かたわら/.test(
        pattern,
      );

    const hasPairedMarkers =
      (pattern.match(/[〜～]/g)?.length ?? 0) >= 2 &&
      !/^\s*[〜～][^〜～]+\s*[/／]\s*[〜～]/.test(pattern);

    const isDirectFoundation =
      /^(N|V\(bỏ ます\)|Vます\s*\(?bỏ ます\)?|Aい|A-い|Aな|A-な)?\s*\+?\s*[〜～]?(ぎみ|がち|だらけ|っぽい|やすい|にくい|づらい|ずくめ|まみれ|ぶり|っぷり|たて|きる|ぬく|はじめる|おわる|つづける|だす|あう|じみる|めく|ぶる|がましい|そびれる|ほうける|まくる|つき|につき|ぶり|だけ|ほど|ばかり|どころ|くらい|ぐらい|ごろ|ずつ|まま|わけだ|うちは|たびに|ついでに|ことだ|ことはない|ことだから|うえで|かたわら|あげく|とおり|どおり|として|むけ|むき)/i.test(
        pattern.replace(/\s+/g, ''),
      ) ||
      (/^(?:〜|N|V\(bỏ ます\))/.test(pattern) &&
        !/(?:て|た|ない|ば|よう|意向|使役|受身|可能|ざる|まい|べ|vs|において|にかわって|にこたえて|にしたがって|にそって|にたいして|につれて|にむけて|をきっかけ|をこめて|を中心に|を含めて|にあたって|にかかわる|に先立って|に照らして|を通じて|をめぐって|に基づいて|に応じて|に際して|に伴って|を踏まえて|に即して|にかこつけて|をよそに|を皮切りに|に先駆けて|に準じて|に則って|に任せて|を頼りに)/.test(
          `${pattern} ${structure.split('|')[0] ?? ''}`,
        ) &&
        !isHighNuanceOrMultiClause &&
        !isClassicalOrFormalAdvanced &&
        !isComparisonTrap &&
        !hasPairedMarkers);

    const isAppliedClause =
      !isDirectFoundation &&
      !isClassicalOrFormalAdvanced &&
      !isComparisonTrap &&
      !isHighNuanceOrMultiClause;

    if (isClassicalOrFormalAdvanced || isComparisonTrap || isHighNuanceOrMultiClause) {
      difficulty = 3;
    } else if (isAppliedClause || hasPairedMarkers) {
      difficulty = 2;
    } else {
      difficulty = 1;
    }
  }

  // Compute subtle ordering score within the difficulty bucket (lower = earlier/simpler)
  let score = 0;
  if (/^\s*N\s*[にのをがへとはも]|Danh từ\s*\+/i.test(structure)) score += 1;
  else if (/V\(?bỏ ます|Vます\(?bỏ ます/i.test(structure)) score += 4;
  else if (/V\(?thể từ điển|Vる/i.test(structure)) score += 8;
  else if (/V\(?thể て|Vて/i.test(structure)) score += 12;
  else if (/V\(?thể た|Vた/i.test(structure)) score += 16;
  else if (/V\(?thể ない|Vない/i.test(structure)) score += 20;
  else if (/Thể thông thường/i.test(structure)) score += 24;
  else if (/V\(?ý định|V\(?khả năng|ば|使役/i.test(structure)) score += 30;
  else score += 10;

  // Prefer shorter, cleaner single-slot formulas earlier
  score += Math.min(20, Math.floor(pattern.length / 4));
  if (/vs/i.test(pattern)) score += 25;
  if ((pattern.match(/[〜～]/g)?.length ?? 0) >= 2) score += 10;
  if (/bỏ だ|lưu ý|ngoại lệ|trang trọng|cổ/i.test(structure)) score += 12;

  return { difficulty, score };
}

export function rankStandaloneGrammar<
  T extends {
    level: JlptLevel;
    pattern: string;
    structure?: string | null;
    meaningVi?: string;
  },
>(items: T[]): Array<T & GrammarOrderSpec> {
  const byLevel = new Map<JlptLevel, Array<T & { _origIdx: number; _diff: GrammarDifficulty; _score: number }>>();
  items.forEach((item, idx) => {
    const { difficulty, score } = computeStandaloneDifficultyAndScore(item);
    const list = byLevel.get(item.level) ?? [];
    list.push({ ...item, _origIdx: idx, _diff: difficulty, _score: score });
    byLevel.set(item.level, list);
  });

  const rankedByOrigIdx = new Map<number, GrammarOrderSpec>();
  for (const [, list] of byLevel) {
    list.sort(
      (a, b) =>
        a._diff - b._diff ||
        a._score - b._score ||
        a._origIdx - b._origIdx,
    );
    list.forEach((entry, sortedPos) => {
      rankedByOrigIdx.set(entry._origIdx, {
        difficulty: entry._diff,
        orderIndex: sortedPos + 1,
      });
    });
  }

  return items.map((item, idx) => ({
    ...item,
    ...(rankedByOrigIdx.get(idx) ?? { difficulty: 1 as GrammarDifficulty, orderIndex: idx + 1 }),
  }));
}
