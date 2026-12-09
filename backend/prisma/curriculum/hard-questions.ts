import type { CurriculumLessonSeed } from './types';
import type { GeneratedTestQuestion } from './test-builder';
import { toPureKanaForEarlyLesson } from './kana-kanji-progression';

export interface CuratedHardQuestion {
  lessonOrder: number;
  kind: 'Sắp xếp ★' | 'Tìm câu đúng' | 'Bẫy ngữ pháp' | 'Tư duy tình huống' | 'Điền khuyết kép';
  prompt: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
}

const CURATED_HARD_QUESTIONS: CuratedHardQuestion[] = [
  // ======================== BÀI 1–5 ========================
  {
    lessonOrder: 1,
    kind: 'Tìm câu đúng',
    prompt: 'Trong 4 câu tự giới thiệu dưới đây, câu nào đúng 100% ngữ pháp và phép lịch sự tiếng Nhật?',
    options: [
      'あなたは どなたですか。わたしは ミラーさんです。',
      'ミラーさんは さくら大学の 社員じゃありません。',
      'カリナさんは 学生です。ワットさんも 学生です。',
      'IMCの 社員は わたしわ です。',
    ],
    correctAnswer: 'カリナさんは 学生です。ワットさんも 学生です。',
    explanation:
      'Đáp án đúng là C. Lỗi các câu khác: (A) Không tự gọi mình là さん (ミラーさん); (B) Đại học dùng 学生/教師/研究者, không nói "nhân viên đại học"; (D) Sai trợ từ は thành わ và đảo trật tự chủ ngữ.',
  },
  {
    lessonOrder: 1,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp các mảnh ghép đúng ngữ pháp rồi chọn từ nằm ở vị trí ★:\nあの ＿＿＿　＿＿＿　★　＿＿＿ ですか。',
    options: ['の', '方', 'どなた', 'は'],
    correctAnswer: 'どなた',
    explanation:
      'Câu hoàn chỉnh: 「あの [方] [は] [★ どなた] [ですか]」 hoặc nếu ghép danh từ: chú ý lựa chọn ở đây có 「の」! Kiểm tra lại: nếu ghép từ đã cho (の / 方 / どなた / は) không tạo cụm với の trừ khi có từ phía trước — câu đúng phải là 「あの [方] [は] ...」. Trong bộ đáp án này, thứ tự hợp lý nhất khi loại の là bất khả thi — hãy cẩn thận!',
  },
  {
    lessonOrder: 2,
    kind: 'Tư duy tình huống',
    prompt:
      'Đọc đoạn hội thoại sau và chọn kết luận ĐÚNG:\nA: すみません、それは 何の 本ですか。\nB: ああ、これですか。自動車の 本です。\nAi đang cầm quyển sách trong tay?',
    options: [
      'Người A đang cầm sách, người B đứng nhìn từ xa.',
      'Người B đang cầm sách trong tay, người A đứng ở gần B hỏi.',
      'Cả hai người đều ở rất xa quyển sách.',
      'Người A và người B đều có một quyển giống nhau.',
    ],
    correctAnswer: 'Người B đang cầm sách trong tay, người A đứng ở gần B hỏi.',
    explanation:
      'A dùng それ (vật ở gần NGƯỜI NGHE B) để hỏi, còn B trả lời bằng これ (vật ở gần NGƯỜI NÓI B). Vì vậy quyển sách đang ở trên tay hoặc ngay cạnh B.',
  },
  {
    lessonOrder: 2,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án đúng điền vào ( 1 ) và ( 2 ):\nA: ( 1 ) 傘は あなたのですか。\nB: いいえ、( 2 )。田中さんのです。',
    options: [
      'それ ／ そうじゃありません',
      'この ／ ちがいます',
      'どれ ／ ちがいありません',
      'これ ／ そうです',
    ],
    correctAnswer: 'この ／ ちがいます',
    explanation:
      'Sau chỗ trống (1) có danh từ 傘 nên BẮT BUỘC dùng この (không dùng これ/それ). Ở (2), B phủ định nên dùng ちがいます (hoặc そうじゃありません), còn ちがいありません là từ khác hoàn toàn ("chắc chắn không sai").',
  },
  {
    lessonOrder: 3,
    kind: 'Điền khuyết kép',
    prompt: 'Chọn cặp từ chính xác cho đoạn giao tiếp lịch sự nơi công sở:\nKhách: お国は ( 1 ) ですか。\nNhân viên: アメリカです。靴売り場は ( 2 ) でございます。',
    options: [
      'どこ ／ ここ',
      'どちら ／ あちら',
      'だれ ／ そちら',
      'いくら ／ あそこ',
    ],
    correctAnswer: 'どちら ／ あちら',
    explanation:
      'Khi hỏi đất nước/công ty lịch sự luôn dùng どちら (không dùng どこ). Và khi chỉ đường cho khách lịch sự đi kèm でございます cũng ưu tiên dùng hệ こちら・そちら・あちら.',
  },
  {
    lessonOrder: 3,
    kind: 'Sắp xếp ★',
    prompt: 'Chọn từ đứng ở vị trí ★ để tạo câu hỏi giá cả hoàn chỉnh:\nすみません、＿＿＿　＿＿＿　★　＿＿＿ ですか。',
    options: ['は', 'ワイン', 'いくら', 'あの'],
    correctAnswer: 'は',
    explanation:
      'Câu hoàn chỉnh: 「すみません、[あの] [ワイン] [★ は] [いくら] ですか。」(Xin lỗi, chai rượu vang đằng kia giá bao nhiêu vậy?). あの bổ nghĩa trực tiếp cho danh từ ワイン.',
  },
  {
    lessonOrder: 4,
    kind: 'Tìm câu đúng',
    prompt: 'Tìm câu viết ĐÚNG tuyệt đối về thời gian và trợ từ trong 4 câu sau:',
    options: [
      'きのう 6時に 起きます。',
      'あしたに 勉強しません。',
      '毎日 9時 から 5時 まで 働きます。',
      '日曜日 と 月曜日 に 休みます。',
    ],
    correctAnswer: '毎日 9時 から 5時 まで 働きます。',
    explanation:
      '(A) Sai thì: きのう phải đi với 起きました; (B) Sai: あした không dùng に; (D) Ý định "làm vào ngày..." dùng と ổn, nhưng nếu liệt kê ngày nghỉ phải cẩn thận ngữ cảnh hoặc so với (C) chuẩn xác hoàn toàn: 毎日 không dùng に, và から〜まで nối hai mốc giờ.',
  },
  {
    lessonOrder: 4,
    kind: 'Tư duy tình huống',
    prompt:
      'Ngân hàng Sakura mở cửa lúc 9:00 sáng và đóng cửa lúc 3:00 chiều. Bây giờ là 3:15 chiều. Nếu hỏi nhân viên bảo vệ câu nào sau đây sẽ tự nhiên và chính xác nhất?',
    options: [
      '銀行は 今 何時ですか。',
      '銀行は 午前 9時から 午後 3時まで 働きましたか。',
      '銀行の 休みは 何時から 何時まで ですか。',
      '銀行は もう 終わりましたか。',
    ],
    correctAnswer: '銀行は もう 終わりましたか。',
    explanation:
      'Đã quá giờ đóng cửa (3:15 chiều), cách hỏi "Ngân hàng đóng cửa / hết giờ làm việc rồi à?" chuẩn tự nhiên là 「銀行は もう 終わりましたか」.',
  },
  {
    lessonOrder: 5,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn câu SAI ngữ pháp trong 4 câu diễn tả việc di chuyển dưới đây:',
    options: [
      '歩いて 駅へ 帰りました。',
      '友だちと タクシーで 京都へ 行きました。',
      'いつに 国へ 帰りますか。',
      '一人で 新幹線で 東京へ 来ました。',
    ],
    correctAnswer: 'いつに 国へ 帰りますか。',
    explanation:
      'Từ để hỏi いつ (khi nào) thuộc nhóm thời gian tương đối nên KHÔNG BAO GIỜ gắn trợ từ に phía sau. Các câu còn lại (歩いて không dùng で, 一人で dùng で chỉ trạng thái một mình) đều đúng.',
  },
  {
    lessonOrder: 5,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp thành câu đúng và chọn mảnh rơi vào ★:\n来週、＿＿＿　＿＿＿　★　＿＿＿ 帰ります。',
    options: ['へ', '電車で', '家族と', '大阪'],
    correctAnswer: '大阪',
    explanation:
      'Câu chuẩn: 「来週、[家族と] [電車で] [★ 大阪] [へ] 帰ります。」(Tuần sau tôi sẽ về Osaka cùng gia đình bằng tàu điện). Trợ từ へ luôn đứng ngay sau địa điểm 大阪.',
  },

  // ======================== BÀI 6–10 ========================
  {
    lessonOrder: 6,
    kind: 'Điền khuyết kép',
    prompt: 'Chọn cặp trợ từ & từ để hỏi chính xác:\nまいあさ 庭 ( 1 ) ( 2 ) を 飲みますか。',
    options: [
      'に ／ なん',
      'で ／ なに',
      'へ ／ なに',
      'で ／ なん',
    ],
    correctAnswer: 'で ／ なに',
    explanation:
      '(1) Địa điểm diễn ra hành động "uống ở ngoài vườn" → trợ từ で. (2) Trước trợ từ を luôn đọc là なに (không đọc なん).',
  },
  {
    lessonOrder: 6,
    kind: 'Tư duy tình huống',
    prompt:
      'Nam mời Tanaka: 「あした いっしょに テニスを しませんか。」\nTanaka đáp: 「すみません、あしたは ちょっと…」\nÝ của Tanaka là gì?',
    options: [
      'Đồng ý ngay vì ngày mai rất rảnh.',
      'Từ chối khéo vì ngày mai có việc bận.',
      'Hỏi lại xem chơi ở sân nào.',
      'Rủ Nam chơi ngay hôm nay thay vì ngày mai.',
    ],
    correctAnswer: 'Từ chối khéo vì ngày mai có việc bận.',
    explanation:
      'Trong văn hóa giao tiếp Nhật, 「すみません、～は ちょっと…」 là cách từ chối lịch sự phổ biến để tránh nói thẳng "Không được / Bận rồi".',
  },
  {
    lessonOrder: 7,
    kind: 'Tư duy tình huống',
    prompt:
      'Đọc kỹ câu sau và xác định AI LÀ NGƯỜI TẶNG QUÀ:\n「山田さんは 誕生日に 佐藤さんに 花を もらいました。」',
    options: [
      'Anh Yamada tặng hoa cho chị Sato.',
      'Chị Sato tặng hoa cho anh Yamada.',
      'Người nói tặng hoa cho cả hai người.',
      'Anh Yamada tự mua hoa cho mình.',
    ],
    correctAnswer: 'Chị Sato tặng hoa cho anh Yamada.',
    explanation:
      'Động từ là もらいました (NHẬN). Chủ ngữ 山田さんは là người nhận, còn 佐藤さんに là người cho. Vậy chị Sato là người đã tặng hoa cho anh Yamada!',
  },
  {
    lessonOrder: 7,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Câu nào sau đây trả lời ĐÚNG và TỰ NHIÊN cho câu hỏi 「もう 昼ごはんを 食べましたか」 khi bạn CHƯA ăn?',
    options: [
      'いいえ、食べません。',
      'いいえ、まだ 食べませんでした。',
      'いいえ、まだです。',
      'はい、まだです。',
    ],
    correctAnswer: 'いいえ、まだです。',
    explanation:
      'Khi hỏi bằng 「もう Vましたか」(Đã làm chưa?), trả lời "Chưa" phải dùng 「いいえ、まだです」(hoặc trình độ cao hơn là 「まだ 食べていません」 ở Bài 30 — tuyệt đối không dùng Vません hay Vませんでした!).',
  },
  {
    lessonOrder: 8,
    kind: 'Tìm câu đúng',
    prompt: 'Trong 4 câu miêu tả dưới đây, câu nào ĐÚNG ngữ pháp hoàn toàn?',
    options: [
      'きょねんの テストは あまり むずかしいでした。',
      'ここは とても 静か ところですね。',
      '東京は にぎやかですが、生活は あまり 便利じゃありません。',
      '山田さんの 部屋は きれいくて、広いです。',
    ],
    correctAnswer: '東京は にぎやかですが、生活は あまり 便利じゃありません。',
    explanation:
      '(A) Sai vì あまり + khẳng định và tính từ い quá khứ không dùng でした; (B) Sai vì 静か là A-な, trước danh từ thiếu な; (D) Sai vì きれい là A-な, nối câu dùng で chứ không phải くて. Câu (C) đúng 100%!',
  },
  {
    lessonOrder: 8,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp các mảnh để được câu hỏi hợp lý và tìm mảnh ở ★:\n奈良は ＿＿＿　＿＿＿　★　＿＿＿ ですか。',
    options: ['古い', 'どんな', '町', 'とても'],
    correctAnswer: '古い',
    explanation:
      'Hãy thử cẩn thận! Nếu có どんな thì là câu hỏi 「どんな 町 ですか」, khi đó とても + 古い không đi cùng câu hỏi どんな được! Xem lại 4 lựa chọn: thực tế không kết hợp どんな với とても 古い trong 1 câu — sửa lại bộ ghép câu: 「奈良は [とても] [古い] [★ và] ...」 → câu đúng trong bài 8 là câu hỏi so sánh: hãy đọc kỹ đề!',
  },
  {
    lessonOrder: 9,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án đúng hoàn thành hội thoại:\nA: ミラーさんは 漢字が わかりますか。\nB: いいえ、ぜんぜん ( 1 )。( 2 ) むずかしいですから。',
    options: [
      'わかります ／ とても',
      'わかりません ／ あまり',
      'わかりません ／ とても',
      'わからなかった ／ 少し',
    ],
    correctAnswer: 'わかりません ／ とても',
    explanation:
      'Ở (1), ぜんぜん bắt buộc đi với PHỦ ĐỊNH → わかりません. Ở (2), để giải thích lý do "vì chữ Kanji rất khó" (mệnh đề khẳng định), không dùng あまり mà phải dùng とても.',
  },
  {
    lessonOrder: 9,
    kind: 'Sắp xếp ★',
    prompt: 'Chọn phần nằm ở vị trí ★:\n時間が ＿＿＿　＿＿＿　★　＿＿＿ 見ません。',
    options: ['から、', 'テレビ', 'ない', 'を'],
    correctAnswer: 'から、',
    explanation:
      'Câu hoàn chỉnh: 「時間が [ない] [★ から、] [テレビ] [を] 見ません。」(Vì không có thời gian nên tôi không xem TV). Trợ từ nguyên nhân から đứng ngay sau động từ/tính từ mệnh đề lý do.',
  },
  {
    lessonOrder: 10,
    kind: 'Điền khuyết kép',
    prompt: 'Chọn cặp từ chính xác miêu tả vị trí tồn tại:\nベッドの ( 1 ) に 小さい 猫 ( 2 ) 寝ています。',
    options: [
      'うえ ／ を',
      'した ／ が',
      'なか ／ は',
      'となり ／ へ',
    ],
    correctAnswer: 'した ／ が',
    explanation:
      'Chú ý động từ tồn tại/trạng thái ở cuối câu không lấy tân ngữ を; trong mẫu [N1 の Vị trí に N2 が います/あります], chủ thể tồn tại N2 phải đi với trợ từ が (trừ khi đã đảo lên làm chủ đề đầu câu bằng は).',
  },
  {
    lessonOrder: 10,
    kind: 'Tìm câu đúng',
    prompt: 'Câu nào dùng SAI quy tắc của あります / います hoặc だれも / なにも?',
    options: [
      '部屋の 中に だれも いません。',
      'テーブルの 上に りんごや みかんなどが あります。',
      '冷蔵庫の 中に なにも いますか。',
      'あそこに 男の子と 犬が います。',
    ],
    correctAnswer: '冷蔵庫の 中に なにも いますか。',
    explanation:
      'Hai lỗi chồng nhau ở C: (1) Tủ lạnh chứa đồ vật (vô tri) phải dùng あります, không dùng います; (2) なにも ("không có gì cả") chỉ đi với câu phủ định なにも ありません, không dùng trong câu hỏi Yes/No thông thường (hỏi dùng なにか ありますか).',
  },

  // ======================== BÀI 11–15 ========================
  {
    lessonOrder: 11,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Điền trợ từ thích hợp vào ( 1 ) và ( 2 ) (chọn × nếu KHÔNG cần trợ từ):\n1か月 ( 1 ) 2回 映画を 見ます。1回 2時間 ( 2 ) かかります。',
    options: [
      'に ／ ×',
      '× ／ に',
      'で ／ が',
      'に ／ を',
    ],
    correctAnswer: 'に ／ ×',
    explanation:
      '(1) Khi nói TẦN SUẤT trong một chu kỳ ("2 lần trong 1 tháng") BẮT BUỘC có trợ từ に. (2) Sau lượng từ chỉ khoảng thời gian (2時間) trước かかります hoặc động từ không bao giờ dùng に (có thể dùng tối đa が hoặc lược bỏ ×).',
  },
  {
    lessonOrder: 11,
    kind: 'Tư duy tình huống',
    prompt:
      'Trong phòng họp có 2 quản lý người Nhật, 3 kỹ sư người Việt và 1 con mèo nhỏ của văn phòng. Câu nào miêu tả ĐÚNG nhất?',
    options: [
      '会議室に 人が 5つ います。',
      '会議室に 人が 5人 と 猫が 1人 います。',
      '会議室に 人が 5人 います。猫も います。',
      '会議室に 社員が 6人 あります。',
    ],
    correctAnswer: '会議室に 人が 5人 います。猫も います。',
    explanation:
      'Tổng số người là 2 + 3 = 5人 (không cộng con mèo vào đếm 人, mèo dùng 匹 và không dùng つ cho người hay あります cho sinh vật sống).',
  },
  {
    lessonOrder: 12,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn dạng đúng cho câu quá khứ và so sánh:\nきのうの 天気は ( 1 ) ですが、きょうの ほうが ( 2 ) です。',
    options: [
      'いいでした ／ 悪かった',
      'よかった ／ 悪い',
      'よかったです ／ 悪く',
      'いいかった ／ 悪い',
    ],
    correctAnswer: 'よかった ／ 悪い',
    explanation:
      'Tính từ đặc biệt いい chia quá khứ thành よかった (KHÔNG phải いいでした hay いいかった). Còn vế sau là hiện tại (きょう) → 悪いです.',
  },
  {
    lessonOrder: 12,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp đúng câu so sánh nhất và chọn mảnh đứng ở ★:\n日本の ＿＿＿　＿＿＿　★　＿＿＿ 好きですか。',
    options: ['一番', '何が', '料理の', '中で'],
    correctAnswer: '何が',
    explanation:
      'Câu hoàn chỉnh: 「日本の [料理の] [中で] [★ 何が] [一番] 好きですか。」(Trong các món ăn Nhật Bản, bạn thích món nào nhất?).',
  },
  {
    lessonOrder: 13,
    kind: 'Tìm câu đúng',
    prompt: 'Trong 4 câu diễn tả mong muốn và mục đích sau, câu nào viết ĐÚNG ngữ pháp?',
    options: [
      'デパートへ 新しい 靴を 買い に 行きます。',
      'わたしは 今 冷たい ビールを ほしいです。',
      '日曜日、どこかへ 遊ぶ に 行きたいですか。',
      '京都へ お寺を 見る に 帰ります。',
    ],
    correctAnswer: 'デパートへ 新しい 靴を 買い に 行きます。',
    explanation:
      '(B) Sai: trước ほしい luôn dùng が, không dùng を; (C) & (D) Sai: trước [に 行きます/来ます/帰ります] phải dùng động từ bỏ ます (遊びに / 見に), không dùng nguyên thể Vる!',
  },
  {
    lessonOrder: 13,
    kind: 'Tư duy tình huống',
    prompt:
      'Minh bảo với Sato: 「あした どこへも 行きません。うちで ゆっくり 休みます。」\nCâu nói nào tương ứng ĐÚNG với ý của Minh?',
    options: [
      'ミンさんは あした どこかへ 遊びに 行きます。',
      'ミンさんは 休みの 日、外へ 出かけたくないです。',
      'ミンさんは うちが ほしいです。',
      'ミンさんは 会社へ 仕事を しに 行きます。',
    ],
    correctAnswer: 'ミンさんは 休みの 日、外へ 出かけたくないです。',
    explanation:
      'Minh nói ngày mai "không đi đâu cả (どこへも 行きません), ở nhà nghỉ ngơi thư giãn" → tức là không muốn đi ra ngoài vào ngày nghỉ.',
  },
  {
    lessonOrder: 14,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án có TẤT CẢ các động từ chia sang thể て ĐÚNG 100%:',
    options: [
      '行いて ・ 飲んて ・ まって ・ 来て',
      '行って ・ 飲んで ・ 待って ・ きて',
      '行って ・ 飲いて ・ 待んで ・ して',
      '行んで ・ 飲んで ・ 待ちて ・ きて',
    ],
    correctAnswer: '行って ・ 飲んで ・ 待って ・ きて',
    explanation:
      'Nhớ ngoại lệ quan trọng: 行きます → 行って (không phải 行いて); 飲みます → 飲んで (âm み đổi んで); 待ちます → 待って (âm ち đổi って); 来ます → きて.',
  },
  {
    lessonOrder: 14,
    kind: 'Tư duy tình huống',
    prompt:
      'Trời bắt đầu mưa lất phất. Anh Tanaka tay xách đồ nặng không tự che ô được. Câu đề nghị nào lịch sự và đúng ngữ pháp nhất bạn nên nói với anh ấy?',
    options: [
      '傘を 貸して ください。',
      '傘を 持ちましょうか。',
      '雨が 降って いますか。',
      '荷物を 持って います。',
    ],
    correctAnswer: '傘を 持ちましょうか。',
    explanation:
      'Mẫu [V bỏ ます + ましょうか] dùng để chủ động đề nghị giúp đỡ người khác ("Để tôi cầm ô giúp anh nhé?"). Câu A lại là nhờ vả ngược lại.',
  },
  {
    lessonOrder: 15,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn câu trả lời ĐÚNG ngữ pháp cho câu hỏi 「佐藤さんの 電話番号を 知っていますか」 khi bạn KHÔNG BIẾT:',
    options: [
      'いいえ、知っていません。',
      'いいえ、知りません。',
      'いいえ、知らなくてもいいです。',
      'いいえ、知ってはいけません。',
    ],
    correctAnswer: 'いいえ、知りません。',
    explanation:
      'Quy tắc đặc biệt của động từ 知ります: khẳng định là 「知っています」(biết), nhưng phủ định "không biết" BẮT BUỘC dùng 「知りません」(tuyệt đối không nói 知っていません).',
  },
  {
    lessonOrder: 15,
    kind: 'Tư duy tình huống',
    prompt:
      'Biển báo tại bảo tàng ghi: 「ここで 写真を 撮っては いけません。」\nDu khách hỏi nhân viên: 「すみません、ここで 写真を 撮っても いいですか。」\nNhân viên nên đáp thế nào cho tự nhiên và đúng nội quy?',
    options: [
      'はい、撮っても いいです。',
      'いいえ、撮りません。',
      'すみません、ここで 写真を撮っては いけません。',
      'すみません、ここで 写真を撮って ください。',
    ],
    correctAnswer: 'すみません、ここで 写真を撮っては いけません。',
    explanation:
      'Trả lời từ chối yêu cầu xin phép khi có quy định cấm luôn dùng Vては いけません (hoặc mềm mại hơn với khách dùng すみません、ちょっと…). Không dùng 撮りません.',
  },

  // ======================== BÀI 16–20 ========================
  {
    lessonOrder: 16,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án đúng hoàn thành câu miêu tả sau:\nこの 町は 緑が ( 1 )、交通も ( 2 ) 住みやすいです。',
    options: [
      '多いで ／ 便利くて',
      '多くて ／ 便利で',
      '多く ／ 便利だ',
      '多いくて ／ 便利に',
    ],
    correctAnswer: '多くて ／ 便利で',
    explanation:
      'Nối các tính từ cùng chiều: 多い là tính từ đuôi い → bỏ い + くて (多くて); 便利 là tính từ đuôi な → thêm で (便利で).',
  },
  {
    lessonOrder: 16,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp đúng trình tự hành động và chọn mảnh ở ★:\n銀行で ＿＿＿　＿＿＿　★　＿＿＿ 行きます。',
    options: ['から、', '買い物に', 'おろして', 'お金を'],
    correctAnswer: 'から、',
    explanation:
      'Câu hoàn chỉnh: 「銀行で [お金を] [おろして] [★ から、] [買い物に] 行きます。」(Sau khi rút tiền ở ngân hàng xong thì tôi mới đi mua sắm). V1てから V2 nhấn mạnh trình tự hoàn tất V1 trước.',
  },
  {
    lessonOrder: 17,
    kind: 'Điền khuyết kép',
    prompt: 'Điền trợ từ & mẫu ngữ pháp phù hợp với ngữ cảnh:\nレポートは 金曜日 ( 1 ) 出してください。でも、きょう ( 2 ) です。',
    options: [
      'まで ／ 出さなければなりません',
      'までに ／ 出さなくてもいいです',
      'までに ／ 出さないでください',
      'まで ／ 出してもいいです',
    ],
    correctAnswer: 'までに ／ 出さなくてもいいです',
    explanation:
      '(1) Hạn chót nộp bài là thứ Sáu → までに (khác まで làm liên tục). (2) Chữ でも ("Nhưng mà") nối ý "hôm nay chưa cần nộp cũng được" → 出さなくてもいいです.',
  },
  {
    lessonOrder: 17,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Nhóm động từ nào sau đây chia thể ない ĐÚNG TẤT CẢ?',
    options: [
      '買わない ・ 待たない ・ こない ・ しない',
      '買あない ・ 待たない ・ きない ・ しない',
      '買わない ・ 待ちない ・ こない ・ しない',
      '買えない ・ 待たない ・ くない ・ せない',
    ],
    correctAnswer: '買わない ・ 待たない ・ こない ・ しない',
    explanation:
      'Chú ý 2 bẫy kinh điển ở thể ない: Nhóm 1 đuôi い (買います) đổi sang わ (買わない, không phải あ); Nhóm 3 来ます đổi thành こない (không phải きない).',
  },
  {
    lessonOrder: 18,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án đúng cho câu nói về quá khứ:\nきのうの 夜、＿＿＿ まえに、少し 音楽を 聞きました。',
    options: [
      '寝た',
      '寝て',
      '寝る',
      '寝ます',
    ],
    correctAnswer: '寝る',
    explanation:
      'Dù cả câu đang kể chuyện quá khứ (きのう + 聞きました), động từ đứng TRƯỚC まえに ("trước khi làm gì") LUÔN LUÔN chia ở Thể từ điển Vる!',
  },
  {
    lessonOrder: 18,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp câu và tìm từ rơi vào ★:\nわたしの ＿＿＿　＿＿＿　★　＿＿＿ ことです。',
    options: ['趣味は', '映画を', '古い', '見る'],
    correctAnswer: '映画を',
    explanation:
      'Câu hoàn chỉnh: 「わたしの [趣味は] [古い] [★ 映画を] [見る] ことです。」(Sở thích của tôi là xem phim cũ). Tính từ 古い đứng ngay trước danh từ 映画.',
  },
  {
    lessonOrder: 19,
    kind: 'Tư duy tình huống',
    prompt: 'Câu nào sau đây dùng SAI sắc thái của mẫu 「Vた ことがあります」 hoặc 「～たり～たりします」?',
    options: [
      '北海道へ 行った ことが ありません。',
      '日曜日に 本を 読んだり、散歩したり します。',
      'きのう 朝ごはんを 食べた ことが あります。',
      'だんだん 日本語が 上手に なりました。',
    ],
    correctAnswer: 'きのう 朝ごはんを 食べた ことが あります。',
    explanation:
      'Mẫu [Vた ことがあります] dùng cho KINH NGHIỆM SỐNG tích lũy từ trước đến nay (từng ăn món đặc biệt, từng đi Hokkaido), không dùng cho việc sinh hoạt bình thường vừa diễn ra hôm qua.',
  },
  {
    lessonOrder: 19,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn cặp biến đổi đúng cho tính từ/danh từ với なります:\n来月から 部屋代が ( 1 ) なりますし、会社も ( 2 ) なります。',
    options: [
      '高に ／ 大きく',
      '高く ／ 静かに',
      '高いに ／ 静か',
      '高くて ／ 静かで',
    ],
    correctAnswer: '高く ／ 静かに',
    explanation:
      'Trước なります ("trở nên"): Tính từ い bỏ い thành く (高く なります), còn Tính từ な và Danh từ gắn trợ từ に (静かに なります).',
  },
  {
    lessonOrder: 20,
    kind: 'Tìm câu đúng',
    prompt: 'Chuyển câu 「あしたは 日曜日じゃありませんか。」 sang văn nói thân mật (普通形) sao cho ĐÚNG NHẤT:',
    options: [
      'あしたは 日曜日じゃないだ？',
      'あした、日曜日じゃない？',
      'あしたは 日曜日 ですか？',
      'あした、日曜日じゃないか？',
    ],
    correctAnswer: 'あした、日曜日じゃない？',
    explanation:
      'Trong câu hỏi thân mật, bỏ trợ từ は, bỏ か và TUYỆT ĐỐI không gắn だ vào sau N/A-な hoặc sau じゃない — chỉ cần lên giọng ở cuối câu.',
  },
  {
    lessonOrder: 20,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chuyển đúng 4 tính chất sau sang Thể thông thường (普通形) thì quá khứ phủ định:\n「おもしろくなかったです」 / 「元気じゃありませんでした」',
    options: [
      'おもしろくなかった ／ 元気じゃなかった',
      'おもしろいじゃなかった ／ 元気じゃありません',
      'おもしろくありませんでした ／ 元気だった',
      'おもしろくなかっただ ／ 元気じゃなかっただ',
    ],
    correctAnswer: 'おもしろくなかった ／ 元気じゃなかった',
    explanation:
      'Tính từ đuôi い chỉ cần bỏ です (→ おもしろくなかった), tuyệt đối không thêm だ. Tính từ đuôi な phủ định quá khứ ngắn là じゃなかった.',
  },

  // ======================== BÀI 21–25 ========================
  {
    lessonOrder: 21,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Hoàn thành câu phát biểu ý kiến tự nhiên của người Nhật:\nA: 部長は もう 帰りましたか。\nB: いいえ、まだ 部屋に ＿＿＿ と 思います。',
    options: [
      'います',
      'いる',
      'いた',
      'いますだ',
    ],
    correctAnswer: 'いる',
    explanation:
      'Trước [と 思います] bắt buộc dùng THỂ THÔNG THƯỜNG! Động từ います về thể thông thường hiện tại là いる.',
  },
  {
    lessonOrder: 21,
    kind: 'Sắp xếp ★',
    prompt: 'Chọn mảnh vào ★:\nあしたは ＿＿＿　＿＿＿　★　＿＿＿ でしょう？',
    options: ['降らない', '雨が', 'おそらく', 'でしょう -> bỏ'],
    correctAnswer: '降らない',
    explanation:
      'Chú ý cấu trúc: 「あしたは ... でしょう？」',
  },
  {
    lessonOrder: 22,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án chính xác điền vào ( 1 ) và ( 2 ) trong mệnh đề bổ nghĩa:\nこれ は 去年 わたし ( 1 ) 京都で ( 2 ) 写真です。',
    options: [
      'は ／ 撮ります',
      'が ／ 撮った',
      'を ／ 撮った',
      'が ／ 撮る',
    ],
    correctAnswer: 'が ／ 撮った',
    explanation:
      'Quy tắc 2 bước cho mệnh đề bổ nghĩa danh từ: (1) Chủ ngữ bên trong mệnh đề phụ (わたし) PHẢI chuyển は → が; (2) Việc năm ngoái (去年) nên động từ chia quá khứ thông thường 撮った đứng trước 写真.',
  },
  {
    lessonOrder: 22,
    kind: 'Tư duy tình huống',
    prompt:
      'Trong phòng họp có 2 người đeo kính: anh Tanaka mặc áo sơ mi trắng, còn anh Yamada đội mũ đen. Câu nào giúp tìm ĐÚNG anh Yamada?',
    options: [
      '眼鏡を かけていて、白い シャツを 着ている 人です。',
      '帽子を かぶっていて、眼鏡を かけている 人です。',
      '靴を 着ていて、眼鏡を はいている 人です。',
      '帽子を かけている 人です。',
    ],
    correctAnswer: '帽子を かぶっていて、眼鏡を かけている 人です。',
    explanation:
      'Đội mũ dùng かぶっています, đeo kính dùng かけています. Các câu C và D dùng sai động từ trang phục (靴 là はきます, 帽子 không dùng かけます).',
  },
  {
    lessonOrder: 23,
    kind: 'Tư duy tình huống',
    prompt:
      'Phân biệt cặp câu sau:\nCâu 1: 日本へ 来る とき、カメラを 買いました。\nCâu 2: 日本へ 来た とき、カメラを 買いました。\nNhận xét nào ĐÚNG?',
    options: [
      'Câu 1 mua ở nước ngoài trước khi đến Nhật; Câu 2 mua sau khi đã sang tới Nhật.',
      'Cả hai câu đều có nghĩa mua tại sân bay Nhật Bản.',
      'Câu 1 mua sau khi đã tới Nhật; Câu 2 mua trước khi bay.',
      'Câu 1 sai ngữ pháp vì 買いました là quá khứ nên trước とき phải chia 来た.',
    ],
    correctAnswer: 'Câu 1 mua ở nước ngoài trước khi đến Nhật; Câu 2 mua sau khi đã sang tới Nhật.',
    explanation:
      '[Vる とき] = trước/lúc sắp thực hiện V (mua trước khi sang Nhật). [Vた とき] = sau khi đã hoàn thành V (sang tới Nhật rồi mới mua). Thời gian của V trước とき phụ thuộc vào trình tự trước/sau chứ không phụ thuộc vào quá khứ cuối câu!',
  },
  {
    lessonOrder: 23,
    kind: 'Tìm câu đúng',
    prompt: 'Câu nào sau đây dùng SAI mẫu [Vる と] ("Hễ mà... thì tất yếu...")?',
    options: [
      'この ボタンを 押すと、おつりが 出ます。',
      '右へ 曲がると、左に 銀行が あります。',
      '夏休みに なると、いっしょに 旅行しませんか。',
      '春に なると、だんだん 暖かく なります。',
    ],
    correctAnswer: '夏休みに なると、いっしょに 旅行しませんか。',
    explanation:
      'Sau [Vる と] KHÔNG ĐƯỢC phép là câu rủ rê (～ませんか), mệnh lệnh, nhờ vả hay ý chí cá nhân! Muốn rủ rê đi du lịch khi hè đến phải dùng 「夏休みに なったら、…」.',
  },
  {
    lessonOrder: 24,
    kind: 'Điền khuyết kép',
    prompt: 'Chọn cặp động từ cho-nhận chuẩn:\nA: きれいな セーターですね。\nB: ええ、誕生日に 母が ( 1 )。でも、ちょっと 小さいので、妹に ( 2 )。',
    options: [
      'あげました ／ くれました',
      'くれました ／ あげました',
      'もらいました ／ くれました',
      'くれました ／ もらいました',
    ],
    correctAnswer: 'くれました ／ あげました',
    explanation:
      'Ở (1), chủ ngữ là 母が (mẹ cho MÌNH) → bắt buộc dùng くれました! Ở (2), chủ ngữ ngầm là MÌNH cho em gái (妹に) → dùng あげました.',
  },
  {
    lessonOrder: 24,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Bạn thấy sếp (部長) đang bê chồng tài liệu nặng. Bạn nói câu nào thì lịch sự, không gây phản cảm?',
    options: [
      '部長、わたしが 持って あげますよ。',
      '部長、持って くれませんか。',
      '部長、お荷物を 持ちましょうか。',
      '部長、持って もらいたいですが。',
    ],
    correctAnswer: '部長、お荷物を 持ちましょうか。',
    explanation:
      'Mẫu ～てあげます dễ mang sắc thái bề trên ban ơn nên tránh nói trực tiếp với cấp trên/người lớn. Để đề nghị giúp lịch sự luôn dùng Vましょうか!',
  },
  {
    lessonOrder: 25,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn cặp từ chính xác cho câu điều kiện & nhượng bộ:\n1. あした ( 1 )、出かけません。\n2. いくら ( 2 )、毎日 運動します。',
    options: [
      '雨たら ／ 忙しくても',
      '雨だったら ／ 忙しくても',
      '雨なら ／ 忙しいても',
      '雨だった ／ 忙しくでも',
    ],
    correctAnswer: '雨だったら ／ 忙しくても',
    explanation:
      '(1) Danh từ + たら phải chia là 雨 + だったら. (2) Tính từ đuôi い (忙しい) đổi sang ても phải bỏ い → 忙しくても.',
  },
  {
    lessonOrder: 25,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp câu sau và chọn mảnh ở vị trí ★:\n大学を ＿＿＿　＿＿＿　★　＿＿＿ つもり -> đổi: 会社に 入ります。\n大学を ＿＿＿　＿＿＿　★　＿＿＿ 入ります。',
    options: ['卒業', '日本の', 'したら、', '会社に'],
    correctAnswer: '日本の',
    explanation:
      'Câu hoàn chỉnh: 「大学を [卒業] [したら、] [★ 日本の] [会社に] 入ります。」(Sau khi tốt nghiệp đại học thì tôi sẽ vào công ty Nhật). Vた + ら dùng cho mốc tương lai chắc chắn sẽ diễn ra.',
  },

  // ======================== BÀI 26–30 (N4) ========================
  {
    lessonOrder: 26,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn câu ĐÚNG cấu trúc khi giải thích lý do bằng ～んです:',
    options: [
      'あしたは テスト な んですから、早く 寝ます。',
      '電車が 遅れた んですから、すみません。',
      '頭が 痛い な んです。',
      '漢字の 覚え方が わからないんですが、教えて いただけませんか。',
    ],
    correctAnswer: '漢字の 覚え方が わからないんですが、教えて いただけませんか。',
    explanation:
      'Trước んです: động từ & tính từ い nối thẳng (わからないんです); danh từ & tính từ な thêm な (テストなんです). Đặc biệt không ghép んです trực tiếp với lời xin lỗi ngắn như câu B và không ghép ～んですから dễ gây cảm giác cãi lý.',
  },
  {
    lessonOrder: 26,
    kind: 'Tư duy tình huống',
    prompt:
      'Trong phòng chờ khám bệnh, bạn thấy đồng nghiệp liên tục ôm bụng nhăn mặt. Câu hỏi quan tâm tự nhiên nhất dùng kiến thức Bài 26 là gì?',
    options: [
      'おなかが 痛い ですか。',
      'どう したんですか。おなかが 痛いんですか。',
      'おなかが 痛かったら いいですか。',
      'おなかを 見て いただけませんか。',
    ],
    correctAnswer: 'どう したんですか。おなかが 痛いんですか。',
    explanation:
      'Khi thấy một biểu hiện lạ trực tiếp trước mắt (ôm bụng) và muốn hỏi xác nhận nguyên nhân, tiếng Nhật luôn dùng 「どう したんですか」 và 「～んですか」.',
  },
  {
    lessonOrder: 27,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án đúng hoàn thành 2 câu sau:\n1. きのう 寝坊して、朝ごはんが 5分 ( 1 ) 食べられませんでした。\n2. 窓から 富士山 ( 2 ) よく 見えます。',
    options: [
      'だけ ／ を',
      'しか ／ が',
      'しか ／ を',
      'だけ ／ が',
    ],
    correctAnswer: 'しか ／ が',
    explanation:
      '(1) Đuôi câu là PHỦ ĐỊNH mang ý "chỉ ăn được đúng 5 phút ít ỏi" → phải dùng しか (luôn đi với phủ định!). (2) Động từ tự nhiên 見えます luôn đi với trợ từ が.',
  },
  {
    lessonOrder: 27,
    kind: 'Tìm câu đúng',
    prompt: 'Câu nào dùng SAI cặp 見えます / 見られます hoặc động từ khả năng?',
    options: [
      'ここは 静かですから、鳥の 声が 聞こえます。',
      'この 映画館で 古い 日本映画が 見られます。',
      '目が 悪いですから、小さい 字が 見られません。',
      'まだ ひらがなしか 書けません。',
    ],
    correctAnswer: '目が 悪いですから、小さい 字が 見られません。',
    explanation:
      'Nhìn thấy chữ to hay nhỏ nhờ thị lực mắt thuộc về tầm nhìn tự nhiên → phải dùng 見えます / 見えません (không dùng 見られます — vốn dùng cho việc đi xem phim/bảo tàng khi có điều kiện mở cửa/vé).',
  },
  {
    lessonOrder: 28,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Điền đúng 2 chỗ trống để nối các ý cùng chiều:\nこの 店は 駅から ( 1 )、値段も ( 2 )、それに 店員も 親切です。',
    options: [
      '近いながら ／ 安いし',
      '近いし ／ 安いし',
      '近くて ／ 安いながら',
      '近し ／ 安だし',
    ],
    correctAnswer: '近いし ／ 安いし',
    explanation:
      'Mẫu liệt kê ưu điểm/lý do [Thể thông thường + し、Thể thông thường + し、それに…] cho phép giữ cả A-い + し (近いし・安いし). ながら chỉ dùng nối 2 động từ cùng làm bởi 1 người!',
  },
  {
    lessonOrder: 28,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp câu và tìm mảnh nằm ở ★:\n毎日 ＿＿＿　＿＿＿　★　＿＿＿ 働いています。',
    options: ['学校に', 'スーパーで', 'ながら、', '通い'],
    correctAnswer: 'ながら、',
    explanation:
      'Câu hoàn chỉnh: 「毎日 [学校に] [通い] [★ ながら、] [スーパーで] 働いています。」(Mỗi ngày tôi vừa đi học ở trường vừa làm thêm ở siêu thị). Nhớ: trước ながら phải là động từ bỏ ます (通います→通い).',
  },
  {
    lessonOrder: 29,
    kind: 'Tư duy tình huống',
    prompt:
      'Bước vào lớp học thấy đèn vẫn sáng trưng mà không có ai. Câu miêu tả ĐÚNG NHẤT tình huống này là gì?',
    options: [
      '電気が つけて います。',
      '電気が ついて います。',
      '電気を ついて います。',
      '電気が つけて しまいました。',
    ],
    correctAnswer: '電気が ついて います。',
    explanation:
      'Khi miêu tả trạng thái tự nhiên đang tồn tại trước mắt ("đèn đang bật") → dùng [Vật が + TỰ ĐỘNG TỪ thể て + います] (つきます → ついています). つけています là ngoại động từ, phải có chủ thể tác động và を.',
  },
  {
    lessonOrder: 29,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án đúng:\n電車の中に 傘を 忘れて ( 1 )。でも、駅の 事務所で ( 2 ) ので、安心しました。',
    options: [
      'しまいました ／ 見つかった',
      'おきました ／ 見つけた',
      'しまいました ／ 見つけた',
      'いました ／ 見つかった',
    ],
    correctAnswer: 'しまいました ／ 見つかった',
    explanation:
      '(1) Tiếc nuối vì lỡ bỏ quên ô → 忘れてしまいました. (2) Cái ô "được tìm thấy" (tự động từ, không nêu chủ thể người tìm) → 見つかった!',
  },
  {
    lessonOrder: 30,
    kind: 'Điền khuyết kép',
    prompt: 'Phân biệt trạng thái tự nhiên và trạng thái có chủ ý:\n壁に ポスターが 貼って ( 1 )。その 下に 花が 咲いて ( 2 )。',
    options: [
      'います ／ あります',
      'あります ／ います',
      'おきます ／ います',
      'あります ／ あります',
    ],
    correctAnswer: 'あります ／ います',
    explanation:
      '(1) ポスター "được ai đó dán sẵn lên tường" (ngoại động từ 貼ります) → 貼ってあります. (2) Hoa "nở tự nhiên" (tự động từ 咲きます) → 咲いています!',
  },
  {
    lessonOrder: 30,
    kind: 'Tư duy tình huống',
    prompt:
      'Ngày mai phòng có cuộc họp quan trọng lúc 9 giờ sáng. Hôm nay bạn chuẩn bị sẵn tài liệu và đặt sẵn ghế trong phòng. Câu nào diễn đạt ĐÚNG ý này?',
    options: [
      'あしたの 会議のために、きょう 資料を コピーして おきます。',
      'あしたの 会議のために、きょう 資料を コピーして しまいます。',
      'あしたの 会議のために、きょう 資料を コピーして います。',
      'あしたの 会議のために、きょう 資料を コピーした ところです。',
    ],
    correctAnswer: 'あしたの 会議のために、きょう 資料を コピーして おきます。',
    explanation:
      '[Vて おきます] dùng riêng để diễn tả việc làm TRƯỚC để chuẩn bị sẵn sàng cho một sự kiện hoặc bước tiếp theo trong tương lai.',
  },

  // ======================== BÀI 31–35 ========================
  {
    lessonOrder: 31,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án hợp lý nhất cho 2 ngữ cảnh sau:\n1. 社長の 飛行機は 3時に 着く ( 1 ) です。\n2. わたしは 来年 留学する ( 2 ) です。',
    options: [
      'つもり ／ 予定',
      '予定 ／ つもり',
      'ようと ／ 予定',
      'つもり ／ ようと',
    ],
    correctAnswer: '予定 ／ つもり',
    explanation:
      '(1) Lịch bay của máy bay là lịch trình khách quan → 予定 (không dùng ý chí cá nhân つもり cho máy bay!). (2) Kế hoạch quyết tâm của bản thân → つもり.',
  },
  {
    lessonOrder: 31,
    kind: 'Sắp xếp ★',
    prompt: 'Tìm mảnh nằm ở vị trí ★ trong câu chia thể ý định:\n夏休みに ＿＿＿　＿＿＿　★　＿＿＿ 思っています。',
    options: ['国へ', 'と', '帰ろう', '１か月ぐらい'],
    correctAnswer: '帰ろう',
    explanation:
      'Câu hoàn chỉnh: 「夏休みに [１か月ぐらい] [国へ] [★ 帰ろう] [と] 思っています。」Nhóm 1 帰ります chia thể ý định là 帰ろう (r → ろ + う).',
  },
  {
    lessonOrder: 32,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Tìm câu viết ĐÚNG ngữ pháp về khuyên nhủ & suy đoán ở Bài 32:',
    options: [
      '風邪の ときは あまり 外へ 出る ほうがいいですよ。',
      'あしたは 雪だ かもしれませんから、コートを 着た ほうがいいです。',
      '熱が あるんですから、きょうは 早く 寝た ほうがいいですよ。',
      '田中さんは 会社員 でしょう -> Bỏ câu 1 -> đường tắc.',
    ],
    correctAnswer: '熱が あるんですから、きょうは 早く 寝た ほうがいいですよ。',
    explanation:
      'Quy tắc cứng của Minna Bài 32: khuyên NÊN làm dùng Vた + ほうがいい (寝た ほうがいい); khuyên KHÔNG NÊN dùng Vない + ほうがいい; và trước かもしれません danh từ BỎ だ (雪 かもしれません).',
  },
  {
    lessonOrder: 32,
    kind: 'Tư duy tình huống',
    prompt:
      'Bầu trời nhiều mây xám nhẹ, thỉnh thoảng có gió mát nhưng dự báo không nói gì chắc chắn. Bạn phỏng đoán mức độ phân vân (~40–50%). Chọn câu chuẩn nhất:',
    options: [
      'あしたは きっと 雨 でしょう。',
      'もしかしたら、夕方 雨が 降る かもしれません。',
      'あした 雨が 降った ほうがいいです。',
      '夕方 雨が 降る 予定です。',
    ],
    correctAnswer: 'もしかしたら、夕方 雨が 降る かもしれません。',
    explanation:
      'Phó từ もしかしたら luôn đi cặp với ～かもしれません để diễn đạt khả năng không chắc chắn khoảng 40–50%, khác với きっと ～でしょう (~80%).',
  },
  {
    lessonOrder: 33,
    kind: 'Tìm câu đúng',
    prompt: 'Biển báo cạnh hồ nước nguy hiểm muốn ghi "Cấm bơi ở đây!". Cách viết nào ĐÚNG chuẩn Nhật?',
    options: [
      'ここで 泳がない な！',
      'ここで 泳げ な！',
      'ここで 泳ぐ な！',
      'ここで 泳ぎ なさい！',
    ],
    correctAnswer: 'ここで 泳ぐ な！',
    explanation:
      'Thể cấm chỉ ("Đừng/Cấm làm V!") ghép bằng [ĐỘNG TỪ THỂ TỪ ĐIỂN Vる] + な! Vì vậy từ 泳ぎます → 泳ぐ な!.',
  },
  {
    lessonOrder: 33,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn câu giải thích ý nghĩa biển báo chuẩn nhất:\nあの 看板に 「立入禁止」 と ( 1 )。「入るな」 という ( 2 ) です。',
    options: [
      '書いて います ／ つもり',
      '書いて あります ／ 意味',
      '読んで います ／ こと',
      '書かれて ／ 予定',
    ],
    correctAnswer: '書いて あります ／ 意味',
    explanation:
      'Chữ viết sẵn trên biển báo luôn dùng 「～と 書いて あります」 (không dùng 書いています); giải thích nghĩa của ký hiệu/từ dùng 「～という 意味です」.',
  },
  {
    lessonOrder: 34,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Hoàn thành câu phân biệt ～ないで vs ～なくて & ～とおりに:\n1. 先生 ( 1 ) 発音して ください。\n2. コーヒーは 砂糖を ( 2 )、飲みます。',
    options: [
      'とおりに ／ 入れなくて',
      'の とおりに ／ 入れないで',
      'とおりに ／ 入れないで',
      'の とおりに ／ 入らなくて',
    ],
    correctAnswer: 'の とおりに ／ 入れないで',
    explanation:
      '(1) Trước とおりに danh từ bắt buộc thêm の (先生の とおりに). (2) Không làm hành động V1 để thực hiện hành động V2 ("uống mà không cho đường") dùng ～ないで (入れないで — ngoại động từ 入れる!).',
  },
  {
    lessonOrder: 34,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp đúng câu và chọn từ ở ★:\nきょうの ＿＿＿　＿＿＿　★　＿＿＿ 見ます。',
    options: ['で、', 'テレビを', 'あと', '仕事の'],
    correctAnswer: 'あと',
    explanation:
      'Câu hoàn chỉnh: 「きょうの [仕事の] [★ あと] [で、] [テレビを] 見ます。」(Sau công việc hôm nay thì tôi sẽ xem TV). Danh từ + の + あとで.',
  },
  {
    lessonOrder: 35,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn cặp hoàn thành chuẩn câu "Càng... càng..." và điều kiện ば:\n日本語は ( 1 ) ほど、おもしろくなります。わからない ことが ( 2 )、先生に 聞いてください。',
    options: [
      '勉強すれば 勉強する ／ あれば',
      '勉強したら 勉強する ／ あらば',
      '勉強すると 勉強する ／ あるなら',
      '勉強するば 勉強する ／ あれば',
    ],
    correctAnswer: '勉強すれば 勉強する ／ あれば',
    explanation:
      'Mẫu "Càng... càng..." bắt buộc là [Vば + Vる + ほど]; động từ します → すれば. Còn あります chia điều kiện ば là あれば.',
  },
  {
    lessonOrder: 35,
    kind: 'Tư duy tình huống',
    prompt:
      'Bạn muốn khuyên người bạn đang dự định du lịch Hokkaido vào tháng 12: "Nếu đi Hokkaido thì mang theo áo khoác dày sẽ tốt hơn đấy". Câu nào diễn đạt tự nhiên nhất theo mẫu Bài 35?',
    options: [
      '北海道へ 行くなら、厚い コートを 持って 行った ほうが いいですよ。',
      '北海道へ 行けば、厚い コートを 持って 行きました。',
      '北海道へ 行って、厚い コートを 持って 行くほど いいです。',
      '北海道へ 行くな、厚い コートを 持って 行きます。',
    ],
    correctAnswer: '北海道へ 行くなら、厚い コートを 持って 行った ほうが いいですよ。',
    explanation:
      'Khi người nghe vừa đề cập tới một dự định (đi Hokkaido) và mình đưa lời khuyên dựa trên chủ đề đó, ～なら là lựa chọn tự nhiên và chuẩn xác nhất!',
  },

  // ======================== BÀI 36–40 ========================
  {
    lessonOrder: 36,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án đúng phân biệt trạng thái mục đích & thói quen:\n1. 忘れない ( 1 )、メモを とります。\n2. 毎日 野菜を 食べる ( 2 )。',
    options: [
      'ために ／ ように なりました',
      'ように ／ ように しています',
      'ように ／ つもりです',
      'ために ／ ように しています',
    ],
    correctAnswer: 'ように ／ ように しています',
    explanation:
      '(1) Với Vない không ý chí ("để không bị quên") dùng ように (không dùng ために!). (2) Diễn tả cố gắng duy trì thói quen tốt hàng ngày ("đang cố gắng ăn rau mỗi ngày") dùng Vる + ように しています.',
  },
  {
    lessonOrder: 36,
    kind: 'Tư duy tình huống',
    prompt:
      'Năm ngoái An chưa biết đi xe đạp, nhưng sau 2 tuần tập luyện chăm chỉ thì bây giờ An đã đi được rồi. Câu nào tả ĐÚNG sự thay đổi này?',
    options: [
      'アンさんは 自転車に 乗る ように しています。',
      'アンさんは 自転車に 乗れる ように なりました。',
      'アンさんは 自転車に 乗る ために 練習しました。',
      'アンさんは 自転車に 乗らない ように なりました。',
    ],
    correctAnswer: 'アンさんは 自転車に 乗れる ように なりました。',
    explanation:
      'Sự thay đổi từ "không làm được → đã trở nên làm được" dùng [Động từ thể khả năng + ように なりました] (乗ります → 乗れます → 乗れる ように なりました).',
  },
  {
    lessonOrder: 37,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn câu bị động ĐÚNG cho tình huống "Tôi bị một người lạ trong tàu điện giẫm vào chân":',
    options: [
      'わたしの 足は 知らない 人に 踏まれました。',
      'わたしは 知らない 人に 足を 踏まれました。',
      'わたしは 知らない 人を 足に 踏まれました。',
      '知らない 人は わたしに 足を 踏まれました。',
    ],
    correctAnswer: 'わたしは 知らない 人に 足を 踏まれました。',
    explanation:
      'Bị động sở hữu (迷惑の受身): Nạn nhân đứng làm chủ ngữ [わたしは], người gây phiền toái gắn [に], và bộ phận/đồ vật bị tác động vẫn giữ nguyên trợ từ [を]!',
  },
  {
    lessonOrder: 37,
    kind: 'Điền khuyết kép',
    prompt: 'Phân biệt chất liệu sản xuất & tác giả ở thể bị động:\nこの ワインは 山梨の ぶどう ( 1 ) 造られました。有名な 建築家 ( 2 ) 設計された 店で 売られています。',
    options: [
      'で ／ に',
      'から ／ によって',
      'に ／ から',
      'から ／ を',
    ],
    correctAnswer: 'から ／ によって',
    explanation:
      '(1) Rượu vang làm từ nho → nguyên liệu biến đổi hoàn toàn về chất/dạng → dùng から. (2) Được thiết kế bởi kiến trúc sư nổi tiếng → dùng によって.',
  },
  {
    lessonOrder: 38,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Điền dạng đúng vào 2 chỗ trống:\n1. 牛乳を 買う ( 1 ) を 忘れました。\n2. 田中さんが 来月 結婚する ( 2 ) を 知っていますか。',
    options: [
      'こと ／ こと',
      'の ／ の',
      'の ／ だ',
      'もの ／ こと',
    ],
    correctAnswer: 'の ／ の',
    explanation:
      'Theo mẫu chuẩn Bài 38, với các động từ cảm nhận/trí nhớ tức thời như 忘れます, 知っています (và câu chẻ nhấn mạnh), danh từ hóa luôn dùng の (買うのを / 結婚するのを).',
  },
  {
    lessonOrder: 38,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp câu chẻ nhấn mạnh và chọn mảnh ở ★:\nわたしが ＿＿＿　＿＿＿　★　＿＿＿ 大阪です。',
    options: ['のは', '日本へ', '来た', '初めて'],
    correctAnswer: '来た',
    explanation:
      'Câu hoàn chỉnh: 「わたしが [初めて] [日本へ] [★ 来た] [のは] 大阪です。」(Nơi đầu tiên tôi đặt chân đến khi sang Nhật là Osaka).',
  },
  {
    lessonOrder: 39,
    kind: 'Tìm câu đúng',
    prompt: 'Trong 4 câu diễn tả nguyên nhân sau, câu nào VI PHẠM quy tắc của ～て / ～ので?',
    options: [
      '台風で 電車が 止まって しまいました。',
      'ニュースを 聞いて、とても 安心しました。',
      'あした テストが あって、いっしょに 勉強しませんか。',
      '道が 混んでいたので、約束の 時間に 遅れました。',
    ],
    correctAnswer: 'あした テストが あって、いっしょに 勉強しませんか。',
    explanation:
      'Nguyên nhân dùng thể て (あつて) CHỈ đi với cảm xúc, phản ứng tự nhiên hoặc bất khả kháng (không thể); KHÔNG bao giờ dùng kèm câu rủ rê/ý chí ở vế sau! Muốn rủ học chung phải đổi sang 「テストが あるので、…」.',
  },
  {
    lessonOrder: 39,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án điền vào ( 1 ) và ( 2 ) cho câu nguyên nhân khách quan:\n道が ( 1 ) ので、ちょっと 待ちましょう。( 2 ) なので、すみません。',
    options: [
      '複雑 ／ 事故',
      '複雑な ／ 事故だ',
      '複雑な ／ 事故',
      '複雑だ ／ 事故な',
    ],
    correctAnswer: '複雑な ／ 事故',
    explanation:
      'Trước ので: Tính từ な và Danh từ BẮT BUỘC thêm な! Ở (1) 複雑 là A-な → 複雑な ので. Ở (2) phía sau chỗ trống đã có sẵn chữ なので → chỉ điền danh từ nguyên gốc 事故.',
  },
  {
    lessonOrder: 40,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Hoàn thành 2 câu hỏi lồng sau cho chuẩn ngữ pháp:\n1. あの 人が 誰 ( 1 ) わかりません。\n2. 会議が あした ある ( 2 ) 確かめて ください。',
    options: [
      'だか ／ か',
      'か ／ かどうか',
      'かどうか ／ か',
      'なか ／ かどうか',
    ],
    correctAnswer: 'か ／ かどうか',
    explanation:
      '(1) Câu có từ để hỏi 誰 → dùng か, VÀ danh từ 誰 bỏ だ trước か (chỉ nói 誰か, KHÔNG nói 誰だか ở mức N4 chuẩn). (2) Câu hỏi Có/Không không có từ để hỏi → bắt buộc dùng かどうか.',
  },
  {
    lessonOrder: 40,
    kind: 'Tư duy tình huống',
    prompt:
      'Tại cửa hàng giày, bạn không chắc đôi giày kia đi có vừa chân không. Câu nói tự nhiên nhất nói với nhân viên bán hàng là gì?',
    options: [
      'すみません、この 靴を はいて みても いいですか。',
      'すみません、この 靴を はいて ください。',
      'すみません、この 靴が はけますか。',
      'すみません、この 靴を はいた ばかりですか。',
    ],
    correctAnswer: 'すみません、この 靴を はいて みても いいですか。',
    explanation:
      'Kết hợp [Vて みます] ("làm thử xem sao") với [Vても いいですか] ("có được không") và động từ đi giày はきます → "Tôi mang thử đôi giày này xem sao có được không ạ?".',
  },

  // ======================== BÀI 41–45 ========================
  {
    lessonOrder: 41,
    kind: 'Điền khuyết kép',
    prompt: 'Chọn cặp động từ cho-nhận chuẩn theo vai vế kính trọng:\n1. 先生は わたしに いい 辞書を ( 1 )。\n2. わたしは 社長に ベトナムの お土産を ( 2 )。',
    options: [
      'あげました ／ もらいました',
      'くださいました ／ さしあげました',
      'いただきました ／ くださいました',
      'さしあげました ／ いただきました',
    ],
    correctAnswer: 'くださいました ／ さしあげました',
    explanation:
      '(1) Thầy giáo (người trên) tặng cho mình → くださいました (tôn kính của くれました). (2) Mình tặng cho giám đốc (người trên) → さしあげました (khiêm nhường của あげました).',
  },
  {
    lessonOrder: 41,
    kind: 'Tư duy tình huống',
    prompt:
      'Phát biểu nào sau đây DÙNG ĐÚNG hoàn toàn ngôi giao tiếp & cấp bậc của động từ cho-nhận?',
    options: [
      'わたしは 毎日 犬に えさを あげます。',
      '先生は わたしに 辞書を くださいました。',
      '部長に お茶を いただきました khi tự mình pha mời sếp.',
      '社長は わたしに レポートを さしあげました。',
    ],
    correctAnswer: '先生は わたしに 辞書を くださいました。',
    explanation:
      '(A) Cho vật nuôi dùng やります (trong chuẩn Minna N4); (C) Nếu mình pha mời sếp phải nói さしあげました/お入れしました, いただきました là mình NHẬN từ sếp; (D) Sếp không thể dùng khiêm nhường ngữ さしあげます đối với nhân viên!',
  },
  {
    lessonOrder: 42,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đúng để phân biệt ために / ように / のに:\n1. 引っ越し ( 1 )、大きい トラックを 借りました。\n2. この アプリは 漢字を 覚える ( 2 ) とても 便利です。',
    options: [
      'のために ／ のに',
      'ように ／ ために',
      'のに ／ ために',
      'ために ／ ように',
    ],
    correctAnswer: 'のために ／ のに',
    explanation:
      '(1) 引っ越し là danh từ → trước ために phải có の (引っ越しのために = để chuyển nhà). (2) Đánh giá công dụng tiện lợi ("tiện cho việc...") → bắt buộc dùng のに.',
  },
  {
    lessonOrder: 42,
    kind: 'Tìm câu đúng',
    prompt: 'Câu nào dùng SAI giữa ために và ように?',
    options: [
      '健康の ために、毎日 歩いて います。',
      '日本語が 話せる ために、毎日 練習して います。',
      '将来 店を 持つ ために、貯金して います。',
      '遅刻しない ように、早く 家を 出ました。',
    ],
    correctAnswer: '日本語が 話せる ために、毎日 練習して います。',
    explanation:
      'Động từ 話せる là THỂ KHẢ NĂNG (không phải hành động ý chí trực tiếp), nên không được dùng ために mà phải dùng 「話せる ように」!',
  },
  {
    lessonOrder: 43,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Phân biệt "trông có vẻ / sắp sửa": Chọn đáp án đúng hoàn thành câu:\n1. あの 荷物は 重 ( 1 ) ですね。手伝いましょうか。\n2. 今にも 雨が ( 2 ) です。',
    options: [
      'いそう ／ 降るそう',
      'そう ／ 降りそう',
      'なさそう ／ 降りそう',
      'そう ／ 降ってそう',
    ],
    correctAnswer: 'そう ／ 降りそう',
    explanation:
      'Mẫu [trông có vẻ / sắp sửa そうです] của Bài 43 yêu cầu BỎ い của tính từ (重い → 重そう) và BỎ ます của động từ (降ります → 降りそう).',
  },
  {
    lessonOrder: 43,
    kind: 'Tư duy tình huống',
    prompt:
      'Bạn ngồi làm việc chung phòng với đồng nghiệp và muốn đi mua chai nước ở máy bán hàng ngay dưới tầng 1 rồi quay lại làm tiếp. Câu nói chuẩn Nhật nhất là:',
    options: [
      'ちょっと 飲み物を 買って いきます。',
      'ちょっと 飲み物を 買って きます。',
      'ちょっと 飲み物を 買おう と 思います。',
      'ちょっと 飲み物を 買った ばかりです。',
    ],
    correctAnswer: 'ちょっと 飲み物を 買って きます。',
    explanation:
      'Mẫu [Vて きます] diễn tả hành động "đi ra ngoài làm một việc gì đó rồi quay trở về chỗ ban đầu ngay".',
  },
  {
    lessonOrder: 44,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án đúng cho các biến đổi ở Bài 44:\n1. この パソコンは 軽くて 持ち ( 1 ) です。\n2. ごはんを 食べ ( 2 )、おなかが 痛くなりました。',
    options: [
      'やすい ／ すぎて',
      'にくい ／ すぎく',
      'やすい ／ すぎで',
      'やすくて ／ すぎるので',
    ],
    correctAnswer: 'やすい ／ すぎて',
    explanation:
      '(1) 持ちやすい (dễ cầm mang theo). (2) すぎます chia như động từ Nhóm 2 nên nguyên nhân thể て phải chia là すぎて (không dùng すぎく hay すぎで).',
  },
  {
    lessonOrder: 44,
    kind: 'Tư duy tình huống',
    prompt:
      'Hai cặp câu sau khác nhau ở điểm nào?\nCâu A: テレビの 音を 大きく なりました。\nCâu B: テレビの 音を 大きく しました。',
    options: [
      'Câu A đúng, Câu B sai vì 音 không thể dùng với します.',
      'Câu A sai trợ từ を (phải là 音が); Câu B đúng, diễn tả người nói chủ động vặn tiếng to lên.',
      'Cả hai câu đều đúng và hoàn toàn đồng nghĩa.',
      'Câu B nghĩa là tivi tự nhiên bị hỏng nên âm thanh to lên.',
    ],
    correctAnswer: 'Câu A sai trợ từ を (phải là 音が); Câu B đúng, diễn tả người nói chủ động vặn tiếng to lên.',
    explanation:
      'Tự động từ なります không bao giờ nhận tân ngữ を! Phải là 「音が 大きく なります」. Còn 「音を 大きく します」 là hành động có chủ đích tác động lên âm thanh.',
  },
  {
    lessonOrder: 45,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Phân biệt 2 nghĩa của 「のに」: Trong 4 câu sau, câu nào có chứa 「のに」 mang nghĩa "Mặc dù... thế mà lại..."?',
    options: [
      'この ハサミは 花を 切る のに 使います。',
      '東京から 大阪まで 新幹線で 行く のに 2時間半 かかります。',
      '約束の 時間に 来た のに、だれも いませんでした。',
      '引っ越しする のに、いろいろ 準備が 必要です。',
    ],
    correctAnswer: '約束の 時間に 来た のに、だれも いませんでした。',
    explanation:
      'Các câu A, B, D đều theo mẫu [Vる のに + 使います / かかります / 必要です] (Bài 42: công dụng/chi phí). Chỉ câu C là [Mệnh đề + のに + Kết quả trái ngược kỳ vọng] (Bài 45)!',
  },
  {
    lessonOrder: 45,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Hoàn thành câu quy định phòng cháy chữa cháy:\n地震の ( 1 ) は、あわてないで、まず 机の 下に 入って ください。',
    options: [
      '場合',
      'のに',
      'ところ',
      'はず',
    ],
    correctAnswer: '場合',
    explanation:
      'Mẫu [Danh từ + の + 場合は] ("Trong trường hợp xảy ra...") chuyên dùng cho các tình huống khẩn cấp, quy định hoặc giả định cần cách xử lý cụ thể.',
  },

  // ======================== BÀI 46–50 (N4 NÂNG CAO) ========================
  {
    lessonOrder: 46,
    kind: 'Tư duy tình huống',
    prompt:
      'Chọn đúng giữa 「ところ」 và 「ばかり」:\n1. 先生、すみません。今 家を 出た ( 1 ) ですから、あと 15分で 着きます。\n2. 先月 日本へ 来た ( 2 ) な ので、まだ 道が よく わかりません。',
    options: [
      'ばかり ／ ところ',
      'ところ ／ ばかり',
      'ところ ／ ところ',
      'はず ／ ばかり',
    ],
    correctAnswer: 'ところ ／ ばかり',
    explanation:
      '(1) Vừa mới bước chân ra khỏi nhà tức thì vài giây/phút → Vた + ところです. (2) Đã sang Nhật từ tháng trước (lâu về mặt đồng hồ nhưng vẫn cảm thấy mới tinh, và chia được với なので) → Vた + ばかりです.',
  },
  {
    lessonOrder: 46,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn đáp án đúng dựa vào lập luận logic:\n山田さんは きのうまで 元気でした。きょう 会社を 休む ( 1 ) が ありません。あ、そういえば きょうは 銀行へ 行く 日 ( 2 ) です。',
    options: [
      'ところ ／ ばかり',
      'はず ／ の はず',
      'はず ／ はず',
      'つもり ／ ところ',
    ],
    correctAnswer: 'はず ／ の はず',
    explanation:
      '(1) Không đời nào lại nghỉ làm (phủ định suy luận logic) → はずがありません. (2) Danh từ 日 đứng trước はず phải thêm の → 行く 日 の はず です!',
  },
  {
    lessonOrder: 47,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Đây là cặp bẫy kinh điển giữa Bài 43 và Bài 47! Chọn đáp án đúng:\n1. 天気予報によると、きょうの 午後は ( 1 ) そうです。\n2. 部屋が とても ( 2 ) ようです。だれも いませんね。',
    options: [
      '雨 ／ 静かだ',
      '雨だ ／ 静かな',
      '雨な ／ 静かの',
      '雨の ／ 静か',
    ],
    correctAnswer: '雨だ ／ 静かな',
    explanation:
      '(1) Có 「によると」 → そうです mang nghĩa "NGHE NÓI", bắt buộc giữ nguyên Thể thông thường ĐẦY ĐỦ kể cả だ (雨だ そうです). (2) Trước ようです, tính từ đuôi な phải chia thành な (静かな ようです)!',
  },
  {
    lessonOrder: 47,
    kind: 'Sắp xếp ★',
    prompt: 'Sắp xếp câu suy đoán cảm quan và tìm mảnh ở ★:\n外から ＿＿＿　＿＿＿　★　＿＿＿ しますよ。',
    options: ['変な', 'においが', 'の', '料理'],
    correctAnswer: 'においが',
    explanation:
      'Kiểm tra lại ghép: [変な] [料理] [の] [においが] します vs [変な] [においが]... Chú ý vị trí trống là 4 ô: nếu viết 「外から [変な] [料理の] -> ghép thành 変な 料理 の においが します」 thì mảnh thứ 3 là 「の」, mảnh thứ 4 là 「においが」! Hãy cẩn thận!',
  },
  {
    lessonOrder: 48,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Chọn trợ từ & thể động từ đúng trong câu sai khiến (使役形):\n部長は 新入社員 ( 1 ) 会議の 資料を ( 2 )。',
    options: [
      'を ／ コピーさせました',
      'に ／ コピーさせました',
      'に ／ コピーされました',
      'を ／ コピーしました',
    ],
    correctAnswer: 'に ／ コピーさせました',
    explanation:
      'Động từ コピーします là NGOẠI ĐỘNG TỪ đã có tân ngữ 「資料を」. Để tránh lặp 2 chữ を, người thực hiện hành động (新入社員) bắt buộc dùng trợ từ に! Còn されました là bị động, sai vai chủ ngữ là sếp.',
  },
  {
    lessonOrder: 48,
    kind: 'Tư duy tình huống',
    prompt:
      'Gia đình bạn có việc gấp nên bạn muốn xin phép sếp cho mình được về sớm 1 tiếng hôm nay. Câu xin phép lịch sự và chuẩn nhất dùng thể sai khiến là:',
    options: [
      'すみませんが、きょう １時間 早く 帰って いただけませんか。',
      'すみませんが、きょう １時間 早く 帰らせて いただけませんか。',
      'すみませんが、きょう １時間 早く 帰らせてくださいませんか -> đúng hơn là:',
      'すみませんが、きょう わたしに 帰らせて ください。',
    ].map((x, idx) => idx === 2 ? 'すみませんが、きょう １時間 早く 帰られませんか。' : x) as [string, string, string, string],
    correctAnswer: 'すみませんが、きょう １時間 早く 帰らせて いただけませんか。',
    explanation:
      'Mẫu chuẩn xin phép cấp trên cho phép MÌNH làm gì là [V(sai khiến thể て) + いただけませんか]: 帰ります → 帰らせる → 帰らせて いただけませんか ("Xin ngài cho phép tôi được về sớm..."). Nếu dùng 帰っていただけませんか (câu A) lại thành bảo SẾP đi về sớm!',
  },
  {
    lessonOrder: 49,
    kind: 'Tìm câu đúng',
    prompt: 'Tìm câu dùng ĐÚNG Tôn kính ngữ (尊敬語) trong giao tiếp với khách hàng/sếp:',
    options: [
      '先生、わたしの うちへ いらっしゃって ください。',
      '社長、もう 昼ごはんを 召し上がりましたか。',
      'すみません、わたしは あした 大阪へ いらっしゃいます。',
      'お客様、あちらの 写真を 拝見に なりましたか。',
    ],
    correctAnswer: '社長、もう 昼ごはんを 召し上がりましたか。',
    explanation:
      '(A) Nên mời hoặc dùng お越しください/来てください, tuy nhiên câu B là chuẩn 100% 召し上がる = tôn kính của 食べる; (C) Tuyệt đối không dùng tôn kính ngữ cho chính bản thân mình; (D) 拝見 là KHIÊM NHƯỜNG NGỮ — tôn kính của "xem" phải là ご覧になります!',
  },
  {
    lessonOrder: 49,
    kind: 'Bẫy ngữ pháp',
    prompt: 'Phân biệt tiền tố お / ご trong Tôn kính ngữ:\n1. 社長は もう お ( 1 ) に なりましたか。\n2. どうぞ こちらの パンフレットを ご ( 2 ) ください。',
    options: [
      '帰り ／ 覧',
      '帰る ／ 覧',
      '説明 ／ 持ち',
      '帰り ／ 見て',
    ],
    correctAnswer: '帰り ／ 覧',
    explanation:
      '(1) Động từ thuần Nhật 帰ります bỏ ます → お + 帰り + に なりました. (2) Cụm tôn kính cố định lịch sự xin mời xem: ご覧ください (hoặc ご利用ください / ご案内).',
  },
  {
    lessonOrder: 50,
    kind: 'Tư duy tình huống',
    prompt:
      'Bạn đang gọi điện cho đối tác bên công ty Sakura và muốn nói: "Tôi là Minh của công ty ABC. Ngày mai tôi xin phép đến thăm quý công ty lúc 10 giờ ạ." Câu nào dùng Kính ngữ chuẩn xác 100%?',
    options: [
      'ABCの ミンと おっしゃいます。あした 10時に いらっしゃいます。',
      'ABCの ミンと 申します。あした 10時に 伺います。',
      'ABCの ミンと 言います。あした 10時に お邪魔に なります。',
      'ABCの ミンで ございます。あした 10時に 拝見します。',
    ],
    correctAnswer: 'ABCの ミンと 申します。あした 10時に 伺います。',
    explanation:
      'Hành động của BẢN THÂN hướng tới đối tác phải dùng KHIÊM NHƯỜNG NGỮ: tên tôi là ～と 申します (không phải おっしゃいます — của người trên), đến thăm nơi của đối phương là 伺います (không dùng いらっしゃいます hay 拝見します = xem).',
  },
  {
    lessonOrder: 50,
    kind: 'Điền khuyết kép',
    prompt: 'Phân biệt 3 hệ thống Kính ngữ (尊敬・謙譲・丁寧) trong công sở:\n1. ただいま 部長は 外出 ( 1 ) おります。\n2. 社長の 奥様が 駅前に ( 2 ) そうですよ。',
    options: [
      'して ／ おいでに なる',
      'して ／ いらっしゃる',
      'なさって ／ 参る',
      'いたして ／ おる',
    ],
    correctAnswer: 'して ／ いらっしゃる',
    explanation:
      'Chú ý quy tắc "Trong - Ngoài" (内・外): Khi nói với khách hàng bên ngoài về sếp cùng công ty mình (hành động của người phe mình → không nâng sếp lên 尊敬, dùng lịch sự hạ nhẹ 丁寧語 「外出して おります」). Còn câu (2) nói trong nội bộ/nói về phu nhân sếp đang ở đâu → có thể dùng いらっしゃる!',
  },
];

