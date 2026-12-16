export type PlacementTier = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export interface PlacementMcqQuestion {
  id: string;
  skill: 'grammar_vocab' | 'reading' | 'listening';
  tier: PlacementTier;
  weight: number;
  passageTitle?: string;
  passageJp?: string;
  audioScriptJa?: string;
  speechRate?: number;
  promptVi: string;
  promptJp?: string;
  options: string[];
  correctIndex: number;
  grammarTag: string;
}

export const PLACEMENT_MCQ_BANK: PlacementMcqQuestion[] = [
  // =========================================================================
  // SKILL 1: GRAMMAR & VOCABULARY (13 câu phân tầng N5 -> N1; N5 ưu tiên Kana)
  // =========================================================================
  {
    id: 'gv-n5-1',
    skill: 'grammar_vocab',
    tier: 'N5',
    weight: 10,
    promptVi: 'Chọn trợ từ đúng chỉ phương tiện đi lại (N5):',
    promptJp: 'わたしは まいにち バス（　） がっこうへ いきます。',
    options: ['を', 'で', 'に', 'と'],
    correctIndex: 1,
    grammarTag: 'Trợ từ phương tiện で (N5)',
  },
  {
    id: 'gv-n5-2',
    skill: 'grammar_vocab',
    tier: 'N5',
    weight: 10,
    promptVi: 'Chọn dạng chia quá khứ phủ định lịch sự đúng của たべます (N5):',
    promptJp: 'きのうの あさ、パンを （　）。',
    options: [
      'たべませんでした',
      'たべないでした',
      'たべません',
      'たべなかったです',
    ],
    correctIndex: 0,
    grammarTag: 'Quá khứ phủ định lịch sự 〜ませんでした (N5)',
  },
  {
    id: 'gv-n5-3',
    skill: 'grammar_vocab',
    tier: 'N5',
    weight: 12,
    promptVi:
      'Chọn dạng quá khứ phủ định đúng của tính từ đuôi い (むずかしい) (N5):',
    promptJp: 'きのうの テストは あまり （　）。',
    options: [
      'むずかしくなかったです',
      'むずかしいじゃなかったです',
      'むずかしくありません',
      'むずかしいでした',
    ],
    correctIndex: 0,
    grammarTag: 'Tính từ đuôi い quá khứ phủ định 〜くなかったです (N5)',
  },
  {
    id: 'gv-n5-4',
    skill: 'grammar_vocab',
    tier: 'N5',
    weight: 12,
    promptVi: 'Chọn trợ từ chỉ vị trí tồn tại của đồ vật với あります (N5):',
    promptJp: 'つくえの うえ（　） にほんごの ほんが あります。',
    options: ['を', 'で', 'に', 'へ'],
    correctIndex: 2,
    grammarTag: 'Trợ từ vị trí tồn tại に あります (N5)',
  },
  {
    id: 'gv-n4-1',
    skill: 'grammar_vocab',
    tier: 'N4',
    weight: 16,
    promptVi: 'Chọn mẫu câu N4 diễn tả "thử làm gì đó xem sao":',
    promptJp: 'このケーキは おいしそうなので、食べて（　）と 思います。',
    options: ['おこう', 'しまおう', 'みよう', 'あろう'],
    correctIndex: 2,
    grammarTag: 'Vて + みる / Ý chí みよう (N4)',
  },
  {
    id: 'gv-n4-2',
    skill: 'grammar_vocab',
    tier: 'N4',
    weight: 16,
    promptVi:
      'Chọn cách chia thể Khả năng + trợ từ đúng của động từ 話す (N4):',
    promptJp: '半年勉強して、やっと 日本語（　） ようになりました。',
    options: ['を 話せる', 'が 話せる', 'に 話される', 'が 話させる'],
    correctIndex: 1,
    grammarTag: 'Thể Khả năng + trợ từ が & ようになる (N4)',
  },
  {
    id: 'gv-n4-3',
    skill: 'grammar_vocab',
    tier: 'N4',
    weight: 18,
    promptVi: 'Chọn mẫu câu N4 diễn tả nghĩa vụ "phải làm gì đó":',
    promptJp: 'あしたは 大事な 会議が あるから、早く 起き（　）。',
    options: [
      'ても いいです',
      'なくても いいです',
      'なければなりません',
      'ないでください',
    ],
    correctIndex: 2,
    grammarTag: 'Nghĩa vụ bắt buộc 〜なければなりません (N4)',
  },
  {
    id: 'gv-n3-1',
    skill: 'grammar_vocab',
    tier: 'N3',
    weight: 22,
    promptVi: 'Chọn cụm phù hợp sắc thái biết ơn nguyên nhân tốt (N3):',
    promptJp: '先生に ていねいに 教えていただいた（　）、合格できました。',
    options: ['せいで', 'おかげで', 'うちに', 'わりに'],
    correctIndex: 1,
    grammarTag: '〜おかげで vs 〜せいで (N3)',
  },
  {
    id: 'gv-n3-2',
    skill: 'grammar_vocab',
    tier: 'N3',
    weight: 22,
    promptVi:
      'Chọn cấu trúc N3 mang nghĩa "không thể làm gì vì lý do đạo đức/trách nhiệm":',
    promptJp: '明日の会議に 遅れる（　）には いかない。',
    options: ['もの', 'こと', 'はず', 'わけ'],
    correctIndex: 3,
    grammarTag: '〜わけにはいかない (N3)',
  },
  {
    id: 'gv-n2-1',
    skill: 'grammar_vocab',
    tier: 'N2',
    weight: 28,
    promptVi: 'Chọn cấu trúc N2 nghĩa "dù không muốn nhưng buộc phải...":',
    promptJp: '台風で電車が止まったため、歩いて帰ら（　）。',
    options: [
      'ざるを得なかった',
      'ないではすまなかった',
      'っこなかった',
      'かねなかった',
    ],
    correctIndex: 0,
    grammarTag: '〜ざるを得ない (N2)',
  },
  {
    id: 'gv-n2-2',
    skill: 'grammar_vocab',
    tier: 'N2',
    weight: 28,
    promptVi:
      'Chọn mẫu N2 trang trọng nghĩa "nhân dịp / trước khi bắt đầu...":',
    promptJp: '新しいサービスを開始する（　）、利用者の意見を調査した。',
    options: ['にあたり', 'にわたり', 'にかけては', 'につれて'],
    correctIndex: 0,
    grammarTag: '〜にあたり / 〜にあたって (N2)',
  },
  {
    id: 'gv-n1-1',
    skill: 'grammar_vocab',
    tier: 'N1',
    weight: 34,
    promptVi: 'Chọn mẫu văn viết cao cấp N1 mang nghĩa "tùy thuộc vào...":',
    promptJp: '交渉の結果（　）、新しい支店の場所が決まることになる。',
    options: ['にいたっては', 'いかんで', 'ともなると', 'ながらも'],
    correctIndex: 1,
    grammarTag: '〜いかん（によって / で）(N1)',
  },
  {
    id: 'gv-n1-2',
    skill: 'grammar_vocab',
    tier: 'N1',
    weight: 34,
    promptVi: 'Chọn cấu trúc N1 diễn tả "tột độ / vô cùng (cảm xúc cao trào)":',
    promptJp: '長年の努力が実り、優勝が決まった瞬間は感激の（　）だった。',
    options: ['極み', '始末', '限り', 'あまり'],
    correctIndex: 0,
    grammarTag: '〜の極み (N1)',
  },

  // =========================================================================
  // SKILL 2: READING COMPREHENSION (6 đoạn văn N5 x2 -> N4 x2 -> N3 -> N2)
  // =========================================================================
  {
    id: 'rd-n5-1',
    skill: 'reading',
    tier: 'N5',
    weight: 12,
    passageTitle: 'Đoạn đọc 1 (N5) · Tin nhắn hẹn cuối tuần',
    passageJp:
      'ミンさんへ。あしたは にちようびですね。ごぜん １０じに えきの まえで あいましょう。それから、いっしょに としょかんへ いって、にほんごを べんきょうします。ひるごはんは わたしが おべんとうを つくりましたから、かわなくても いいですよ。さくらより。',
    promptVi: 'Theo tin nhắn trên, ngày mai Minh KHÔNG cần làm việc gì?',
    options: [
      'Không cần đến trước nhà ga lúc 10 giờ',
      'Không cần học tiếng Nhật ở thư viện',
      'Không cần mua cơm trưa',
      'Không cần gặp Sakura',
    ],
    correctIndex: 2,
    grammarTag: 'Đọc hiểu N5 · 〜なくてもいいです',
  },
  {
    id: 'rd-n5-2',
    skill: 'reading',
    tier: 'N5',
    weight: 14,
    passageTitle: 'Đoạn đọc 2 (N5) · Lịch sinh hoạt hằng ngày',
    passageJp:
      'わたしは まいあさ ６じはんに おきます。あさごはんに いつも パンと たまごを たべて、コーヒーを のみます。７じはんに いえを でて、じてんしゃで だいがくへ いきます。ごご ４じごろ いえへ かえります。ばんごはんの あとで、１じかん ぐらい にほんごを べんきょうします。',
    promptVi:
      'Hàng ngày tác giả đi đến trường đại học bằng phương tiện gì và lúc mấy giờ?',
    options: [
      'Đi tàu điện lúc 6 giờ 30',
      'Đi xe đạp lúc 7 giờ 30',
      'Đi xe buýt lúc 4 giờ chiều',
      'Đi bộ lúc 7 giờ 30',
    ],
    correctIndex: 1,
    grammarTag: 'Đọc hiểu N5 · Giờ giấc, phương tiện で & thói quen',
  },
  {
    id: 'rd-n4-1',
    skill: 'reading',
    tier: 'N4',
    weight: 18,
    passageTitle: 'Đoạn đọc 3 (N4) · Thông báo đổi ca làm thêm',
    passageJp:
      'アルバイトのみなさんへ。来週の火曜日、店の中をそうじするため、１２時から１５時まで店を休みます。火曜日の午後にシフトが入っている人は、木曜日か金曜日に変わってください。変更したい人は今週の土曜日までに店長に連絡してください。',
    promptVi:
      'Ai có ca làm vào chiều Thứ Ba thì cần làm gì và hạn chót khi nào?',
    options: [
      'Nghỉ luôn cả tuần và báo trước Thứ Sáu',
      'Đổi sang Thứ Năm hoặc Thứ Sáu và báo quản lý trước Thứ Bảy tuần này',
      'Đến dọn dẹp cửa hàng lúc 12 giờ cùng quản lý',
      'Làm bù vào buổi sáng Thứ Ba mà không cần liên lạc',
    ],
    correctIndex: 1,
    grammarTag: 'Đọc hiểu N4 · Thông báo điều kiện & hạn chót 〜までに',
  },
  {
    id: 'rd-n4-2',
    skill: 'reading',
    tier: 'N4',
    weight: 20,
    passageTitle: 'Đoạn đọc 4 (N4) · Email cảm ơn & hẹn gặp lại',
    passageJp:
      '田中さん、先日はお忙しいところ、駅まで車で迎えに来てくださり、本当にありがとうございました。おかげで重い荷物があっても、楽に寮へ帰ることができました。来週の金曜日に時間があれば、ぜひお礼にベトナム料理をごちそうさせてください。',
    promptVi: 'Người viết gửi email này nhằm mục đích chính gì?',
    options: [
      'Nhờ anh Tanaka tuần sau lái xe chở hành lý giúp mình',
      'Cảm ơn anh Tanaka đã đón tận ga và mời anh đi ăn món Việt vào Thứ Sáu tuần sau',
      'Xin lỗi vì tuần trước không đến được nhà anh Tanaka',
      'Thông báo đã chuyển sang ký túc xá mới gần nhà ga',
    ],
    correctIndex: 1,
    grammarTag: 'Đọc hiểu N4 · Lời cảm ơn 〜てくださり & 〜させてください',
  },
  {
    id: 'rd-n3-1',
    skill: 'reading',
    tier: 'N3',
    weight: 26,
    passageTitle: 'Đoạn đọc 5 (N3) · Làm việc từ xa tại Nhật',
    passageJp:
      '近年、日本でも在宅勤務（リモートワーク）を取り入れる企業が増えている。通勤時間がなくなるおかげで家族と過ごす時間が増えるという利点がある一方、仕事と私生活の切り替えが難しく、つい夜遅くまで働いてしまう人も少なくない。そのため、開始と終了の時刻を明確に決めることが大切だと言われている。',
    promptVi:
      'Nhược điểm của làm việc tại nhà được tác giả nhắc đến trong đoạn văn là gì?',
    options: [
      'Không có đủ thời gian dành cho gia đình',
      'Tốn quá nhiều thời gian đi tàu điện hằng ngày',
      'Khó tách bạch công việc với đời sống riêng nên dễ làm khuya quá mức',
      'Các công ty Nhật đang cấm hoàn toàn hình thức này',
    ],
    correctIndex: 2,
    grammarTag: 'Đọc hiểu N3 · Tương phản 〜一方 & giải pháp',
  },
  {
    id: 'rd-n2-1',
    skill: 'reading',
    tier: 'N2',
    weight: 30,
    passageTitle: 'Đoạn đọc 6 (N2–N1) · Chọn lọc thông tin trong kỷ nguyên số',
    passageJp:
      'インターネットの普及により、私たちは必要な情報を瞬時に手に入れられるようになった。しかし、選択肢が増えすぎた結果、どれが信頼できる情報なのかを見極めることに多くの時間を奪われているのも事実である。大切なのは情報を多く集めることではなく、自分の目的に照らし合わせて取捨選択する力にほかならない。',
    promptVi:
      'Theo tác giả, năng lực quan trọng nhất trong thời đại bùng nổ thông tin hiện nay là gì?',
    options: [
      'Thu thập thật nhiều nguồn dữ liệu mỗi ngày càng nhanh càng tốt',
      'Chỉ tin vào các bài viết có nhiều lượt chia sẻ trên mạng xã hội',
      'Biết chọn lọc thông tin đáng tin cậy dựa theo đúng mục tiêu của bản thân',
      'Hạn chế hoàn toàn việc sử dụng Internet trong công việc',
    ],
    correctIndex: 2,
    grammarTag: 'Đọc hiểu N2–N1 · Lập luận 〜にほかならない',
  },

  // =========================================================================
  // SKILL 3: LISTENING COMPREHENSION (6 câu nghe âm thanh thực tế N5 -> N2)
  // =========================================================================
  {
    id: 'ls-n5-1',
    skill: 'listening',
    tier: 'N5',
    weight: 12,
    audioScriptJa:
      'すみません、このりんごは ひとつ ひゃくえんですか。いいえ、ひとつ ひゃくごじゅうえんですよ。じゃ、みっつ ください。',
    speechRate: 0.9,
    promptVi:
      'Nghe đoạn hội thoại mua hàng (N5): Tổng số tiền khách phải trả là bao nhiêu?',
    options: ['300 yên', '450 yên', '150 yên', '500 yên'],
    correctIndex: 1,
    grammarTag: 'Nghe hiểu N5 · Giá tiền & Số đếm đồ vật',
  },
  {
    id: 'ls-n5-2',
    skill: 'listening',
    tier: 'N5',
    weight: 14,
    audioScriptJa:
      'あのう、すみません。トイレは どこですか。ああ、トイレですね。あそこに エレベーターが ありますね。その みぎですよ。どうも ありがとうございます。',
    speechRate: 0.9,
    promptVi: 'Nghe đoạn hỏi đường (N5): Nhà vệ sinh nằm ở đâu?',
    options: [
      'Bên trái cầu thang bộ',
      'Ở tầng hai cạnh hiệu sách',
      'Bên phải thang máy ở đằng kia',
      'Ngay trước cửa ra vào',
    ],
    correctIndex: 2,
    grammarTag: 'Nghe hiểu N5 · Hỏi đường & phương hướng みぎ / あそこ',
  },
  {
    id: 'ls-n4-1',
    skill: 'listening',
    tier: 'N4',
    weight: 18,
    audioScriptJa:
      'あした いっしょに えいがを みに いきませんか。あ、すみません。あしたの よるは ともだちと やくそくが あるので、ちょっと…。そうですか、じゃあ らいしゅうの にちようびは どうですか。はい、にちようびなら だいじょうぶです。',
    speechRate: 0.96,
    promptVi:
      'Nghe đoạn hội thoại (N4): Hai người chốt khi nào sẽ đi xem phim?',
    options: [
      'Tối ngày mai',
      'Chiều thứ Bảy tuần này',
      'Chủ nhật tuần sau',
      'Không đi nữa vì bận cả tháng',
    ],
    correctIndex: 2,
    grammarTag: 'Nghe hiểu N4 · Từ chối khéo & chốt lịch điều kiện なら',
  },
  {
    id: 'ls-n4-2',
    skill: 'listening',
    tier: 'N4',
    weight: 20,
    audioScriptJa:
      'あれ、佐藤さん、かさを持っていないんですか。外は雨が降っていますよ。えっ、本当ですか。朝は晴れていたのに。どうしよう。あ、私の予備のかさを貸しましょうか。すみません、助かります。',
    speechRate: 0.96,
    promptVi:
      'Nghe hội thoại (N4): Vì sao anh Sato không mang ô và vấn đề được giải quyết thế nào?',
    options: [
      'Anh làm mất ô trên tàu nên phải đi mua cái mới',
      'Sáng trời nắng nên anh không mang, đồng nghiệp cho mượn chiếc ô dự phòng',
      'Anh biết trời mưa nhưng cố tình không mang ô',
      'Hai người quyết định đợi hết mưa mới về',
    ],
    correctIndex: 1,
    grammarTag:
      'Nghe hiểu N4 · 〜んですか, tương phản 〜のに & đề nghị cho mượn',
  },
  {
    id: 'ls-n3-1',
    skill: 'listening',
    tier: 'N3',
    weight: 26,
    audioScriptJa:
      '山田部長、明日の会議の資料ですが、先ほどおっしゃった通り、グラフを追加して作り直しました。お時間のある時にご確認いただけますでしょうか。',
    speechRate: 1.02,
    promptVi:
      'Nghe câu nói công sở (N3): Nhân viên đã sửa lại tài liệu như thế nào?',
    options: [
      'Hủy buổi họp ngày mai theo lời trưởng phòng',
      'Thêm biểu đồ và làm lại đúng theo ý trưởng phòng Yamada vừa nói',
      'Nhờ trưởng phòng Yamada tự vẽ biểu đồ giúp',
      'Chuyển tài liệu sang bản tiếng Anh để gửi khách hàng',
    ],
    correctIndex: 1,
    grammarTag: 'Nghe hiểu N3 · Kính ngữ おっしゃる + ご確認いただけますか',
  },
  {
    id: 'ls-n2-1',
    skill: 'listening',
    tier: 'N2',
    weight: 30,
    audioScriptJa:
      '本日のイベントは屋外を予定しておりましたが、悪天候のため、急遽一階の多目的ホールへ会場を変更いたします。お足元の悪い中恐縮ですが、係員の案内に従ってご移動ください。',
    speechRate: 1.04,
    promptVi:
      'Nghe thông báo sự kiện (N2): Ban tổ chức thông báo thay đổi gì và vì lý do gì?',
    options: [
      'Hủy bỏ hoàn toàn sự kiện hôm nay do mất điện',
      'Dời ngày tổ chức sang tuần sau vì thiếu người tham gia',
      'Chuyển địa điểm từ ngoài trời vào hội trường đa năng tầng 1 do thời tiết xấu',
      'Yêu cầu khách tự giữ ô đứng nguyên ngoài sân',
    ],
    correctIndex: 2,
    grammarTag: 'Nghe hiểu N2 · Thông báo trang trọng 〜ため / 〜に従って',
  },
];

