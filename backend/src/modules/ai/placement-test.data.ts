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
  // SKILL 1: GRAMMAR, VOCABULARY & KANJI (8 câu phân tầng N5 -> N1)
  // =========================================================================
  {
    id: 'gv-n5-1',
    skill: 'grammar_vocab',
    tier: 'N5',
    weight: 10,
    promptVi: 'Chọn trợ từ đúng để hoàn thành câu cơ bản:',
    promptJp: 'わたしは まいにち 電車（　） 会社へ 行きます。',
    options: ['を', 'で', 'に', 'と'],
    correctIndex: 1,
    grammarTag: 'Trợ từ phương tiện で (N5)',
  },
  {
    id: 'gv-n5-2',
    skill: 'grammar_vocab',
    tier: 'N5',
    weight: 12,
    promptVi: 'Chọn dạng chia thể lịch sự phủ định quá khứ đúng của 食べます:',
    promptJp: 'きのうの 朝、パンを （　）。',
    options: [
      '食べませんでした',
      '食べないでした',
      '食べません',
      '食べなかったです',
    ],
    correctIndex: 0,
    grammarTag: 'Quá khứ phủ định lịch sự 〜ませんでした (N5)',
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
    weight: 18,
    promptVi: 'Chọn cách chia thể Khả năng + trợ từ đúng của động từ 話す (N4):',
    promptJp: '半年勉強して、やっと 日本語（　） ようになりました。',
    options: [
      'を 話せる',
      'が 話せる',
      'に 話される',
      'が 話させる',
    ],
    correctIndex: 1,
    grammarTag: 'Thể Khả năng + trợ từ が & ようになる (N4)',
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
    weight: 24,
    promptVi: 'Chọn cách đọc đúng của chữ Hán và cấu trúc (N3):',
    promptJp: '明日の会議に 遅れる（　）には いかない。',
    options: ['もの', 'こと', 'はず', 'わけ'],
    correctIndex: 3,
    grammarTag: '〜わけにはいかない (Không thể làm vì trách nhiệm - N3/N2)',
  },
  {
    id: 'gv-n2-1',
    skill: 'grammar_vocab',
    tier: 'N2',
    weight: 28,
    promptVi: 'Chọn cấu trúc N2 nghĩa "dù không muốn nhưng buộc phải..."',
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

  // =========================================================================
  // SKILL 2: READING COMPREHENSION (3 đoạn văn N5 -> N4 -> N3/N2)
  // =========================================================================
  {
    id: 'rd-n5-1',
    skill: 'reading',
    tier: 'N5',
    weight: 14,
    passageTitle: 'Đoạn đọc 1 (Sơ cấp N5) · Tin nhắn hẹn cuối tuần',
    passageJp:
      'ミンさんへ。あしたは 日曜日ですね。ごぜん １０じに えきの まえで あいましょう。それから、いっしょに 図書館へ 行って、日本語を べんきょうします。ひるごはんは わたしが おべんとうを つくりましたから、かわなくても いいですよ。さくらより。',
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
    id: 'rd-n4-1',
    skill: 'reading',
    tier: 'N4',
    weight: 20,
    passageTitle: 'Đoạn đọc 2 (Sơ trung cấp N4) · Thông báo đổi ca làm thêm',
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
    id: 'rd-n3-1',
    skill: 'reading',
    tier: 'N3',
    weight: 28,
    passageTitle: 'Đoạn đọc 3 (Trung cao cấp N3–N2) · Làm việc từ xa tại Nhật',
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
    grammarTag: 'Đọc hiểu N3–N2 · Tương phản 〜一方 & giải pháp',
  },

  // =========================================================================
  // SKILL 3: LISTENING COMPREHENSION (3 câu nghe âm thanh thực tế N5 -> N3/N2)
  // =========================================================================
  {
    id: 'ls-n5-1',
    skill: 'listening',
    tier: 'N5',
    weight: 14,
    audioScriptJa:
      'すみません、このりんごは ひとつ ひゃくえんですか。いいえ、ひとつ ひゃくごじゅうえんですよ。じゃ、みっつ ください。',
    speechRate: 0.9,
    promptVi: 'Nghe đoạn hội thoại mua hàng (N5): Tổng số tiền khách phải trả là bao nhiêu?',
    options: ['300 yên', '450 yên', '150 yên', '500 yên'],
    correctIndex: 1,
    grammarTag: 'Nghe hiểu N5 · Giá tiền & Số đếm đồ vật',
  },
  {
    id: 'ls-n4-1',
    skill: 'listening',
    tier: 'N4',
    weight: 22,
    audioScriptJa:
      'あした 一緒に 映画を 見に行きませんか。あ、すみません。あしたの 夜は 友だちと 約束があるので、ちょっと…。そうですか、じゃあ 来週の 日曜日は どうですか。はい、日曜日なら 大丈夫です。',
    speechRate: 0.96,
    promptVi: 'Nghe đoạn hội thoại (N4): Hai người chốt khi nào sẽ đi xem phim?',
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
    id: 'ls-n3-1',
    skill: 'listening',
    tier: 'N3',
    weight: 30,
    audioScriptJa:
      '山田部長、明日の会議の資料ですが、先ほどおっしゃった通り、グラフを追加して作り直しました。お時間のある時にご確認いただけますでしょうか。',
    speechRate: 1.02,
    promptVi:
      'Nghe câu nói công sở (N3–N2): Nhân viên đã sửa lại tài liệu như thế nào?',
    options: [
      'Hủy buổi họp ngày mai theo lời trưởng phòng',
      'Thêm biểu đồ và làm lại đúng theo ý trưởng phòng Yamada vừa nói',
      'Nhờ trưởng phòng Yamada tự vẽ biểu đồ giúp',
      'Chuyển tài liệu sang bản tiếng Anh để gửi khách hàng',
    ],
    correctIndex: 1,
    grammarTag: 'Nghe hiểu N3–N2 · Kính ngữ おっしゃる + ご確認ください',
  },
];