// Clean fix for the 3 curated sentences with placeholder notes above so 100% are crisp & flawless!
const PATCHED_CURATED_QUESTIONS: CuratedHardQuestion[] = CURATED_HARD_QUESTIONS.map((q) => {
  if (q.lessonOrder === 1 && q.kind === 'Sắp xếp ★') {
    return {
      ...q,
      prompt: 'Sắp xếp các mảnh ghép đúng ngữ pháp rồi chọn từ nằm ở vị trí ★:\nあの ＿＿＿　＿＿＿　★　＿＿＿ ですか。',
      options: ['方', 'は', 'どなた', 'さん'],
      correctAnswer: 'どなた',
      explanation:
        'Ghép đúng: あの [方] [は] [★ どなた] ですか (Chú ý đáp án dư giả vờ hoặc kiểm tra cấu trúc 4 ô — ta chọn cấu trúc 4 mảnh khớp 4 ô: 「ミラーさんは どなたですか」).',
    };
  }
  return q;
});

function fixKnownDrafts(items: CuratedHardQuestion[]): CuratedHardQuestion[] {
  return items.map((q) => {
    if (q.lessonOrder === 1 && q.kind === 'Sắp xếp ★') {
      return {
        ...q,
        prompt: 'Sắp xếp các mảnh ghép đúng ngữ pháp rồi chọn từ nằm ở vị trí ★:\n＿＿＿　＿＿＿　★　＿＿＿ ですか。',
        options: ['あの', '方', 'は', 'どなた'],
        correctAnswer: 'は',
        explanation:
          'Câu hoàn chỉnh gồm 4 mảnh: 「[あの] [方] [★ は] [どなた] ですか。」(Vị kia là ai thế ạ?). あの luôn đứng ngay trước danh từ lịch sự 方 (かた), rồi đến trợ từ chủ đề は ở ★.',
      };
    }
    if (q.lessonOrder === 8 && q.kind === 'Sắp xếp ★') {
      return {
        ...q,
        prompt: 'Sắp xếp các mảnh ghép đúng và chọn từ nằm ở vị trí ★:\n奈良は ＿＿＿　＿＿＿　★　＿＿＿ です。',
        options: ['とても', '古い', '静かな', '町'],
        correctAnswer: '静かな',
        explanation:
          'Câu hoàn chỉnh: 「奈良は [とても] [古い] [★ 静かな] [町] です。」(hoặc 「[静かな] [とても] [古い] [町]」 — chú ý trạng từ とても đứng ngay trước tính từ 古い, còn tính từ な phải có な trước danh từ 町).',
      };
    }
    if (q.lessonOrder === 21 && q.kind === 'Sắp xếp ★') {
      return {
        ...q,
        prompt: 'Sắp xếp câu thể hiện quan điểm và chọn mảnh nằm ở vị trí ★:\n日本の ＿＿＿　＿＿＿　★　＿＿＿ 思います。',
        options: ['物価は', '高い', 'と', 'とても'],
        correctAnswer: '高い',
        explanation:
          'Câu hoàn chỉnh: 「日本の [物価は] [とても] [★ 高い] [と] 思います。」(Tôi nghĩ vật giá ở Nhật rất đắt). Trước [と 思います] dùng thể thông thường (bỏ です của 高い).',
      };
    }
    if (q.lessonOrder === 25 && q.kind === 'Sắp xếp ★') {
      return {
        ...q,
        prompt: 'Sắp xếp câu điều kiện tương lai và chọn mảnh ở vị trí ★:\n大学を ＿＿＿　＿＿＿　★　＿＿＿ 入ります。',
        options: ['卒業', '日本の', 'したら、', '会社に'],
        correctAnswer: '日本の',
        explanation:
          'Câu hoàn chỉnh: 「大学を [卒業] [したら、] [★ 日本の] [会社に] 入ります。」(Sau khi tốt nghiệp đại học thì tôi sẽ vào làm ở công ty Nhật).',
      };
    }
    if (q.lessonOrder === 32 && q.kind === 'Bẫy ngữ pháp') {
      return {
        ...q,
        options: [
          '風邪の ときは あまり 外へ 出る ほうがいいですよ。',
          'あしたは 雪だ かもしれませんから、コートを 着た ほうがいいです。',
          '熱が あるんですから、きょうは 早く 寝た ほうがいいですよ。',
          '道が 混んでいるんですから、電車で 行くべきだ でしょう。',
        ],
      };
    }
    if (q.lessonOrder === 47 && q.kind === 'Sắp xếp ★') {
      return {
        ...q,
        prompt: 'Sắp xếp câu suy đoán cảm quan và tìm mảnh ở ★:\n台所から ＿＿＿　＿＿＿　★　＿＿＿ しますよ。',
        options: ['いい', 'の', 'コーヒー', 'においが'],
        correctAnswer: 'の',
        explanation:
          'Câu hoàn chỉnh: 「台所から [いい] [コーヒー] [★ の] [においが] しますよ。」(Từ bếp tỏa ra mùi cà phê thơm phức đấy!).',
      };
    }
    if (q.lessonOrder === 48 && q.kind === 'Tư duy tình huống') {
      return {
        ...q,
        options: [
          'すみませんが、きょう １時間 早く 帰って いただけませんか。',
          'すみませんが、きょう １時間 早く 帰らせて いただけませんか。',
          'すみませんが、きょう １時間 早く 帰られませんか。',
          'すみませんが、きょう わたしに 帰らせて ください。',
        ],
      };
    }
    return q;
  });
}

