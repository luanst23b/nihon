import { JlptLevel, TestType } from '@prisma/client';

export interface JlptQuestionSeedItem {
  prompt: string;
  promptFurigana: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanation: string;
}

export interface JlptTestSeedItem {
  title: string;
  description: string;
  level: JlptLevel;
  type: TestType;
  timeLimit: number;
  isPro: boolean;
  questions: JlptQuestionSeedItem[];
}

export const JLPT_N4_N3_EXTRA_TESTS: JlptTestSeedItem[] = [
  // =========================================================================
  // 1. ĐỀ THI THỬ CHUẨN JLPT N4 - BỘ 01 (Từ vựng, Kanji, Ngữ pháp, Đọc hiểu)
  // =========================================================================
  {
    title: 'Đề thi thử chuẩn JLPT N4 — Bộ 01 (Đời sống & Công việc)',
    description:
      '24 câu hỏi phân bổ đủ 4 phần chuẩn kỳ thi JLPT N4: Từ vựng, Kanji, Ngữ pháp và Đọc hiểu thực tế kèm giải thích tiếng Việt chi tiết.',
    level: JlptLevel.N4,
    type: TestType.MOCK_JLPT,
    timeLimit: 2400,
    isPro: true,
    questions: [
      // --- Phần 1: Từ vựng (6 câu) ---
      {
        prompt:
          '[Từ vựng · JLPT N4] 電車が おくれたので、アルバイトに（　）か しんぱいです。',
        promptFurigana:
          'でんしゃが おくれたので、アルバイトに（　）か しんぱいです。',
        options: ['まにあう', 'てつだう', 'かたづける', 'しらべる'],
        correctAnswer: 'まにあう',
        explanation:
          '「間に合う (まにあう)」 nghĩa là "kịp giờ". Câu có nghĩa: "Vì tàu bị trễ nên tôi lo không biết có kịp giờ làm thêm không."',
      },
      {
        prompt:
          '[Từ vựng · JLPT N4] らいしゅうの テストのために、きょうから まいにち（　）します。',
        promptFurigana:
          'らいしゅうの テストのために、きょうから まいにち（　）します。',
        options: ['ふくしゅう', 'しょうかい', 'あんない', 'うんてん'],
        correctAnswer: 'ふくしゅう',
        explanation:
          '「復習 (ふくしゅう)」 là "ôn tập". Các đáp án khác: 紹介 (giới thiệu), 案内 (hướng dẫn đường), 運転 (lái xe).',
      },
      {
        prompt:
          '[Từ vựng · JLPT N4] へやが きたないので、ともだちが くる まえに（　）しました。',
        promptFurigana:
          'へやが きたないので、ともだちが くる まえに（　）しました。',
        options: ['そうじ', 'せんたく', 'りょうり', 'かいもの'],
        correctAnswer: 'そうじ',
        explanation:
          '「掃除 (そうじ) する」 là "dọn dẹp". Vì phòng bẩn nên trước khi bạn đến phải dọn dẹp phòng.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N4] にほんの せいかつには もう（　）か。― はい、とても たのしいです。',
        promptFurigana:
          'にほんの せいかつには もう（　）か。― はい、とても たのしいです。',
        options: ['なれました', 'わかれました', 'きまりました', 'つかれました'],
        correctAnswer: 'なれました',
        explanation:
          '「慣れる (なれる)」 đi với trợ từ に nghĩa là "quen với...". Câu hỏi: "Bạn đã quen với cuộc sống ở Nhật chưa?"',
      },
      {
        prompt:
          '[Từ vựng · JLPT N4] この じしょは とても（　）なので、いつも かばんに いれています。',
        promptFurigana:
          'この じしょは とても（　）なので、いつも かばんに いれています。',
        options: ['べんり', 'あんぜん', 'きけん', 'ざんねん'],
        correctAnswer: 'べんり',
        explanation:
          '「便利 (べんり)」 nghĩa là "tiện lợi". Từ điển tiện lợi nên luôn bỏ vào cặp.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N4] にもつが おもいので、ともだちに（　）もらいました。',
        promptFurigana:
          'にもつが おもいので、ともだちに（　）もらいました。',
        options: ['てつだって', 'おぼえて', 'しらべて', 'わすれて'],
        correctAnswer: 'てつだって',
        explanation:
          '「手伝う (てつだう)」 là "giúp đỡ". Kết hợp 「手伝ってもらいました」 nghĩa là "được bạn giúp đỡ bê hành lý".',
      },
      // --- Phần 2: Kanji (6 câu) ---
      {
        prompt:
          '[Thử thách · Kanji N4] Cách đọc đúng của chữ Hán 「約束」 trong câu 「ともだちと 約束が あります」 là gì?',
        promptFurigana: 'ともだちと [約束] が あります。',
        options: ['やくそく', 'やそく', 'やすみ', 'やくぞく'],
        correctAnswer: 'やくそく',
        explanation:
          '「約束」 đọc là やくそく (Ước thúc), nghĩa là "cuộc hẹn / lời hứa".',
      },
      {
        prompt:
          '[Thử thách · Kanji N4] Cách đọc đúng của 「経験」 trong câu 「いい 経験に なりました」 là gì?',
        promptFurigana: 'いい [経験] に なりました。',
        options: ['けいけん', 'きけん', 'けんけい', 'けいかく'],
        correctAnswer: 'けいけん',
        explanation:
          '「経験」 đọc là けいけん (Kinh nghiệm). Cần phân biệt với 「危険 (きけん)」 và 「計画 (けいかく)」.',
      },
      {
        prompt:
          '[Thử thách · Kanji N4] Chọn chữ Hán đúng thay cho từ 「びょういん」 trong câu 「かぜを ひいたので、びょういんへ いきます」:',
        promptFurigana: 'かぜを ひいたので、[びょういん] へ いきます。',
        options: ['病院', '美容院', '大学院', '映画館'],
        correctAnswer: '病院',
        explanation:
          '「病院 (びょういん)」 là "bệnh viện". 美容院 (びよういん) là tiệm làm tóc, 大学院 là cao học, 映画館 là rạp chiếu phim.',
      },
      {
        prompt:
          '[Thử thách · Kanji N4] Cách đọc đúng của 「住所」 trong câu 「ここに 住所を かいて ください」 là gì?',
        promptFurigana: 'ここに [住所] を かいて ください。',
        options: ['じゅうしょ', 'じゅしょ', 'ちゅうしょ', 'しゅうしょ'],
        correctAnswer: 'じゅうしょ',
        explanation:
          '「住所」 đọc là じゅうしょ (Trú sở - âm trường âm じゅう), nghĩa là "địa chỉ".',
      },
      {
        prompt:
          '[Thử thách · Kanji N4] Chọn chữ Hán đúng cho từ 「くうこう」 (sân bay):',
        promptFurigana: 'ともだちを [くうこう] まで おくりに いきます。',
        options: ['空港', '港空', '高空', '航空'],
        correctAnswer: '空港',
        explanation:
          '「空港 (くうこう)」 là "sân bay" (Không cảng). Đừng nhầm với 「航空 (こうくう)」 là hàng không.',
      },
      {
        prompt:
          '[Thử thách · Kanji N4] Cách đọc đúng của 「急ぐ」 trong câu 「時間が ないので、急ぎましょう」 là gì?',
        promptFurigana: 'じかんが ないので、[急] ぎましょう。',
        options: ['いそ', 'はや', 'おそ', 'とど'],
        correctAnswer: 'いそ',
        explanation:
          '「急ぐ」 đọc là いそぐ, nghĩa là "vội vàng, khẩn trương". 「急ぎましょう」 = hãy nhanh chân lên.',
      },
      // --- Phần 3: Ngữ pháp (6 câu) ---
      {
        prompt:
          '[Ngữ pháp · JLPT N4] らいしゅう りょこうに いく まえに、ホテルを よやくして（　）。',
        promptFurigana:
          'らいしゅう りょこうに いく まえに、ホテルを よやくして（　）。',
        options: ['おきます', 'みます', 'しまいます', 'きます'],
        correctAnswer: 'おきます',
        explanation:
          'Mẫu 「Vておきます」 diễn tả làm sẵn việc gì đó để chuẩn bị trước (đặt sẵn phòng khách sạn trước khi đi du lịch).',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N4] この にほんごの ほん、むずかしそうですが、いちど よんで（　）。',
        promptFurigana:
          'この にほんごの ほん、むずかしそうですが、いちど よんで（　）。',
        options: ['みます', 'おきます', 'あります', 'しまいます'],
        correctAnswer: 'みます',
        explanation:
          'Mẫu 「Vてみます」 nghĩa là "thử làm gì đó" (tuy trông khó nhưng tôi sẽ đọc thử một lần).',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N4] あした テストが（　）、きょうは はやく ねます。',
        promptFurigana: 'あした テストが（　）、きょうは はやく ねます。',
        options: ['あるので', 'あるのに', 'あっても', 'ありながら'],
        correctAnswer: 'あるので',
        explanation:
          '「〜ので」 dùng nêu nguyên nhân khách quan lịch sự ("Vì ngày mai có bài kiểm tra nên hôm nay tôi ngủ sớm").',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N4] わたしは やまださんに にほんの おかしを（　）。',
        promptFurigana: 'わたしは やまださんに にほんの おかしを（　）。',
        options: ['もらいました', 'くれました', 'あげましたか', 'やりました'],
        correctAnswer: 'もらいました',
        explanation:
          'Chủ ngữ là 「わたしは」 (tôi nhận) và người tặng là 「やまださんに」 nên phải dùng động từ nhận 「もらいました」.',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N4] かぎを どこかに おとして（　）、へやに はいれません。',
        promptFurigana:
          'かぎを どこかに おとして（　）、へやに はいれません。',
        options: ['しまって', 'おいて', 'みて', 'あって'],
        correctAnswer: 'しまって',
        explanation:
          '「Vてしまう」 mang sắc thái lỡ làm điều đáng tiếc ("lỡ đánh rơi mất chìa khóa ở đâu đó rồi").',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N4] ぶちょう：「たなかさん、この しりょうを コピーして（　）。」',
        promptFurigana:
          'ぶちょう：「たなかさん、この しりょうを コピーして（　）。」',
        options: [
          'もらえませんか',
          'あげませんか',
          'くれませんかか',
          'さしあげますか',
        ],
        correctAnswer: 'もらえませんか',
        explanation:
          '「Vてもらえませんか」 là cách nhờ vả lịch sự "Anh/chị làm giúp tôi việc này được không?".',
      },
      // --- Phần 4: Đọc hiểu (6 câu, 3 đoạn ngắn thực tế) ---
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] Đọc đoạn tin nhắn sau và trả lời câu hỏi:\n「さとうさん、きょうの よる 7じから みんなで ばんごはんを たべます。あたらしい えきの まえの レストランです。わたしは 6じ45ふんに えきの みぎぐちで まっています。おくれる ときは でんわして くださいね。― ラン」\nCâu hỏi: Lan sẽ đợi ở đâu?',
        promptFurigana:
          'きょうの よる 7じから ばんごはんを たべます。6じ45ふんに えきの みぎぐちで まっています。',
        options: [
          'Ở cửa bên phải của nhà ga lúc 6h45',
          'Bên trong nhà hàng lúc 7h00',
          'Ở cửa bên trái của nhà ga cũ',
          'Ở trước công ty lúc 6h30',
        ],
        correctAnswer: 'Ở cửa bên phải của nhà ga lúc 6h45',
        explanation:
          'Trong tin nhắn viết rõ: 「わたしは 6じ45ふんに えきの みぎぐちで まっています」 (Mình sẽ đợi ở cửa bên phải nhà ga lúc 6h45).',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] (Đoạn tin nhắn của Lan ở câu trên) Nếu Sato bị đến muộn thì Sato cần làm gì?',
        promptFurigana: 'おくれる ときは でんわして くださいね。',
        options: [
          'Gọi điện thoại báo cho Lan',
          'Đi thẳng về nhà',
          'Đặt bàn khác ở nhà hàng',
          'Đợi đến 8 giờ ở cửa ga',
        ],
        correctAnswer: 'Gọi điện thoại báo cho Lan',
        explanation:
          'Câu cuối viết: 「おくれる ときは でんわして くださいね」 ("Khi nào bị muộn thì hãy gọi điện nhé").',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] Đọc bảng thông báo siêu thị:\n「おしらせ：らいしゅうの すいようびは みせの そうじの ため、やすみます。もくようびは いつものように あさ 9じから よる 10じまで あいています。また、きんようびは パンが ぜんぶ 20パーセント やすくなります。」\nCâu hỏi: Tại sao thứ Tư tuần sau siêu thị đóng cửa?',
        promptFurigana:
          'らいしゅうの すいようびは みせの そうじの ため、やすみます。',
        options: [
          'Vì dọn dẹp cửa hàng',
          'Vì ngày lễ quốc gia',
          'Vì nhân viên đi du lịch',
          'Vì sửa lại mái nhà',
        ],
        correctAnswer: 'Vì dọn dẹp cửa hàng',
        explanation:
          '「みせの そうじの ため、やすみます」 nghĩa là "Nghỉ vì dọn dẹp cửa hàng".',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] (Đoạn thông báo siêu thị ở câu trên) Ngày nào bánh mì được giảm giá 20%?',
        promptFurigana: 'きんようびは パンが ぜんぶ 20パーセント やすくなります。',
        options: ['Thứ Sáu', 'Thứ Tư', 'Thứ Năm', 'Chủ Nhật'],
        correctAnswer: 'Thứ Sáu',
        explanation:
          'Câu cuối ghi rõ: 「きんようびは パンが ぜんぶ 20パーセント やすくなります」 (Thứ Sáu tất cả bánh mì giảm 20%).',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] Đọc nhật ký ngắn:\n「わたしは きょねんの 4がつに にほんへ きました。はじめは にほんごが あまり わかりませんでしたが、まいにち コンビニで アルバイトを しながら べんきょうしました。さいきんは おきゃくさんの はなしが よく わかるように なって、まいにちが たのしいです。」\nCâu hỏi: Tác giả đã học tiếng Nhật bằng cách nào?',
        promptFurigana:
          'まいにち コンビニで アルバイトを しながら べんきょうしました。',
        options: [
          'Vừa làm thêm ở Konbini mỗi ngày vừa học',
          'Chỉ tự học qua sách ở nhà',
          'Thuê gia sư dạy riêng cuối tuần',
          'Học từ năm ngoái trước khi sang Nhật',
        ],
        correctAnswer: 'Vừa làm thêm ở Konbini mỗi ngày vừa học',
        explanation:
          '「アルバイトを しながら べんきょうしました」 dùng mẫu 「Vながら」 (vừa làm thêm ở Konbini vừa học).',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] (Đoạn nhật ký trên) Hiện tại tình hình tiếng Nhật của tác giả ra sao?',
        promptFurigana:
          'さいきんは おきゃくさんの はなしが よく わかるように なって、まいにちが たのしいです。',
        options: [
          'Đã hiểu rõ lời khách hàng nói hơn trước',
          'Vẫn hoàn toàn không hiểu gì',
          'Đã nghỉ làm ở Konbini',
          'Sắp quay về nước vào tháng 4',
        ],
        correctAnswer: 'Đã hiểu rõ lời khách hàng nói hơn trước',
        explanation:
          '「わかるように なって」 diễn tả sự thay đổi năng lực: "Gần đây đã trở nên hiểu rõ lời khách nói".',
      },
    ],
  },

  // =========================================================================
  // 2. ĐỀ THI THỬ CHUẨN JLPT N4 - BỘ 02 (Giao tiếp & Du lịch · Miễn phí)
  // =========================================================================
  {
    title: 'Đề thi thử chuẩn JLPT N4 — Bộ 02 (Giao tiếp & Du lịch · Miễn phí)',
    description:
      'Đề luyện thi N4 miễn phí trọn vẹn 4 kỹ năng đọc-chữ: Từ vựng, Kanji, Ngữ pháp và Đọc hiểu thực chiến.',
    level: JlptLevel.N4,
    type: TestType.MOCK_JLPT,
    timeLimit: 2400,
    isPro: false,
    questions: [
      {
        prompt:
          '[Từ vựng · JLPT N4] へやが あついので、まどを（　）も いいですか。',
        promptFurigana: 'へやが あついので、まどを（　）も いいですか。',
        options: ['あけて', 'しめて', 'つけて', 'けして'],
        correctAnswer: 'あけて',
        explanation:
          '「開ける (あける)」 là mở cửa sổ. 「閉める (しめる)」 là đóng; phòng nóng thì mở cửa sổ.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N4] ひこうきの じかんまで まだ じかんが ありますから、ここで ちょっと（　）。',
        promptFurigana:
          'ひこうきの じかんまで まだ じかんが ありますから、ここで ちょっと（　）。',
        options: ['やすみましょう', 'いそぎましょう', 'こまりましょう', 'おわりましょう'],
        correctAnswer: 'やすみましょう',
        explanation:
          '「休む (やすむ)」 là nghỉ ngơi. Còn nhiều thời gian nên hãy nghỉ một chút ở đây.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N4] この まちの ちずを もって いないので、えきで（　）つもりです。',
        promptFurigana:
          'この まちの ちずを もって いないので、えきで（　）つもりです。',
        options: ['もらう', 'あげる', 'かす', 'おしえる'],
        correctAnswer: 'もらう',
        explanation:
          '「もらう」 là nhận (bản đồ miễn phí ở nhà ga). Kết hợp với 「つもりです」 = dự định xin/nhận ở ga.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N4] きょうは とても さむいので、あたたかい（　）を きて ください。',
        promptFurigana:
          'きょうは とても さむいので、あたたかい（　）を きて ください。',
        options: ['コート', 'くつ', 'ぼうし', 'めがね'],
        correctAnswer: 'コート',
        explanation:
          'Động từ mặc áo khoác/quần áo là 「着る (きる)」 -> đi với 「コート」 (áo khoác). Giày đi với はく, mũ đi với かぶる, kính đi với かける.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N4] わたしの しゅみは りょこうで、にほんの いろいろな ところを（　）たいです。',
        promptFurigana:
          'わたしの しゅみは りょこうで、にほんの いろいろな ところを（　）たいです。',
        options: ['けんぶつし', 'うんどうし', 'けっこんし', 'せつめいし'],
        correctAnswer: 'けんぶつし',
        explanation:
          '「見物 (けんぶつ) する」 là tham quan ngắm cảnh các nơi.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N4] まどが（　）いますから、そとの けしきが よく みえます。',
        promptFurigana:
          'まどが（　）いますから、そとの けしきが よく みえます。',
        options: ['あいて', 'あけて', 'しめて', 'おきて'],
        correctAnswer: 'あいて',
        explanation:
          'Tự động từ 「開く (あく)」 đi với 「が + ています」 chỉ trạng thái cửa đang mở sẵn.',
      },
      // Kanji (6)
      {
        prompt:
          '[Thử thách · Kanji N4] Cách đọc đúng của 「季節」 trong câu 「にほんには 4つの 季節が あります」 là gì?',
        promptFurigana: 'にほんには よっつの [季節] が あります。',
        options: ['きせつ', 'きけつ', 'しせつ', 'ぎせつ'],
        correctAnswer: 'きせつ',
        explanation: '「季節」 đọc là きせつ (Quý tiết), nghĩa là "mùa".',
      },
      {
        prompt:
          '[Thử thách · Kanji N4] Cách đọc đúng của 「親切」 trong câu 「えきいんは とても 親切でした」 là gì?',
        promptFurigana: 'えきいんは とても [親切] でした。',
        options: ['しんせつ', 'しんき', 'ほんせつ', 'しんせき'],
        correctAnswer: 'しんせつ',
        explanation:
          '「親切」 đọc là しんせつ (Thân thiết), nghĩa là "tốt bụng, tận tình".',
      },
      {
        prompt:
          '[Thử thách · Kanji N4] Chọn chữ Hán đúng cho 「おみやげ」 (quà lưu niệm):',
        promptFurigana: 'きょうとで ともだちに [おみやげ] を かいました。',
        options: ['お土産', 'お物産', 'お名産', 'お荷物'],
        correctAnswer: 'お土産',
        explanation: '「お土産 (おみやげ)」 là đọc đặc biệt (jukujikun) của quà lưu niệm/đặc sản mang tặng.',
      },
      {
        prompt:
          '[Thử thách · Kanji N4] Cách đọc đúng của 「台風」 trong câu 「あした 台風が くるそうです」 là gì?',
        promptFurigana: 'あした [台風] が くるそうです。',
        options: ['たいふう', 'だいふう', 'たいかぜ', 'だいかぜ'],
        correctAnswer: 'たいふう',
        explanation: '「台風」 đọc là たいふう (Đài phong), nghĩa là "cơn bão".',
      },
      {
        prompt:
          '[Thử thách · Kanji N4] Chọn chữ Hán đúng cho 「あんない」 (hướng dẫn) trong 「まちを あんないします」:',
        promptFurigana: 'まちを [あんない] します。',
        options: ['案内', '安内', '安全', '安心'],
        correctAnswer: '案内',
        explanation:
          '「案内 (あんない)」 nghĩa là hướng dẫn/dẫn đường. 安全 là an toàn, 安心 là yên tâm.',
      },
      {
        prompt:
          '[Thử thách · Kanji N4] Cách đọc đúng của 「運ぶ」 trong 「つくえを となりの へやへ 運びます」 là gì?',
        promptFurigana: 'つくえを となりの へやへ [運] びます。',
        options: ['はこ', 'うん', 'とど', 'おく'],
        correctAnswer: 'はこ',
        explanation: '「運ぶ (はこぶ)」 là động từ "vận chuyển, khuân vác".',
      },
      // Grammar (6)
      {
        prompt:
          '[Ngữ pháp · JLPT N4] てんきよほうに よると、あしたは ゆきが（　）そうです。',
        promptFurigana:
          'てんきよほうに よると、あしたは ゆきが（　）そうです。',
        options: ['ふる', 'ふり', 'ふった', 'ふって'],
        correctAnswer: 'ふる',
        explanation:
          '「〜によると、〜V(thể thông thường) + そうです」 nghĩa là "Nghe nói rằng..." (truyền đạt lại nguồn tin từ dự báo thời tiết).',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N4] にほんごが じょうずに なる（　）、まいにち れんしゅうして います。',
        promptFurigana:
          'にほんごが じょうずに なる（　）、まいにち れんしゅうして います。',
        options: ['ように', 'ために', 'そうに', 'ままに'],
        correctAnswer: 'ように',
        explanation:
          'Trước là động từ chỉ khả năng/trạng thái tự nhiên (じょうずになる - trở nên giỏi) nên mục đích phải dùng 「ように」 chứ không dùng 「ために」.',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N4] もし 100まんえん（　）、せかいりょこうが したいです。',
        promptFurigana:
          'もし 100まんえん（　）、せかいりょこうが したいです。',
        options: ['あったら', 'あると', 'ありながら', 'あるのに'],
        correctAnswer: 'あったら',
        explanation:
          '「もし〜たら」 diễn đạt giả định nếu có chuyện gì đó xảy ra.',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N4] こどもの とき、よく おかあさんに しから（　）。',
        promptFurigana: 'こどもの とき、よく おかあさんに しから（　）。',
        options: ['れました', 'させました', 'あげました', 'てみました'],
        correctAnswer: 'れました',
        explanation:
          'Câu bị động: 「お母さんに 叱られました (しかられました)」 = "bị mẹ mắng".',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N4] あしたの あさ、7じに おき（　）なりません。',
        promptFurigana: 'あしたの あさ、7じに おき（　）なりません。',
        options: ['なければ', 'なくては', 'ないでは', 'ないと'],
        correctAnswer: 'なければ',
        explanation:
          'Mẫu bắt buộc đầy đủ: 「〜なければなりません」 ("Phải dậy lúc 7 giờ sáng mai").',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N4] この けいたいは かるい（　）、カメラも きれいです。',
        promptFurigana: 'この けいたいは かるい（　）、カメラも きれいです。',
        options: ['し', 'て', 'から', 'のに'],
        correctAnswer: 'し',
        explanation:
          'Mẫu liệt kê nhiều ưu điểm song song: 「〜し、〜も〜」 ("Chiếc điện thoại này vừa nhẹ, mà camera cũng đẹp nữa").',
      },
      // Reading (6)
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] Đọc hướng dẫn phòng trọ:\n「この アパートでは、よる 10じから あさ 6じまで おおきい こえや テレビの おとに きを つけて ください。せんたくきも よる 9じすぎは つかわないで ください。ごみを だす ときは、かならず ふくろの くちを しめて ください。」\nCâu hỏi: Không được dùng máy giặt sau mấy giờ tối?',
        promptFurigana:
          'せんたくきも よる 9じすぎは つかわないで ください。',
        options: ['Sau 9 giờ tối', 'Sau 10 giờ tối', 'Sau 6 giờ tối', 'Sau 8 giờ tối'],
        correctAnswer: 'Sau 9 giờ tối',
        explanation:
          '「せんたくきも よる 9じすぎは つかわないで ください」 nghĩa là "Máy giặt cũng xin đừng dùng sau 9 giờ tối".',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] (Đoạn quy định phòng trọ trên) Khi mang rác đi vứt cần chú ý điều gì?',
        promptFurigana: 'ごみを だす ときは、かならず ふくろの くちを しめて ください。',
        options: [
          'Nhất định phải buộc chặt miệng túi rác',
          'Để mở miệng túi rác cho dễ phân loại',
          'Chỉ vứt vào ban đêm',
          'Rửa sạch túi rồi mới bỏ vào hộp',
        ],
        correctAnswer: 'Nhất định phải buộc chặt miệng túi rác',
        explanation:
          '「かならず ふくろの くちを しめて ください」 nghĩa là "Nhất định phải buộc/đóng chặt miệng túi".',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] Đọc email của hướng dẫn viên:\n「たなか様、きょうとツアーの ごよやく ありがとうございます。あさ 8じ30ぷんに きょうとえきの みなみぐちに あつまって ください。おてらを たくさん あるきますので、あるきやすい くつで きて ください。ひるごはんは ツアーの おかねに はいって います。」\nCâu hỏi: Khách tham gia tour nên đi loại giày nào?',
        promptFurigana: 'おてらを たくさん あるきますので、あるきやすい くつで きて ください。',
        options: [
          'Giày dễ đi bộ thoải mái',
          'Giày cao gót trang trọng',
          'Dép đi trong nhà',
          'Giày mới mua màu trắng',
        ],
        correctAnswer: 'Giày dễ đi bộ thoải mái',
        explanation:
          '「あるきやすい くつ」 nghĩa là "đôi giày dễ đi bộ" vì sẽ đi bộ thăm nhiều chùa.',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] (Email tour Kyoto trên) Tiền bữa trưa trong tour thì sao?',
        promptFurigana: 'ひるごはんは ツアーの おかねに はいって います。',
        options: [
          'Đã bao gồm trong tiền tour',
          'Khách phải tự trả thêm tại quán',
          'Tour không có bữa trưa',
          'Phải mang cơm hộp từ nhà đi',
        ],
        correctAnswer: 'Đã bao gồm trong tiền tour',
        explanation:
          '「ツアーの おかねに はいって います」 nghĩa là "đã nằm trong chi phí tour rồi".',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] Đọc mẩu chuyện nhỏ:\n「きのう、えきの まえで がいこくじんの りょこうしゃに みちを きかれました。わたしは えいごが すこししか はなせないので、スマホの ちずを みせながら せつめいしました。さいごに 『サンキュー』と いわれて、とても うれしかったです。」\nCâu hỏi: Tác giả đã chỉ đường cho khách nước ngoài bằng cách nào?',
        promptFurigana:
          'スマホの ちずを みせながら せつめいしました。',
        options: [
          'Vừa cho xem bản đồ trên điện thoại vừa giải thích',
          'Nói một tràng tiếng Anh rất dài',
          'Dắt tay đi tận nơi mất 1 tiếng',
          'Gọi nhân viên nhà ga ra giúp',
        ],
        correctAnswer: 'Vừa cho xem bản đồ trên điện thoại vừa giải thích',
        explanation:
          '「スマホの ちずを みせながら せつめいしました」 = "Vừa đưa bản đồ trên smartphone cho xem vừa giải thích".',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N4] (Mẩu chuyện trên) Cảm xúc của tác giả sau khi giúp xong là gì?',
        promptFurigana:
          'さいごに 『サンキュー』と いわれて、とても うれしかったです。',
        options: [
          'Rất vui vì được người ta cảm ơn',
          'Thấy xấu hổ vì nói sai ngữ pháp',
          'Mệt mỏi vì đi bộ quá nhiều',
          'Lo lắng vì bị muộn tàu',
        ],
        correctAnswer: 'Rất vui vì được người ta cảm ơn',
        explanation:
          '「とても うれしかったです」 = "Tôi đã rất vui".',
      },
    ],
  },

  // =========================================================================
  // 3. ĐỀ THI THỬ CHUẨN JLPT N3 - BỘ 01 (Xã hội & Công sở Nhật)
  // =========================================================================
  {
    title: 'Đề thi thử chuẩn JLPT N3 — Bộ 01 (Xã hội & Công sở Nhật)',
    description:
      '24 câu hỏi chuẩn cấu trúc JLPT N3 thực tế (Từ vựng, Kanji, Ngữ pháp, Đọc hiểu) có Furigana và giải thích chi tiết tiếng Việt.',
    level: JlptLevel.N3,
    type: TestType.MOCK_JLPT,
    timeLimit: 2700,
    isPro: true,
    questions: [
      // Từ vựng (6)
      {
        prompt:
          '[Từ vựng · JLPT N3] 会議の 前に、必要な 資料を（　）おきました。',
        promptFurigana:
          'かいぎの まえに、ひつような しりょうを（　）おきました。',
        options: ['そろえて', 'むすんで', 'あわてて', 'ながめて'],
        correctAnswer: 'そろえて',
        explanation:
          '「揃える (そろえる)」 nghĩa là chuẩn bị đầy đủ, sắp xếp đủ bộ tài liệu cần thiết.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N3] 仕事の ストレスを（　）するために、週末は 山へ 行きます。',
        promptFurigana:
          'しごとの ストレスを（　）するために、しゅうまつは やまへ いきます。',
        options: ['かいしょう', 'きゅうけい', 'きょうりょく', 'しょうめい'],
        correctAnswer: 'かいしょう',
        explanation:
          '「ストレスを解消する (かいしょうする)」 là cụm cố định nghĩa là "giải tỏa căng thẳng".',
      },
      {
        prompt:
          '[Từ vựng · JLPT N3] 彼女の 説明は とても（　）なので、だれでも すぐ 理解できます。',
        promptFurigana:
          'かのじょの せつめいは とても（　）なので、だれでも すぐ りかいできます。',
        options: ['ぐたいてき', 'ふあんてい', 'ざんこく', 'あいまい'],
        correctAnswer: 'ぐたいてき',
        explanation:
          '「具体的 (ぐたいてき)」 nghĩa là "cụ thể, rõ ràng". Ngược với 「あいまい」 (mơ hồ).',
      },
      {
        prompt:
          '[Từ vựng · JLPT N3] 電車が 止まって しまった ため、やむを得ず タクシーを（　）。',
        promptFurigana:
          'でんしゃが とまって しまった ため、やむをえず タクシーを（　）。',
        options: ['りようした', 'せいりした', 'ゆずった', 'ことわった'],
        correctAnswer: 'りようした',
        explanation:
          '「利用する (りようする)」 = sử dụng. Bất đắc dĩ phải sử dụng taxi vì tàu dừng.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N3] この 計画には まだ 問題点が（　）いるので、見直しが 必要だ。',
        promptFurigana:
          'この けいかくには まだ もんだいてんが（　）いるので、みなおしが ひつようだ。',
        options: ['のこって', 'きえて', 'はずれて', 'とどいて'],
        correctAnswer: 'のこって',
        explanation:
          '「残る (のこる)」 là "còn sót lại". Trong kế hoạch vẫn còn tồn đọng điểm bất cập nên cần xem xét lại.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N3] お客様からの 質問に（　）答えられるように 準備しています。',
        promptFurigana:
          'おきゃくさまからの しつもんに（　）こたえられるように じゅんびしています。',
        options: ['ていねいに', 'むりに', 'かってに', 'めったに'],
        correctAnswer: 'ていねいに',
        explanation:
          '「丁寧に (ていねいに)」 = một cách lịch sự, cẩn thận. Các từ còn lại không hợp ngữ cảnh phục vụ khách.',
      },
      // Kanji (6)
      {
        prompt:
          '[Thử thách · Kanji N3] Cách đọc đúng của 「確認」 trong 「メールの 内容を 確認する」 là gì?',
        promptFurigana: 'メールの ないようを [確認] する。',
        options: ['かくにん', 'かくしん', 'かつにん', 'こうにん'],
        correctAnswer: 'かくにん',
        explanation: '「確認」 đọc là かくにん (Xác nhận), nghĩa là "kiểm tra xác nhận".',
      },
      {
        prompt:
          '[Thử thách · Kanji N3] Cách đọc đúng của 「影響」 trong 「台風の 影響で 電車が 遅れた」 là gì?',
        promptFurigana: 'たいふうの [影響] で でんしゃが おくれた。',
        options: ['えいきょう', 'えいこう', 'けいきょう', 'ようきょう'],
        correctAnswer: 'えいきょう',
        explanation: '「影響」 đọc là えいきょう (Ảnh hưởng).',
      },
      {
        prompt:
          '[Thử thách · Kanji N3] Chọn chữ Hán đúng cho 「けっせき」 (vắng mặt) trong 「かぜで じゅぎょうを けっせきした」:',
        promptFurigana: 'かぜで じゅぎょうを [けっせき] した。',
        options: ['欠席', '出席', '決定', '結果'],
        correctAnswer: '欠席',
        explanation: '「欠席 (けっせき)」 là vắng mặt; 「出席 (しゅっせき)」 là có mặt.',
      },
      {
        prompt:
          '[Thử thách · Kanji N3] Cách đọc đúng của 「断る」 trong 「友だちの さそいを 断った」 là gì?',
        promptFurigana: 'ともだちの さそいを [断] った。',
        options: ['ことわ', 'はな', 'と', 'まも'],
        correctAnswer: 'ことわ',
        explanation: '「断る」 đọc là ことわる, nghĩa là "từ chối".',
      },
      {
        prompt:
          '[Thử thách · Kanji N3] Chọn chữ Hán đúng cho 「ぎもん」 (nghi vấn/thắc mắc):',
        promptFurigana: 'せんせいの はなしに [ぎもん] を もつ。',
        options: ['疑問', '質問', '意見', '感想'],
        correctAnswer: '疑問',
        explanation: '「疑問 (ぎもん)」 là sự nghi ngờ, thắc mắc; đi với 持つ -> có thắc mắc.',
      },
      {
        prompt:
          '[Thử thách · Kanji N3] Cách đọc đúng của 「比較」 trong 「二つの 製品を 比較する」 là gì?',
        promptFurigana: 'ふたつの せいひんを [比較] する。',
        options: ['ひかく', 'ひきょう', 'びかく', 'ひこう'],
        correctAnswer: 'ひかく',
        explanation: '「比較」 đọc là ひかく (Tỉ giảo), nghĩa là "so sánh".',
      },
      // Ngữ pháp (6)
      {
        prompt:
          '[Ngữ pháp · JLPT N3] 健康の ために、エレベーターを 使わず 階段で 上がる（　）います。',
        promptFurigana:
          'けんこうの ために、エレベーターを つかわず かいだんで あがる（　）います。',
        options: [
          'ようにして',
          'ことになって',
          'ばかりにして',
          'わけになって',
        ],
        correctAnswer: 'ようにして',
        explanation:
          '「Vるようにしている」 diễn tả thói quen, sự cố gắng duy trì hằng ngày ("tôi đang cố duy trì việc đi thang bộ thay thang máy").',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N3] テストの 点が 悪かったからといって、あきらめる（　）。',
        promptFurigana:
          'テストの てんが わるかったからといって、あきらめる（　）。',
        options: [
          'わけではない',
          'はずだ',
          'にちがいない',
          'ことがある',
        ],
        correctAnswer: 'わけではない',
        explanation:
          '「〜わけではない」 nghĩa là "không hẳn là..., không có nghĩa là...". Điểm kém không có nghĩa là bỏ cuộc.',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N3] 日本語が 上達した（　）、毎日 ニュースが 分かるように なった。',
        promptFurigana:
          'にほんごが じょうたつした（　）、まいにち ニュースが わかるように なった。',
        options: ['おかげで', 'せいで', 'ばかりに', 'くせに'],
        correctAnswer: 'おかげで',
        explanation:
          'Kết quả tích cực (hiểu được tin tức) nên dùng 「〜おかげで」 (nhờ có...); 「せいで」 chỉ dùng cho kết quả xấu.',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N3] 子どもが 寝て（　）、今の うちに 晩ごはんの 準備を しよう。',
        promptFurigana:
          'こどもが ねて（　）、いまの うちに ばんごはんの じゅんびを しよう。',
        options: ['いるうちに', 'いるたびに', 'いるはずで', 'いるとたんに'],
        correctAnswer: 'いるうちに',
        explanation:
          '「〜うちに」 = tranh thủ lúc trạng thái đang diễn ra trước khi thay đổi (tranh thủ lúc con còn ngủ).',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N3] 忙しい 会社員に（　）、コンビニは なくては ならない 存在だ。',
        promptFurigana:
          'いそがしい かいしゃいんに（　）、コンビニは なくては ならない そんざいだ。',
        options: ['とって', 'ついて', 'よると', 'たいして'],
        correctAnswer: 'とって',
        explanation:
          '「Nにとって」 diễn tả đứng từ lập trường/góc nhìn của đối tượng N ("Đối với nhân viên công sở bận rộn...").',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N3] 電気を（　）まま、うっかり 寝て しまいました。',
        promptFurigana: 'でんきを（　）まま、うっかり ねて しまいました。',
        options: ['つけた', 'つける', 'つけて', 'つけない'],
        correctAnswer: 'つけた',
        explanation:
          'Mẫu 「Vた + まま」 chỉ giữ nguyên trạng thái đã làm ("vẫn để nguyên đèn sáng mà ngủ quên mất").',
      },
      // Đọc hiểu (6)
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] Đọc bài viết ngắn:\n「最近は、会社に 行かずに 家で 働く 『テレワーク』が 増えている。通勤時間が なくなる ため、家族と 過ごす 時間が 増えた という 声が 多い。一方で、仕事と 休みの 区別が つきにくく なったと 感じる 人も 少なくない。」\nCâu hỏi: Ưu điểm của làm việc từ xa (テレワーク) được nêu trong bài là gì?',
        promptFurigana:
          'つうきんじかんが なくなる ため、かぞくと すごす じかんが ふえた という こえが おおい。',
        options: [
          'Không mất thời gian đi làm nên có thêm thời gian cho gia đình',
          'Lương tháng tăng cao hơn gấp đôi',
          'Không cần họp với đồng nghiệp nữa',
          'Được nghỉ thêm thứ Sáu mỗi tuần',
        ],
        correctAnswer:
          'Không mất thời gian đi làm nên có thêm thời gian cho gia đình',
        explanation:
          'Câu thứ hai ghi rõ: Vì không mất thời gian đi lại (通勤時間) nên nhiều người tăng thời gian bên gia đình.',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] (Đoạn văn Telework trên) Khó khăn mà nhiều người cảm thấy là gì?',
        promptFurigana:
          'いっぽうで、しごとと やすみの くべつが つきにくく なったと かんじる ひとも すくなくない。',
        options: [
          'Khó phân biệt rạch ròi giữa giờ làm việc và giờ nghỉ ngơi',
          'Nhà quá nhỏ không có bàn làm việc',
          'Bị công ty cắt giảm bảo hiểm',
          'Phải mua máy tính riêng đắt tiền',
        ],
        correctAnswer:
          'Khó phân biệt rạch ròi giữa giờ làm việc và giờ nghỉ ngơi',
        explanation:
          '「仕事と休みの区別がつきにくくなった」 = khó phân biệt giữa lúc làm và lúc nghỉ; 「少なくない」 = không ít người cảm thấy thế.',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] Đọc thông báo công ty:\n「社員の皆様へ：来週 月曜日から 社内の セキュリティを 強化する ため、新しい IDカードを 配布します。今 使っている 古い カードは 今週 金曜日の 17時までに 総務部へ 返却して ください。なお、新しい カードを 忘れた 場合は 入館できませんので ご注意ください。」\nCâu hỏi: Nhân viên phải trả lại thẻ cũ trước khi nào?',
        promptFurigana:
          'ふるい カードは こんしゅう きんようびの 17じまでに そうむぶへ へんきゃくして ください。',
        options: [
          'Trước 17h thứ Sáu tuần này',
          'Sáng thứ Hai tuần sau',
          'Cuối tháng sau',
          'Không cần trả lại thẻ cũ',
        ],
        correctAnswer: 'Trước 17h thứ Sáu tuần này',
        explanation:
          'Thông báo ghi: 「今週金曜日の17時までに総務部へ返却してください」 (Trả lại phòng Tổng vụ trước 17h thứ Sáu tuần này).',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] (Thông báo công ty trên) Chuyện gì xảy ra nếu quên thẻ ID mới từ tuần sau?',
        promptFurigana:
          'あたらしい カードを わすれた ばあいは にゅうかんできません。',
        options: [
          'Không thể vào tòa nhà công ty',
          'Bị trừ 1 ngày lương',
          'Dùng thẻ cũ thay thế bình thường',
          'Được cấp thẻ giấy dùng vĩnh viễn',
        ],
        correctAnswer: 'Không thể vào tòa nhà công ty',
        explanation:
          '「入館できません (にゅうかんできません)」 nghĩa là "không thể vào tòa nhà".',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] Đọc suy nghĩ của tác giả:\n「外国語を 学ぶ とき、間違いを 恐れて 話さない 人が 多い。しかし、最初は 文法が 正しくなくても、とにかく 相手に 伝えようと する 姿勢が 大切だ。何度も 失敗する うちに、自然な 表現が 身に ついて いく。」\nCâu hỏi: Theo tác giả, điều quan trọng nhất khi bắt đầu học ngoại ngữ là gì?',
        promptFurigana:
          '最初は 文法が 正しくなくても、とにかく 相手に 伝えようと する 姿勢が 大切だ。',
        options: [
          'Thái độ cố gắng truyền đạt tới đối phương dù ngữ pháp chưa chuẩn',
          'Phải học thuộc hết từ điển trước khi nói chuyện',
          'Tuyệt đối không được nói sai ngữ pháp',
          'Chỉ nghe đài mà không cần giao tiếp',
        ],
        correctAnswer:
          'Thái độ cố gắng truyền đạt tới đối phương dù ngữ pháp chưa chuẩn',
        explanation:
          'Câu trọng tâm: 「最初は文法が正しくなくても、とにかく相手に伝えようとする姿勢が大切だ」.',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] (Đoạn văn học ngoại ngữ trên) Qua việc thử sai nhiều lần thì điều gì sẽ xảy ra?',
        promptFurigana:
          'なんども しっぱいする うちに、しぜんな ひょうげんが みについて いく。',
        options: [
          'Dần dần sẽ tiếp thu được cách diễn đạt tự nhiên',
          'Sẽ chán nản và bỏ học giữa chừng',
          'Sẽ quên mất tiếng mẹ đẻ',
          'Sẽ nói chậm đi đáng kể',
        ],
        correctAnswer: 'Dần dần sẽ tiếp thu được cách diễn đạt tự nhiên',
        explanation:
          '「自然な表現が身についていく」 nghĩa là "những cách diễn đạt tự nhiên sẽ dần thấm vào mình".',
      },
    ],
  },

  // =========================================================================
  // 4. ĐỀ THI THỬ CHUẨN JLPT N3 - BỘ 02 (Công nghệ & Đời sống · Miễn phí)
  // =========================================================================
  {
    title: 'Đề thi thử chuẩn JLPT N3 — Bộ 02 (Công nghệ & Đời sống · Miễn phí)',
    description:
      'Đề thi thử JLPT N3 miễn phí gồm 24 câu phân tầng Từ vựng, Kanji, Ngữ pháp và Đọc hiểu thực tế tại Nhật.',
    level: JlptLevel.N3,
    type: TestType.MOCK_JLPT,
    timeLimit: 2700,
    isPro: false,
    questions: [
      {
        prompt:
          '[Từ vựng · JLPT N3] ニュースに よると、来月から 電気代が（　）する そうだ。',
        promptFurigana:
          'ニュースに よると、らいげつから でんきだいが（　）する そうだ。',
        options: ['ねあがり', 'ねさげ', 'えんちょう', 'かんせい'],
        correctAnswer: 'ねあがり',
        explanation: '「値上がり (ねあがり)」 là tăng giá. 「値下げ」 là giảm giá.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N3] インターネットで 買えば、店まで 行く（　）が はぶける。',
        promptFurigana:
          'インターネットで かえば、みせまで いく（　）が はぶける。',
        options: ['てま', 'きかい', 'きぼう', 'つごう'],
        correctAnswer: 'てま',
        explanation:
          '「手間 (てま) を省く (はぶく)」 là thành ngữ nghĩa là "tiết kiệm công sức, đỡ mất công".',
      },
      {
        prompt:
          '[Từ vựng · JLPT N3] この 料理は 材料を 切って 煮る だけなので、とても（　）に 作れる。',
        promptFurigana:
          'この りょうりは ざいりょうを きって にる だけなので、とても（　）に つくれる。',
        options: ['てがる', 'ふくざつ', 'きびしい', 'ふしぎ'],
        correctAnswer: 'てがる',
        explanation: '「手軽 (てがる) に」 nghĩa là nhẹ nhàng, đơn giản, tiện tay dễ làm.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N3] 自分の 意見ばかり 言わず、人の 話にも（　）を 傾けるべきだ。',
        promptFurigana:
          'じぶんの いけんばかり いわず、ひとの はなしにも（　）を かたむけるべきだ。',
        options: ['みみ', 'め', 'て', 'こころ'],
        correctAnswer: 'みみ',
        explanation: '「耳 (みみ) を傾ける」 là quán dụng ngữ nghĩa là "lắng nghe chăm chú".',
      },
      {
        prompt:
          '[Từ vựng · JLPT N3] 契約書に サインする 前に、細かい ルールを（　）読んでおこう。',
        promptFurigana:
          'けいやくしょに サインする まえに、こまかい ルールを（　）よんでおこう。',
        options: ['しっかり', 'うっかり', 'さっぱり', 'びっくり'],
        correctAnswer: 'しっかり',
        explanation:
          '「しっかり」 = kỹ lưỡng, chắc chắn. 「うっかり」 là vô ý, 「さっぱり」 là sảng khoái / hoàn toàn không.',
      },
      {
        prompt:
          '[Từ vựng · JLPT N3] この ソフトを（　）すれば、作業時間が 半分に なります。',
        promptFurigana:
          'この ソフトを（　）すれば、さぎょうじかんが はんぶんに なります。',
        options: ['かつよう', 'はんたい', 'ちゅうし', 'ほぞん'],
        correctAnswer: 'かつよう',
        explanation: '「活用する (かつようする)」 nghĩa là vận dụng, tận dụng hiệu quả phần mềm.',
      },
      // Kanji (6)
      {
        prompt:
          '[Thử thách · Kanji N3] Cách đọc đúng của 「相談」 trong 「先生に 進路を 相談した」 là gì?',
        promptFurigana: 'せんせいに しんろを [相談] した。',
        options: ['そうだん', 'しょうだん', 'あいだん', 'そうたん'],
        correctAnswer: 'そうだん',
        explanation: '「相談」 đọc là そうだん (Tương đàm), nghĩa là "bàn bạc, trao đổi xin lời khuyên".',
      },
      {
        prompt:
          '[Thử thách · Kanji N3] Cách đọc đúng của 「習慣」 trong 「早起きの 習慣を つける」 là gì?',
        promptFurigana: 'はやおきの [習慣] を つける。',
        options: ['しゅうかん', 'しゅかん', 'じゅうかん', 'しゅうがん'],
        correctAnswer: 'しゅうかん',
        explanation: '「習慣」 đọc là しゅうかん (Tập quán), nghĩa là "thói quen".',
      },
      {
        prompt:
          '[Thử thách · Kanji N3] Chọn chữ Hán đúng cho 「せいり」 (sắp xếp gọn gàng):',
        promptFurigana: 'つくえの うえを [せいり] する。',
        options: ['整理', '修理', '管理', '理由'],
        correctAnswer: '整理',
        explanation:
          '「整理 (せいり)」 là sắp xếp ngăn nắp. 「修理」 là sửa chữa, 「管理」 là quản lý.',
      },
      {
        prompt:
          '[Thử thách · Kanji N3] Cách đọc đúng của 「表情」 trong 「明るい 表情で あいさつした」 là gì?',
        promptFurigana: 'あかるい [表情] で あいさつした。',
        options: ['ひょうじょう', 'おもてじょう', 'ひょうせい', 'びょうじょう'],
        correctAnswer: 'ひょうじょう',
        explanation: '「表情」 đọc là ひょうじょう (Biểu tình), nghĩa là "biểu cảm nét mặt".',
      },
      {
        prompt:
          '[Thử thách · Kanji N3] Chọn chữ Hán đúng cho 「けいさん」 (tính toán):',
        promptFurigana: 'でんたくで [けいさん] する。',
        options: ['計算', '計画', '予算', '算数'],
        correctAnswer: '計算',
        explanation: '「計算 (けいさん)」 nghĩa là phép tính / tính toán.',
      },
      {
        prompt:
          '[Thử thách · Kanji N3] Cách đọc đúng của 「届ける」 trong 「忘れ物を 駅員に 届けた」 là gì?',
        promptFurigana: 'わすれものを えきいんに [届] けた。',
        options: ['とど', 'み', 'か', 'あず'],
        correctAnswer: 'とど',
        explanation: '「届ける (とどける)」 nghĩa là giao nộp, gửi đến.',
      },
      // Ngữ pháp (6)
      {
        prompt:
          '[Ngữ pháp · JLPT N3] 駅前の ラーメン屋は いつも 混んでいるから、おいしいに（　）。',
        promptFurigana:
          'えきまえの ラーメンやは いつも こんでいるから、おいしいに（　）。',
        options: ['ちがいない', 'わけがない', 'かもしれない', 'はずがない'],
        correctAnswer: 'ちがいない',
        explanation:
          '「〜にちがいない」 diễn tả suy đoán chắc chắn ("chắc chắn là rất ngon").',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N3] 国によって、食事の マナーや 習慣は 大きく（　）。',
        promptFurigana:
          'くにによって、しょくじの マナーや しゅうかんは おおきく（　）。',
        options: ['ことなる', 'すむ', 'まにあう', 'はなす'],
        correctAnswer: 'ことなる',
        explanation:
          'Mẫu 「Nによって〜異なる」 ("Tùy vào từng quốc gia mà phép lịch sự và thói quen khác nhau rất nhiều").',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N3] 日本へ 留学する（　）、毎月 アルバイトで 貯金を しています。',
        promptFurigana:
          'にほんへ りゅうがくする（　）、まいつき アルバイトで ちょきんを しています。',
        options: ['ために', 'そうに', 'ばかりに', 'ように'],
        correctAnswer: 'ために',
        explanation:
          'Mục đích rõ ràng có chủ đích kiểm soát được (留学する - đi du học) + động từ ý chí (貯金) -> dùng 「ために」.',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N3] あの 映画は 面白いと 聞いたが、実際に 見て（　）あまり つまらなかった。',
        promptFurigana:
          'あの えいがは おもしろいと きいたが、じっさいに みて（　）あまり つまらなかった。',
        options: ['みたら', 'みれば', 'みるところ', 'みながら'],
        correctAnswer: 'みたら',
        explanation:
          '「〜てみたら」 mang sắc thái "làm thử rồi mới phát hiện ra một kết quả bất ngờ".',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N3] この アプリは 操作が 簡単な（　）、無料なので 人気が 高い。',
        promptFurigana:
          'この アプリは そうさが かんたんな（　）、むりょうなので にんきが たかい。',
        options: ['うえに', 'わりに', 'くせに', 'せいで'],
        correctAnswer: 'うえに',
        explanation:
          '「〜うえに」 nghĩa là "hơn nữa, không chỉ... mà còn..." (dùng cho tính từ な thêm な + うえに).',
      },
      {
        prompt:
          '[Ngữ pháp · JLPT N3] 母の 手料理を 食べる（　）、故郷の ことを 思い出す。',
        promptFurigana:
          'ははの てりょうりを たべる（　）、こきょうの ことを おもいだす。',
        options: ['たびに', 'うちに', 'あいだに', 'ままに'],
        correctAnswer: 'たびに',
        explanation:
          '「Vる + たびに」 = "Mỗi lần làm V thì lại..." (Mỗi lần ăn món mẹ nấu lại nhớ quê hương).',
      },
      // Đọc hiểu (6)
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] Đọc bài viết về thói quen đọc sách:\n「デジタル機器が 普及した 今でも、紙の 本を 好む 人は 多い。電子書籍は 持ち運びに 便利だが、紙の 本には ページを めくる 楽しさや、記憶に 残りやすい という 良さが あると 言われている。」\nCâu hỏi: Ưu điểm của sách điện tử (電子書籍) được nhắc tới trong đoạn là gì?',
        promptFurigana:
          'でんししょせきは もちはこびに べんりだが、かみの ほんには ページを めくる たのしさが ある。',
        options: [
          'Tiện lợi khi mang theo bên mình',
          'Dễ nhớ hơn sách giấy nhiều lần',
          'Có cảm giác lật trang thú vị',
          'Luôn miễn phí hoàn toàn',
        ],
        correctAnswer: 'Tiện lợi khi mang theo bên mình',
        explanation:
          'Đoạn văn viết: 「電子書籍は持ち運びに便利だが…」 ("Sách điện tử tiện lợi khi mang theo...").',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] (Đoạn văn sách giấy vs sách điện tử trên) Tại sao nhiều người vẫn thích sách giấy?',
        promptFurigana:
          'かみの ほんには ページを めくる たのしさや、きおくに のこりやすい という よさが ある。',
        options: [
          'Vui khi lật trang và dễ đọng lại trong trí nhớ',
          'Chữ to hơn gấp 5 lần',
          'Không bị ướt khi gặp nước',
          'Rẻ hơn sách điện tử rất nhiều',
        ],
        correctAnswer: 'Vui khi lật trang và dễ đọng lại trong trí nhớ',
        explanation:
          'Sách giấy có 「ページをめくる楽しさ」 (niềm vui lật trang) và 「記憶に残りやすい」 (dễ ghi nhớ hơn).',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] Đọc thông báo thư viện:\n「図書館 利用の ご案内：パソコンを 使いたい 方は、カウンターで 申請書を 記入して ください。お一人 1回 60分まで 利用できます。ただし、後ろに 待っている 人が いない 場合に 限り、30分の 延長が 可能です。」\nCâu hỏi: Muốn dùng máy tính ở thư viện cần làm thủ tục gì?',
        promptFurigana:
          'パソコンを つかいたい かたは、カウンターで しんせいしょを きにゅうして ください。',
        options: [
          'Điền đơn đăng ký ở quầy tiếp tân',
          'Đóng phí thuê theo giờ',
          'Đặt lịch trước 1 tuần qua điện thoại',
          'Không cần đăng ký, cứ ngồi vào dùng',
        ],
        correctAnswer: 'Điền đơn đăng ký ở quầy tiếp tân',
        explanation:
          '「カウンターで申請書を記入してください」 = Hãy điền phiếu đăng ký tại quầy.',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] (Thông báo thư viện trên) Trong điều kiện nào được gia hạn thêm 30 phút?',
        promptFurigana:
          'うしろに まっている ひとが いない ばあいに かぎり、30ぷんの えんちょうが かのうです。',
        options: [
          'Chỉ khi phía sau không có người đang chờ đợi',
          'Bất cứ lúc nào muốn dùng thêm',
          'Chỉ vào cuối tuần thứ Bảy và Chủ Nhật',
          'Khi phải nộp thẻ sinh viên',
        ],
        correctAnswer: 'Chỉ khi phía sau không có người đang chờ đợi',
        explanation:
          'Mẫu N3 「〜に限り」 (chỉ trong trường hợp...): chỉ được gia hạn 30 phút nếu không có người chờ.',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] Đọc bài ngắn về giấc ngủ:\n「睡眠時間が 足りないと、集中力が 落ちる だけでなく、免疫機能も 弱くなる ことが 分かっている。たとえ 忙しくても、寝る 1時間前には スマホを 見るのを やめて、脳を 休ませる ことが 重要だ。」\nCâu hỏi: Theo bài viết, thiếu ngủ gây ra hậu quả gì?',
        promptFurigana:
          'しゅうちゅうりょくが おちる だけでなく、めんえききのうも よわくなる。',
        options: [
          'Không chỉ giảm tập trung mà hệ miễn dịch cũng yếu đi',
          'Chỉ làm mắt hơi mỏi nhẹ vào buổi sáng',
          'Làm tăng cảm giác thèm ăn đồ ngọt',
          'Không ảnh hưởng gì nếu uống cà phê',
        ],
        correctAnswer: 'Không chỉ giảm tập trung mà hệ miễn dịch cũng yếu đi',
        explanation:
          'Mẫu 「〜だけでなく、〜も〜」 nhấn mạnh cả 2 tác hại: giảm khả năng tập trung và suy yếu miễn dịch.',
      },
      {
        prompt:
          '[Thử thách · Đọc hiểu N3] (Đoạn văn giấc ngủ trên) Tác giả khuyên nên làm gì trước khi ngủ 1 tiếng?',
        promptFurigana:
          'ねる 1じかんまえには スマホを みるのを やめて、のうを やすませる ことが じゅうようだ。',
        options: [
          'Ngừng xem điện thoại để não bộ được nghỉ ngơi',
          'Đọc tin tức công việc ngày hôm sau',
          'Uống thật nhiều nước lạnh',
          'Tập thể dục cường độ cao',
        ],
        correctAnswer: 'Ngừng xem điện thoại để não bộ được nghỉ ngơi',
        explanation:
          '「スマホを見るのをやめて、脳を休ませることが重要だ」 = Nên dừng xem smartphone 1 tiếng trước khi ngủ.',
      },
    ],
  },

  // =========================================================================
  // 5. ĐỀ CHUYÊN SÂU TỪ VỰNG & NGỮ PHÁP N4 (Đời sống & Arubaito · 20 câu)
  // =========================================================================
  {
    title:
      'Đề chuyên sâu Từ vựng & Ngữ pháp JLPT N4 — Đời sống & Làm thêm (20 câu)',
    description:
      '20 câu hỏi rèn phản xạ từ vựng sinh hoạt tại Nhật, tự động từ / tha động từ và mẫu câu N4 hay thi nhất kèm Furigana.',
    level: JlptLevel.N4,
    type: TestType.VOCAB,
    timeLimit: 1200,
    isPro: false,
    questions: [
      {
        prompt:
          '[Từ vựng · Chuyên sâu N4] アルバイトの シフトを 来週の 土曜日に（　）もらいました。',
        promptFurigana:
          'アルバイトの シフトを らいしゅうの どようびに（　）もらいました。',
        options: ['かえて', 'かわって', 'とめて', 'おぼえて'],
        correctAnswer: 'かえて',
        explanation:
          'Tha động từ 「変える (かえる)」 đi với trợ từ を ("đổi lịch ca sang thứ Bảy"). 「代わる (かわる)」 đi với が/に.',
      },
      {
        prompt:
          '[Từ vựng · Chuyên sâu N4] ゴミ出しの ルールが よく 分からないので、大家さんに（　）みます。',
        promptFurigana:
          'ゴミだしの ルールが よく わからないので、おおやさんに（　）みます。',
        options: ['きいて', 'いって', 'かして', 'かりて'],
        correctAnswer: 'きいて',
        explanation:
          '「大家 (おおや) さんに聞く」 = hỏi chủ nhà. 「Vてみます」 = hỏi thử xem sao.',
      },
      {
        prompt:
          '[Từ vựng · Chuyên sâu N4] テーブルの 上に ジュースが（　）ありますから、どうぞ 飲んで ください。',
        promptFurigana:
          'テーブルの うえに ジュースが（　）ありますから、どうぞ のんで ください。',
        options: ['ならべて', 'ならんで', 'おくって', 'しまわれて'],
        correctAnswer: 'ならべて',
        explanation:
          'Mẫu 「tha động từ て + あります」 (nước ép đã được ai đó bày sẵn trên bàn) -> dùng 「並べて (ならべて)」.',
      },
      {
        prompt:
          '[Từ vựng · Chuyên sâu N4] 電車が 止まって いるので、バスに（　）ことに しました。',
        promptFurigana:
          'でんしゃが とまって いるので、バスに（　）ことに しました。',
        options: ['のりかえる', 'のりこむ', 'おりる', 'あるく'],
        correctAnswer: 'のりかえる',
        explanation:
          '「乗り換える (のりかえる)」 = chuyển tuyến/đổi phương tiện sang xe buýt.',
      },
      {
        prompt:
          '[Từ vựng · Chuyên sâu N4] とても 眠いので、コーヒーを 飲んで 目を（　）したいです。',
        promptFurigana:
          'とても ねむいので、コーヒーを のんで めを（　）したいです。',
        options: ['はっきり', 'すっきり', 'ゆっくり', 'びっくり'],
        correctAnswer: 'すっきり',
        explanation: '「すっきりする / すっきりした」 diễn tả cảm giác tỉnh táo, sảng khoái.',
      },
      {
        prompt:
          '[Từ vựng · Chuyên sâu N4] すみません、ここに 荷物を（　）も いいですか。',
        promptFurigana: 'すみません、ここに にもつを（　）も いいですか。',
        options: ['おいて', 'もって', 'おろして', 'かけて'],
        correctAnswer: 'おいて',
        explanation: '「置く (おく)」 nghĩa là đặt/để đồ xuống một vị trí.',
      },
      {
        prompt:
          '[Từ vựng · Chuyên sâu N4] 雨が 急に 降って きたので、服が すっかり（　）しまいました。',
        promptFurigana:
          'あめが きゅうに ふって きたので、ふくが すっかり（　）しまいました。',
        options: ['ぬれて', 'かわいて', 'よごして', 'あらって'],
        correctAnswer: 'ぬれて',
        explanation: '「濡れる (ぬれる)」 = bị ướt; mưa rơi bất ngờ nên quần áo ướt sũng.',
      },
      {
        prompt:
          '[Từ vựng · Chuyên sâu N4] レジで お金を（　）あと、レシートを 受け取りました。',
        promptFurigana:
          'レジで おかねを（　）あと、レシートを うけとりました。',
        options: ['はらった', 'かりた', 'かえした', 'ためた'],
        correctAnswer: 'はらった',
        explanation: '「払う (はらう)」 là trả tiền, thanh toán tại quầy.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] 日本の 漢字は 難しいですが、毎日 書けば（　）ように なりますよ。',
        promptFurigana:
          'にほんの かんじは むずかしいですが、まいにち かけば（　）ように なりますよ。',
        options: ['おぼえられる', 'おぼえる', 'おぼえて', 'おぼえよう'],
        correctAnswer: 'おぼえられる',
        explanation:
          'Mẫu 「Thể khả năng + ようになる」 diễn tả chuyển biến năng lực ("nếu viết hằng ngày sẽ có thể nhớ được").',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] 忘れ物を しない（　）、夜のうちに 準備して おきます。',
        promptFurigana:
          'わすれものを しない（　）、よるのうちに じゅんびして おきます。',
        options: ['ように', 'ために', 'ながら', 'ところに'],
        correctAnswer: 'ように',
        explanation:
          '「Vない + ように」 diễn tả mục đích phòng tránh ("để không bị quên đồ").',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] 先輩が 私の 重い カバンを（　）くれました。',
        promptFurigana: 'せんぱいが わたしの おもい カバンを（　）くれました。',
        options: ['もって', 'もち', 'もつ', 'もった'],
        correctAnswer: 'もって',
        explanation: '「Vてくれる」 = người khác tốt bụng làm giúp cho mình (tiền bối xách giúp cặp).',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] この 建物は 100年 前に（　）そうです。',
        promptFurigana: 'この たてものは 100ねん まえに（　）そうです。',
        options: ['たてられた', 'たてさせた', 'たてた', 'たてている'],
        correctAnswer: 'たてられた',
        explanation:
          'Tòa nhà là vật vô tri không tự xây nên phải dùng bị động 「建てられた (たてられた)」 + 「そうです」 (nghe nói được xây).',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] 風邪を ひいた ときは、無理を（　）方が いいですよ。',
        promptFurigana:
          'かぜを ひいた ときは、むりを（　）ほうが いいですよ。',
        options: ['しない', 'しなくて', 'しても', 'せず'],
        correctAnswer: 'しない',
        explanation: 'Lời khuyên phủ định dùng 「Vない + ほうがいい」 = "không nên cố quá sức".',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] 日曜日は 掃除を（　）、ゆっくり 本を 読んだり します。',
        promptFurigana:
          'にちようびは そうじを（　）、ゆっくり ほんを よんだり します。',
        options: ['したり', 'して', 'しながら', 'してから'],
        correctAnswer: 'したり',
        explanation: 'Cặp liệt kê hành động tiêu biểu: 「Vたり、Vたりします」.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] やさしい 先生に にほんごを（　）、とても 分かりやすいです。',
        promptFurigana:
          'やさしい せんせいに にほんごを（　）、とても わかりやすいです。',
        options: ['おしえてもらって', 'おしえてあげて', 'おしえてくれて', 'おしえてやって'],
        correctAnswer: 'おしえてもらって',
        explanation:
          'Với người tiếp nhận là bản thân và trợ từ に đi sau 「先生に」, phải dùng 「〜てもらって」 (được thầy dạy cho).',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] もうすぐ 出発の 時間（　）、まだ 準備が 終わって いません。',
        promptFurigana:
          'もうすぐ しゅっぱつの じかん（　）、まだ じゅんびが おわって いません。',
        options: ['なのに', 'なので', 'だから', 'ても'],
        correctAnswer: 'なのに',
        explanation:
          '「Danh từ + なのに」 nghĩa là "Vậy mà / Mặc dù sắp đến giờ xuất phát nhưng vẫn chưa chuẩn bị xong".',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] 鈴木さんは 会社を 休む（　）、メールで 連絡しました。',
        promptFurigana:
          'すずきさんは かいしゃを やすむ（　）、メールで れんらくしました。',
        options: ['とき', 'まえ', 'あと', 'あいだ'],
        correctAnswer: 'とき',
        explanation: '「Vる + とき」 diễn tả thời điểm khi nghỉ làm thì liên lạc qua email.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] ここは 図書館ですから、大きい 声を（　）いけません。',
        promptFurigana:
          'ここは としょかんですから、おおきい こえを（　）いけません。',
        options: ['だしては', 'だしても', 'ださなくては', 'ださないで'],
        correctAnswer: 'だしては',
        explanation: 'Mẫu cấm đoán: 「Vては いけません」 = "Không được phép nói to".',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] 部長：「田中さん、あした 会議室を（　）ください。」',
        promptFurigana:
          'ぶちょう：「たなかさん、あした かいぎしつを（　）ください。」',
        options: ['かたづけて おいて', 'かたづけて みて', 'かたづけて しまって', 'かたづいて'],
        correctAnswer: 'かたづけて おいて',
        explanation: '「Vておいてください」 = "Hãy dọn sẵn phòng họp trước cho ngày mai nhé".',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N4] 日本の 料理の（　）、お寿司が いちばん 好きです。',
        promptFurigana:
          'にほんの りょうりの（　）、おすしが いちばん すきです。',
        options: ['なかで', 'うえで', 'まえで', 'あいだで'],
        correctAnswer: 'なかで',
        explanation: 'So sánh nhất trong tập hợp: 「N の中で、〜がいちばん…」.',
      },
    ],
  },

  // =========================================================================
  // 6. ĐỀ CHUYÊN SÂU NGỮ PHÁP & DIỄN ĐẠT JLPT N3 (20 câu)
  // =========================================================================
  {
    title:
      'Đề chuyên sâu Từ vựng & Ngữ pháp JLPT N3 — Diễn đạt & Suy đoán (20 câu)',
    description:
      '20 câu phân biệt những cặp ngữ pháp N3 dễ nhầm nhất (はずだ/わけだ, うちに/あいだに, に対して/にとって/によって) kèm Furigana.',
    level: JlptLevel.N3,
    type: TestType.GRAMMAR,
    timeLimit: 1200,
    isPro: true,
    questions: [
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 田中さんは 10年も 中国に 住んで いたので、中国語が 上手な（　）。',
        promptFurigana:
          'たなかさんは 10ねんも ちゅうごくに すんで いたので、ちゅうごくごが じょうずな（　）。',
        options: ['はずだ', 'わけがない', 'せいだ', 'ばかりだ'],
        correctAnswer: 'はずだ',
        explanation:
          'Suy luận có căn cứ logic rõ ràng (đã sống 10 năm ở TQ) nên dùng 「〜はずだ」 (chắc hẳn là giỏi).',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 毎日 遅くまで 残業した 結果、体を 壊して しまった。無理を した（　）。',
        promptFurigana:
          'まいにち おそくまで ざんぎょうした けっか、からだを こわして しまった。むりを した（　）。',
        options: ['からだ', 'べきではない', 'ためだ', 'わけがない'],
        correctAnswer: 'からだ',
        explanation:
          '「〜からだ」 giải thích nguyên nhân dẫn tới kết cục ở câu trước ("Đó là do đã làm quá sức").',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 今年は 雨ばかり 降って、夏（　）涼しい 日が 続いて いる。',
        promptFurigana:
          'ことしは あめばかり ふって、なつ（　）すずしい ひが つづいて いる。',
        options: ['にしては', 'にとって', 'について', 'にくらべて'],
        correctAnswer: 'にしては',
        explanation:
          '「Nにしては」 = "Xét ở tư cách là N thì trái với kỳ vọng thông thường" ("Tuy là mùa hè nhưng trời lại mát lạ thường").',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 新しい 駅の 完成に（　）、周辺の 土地の 価格が 上がって きた。',
        promptFurigana:
          'あたらしい えきの かんせいに（　）、しゅうへんの とちの かかくが あがって きた。',
        options: ['ともなって', 'かかわらず', 'たいして', 'とって'],
        correctAnswer: 'ともなって',
        explanation:
          '「Nに伴って (ともなって)」 = kéo theo sự thay đổi song song khi N diễn ra (khi ga mới hoàn thành, giá đất xung quanh tăng theo).',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 若い（　）、いろいろな 国を 旅して みたいと 思って いる。',
        promptFurigana:
          'わかい（　）、いろいろな くにを たびして みたいと おもって いる。',
        options: ['うちに', 'あいだ', 'たびに', 'とおりに'],
        correctAnswer: 'うちに',
        explanation: '「若い + うちに」 = nhân lúc còn trẻ (trước khi già đi).',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 自分の 考えと 違う 意見に（　）、冷静に 聞く 態度が 大切だ。',
        promptFurigana:
          'じぶんの かんがえと ちがう いけんに（　）、れいせいに きく たいどが たいせつだ。',
        options: ['たいしても', 'よっても', 'とっても', 'ついても'],
        correctAnswer: 'たいしても',
        explanation: '「Nに対して (たいして)」 = hướng thái độ/hành động đối với N ("Ngay cả đối với ý kiến trái chiều...").',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] テストの 結果に（　）、クラスの レベルを 決めます。',
        promptFurigana:
          'テストの けっかに（　）、クラスの レベルを きめます。',
        options: ['もとづいて', 'くらべて', 'かぎって', 'かわって'],
        correctAnswer: 'もとづいて',
        explanation: '「〜に基づいて (もとづいて)」 = dựa trên cơ sở, căn cứ vào kết quả thi để xếp lớp.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] あの 人は 仕事が 速い（　）、ミスも まったく ない。',
        promptFurigana:
          'あの ひとは しごとが はやい（　）、ミスも まったく ない。',
        options: ['だけでなく', 'ばかりで', 'はずで', 'わりに'],
        correctAnswer: 'だけでなく',
        explanation: '「〜だけでなく、〜も〜」 = Không những làm nhanh mà còn chẳng mắc lỗi nào.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 彼は いつも 冗談を 言っている ように 見えるが、実は まじめな（　）。',
        promptFurigana:
          'かれは いつも じょうだんを いっている ように みえるが、じつは まじめな（　）。',
        options: ['一面もある', 'はずがない', 'わけにはいかない', 'ばかりだ'],
        correctAnswer: '一面もある',
        explanation:
          'Ngữ cảnh chuyển ngược 「が、実は」: bên cạnh vẻ đùa cợt, thực ra anh ấy cũng có một khía cạnh nghiêm túc.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 漢字は 難しい（　）、意味を 分かって くると 面白く なる。',
        promptFurigana:
          'かんじは むずかしい（　）、いみを わかって くると おもしろく なる。',
        options: ['ものの', 'せいで', 'おかげで', 'ために'],
        correctAnswer: 'ものの',
        explanation: '「〜ものの」 = tuy công nhận sự thật vế trước nhưng vế sau mang ý chuyển tiếp ("Tuy Kanji khó thật đấy, nhưng hiểu nghĩa rồi thì thú vị").',
      },
      {
        prompt:
          '[Từ vựng · Chuyên sâu N3] 締め切りが 迫って いるので、作業を（　）必要が ある。',
        promptFurigana:
          'しめきりが せまって いるので、さぎょうを（　）ひつようが ある。',
        options: ['いそぐ', 'はぶく', 'ゆずる', 'ふせぐ'],
        correctAnswer: 'いそぐ',
        explanation: '「締め切りが迫る」 là sắp đến hạn chót -> cần 「急ぐ」 (đẩy nhanh/khẩn trương công việc).',
      },
      {
        prompt:
          '[Từ vựng · Chuyên sâu N3] 話し合いの 結果、今回の イベントは 来月に（　）する ことに なった。',
        promptFurigana:
          'はなしあいの けっか、こんかいの イベントは らいげつに（　）する ことに なった。',
        options: ['えんき', 'かいし', 'ほうこく', 'ちゅうもん'],
        correctAnswer: 'えんき',
        explanation: '「延期 (えんき) する」 nghĩa là hoãn lại sang thời điểm sau.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 雨に（　）、せっかく 洗った 車が すぐ 汚れて しまった。',
        promptFurigana:
          'あめに（　）、せっかく あらった くるまが すぐ よごれて しまった。',
        options: ['ふられて', 'ふらせて', 'ふって', 'ふられなくて'],
        correctAnswer: 'ふられて',
        explanation: 'Bị động chịu ảnh hưởng phiền toái (bị trời mưa xuống làm bẩn xe vừa rửa): 「雨に降られて」.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 明日は 大事な 面接が あるので、遅刻する（　）。',
        promptFurigana:
          'あしたは だいじな めんせつが あるので、ちこくする（　）。',
        options: ['わけにはいかない', 'わけではない', 'はずだ', 'ことにする'],
        correctAnswer: 'わけにはいかない',
        explanation:
          '「〜わけにはいかない」 = không thể làm được vì đạo lý / trách nhiệm xã hội ("không thể đi trễ trong buổi phỏng vấn quan trọng").',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 日本語を 話せる ように なるには、毎日 声に 出して 練習する（　）。',
        promptFurigana:
          'にほんごを はなせる ように なるには、まいにち こえに だして れんしゅうする（　）。',
        options: ['しかない', 'わけがない', 'はずがない', 'わけではない'],
        correctAnswer: 'しかない',
        explanation: '「Vる + しかない」 = chỉ còn cách duy nhất là phải làm V.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 駅に 着いた（　）、急に 雨が 激しく 降り出した。',
        promptFurigana:
          'えきに ついた（　）、きゅうに あめが はげしく ふりだした。',
        options: ['とたんに', 'うちに', 'たびに', 'あいだに'],
        correctAnswer: 'とたんに',
        explanation:
          '「Vた + とたん(に)」 = ngay khoảnh khắc vừa làm xong V thì chuyện bất ngờ xảy ra ngay lập tức.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 何度 注意しても、弟は 部屋の 電気を 消そうと（　）。',
        promptFurigana:
          'なんど ちゅういしても、おとうとは へやの でんきを けそうと（　）。',
        options: ['しない', 'ならない', 'できない', 'みない'],
        correctAnswer: 'しない',
        explanation:
          '「V(ý chí) + としない」 = chẳng thèm / nhất quyết không chịu làm dù đã nhắc nhiều lần.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] 彼の 話を 聞く（　）、新しい 仕事は とても やりがいが ありそうだ。',
        promptFurigana:
          'かれの はなしを きく（　）、あたらしい しごとは とても やりがいが ありそうだ。',
        options: ['かぎりでは', 'わりに', 'くせに', 'ながら'],
        correctAnswer: 'かぎりでは',
        explanation:
          '「〜限りでは (かぎりでは)」 = trong phạm vi thông tin tôi nghe/biết được thì...',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] コンビニの 弁当は おいしいが、値段が 高い（　）健康に よくないとも 言われる。',
        promptFurigana:
          'コンビニの べんとうは おいしいが、ねだんが たかい（　）けんこうに よくないとも いわれる。',
        options: ['だけでなく', 'せいで', 'わりに', 'とおりに'],
        correctAnswer: 'だけでなく',
        explanation: '「〜だけでなく〜」 = không chỉ giá cao mà còn bị nói là không tốt cho sức khỏe.',
      },
      {
        prompt:
          '[Ngữ pháp · Chuyên sâu N3] インターネットの 普及に（　）、買い物の スタイルも 大きく 変わった。',
        promptFurigana:
          'インターネットの ふきゅうに（　）、かいものの スタイルも おおきく かわった。',
        options: ['よって', 'とって', 'たいして', 'かぎって'],
        correctAnswer: 'よって',
        explanation:
          '「〜によって」 chỉ nguyên nhân/phương tiện dẫn tới sự thay đổi ("Nhờ sự phổ biến của Internet mà thói quen mua sắm cũng thay đổi").',
      },
    ],
  },
];