export const PLACEMENT_WRITING_PROMPT = {
  id: 'wr-adaptive-1',
  titleVi: 'Phần 4A · Viết tiếng Nhật (AI chấm ngữ pháp, từ vựng & tự nhiên)',
  instructionVi:
    'Hãy viết 1–3 câu tiếng Nhật theo đúng khả năng thực tế của bạn (người mới bắt đầu N5 có thể dùng hoàn toàn Hiragana/Katakana; mức N4–N1 dùng mẫu câu & Kanji tự tin nhất).',
  levelGuides: [
    {
      level: 'N5',
      hintVi:
        'Gợi ý mức N5 (chỉ cần Hiragana/Katakana): わたしは ベトナムじんです。まいにち ひらがなと にほんごを べんきょうします。',
    },
    {
      level: 'N4',
      hintVi:
        'Gợi ý mức N4: Dùng nối thể て, trải nghiệm 〜たことがある hoặc dự định 〜たい / 〜つもりです',
    },
    {
      level: 'N3+',
      hintVi:
        'Gợi ý mức N3–N1: Dùng câu ghép 〜ようにしている, 〜おかげで, kính ngữ hoặc nêu quan điểm cá nhân',
    },
  ],
};

export const PLACEMENT_SPEAKING_PROMPT = {
  id: 'sp-adaptive-1',
  titleVi: 'Phần 4B · Nói & Phản xạ Giao tiếp (AI nghe & chấm phát âm)',
  promptJa:
    'さいきん、にほんごの べんきょうは どうですか。どんな もくひょうが ありますか。',
  promptReading:
    'Phiên âm: さいきん、にほんごの べんきょうは どうですか。どんな もくひょうが ありますか。',
  promptVi:
    'Gần đây việc học tiếng Nhật của bạn thế nào? Bạn có mục tiêu gì với tiếng Nhật?',
  instructionVi:
    'Bấm nút micro để trả lời bằng tiếng Nhật (1–3 câu là đủ; người mới N5 cứ nói chậm bằng từ vựng đơn giản hoặc gõ vào ô bên dưới).',
};