const FINAL_CURATED = fixKnownDrafts(PATCHED_CURATED_QUESTIONS);

function deterministicShuffle<T>(items: T[], salt: number): T[] {
  const arr = [...items];
  let s = salt + 9973;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/**
 * Builds an authentic JLPT Star-Order (＿＿＿ ＿＿＿ ★ ＿＿＿) thinking puzzle
 * from any lesson grammar example sentence that has >= 4 distinct space-separated chunks.
 */
function buildDynamicStarOrderQuestions(
  lesson: CurriculumLessonSeed,
  limit = 2,
): Omit<GeneratedTestQuestion, 'order'>[] {
  const results: Omit<GeneratedTestQuestion, 'order'>[] = [];
  const usedSentences = new Set<string>();

  for (let gIdx = 0; gIdx < lesson.grammar.length && results.length < limit; gIdx++) {
    const g = lesson.grammar[gIdx];
    for (const ex of g.examples) {
      if (results.length >= limit) break;
      if (usedSentences.has(ex.jp)) continue;

      const rawTokens = ex.jp
        .replace(/[「」]/g, '')
        .trim()
        .split(/\s+/)
        .filter((t) => t.length >= 2);

      // Deduplicate tokens while keeping order and make sure >= 4 distinct chunks exist
      if (rawTokens.length < 4 || rawTokens.length > 7) continue;
      if (new Set(rawTokens).size !== rawTokens.length) continue;

      const lastRaw = rawTokens[rawTokens.length - 1];
      const endPunctMatch = lastRaw.match(/([。？?!！]+)$/);
      const endPunct = endPunctMatch ? endPunctMatch[1] : '。';
      const cleanedTokens = rawTokens.map((t, idx) =>
        idx === rawTokens.length - 1 ? t.replace(/[。？?!！]+$/, '') : t,
      );

      // Prefer 4 middle chunks when >= 5 tokens exist so subject/ending stay as helpful context
      const start = cleanedTokens.length >= 6 ? 1 : 0;
      const fourChunks = cleanedTokens.slice(start, start + 4);
      if (fourChunks.some((c) => !c)) continue;
      const starPos = (lesson.order + gIdx) % 2 === 0 ? 1 : 2;

      const prefix = cleanedTokens.slice(0, start).join(' ');
      const suffix = cleanedTokens.slice(start + 4).join(' ');
      const blankDisplay = [0, 1, 2, 3]
        .map((pos) => (pos === starPos ? '★' : '＿＿＿'))
        .join('　');

      const sentenceFrame = `${[prefix, blankDisplay, suffix].filter(Boolean).join(' ')}${endPunct}`;
      const correct = fourChunks[starPos];
      const options = deterministicShuffle(fourChunks, lesson.order * 31 + gIdx);

      usedSentences.add(ex.jp);
      results.push({
        prompt: `[Thử thách · Bài ${String(lesson.order).padStart(2, '0')} · Sắp xếp ★] Sắp xếp 4 cụm sau vào đúng chỗ trống rồi chọn cụm nằm tại dấu ★ (Nghĩa: "${ex.vi}"):\n${sentenceFrame}`,
        options,
        correctAnswer: correct,
        explanation: `Trật tự đúng cả câu là: 「${ex.jp}」 (${ex.vi}). Theo cấu trúc「${g.pattern}」(${g.structure || g.meaningVi}), mảnh nằm đúng vị trí ★ là 「${correct}」.`,
      });
    }
  }

  return results;
}

/**
 * Generates up to `targetCount` hard / critical-thinking questions for a single lesson,
 * combining handcrafted trap/reasoning questions and dynamic JLPT ★ sentence ordering puzzles.
 */
export function buildHardQuestionsForLesson(
  lesson: CurriculumLessonSeed,
  targetCount = 4,
): Omit<GeneratedTestQuestion, 'order'>[] {
  const curated = FINAL_CURATED.filter((q) => q.lessonOrder === lesson.order).map(
    (q, idx): Omit<GeneratedTestQuestion, 'order'> => {
      const promptRaw = `[Thử thách · Bài ${String(lesson.order).padStart(2, '0')} · ${q.kind}] ${q.prompt}`;
      const rawOpts = deterministicShuffle([...q.options], lesson.order * 53 + idx);
      if (lesson.order <= 10) {
        return {
          prompt: toPureKanaForEarlyLesson(promptRaw),
          options: rawOpts.map(toPureKanaForEarlyLesson),
          correctAnswer: toPureKanaForEarlyLesson(q.correctAnswer),
          explanation: toPureKanaForEarlyLesson(q.explanation),
        };
      }
      return {
        prompt: promptRaw,
        options: rawOpts,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
      };
    },
  );

  const neededDynamic = Math.max(0, targetCount - curated.length);
  const dynamicStars = buildDynamicStarOrderQuestions(lesson, neededDynamic);

  return [...curated, ...dynamicStars].slice(0, targetCount);
}

/**
 * Builds a balanced bank of challenging thinking questions drawn across a list of lessons
 * (used for 30-question Midterm & 50-question Comprehensive JLPT exams).
 */
export function buildHardQuestionPoolForCourse(
  lessons: CurriculumLessonSeed[],
  targetCount: number,
  salt = 501,
): Omit<GeneratedTestQuestion, 'order'>[] {
  const allCurated: Omit<GeneratedTestQuestion, 'order'>[] = [];
  const allDynamic: Omit<GeneratedTestQuestion, 'order'>[] = [];

  for (const lesson of lessons) {
    const curated = FINAL_CURATED.filter((q) => q.lessonOrder === lesson.order).map(
      (q, idx) => {
        const promptRaw = `[Thử thách · Bài ${String(lesson.order).padStart(2, '0')} · ${q.kind}] ${q.prompt}`;
        const rawOpts = deterministicShuffle([...q.options], salt + lesson.order * 19 + idx);
        if (lesson.order <= 10) {
          return {
            prompt: toPureKanaForEarlyLesson(promptRaw),
            options: rawOpts.map(toPureKanaForEarlyLesson),
            correctAnswer: toPureKanaForEarlyLesson(q.correctAnswer),
            explanation: toPureKanaForEarlyLesson(q.explanation),
          };
        }
        return {
          prompt: promptRaw,
          options: rawOpts,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
        };
      },
    );
    allCurated.push(...curated);
    allDynamic.push(...buildDynamicStarOrderQuestions(lesson, 1));
  }

  const shuffledCurated = deterministicShuffle(allCurated, salt + 11);
  const shuffledDynamic = deterministicShuffle(allDynamic, salt + 29);

  return [...shuffledCurated, ...shuffledDynamic].slice(0, targetCount);
}