export const PLACEMENT_WRITING_PROMPT = {
  id: 'wr-adaptive-1',
  titleVi: 'Phần 4A · Viết tiếng Nhật (AI chấm ngữ pháp, từ vựng & Kanji)',
  instructionVi:
    'Hãy viết 1–3 câu tiếng Nhật theo đúng khả năng thực tế của bạn (có thể tự giới thiệu, kể thói quen hằng ngày, hoặc chia sẻ mục tiêu học/làm việc ở Nhật bằng các cấu trúc tự tin nhất).',
  levelGuides: [
    {
      level: 'N5',
      hintVi: 'Gợi ý mức N5: Dùng です/ます, trợ từ は/に/を (VD: わたしは ベトナムじんです。まいにち 日本語を べんきょうします。)',
    },
    {
      level: 'N4',
      hintVi: 'Gợi ý mức N4: Dùng nối thể て, trải nghiệm 〜たことがある hoặc dự định 〜たい/つもり',
    },
    {
      level: 'N3+',
      hintVi: 'Gợi ý mức N3–N1: Dùng câu ghép 〜ようにしている, 〜おかげで, kính ngữ hoặc nêu quan điểm cá nhân',
    },
  ],
};

export const PLACEMENT_SPEAKING_PROMPT = {
  id: 'sp-adaptive-1',
  titleVi: 'Phần 4B · Nói & Phản xạ Giao tiếp (AI nghe & chấm phát âm)',
  promptJa: '最近、日本語の勉強はどうですか。どんな目標がありますか。',
  promptReading: 'さいきん、にほんごの べんきょうは どうですか。どんな もくひょうが ありますか。',
  promptVi:
    'Gần đây việc học tiếng Nhật của bạn thế nào? Bạn có mục tiêu gì với tiếng Nhật?',
  instructionVi:
    'Bấm giữ/bấm nút micro để trả lời bằng tiếng Nhật (1–3 câu là đủ, nếu chưa tiện bật mic bạn có thể gõ câu trả lời tiếng Nhật vào ô bên dưới).',
};

