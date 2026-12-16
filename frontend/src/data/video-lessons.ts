export interface VideoWordToken {
  text: string;
  reading?: string;
  role: "N" | "V" | "Adj" | "Part" | "Aux" | "Expr";
  meaningVi: string;
  conjugatableWord?: string;
}

export interface VideoSentenceLine {
  id: string;
  timeLabel: string;
  timeSec: number;
  speaker: string;
  gender: "female" | "male";
  jpRuby: string;
  romaji: string;
  vi: string;
  tokens: VideoWordToken[];
  grammarPoint: {
    pattern: string;
    formulaVi: string;
    explanationVi: string;
    tipVi: string;
  };
}

export interface VideoQuizQuestion {
  id: string;
  questionVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface VideoEpisode {
  id: string;
  slug: string;
  level: "N5" | "N4" | "N3" | "N2";
  episodeNo: number;
  titleVi: string;
  titleJp: string;
  sceneLabel: string;
  backdropImage: string;
  durationLabel: string;
  summaryVi: string;
  sampleYoutubeNote: string;
  lines: VideoSentenceLine[];
  comprehensionQuiz: VideoQuizQuestion[];
}

export const ROLE_META: Record<
  VideoWordToken["role"],
  { label: string; cls: string }
> = {
  N: { label: "Danh từ", cls: "border-[#c4d5e8] bg-[#eef4fa] text-[#1f3a5f]" },
  V: { label: "Động từ", cls: "border-[#b5d8c9] bg-[#e9f5ef] text-[#1e6b52]" },
  Adj: { label: "Tính từ", cls: "border-[#ecd49c] bg-[#fff8e6] text-[#9f6a16]" },
  Part: { label: "Trợ từ", cls: "border-[#f2c4be] bg-[#fff2f0] text-[#c9372c]" },
  Aux: { label: "Trợ động từ", cls: "border-[#f2c6d7] bg-[#fff3f7] text-[#b83260]" },
  Expr: { label: "Cụm cố định", cls: "border-[#e5dac5] bg-[#faf5ea] text-[#5c636a]" },
};

export const VIDEO_EPISODES: VideoEpisode[] = [
  {
    id: "vid-ramen-tokyo",
    slug: "goi-mon-quan-ramen-tokyo",
    level: "N5",
    episodeNo: 1,
    titleVi: "Gọi món tại quán Ramen & Cafe Tokyo",
    titleJp: "東京のラーメン屋さんで注文する",
    sceneLabel: "Quán Ramen khu Shibuya · Buổi trưa",
    backdropImage: "/images/japan-hero-fuji.webp",
    durationLabel: "00:48",
    summaryVi:
      "Hội thoại thực tế khi bước vào quán ăn Nhật Bản: xin thực đơn, hỏi vị cay/đặc sản, chốt món với ～にします và tính tiền lịch sự.",
    sampleYoutubeNote: "Từ khóa YouTube: 日本語 注文 ラーメン レストラン 会話",
    lines: [
      {
        id: "r-1",
        timeLabel: "00:00",
        timeSec: 0,
        speaker: "Nhân viên",
        gender: "female",
        jpRuby: "いらっしゃいませ。何名様[なんめいさま]ですか。",
        romaji: "Irasshaimase. Nanmei-sama desu ka.",
        vi: "Xin chào quý khách! Quý khách đi mấy người ạ?",
        tokens: [
          { text: "いらっしゃいませ", role: "Expr", meaningVi: "Chào đón khách vào quán" },
          { text: "何名様", reading: "なんめいさま", role: "N", meaningVi: "Mấy vị khách (kính ngữ)" },
          { text: "ですか", role: "Aux", meaningVi: "Phải không ạ?" },
        ],
        grammarPoint: {
          pattern: "何名様ですか (Nanmei-sama desu ka)",
          formulaVi: "Từ hỏi 何名 (mấy người) + 様 (hậu tố kính trọng) + ですか",
          explanationVi:
            "Khi đi nhà hàng Nhật, nhân viên không hỏi 何人ですか mà luôn nâng lịch sự lên thành 何名様 (nanmei-sama).",
          tipVi: "Bạn có thể trả lời ngắn bằng số đếm người + です, ví dụ ひとりです (1 người) hoặc ふたりです (2 người).",
        },
      },
      {
        id: "r-2",
        timeLabel: "00:06",
        timeSec: 6,
        speaker: "Minh",
        gender: "male",
        jpRuby: "一人[ひとり]です。すみません、メニューを見[み]せてください。",
        romaji: "Hitori desu. Sumimasen, menyū o misete kudasai.",
        vi: "Tôi đi 1 người. Xin lỗi, cho tôi xem thực đơn được không ạ?",
        tokens: [
          { text: "一人", reading: "ひとり", role: "N", meaningVi: "Một người (đếm đặc biệt)" },
          { text: "メニュー", role: "N", meaningVi: "Thực đơn" },
          { text: "を", role: "Part", meaningVi: "Trợ từ tân ngữ" },
          { text: "見せて", reading: "みせて", role: "V", meaningVi: "Cho xem (V-て của 見せる)", conjugatableWord: "見る" },
          { text: "ください", role: "Aux", meaningVi: "Xin hãy..." },
        ],
        grammarPoint: {
          pattern: "Vて + ください (Xin hãy làm gì)",
          formulaVi: "Động từ chia thể て (見せる → 見せて) + ください",
          explanationVi:
            "Dùng để đề nghị/nhờ vả người khác làm hành động nào đó một cách lịch sự. Phân biệt: 見る (nhìn/tự xem) còn 見せる (cho ai đó xem).",
          tipVi: "Nhớ biến âm số đếm người: 1 người đọc là ひとり (hitori), không đọc là いちにん!",
        },
      },
      {
        id: "r-3",
        timeLabel: "00:13",
        timeSec: 13,
        speaker: "Nhân viên",
        gender: "female",
        jpRuby: "はい、どうぞ。おすすめは醤油[しょうゆ]ラーメンですよ。",
        romaji: "Hai, dōzo. Osusume wa shōyu rāmen desu yo.",
        vi: "Vâng, xin mời anh. Món gợi ý hôm nay là Ramen nước tương đấy ạ.",
        tokens: [
          { text: "おすすめ", role: "N", meaningVi: "Món đề xuất / bán chạy nhất" },
          { text: "は", role: "Part", meaningVi: "Trợ từ chủ đề câu" },
          { text: "醤油ラーメン", reading: "しょうゆらーめん", role: "N", meaningVi: "Mì Ramen vị xì dầu" },
          { text: "ですよ", role: "Aux", meaningVi: "Đấy ạ (nhấn thông tin mới)" },
        ],
        grammarPoint: {
          pattern: "Danh từ + は + Danh từ + ですよ",
          formulaVi: "Chủ đề A + は + Nội dung B + ですよ",
          explanationVi:
            "Đuôi từ 「よ」 cuối câu mang sắc thái truyền đạt thông tin hữu ích mà người nghe chưa biết một cách thân thiện.",
          tipVi: "Khi không biết gọi gì ở quán Nhật, hãy hỏi: 「おすすめは何ですか」(Món đặc sản/gợi ý là gì vậy ạ?).",
        },
      },
      {
        id: "r-4",
        timeLabel: "00:20",
        timeSec: 20,
        speaker: "Minh",
        gender: "male",
        jpRuby: "そのラーメンは辛[から]いですか。",
        romaji: "Sono rāmen wa karai desu ka.",
        vi: "Tô Ramen đó có cay không ạ?",
        tokens: [
          { text: "その", role: "Expr", meaningVi: "Cái ... đó (gần người nghe)" },
          { text: "ラーメン", role: "N", meaningVi: "Mì Ramen" },
          { text: "は", role: "Part", meaningVi: "Chủ đề" },
          { text: "辛い", reading: "からい", role: "Adj", meaningVi: "Cay (Tính từ い)", conjugatableWord: "高い" },
          { text: "ですか", role: "Aux", meaningVi: "Câu hỏi xác nhận" },
        ],
        grammarPoint: {
          pattern: "その N は [Tính từ い] ですか",
          formulaVi: "Chỉ định từ その + Danh từ + は + Tính từ đuôi い + ですか",
          explanationVi:
            "Chữ Hán 「辛」 đọc là からい (cay), chú ý đừng nhầm với nghĩa khác khi đứng riêng ở văn viết là つらい (khổ sở/khó khăn).",
          tipVi: "Nhóm chỉ định từ: この (gần tôi) · その (gần bạn) · あの (xa cả hai).",
        },
      },
      {
        id: "r-5",
        timeLabel: "00:26",
        timeSec: 26,
        speaker: "Nhân viên",
        gender: "female",
        jpRuby: "いいえ、あまり辛[から]くないです。とても美味[おい]しいですよ。",
        romaji: "Iie, amari karakunai desu. Totemo oishii desu yo.",
        vi: "Dạ không, không cay lắm đâu ạ. Ngon lắm đấy ạ!",
        tokens: [
          { text: "あまり", role: "Expr", meaningVi: "Không ... lắm (đi với phủ định)" },
          { text: "辛くない", reading: "からくない", role: "Adj", meaningVi: "Không cay (bỏ い + くない)" },
          { text: "とても", role: "Expr", meaningVi: "Rất (đi với khẳng định)" },
          { text: "美味しい", reading: "おいしい", role: "Adj", meaningVi: "Ngon", conjugatableWord: "美味しい" },
        ],
        grammarPoint: {
          pattern: "あまり + Tính từ phủ định (～くないです)",
          formulaVi: "あまり + [Tính từ い bỏ い + くないです]",
          explanationVi:
            "Phó từ 「あまり」 bắt buộc phải đi kèm câu phủ định ở cuối, mang nghĩa giảm nhẹ 'không đến mức lắm'. Còn 「とても」 đi với khẳng định ('rất').",
          tipVi: "Tuyệt đối tránh sai: không nói あまり辛いです mà phải chia phủ định thành 辛くないです!",
        },
      },
      {
        id: "r-6",
        timeLabel: "00:34",
        timeSec: 34,
        speaker: "Minh",
        gender: "male",
        jpRuby: "じゃあ、醤油[しょうゆ]ラーメンと緑茶[りょくちゃ]をひとつずつにします。",
        romaji: "Jā, shōyu rāmen to ryokucha o hitotsu zutsu ni shimasu.",
        vi: "Vậy tôi chọn 1 tô Ramen nước tương và 1 ly trà xanh ạ.",
        tokens: [
          { text: "じゃあ", role: "Expr", meaningVi: "Vậy thì..." },
          { text: "と", role: "Part", meaningVi: "Và (liệt kê hết danh từ)" },
          { text: "ひとつずつ", role: "Expr", meaningVi: "Mỗi thứ 1 phần" },
          { text: "にします", role: "V", meaningVi: "Quyết định chọn món này", conjugatableWord: "する" },
        ],
        grammarPoint: {
          pattern: "Danh từ + にします (Chốt lựa chọn)",
          formulaVi: "Món/Phương án lựa chọn + にします",
          explanationVi:
            "Mẫu câu vàng khi gọi đồ ăn/thức uống tại Nhật! 「～にします」 thể hiện quyết định chọn thứ gì sau khi cân nhắc thực đơn.",
          tipVi: "Thêm 「～ずつ」 sau số lượng mang nghĩa 'mỗi loại ... cái' (ひとつずつ = mỗi món 1 phần).",
        },
      },
      {
        id: "r-7",
        timeLabel: "00:41",
        timeSec: 41,
        speaker: "Minh",
        gender: "male",
        jpRuby: "すみません、お会計[かいけい]をお願[ねが]いします。",
        romaji: "Sumimasen, okaikei o onegai shimasu.",
        vi: "Xin lỗi, cho tôi thanh toán hóa đơn ạ.",
        tokens: [
          { text: "お会計", reading: "おかいけい", role: "N", meaningVi: "Việc tính tiền (kính ngữ お)" },
          { text: "を", role: "Part", meaningVi: "Trợ từ tân ngữ" },
          { text: "お願いします", reading: "おねがいします", role: "Expr", meaningVi: "Làm ơn / Xin nhờ ạ" },
        ],
        grammarPoint: {
          pattern: "Danh từ + をお願いします",
          formulaVi: "Đồ vật / Yêu cầu + を + お願いします",
          explanationVi:
            "Cách nhờ vả hoặc gọi tính tiền trang trọng, tự nhiên hơn nhiều so với ください khi giao dịch ở cửa hàng, quầy lễ tân.",
          tipVi: "Một cụm tương đương cực phổ biến ở Nhật khi tính tiền là 「お勘定お願いします」 hoặc đơn giản 「お会計お願いします」.",
        },
      },
    ],
    comprehensionQuiz: [
      {
        id: "rq-1",
        questionVi: "Nhân viên dùng từ nào để hỏi số lượng khách một cách lịch sự?",
        options: ["何人ですか", "何名様ですか", "いくらですか"],
        correctIndex: 1,
        explanationVi: "「何名様 (なんめいさま)」 là kính ngữ chuyên dùng trong nhà hàng Nhật.",
      },
      {
        id: "rq-2",
        questionVi: "Mẫu câu chốt món ăn ngay tại bàn là mẫu nào?",
        options: ["N + にします", "N + をあげます", "N + にあります"],
        correctIndex: 0,
        explanationVi: "「〜にします」 diễn tả quyết định chọn món (tôi chọn món này).",
      },
      {
        id: "rq-3",
        questionVi: "Khi muốn thanh toán tại quầy/bàn, Minh nói câu nào?",
        options: ["お会計をお願いします", "いらっしゃいませ", "ごちそうさまでした"],
        correctIndex: 0,
        explanationVi: "「お会計をお願いします」 là câu gọi tính tiền tự nhiên, chuẩn phép lịch sự.",
      },
    ],
  },
  {
    id: "vid-shinjuku-train",
    slug: "hoi-duong-ga-shinjuku",
    level: "N5",
    episodeNo: 2,
    titleVi: "Đi tàu điện & Hỏi đường tại ga Shinjuku",
    titleJp: "新宿駅で電車に乗って道を聞く",
    sceneLabel: "Cổng soát vé ga Shinjuku · Buổi sáng",
    backdropImage: "/images/japan-matsuri-games.webp",
    durationLabel: "00:46",
    summaryVi:
      "Học cách hỏi đường tới trạm/cửa hàng, sử dụng trợ từ phương tiện で, điểm đi lên tàu に và nối chuỗi hành động bằng ～てから.",
    sampleYoutubeNote: "Từ khóa YouTube: 日本語 道案内 駅 会話 N5",
    lines: [
      {
        id: "s-1",
        timeLabel: "00:00",
        timeSec: 0,
        speaker: "Minh",
        gender: "male",
        jpRuby: "すみません、山手線[やまのてせん]の乗[の]り場[ば]はどこですか。",
        romaji: "Sumimasen, Yamanote-sen no noriba wa doko desu ka.",
        vi: "Xin lỗi cho tôi hỏi, sân ga tuyến Yamanote ở đâu vậy ạ?",
        tokens: [
          { text: "山手線", reading: "やまのてせん", role: "N", meaningVi: "Tuyến tàu Yamanote" },
          { text: "の", role: "Part", meaningVi: "Của (bổ danh từ)" },
          { text: "乗り場", reading: "のりば", role: "N", meaningVi: "Nơi lên tàu / trạm chờ" },
          { text: "は", role: "Part", meaningVi: "Chủ đề" },
          { text: "どこですか", role: "Expr", meaningVi: "Ở đâu ạ?" },
        ],
        grammarPoint: {
          pattern: "A の B は どこですか",
          formulaVi: "Địa điểm / Tuyến đường A + の + 乗り場 + は + どこですか",
          explanationVi:
            "Ghép gốc thể ます (乗ります → 乗り) với 場 (nơi chốn) tạo thành danh từ 乗り場 (nơi lên xe/tàu). Rất tiện khi tìm xe buýt hoặc sân ga!",
          tipVi: "Tương tự có 売り場 (quầy bán hàng), 待ち合わせ場所 (điểm hẹn).",
        },
      },
      {
        id: "s-2",
        timeLabel: "00:07",
        timeSec: 7,
        speaker: "Nhân viên ga",
        gender: "female",
        jpRuby: "あの階段[かいだん]を下[お]りてから、左[ひだり]へ曲[ま]がってください。",
        romaji: "Ano kaidan o orite kara, hidari e magatte kudasai.",
        vi: "Sau khi đi xuống cầu thang đằng kia, bạn hãy rẽ sang bên trái nhé.",
        tokens: [
          { text: "階段", reading: "かいだん", role: "N", meaningVi: "Cầu thang" },
          { text: "を", role: "Part", meaningVi: "Đi qua / rời khỏi (cùng 降りる)" },
          { text: "降りて", reading: "おりて", role: "V", meaningVi: "Đi xuống", conjugatableWord: "起きる" },
          { text: "から", role: "Part", meaningVi: "Sau khi..." },
          { text: "曲がって", reading: "まがって", role: "V", meaningVi: "Rẽ, quẹo (V-て)" },
        ],
        grammarPoint: {
          pattern: "V1 て + から、V2 (Sau khi làm V1 rồi mới làm V2)",
          formulaVi: "Động từ 1 thể て + から + Hành động tiếp theo V2",
          explanationVi:
            "Nhấn mạnh trình tự trước–sau chặt chẽ: bắt buộc phải xuống cầu thang xong rồi mới rẽ trái. Chú ý động từ chỉ hướng đi qua/rời khỏi (降りる, 渡る) dùng trợ từ を!",
          tipVi: "Phân biệt 「Vてから」 (sau khi làm V) với 「N + から」 (xuất phát từ địa điểm/thời gian).",
        },
      },
      {
        id: "s-3",
        timeLabel: "00:15",
        timeSec: 15,
        speaker: "Minh",
        gender: "male",
        jpRuby: "ここからは渋谷[しぶや]まで電車[でんしゃ]で何分[なんぷん]かかりますか。",
        romaji: "Koko kara wa Shibuya made densha de nanpun kakarimasu ka.",
        vi: "Từ đây đến Shibuya đi bằng tàu điện mất khoảng bao nhiêu phút ạ?",
        tokens: [
          { text: "ここから", role: "Expr", meaningVi: "Từ chỗ này" },
          { text: "渋谷まで", reading: "しぶやまで", role: "Part", meaningVi: "Cho đến Shibuya" },
          { text: "電車で", reading: "でんしゃで", role: "Part", meaningVi: "Bằng tàu điện" },
          { text: "何分", reading: "なんぷん", role: "N", meaningVi: "Bao nhiêu phút" },
          { text: "かかりますか", role: "V", meaningVi: "Tốn (thời gian/chi phí)?" },
        ],
        grammarPoint: {
          pattern: "A から B まで + Phương tiện で + Thời gian かかります",
          formulaVi: "Điểm đầu から Điểm cuối まで + Phương tiện で + Bao lâu かかります",
          explanationVi:
            "Động từ かかります dùng để hỏi/nói về lượng thời gian hoặc tiền bạc tiêu tốn. Phương tiện di chuyển luôn gắn trợ từ 「で」.",
          tipVi: "Ngoại lệ đi bộ: không thêm で mà dùng thẳng thể て là 「歩いて」(aruite = đi bộ).",
        },
      },
      {
        id: "s-4",
        timeLabel: "00:23",
        timeSec: 23,
        speaker: "Nhân viên ga",
        gender: "female",
        jpRuby: "７分[ななふん]ぐらいですよ。あそこの券売機[けんばいき]で切符[きっぷ]が買[か]えます。",
        romaji: "Nanafun gurai desu yo. Asoko no kenbaiki de kippu ga kaemasu.",
        vi: "Khoảng 7 phút thôi ạ. Bạn có thể mua vé ở máy bán vé đằng kia nhé.",
        tokens: [
          { text: "ぐらい", role: "Part", meaningVi: "Khoảng chừng" },
          { text: "券売機", reading: "けんばいき", role: "N", meaningVi: "Máy bán vé tự động" },
          { text: "で", role: "Part", meaningVi: "Ở tại (nơi mua)" },
          { text: "切符", reading: "きっぷ", role: "N", meaningVi: "Vé tàu" },
          { text: "が買えます", reading: "がかえます", role: "V", meaningVi: "Có thể mua (Thể Khả năng)", conjugatableWord: "買う" },
        ],
        grammarPoint: {
          pattern: "Danh từ + が + Động từ Khả năng (買えます)",
          formulaVi: "Đối tượng khả năng + が + V-khả năng (買う → 買える → 買えます)",
          explanationVi:
            "Khi chia động từ sang thể Khả năng (N4) hoặc nói có thể làm gì, tân ngữ đi kèm đổi từ trợ từ 「を」 sang trợ từ 「が」!",
          tipVi: "Ghi nhớ nhanh: 切符を買う (mua vé) → 切符が買える (có thể mua vé).",
        },
      },
      {
        id: "s-5",
        timeLabel: "00:31",
        timeSec: 31,
        speaker: "Minh",
        gender: "male",
        jpRuby: "Suicaカードも使[つか]うことができますか。",
        romaji: "Suica kādo mo tsukau koto ga dekimasu ka.",
        vi: "Thẻ Suica cũng có thể dùng được chứ ạ?",
        tokens: [
          { text: "Suicaカード", role: "N", meaningVi: "Thẻ tàu điện từ Suica" },
          { text: "も", role: "Part", meaningVi: "Cũng (thay cho を/が)" },
          { text: "使う", reading: "つかう", role: "V", meaningVi: "Sử dụng", conjugatableWord: "使う" },
          { text: "ことができますか", role: "Expr", meaningVi: "Có thể làm ... không?" },
        ],
        grammarPoint: {
          pattern: "Vる + ことができますか (N5 nâng cao hỏi khả năng)",
          formulaVi: "Động từ thể từ điển (V-る) + ことができます + か",
          explanationVi:
            "Nếu chưa thạo chia thể khả năng ngắn (使えます), bạn luôn có thể dùng 「Vる + ことができます」 với trợ từ 「も」 (cũng) thay thế cho が/を.",
          tipVi: "Khi hỏi tại quầy vé, 「Suicaは使えますか」 nghe càng gọn hơn nữa.",
        },
      },
      {
        id: "s-6",
        timeLabel: "00:39",
        timeSec: 39,
        speaker: "Nhân viên ga",
        gender: "female",
        jpRuby: "はい、改札口[かいさつぐち]でそのままタッチして通[とお]ってください。",
        romaji: "Hai, kaisatsuguchi de sono mama tatchi shite tōtte kudasai.",
        vi: "Vâng, bạn cứ chạm thẻ thẳng vào cổng soát vé để đi qua nhé.",
        tokens: [
          { text: "改札口", reading: "かいさつぐち", role: "N", meaningVi: "Cổng soát vé tự động" },
          { text: "そのまま", role: "Expr", meaningVi: "Cứ giữ nguyên như thế" },
          { text: "タッチして", role: "V", meaningVi: "Chạm thẻ (タッチする)" },
          { text: "通ってください", reading: "とおってください", role: "V", meaningVi: "Hãy đi qua" },
        ],
        grammarPoint: {
          pattern: "V1て + V2て ください (Chuỗi hai hành động liên tiếp)",
          formulaVi: "Động từ 1 thể て + Động từ 2 thể て + ください",
          explanationVi:
            "「そのまま」 nghĩa là giữ nguyên không cần mua vé giấy. Sau đó ghép hai động từ thể て: chạm thẻ (タッチして) rồi đi qua (通って).",
          tipVi: "Lưu ý 通る (とおる) tuy kết thúc る nhưng là Nhóm I → 通って!",
        },
      },
    ],
    comprehensionQuiz: [
      {
        id: "sq-1",
        questionVi: "Để đến tuyến Yamanote, nhân viên bảo Minh làm gì trước rồi rẽ trái?",
        options: ["Mua báo ở quầy", "Xuống cầu thang đằng kia", "Đi thẳng qua cổng phía Đông"],
        correctIndex: 1,
        explanationVi: "「階段を下りてから、左へ曲がってください」= Sau khi xuống cầu thang rồi rẽ trái.",
      },
      {
        id: "sq-2",
        questionVi: "Từ đây đi tàu đến Shibuya mất khoảng bao lâu?",
        options: ["Khoảng 7 phút", "Khoảng 17 phút", "Khoảng 25 phút"],
        correctIndex: 0,
        explanationVi: "Nhân viên trả lời 「７分ぐらいですよ」 (khoảng 7 phút).",
      },
      {
        id: "sq-3",
        questionVi: "Khi dùng thẻ Suica qua cổng soát vé, hành khách cần làm gì?",
        options: ["Đổi sang vé giấy ở quầy", "Chạm thẳng thẻ ở cổng soát vé", "Nộp phí tiền mặt cho tài xế"],
        correctIndex: 1,
        explanationVi: "「そのままタッチして通ってください」= Cứ chạm thẳng vào cổng và đi qua.",
      },
    ],
  },
  {
    id: "vid-konbini-arubaito",
    slug: "lam-them-o-konbini-n4",
    level: "N4",
    episodeNo: 3,
    titleVi: "Ca làm thêm đầu tiên tại Konbini (Cửa hàng tiện lợi)",
    titleJp: "コンビニのアルバイト初日",
    sceneLabel: "Cửa hàng tiện lợi Tokyo · Ca chiều",
    backdropImage: "/images/japan-washi-bg.webp",
    durationLabel: "00:42",
    summaryVi:
      "Ứng dụng chia thể N4 trong môi trường làm thêm tại Nhật: xin phép với ～てもいいですか, hối tiếc/hoàn tất ～てしまいます và hỏi ý khách hàng.",
    sampleYoutubeNote: "Từ khóa YouTube: コンビニ バイト 日本語 会話 N4",
    lines: [
      {
        id: "k-1",
        timeLabel: "00:00",
        timeSec: 0,
        speaker: "Minh",
        gender: "male",
        jpRuby: "店長[てんちょう]、このお弁当[べんとう]を温[あたた]めてもいいですか。",
        romaji: "Tenchō, kono obentō o atatamete mo ii desu ka.",
        vi: "Cửa hàng trưởng ơi, phần cơm hộp này tôi hâm nóng lên được không ạ?",
        tokens: [
          { text: "店長", reading: "てんちょう", role: "N", meaningVi: "Cửa hàng trưởng" },
          { text: "お弁当", reading: "おべんとう", role: "N", meaningVi: "Cơm hộp bento" },
          { text: "を", role: "Part", meaningVi: "Tân ngữ" },
          { text: "温めて", reading: "あたためて", role: "V", meaningVi: "Hâm nóng (V-て)" },
          { text: "もいいですか", role: "Expr", meaningVi: "Làm ... có được không ạ?" },
        ],
        grammarPoint: {
          pattern: "Vて + もいいですか (Xin phép làm gì)",
          formulaVi: "Động từ thể て + もいいですか",
          explanationVi:
            "Mẫu câu xin phép cơ bản nhất nơi công sở/trường học. Khi trả lời đồng ý: 「はい、いいですよ」 hoặc 「ええ、どうぞ」.",
          tipVi: "Phân biệt động từ: 温める (Nhóm II: làm nóng đồ vật — ngoại động từ) vs 温まる (Nhóm I: tự nóng lên — nội động từ).",
        },
      },
      {
        id: "k-2",
        timeLabel: "00:08",
        timeSec: 8,
        speaker: "Cửa hàng trưởng",
        gender: "female",
        jpRuby: "まずお客[きゃく]さんに「温[あたた]めますか」と聞[き]いてみてください。",
        romaji: "Mazu okyaku-san ni 'Atatamemasu ka' to kiite mite kudasai.",
        vi: "Trước tiên, em hãy thử hỏi khách xem 'Quý khách có muốn hâm nóng không ạ?' nhé.",
        tokens: [
          { text: "お客さん", reading: "おきゃくさん", role: "N", meaningVi: "Quý khách hàng" },
          { text: "に", role: "Part", meaningVi: "Hỏi tới ai (hướng tác động)" },
          { text: "と", role: "Part", meaningVi: "Trích dẫn lời nói" },
          { text: "聞いて", reading: "きいて", role: "V", meaningVi: "Hỏi (聴く/聞く)" },
          { text: "みてください", role: "V", meaningVi: "Hãy thử làm xem sao", conjugatableWord: "見る" },
        ],
        grammarPoint: {
          pattern: "Vて + みる + ください (Hãy thử làm...)",
          formulaVi: "Động từ thể て + みる (chia sang て + ください → みてください)",
          explanationVi:
            "Ghép 「て + みる」 diễn tả việc thử làm một việc gì xem kết quả thế nào. Ở đây hai thể て lồng ghép tự nhiên: 聞いて (hỏi) + みて (thử) + ください (hãy).",
          tipVi: "Người nói hỏi ai dùng trợ từ 「に」 (hỏi khách → お客さんに聞く).",
        },
      },
      {
        id: "k-3",
        timeLabel: "00:16",
        timeSec: 16,
        speaker: "Minh",
        gender: "male",
        jpRuby: "すみません、レシートを間違[まちが]えてしまいました！",
        romaji: "Sumimasen, reshīto o machigaete shimaimashita!",
        vi: "Xin lỗi ạ, em lỡ in nhầm hóa đơn mất rồi!",
        tokens: [
          { text: "レシート", role: "N", meaningVi: "Hóa đơn / biên lai" },
          { text: "を", role: "Part", meaningVi: "Tân ngữ" },
          { text: "間違えて", reading: "まちがえて", role: "V", meaningVi: "Làm sai, nhầm lẫn (Nhóm II)" },
          { text: "しまいました", role: "Aux", meaningVi: "Lỡ làm mất rồi (hối tiếc)" },
        ],
        grammarPoint: {
          pattern: "Vて + しまいました (Lỡ làm mất rồi / Hoàn tất triệt để)",
          formulaVi: "Động từ thể て + しまう (chia lịch sự quá khứ: しまいました)",
          explanationVi:
            "Có 2 nghĩa chính ở N4: (1) Sự hối tiếc, lỡ làm sai ngoài ý muốn ('mất rồi'); (2) Hoàn tất xong xuôi 100% việc gì đó.",
          tipVi: "Trong hội thoại thân mật với bạn bè, 「てしまう」 thường rút gọn thành 「ちゃう」, ví dụ 間違えちゃった!",
        },
      },
      {
        id: "k-4",
        timeLabel: "00:24",
        timeSec: 24,
        speaker: "Cửa hàng trưởng",
        gender: "female",
        jpRuby: "大丈夫[だいじょうぶ]ですよ。次[つぎ]からはバーコードをゆっくり確認[かくにん]しましょう。",
        romaji: "Daijōbu desu yo. Tsugi kara wa bākōdo o yukkuri kakunin shimashō.",
        vi: "Không sao đâu. Từ lần sau em hãy kiểm tra mã vạch từ từ cẩn thận hơn nhé.",
        tokens: [
          { text: "大丈夫ですよ", reading: "だいじょうぶですよ", role: "Expr", meaningVi: "Không sao đâu ạ" },
          { text: "次から", reading: "つぎから", role: "Part", meaningVi: "Từ lần tiếp theo" },
          { text: "ゆっくり", role: "Expr", meaningVi: "Chậm rãi, cẩn thận" },
          { text: "確認しましょう", reading: "かくにんしましょう", role: "V", meaningVi: "Hãy cùng xác nhận (V-ましょう)", conjugatableWord: "確認する" },
        ],
        grammarPoint: {
          pattern: "Vましょう (Đề nghị nhẹ nhàng / Nhắc nhở mang tính đồng hành)",
          formulaVi: "Động từ gốc ます bỏ ます + ましょう",
          explanationVi:
            "Quản lý Nhật rất hay dùng 「〜ましょう」 thay vì ra lệnh trực tiếp để tạo cảm giác đồng đội, giúp nhân viên mới bớt áp lực khi lỡ sai.",
          tipVi: "「次からは」 nhấn mạnh từ lần này trở đi sẽ cải thiện.",
        },
      },
      {
        id: "k-5",
        timeLabel: "00:31",
        timeSec: 31,
        speaker: "Minh",
        gender: "male",
        jpRuby: "はい、お箸[はし]と袋[ふくろ]も忘[わす]れずに入[い]れておきます。",
        romaji: "Hai, ohashi to fukuro mo wasurezu ni irete okimasu.",
        vi: "Vâng, em cũng sẽ bỏ sẵn đũa và túi vào luôn mà không quên đâu ạ.",
        tokens: [
          { text: "お箸", reading: "おはし", role: "N", meaningVi: "Đôi đũa" },
          { text: "忘れずに", reading: "わすれずに", role: "V", meaningVi: "Mà không quên (V-ずに)" },
          { text: "入れておきます", reading: "いれておきます", role: "V", meaningVi: "Bỏ sẵn vào trước (V-ておく)" },
        ],
        grammarPoint: {
          pattern: "Vない bỏ ない + ずに (Làm B mà không làm A) & Vて + おきます (Chuẩn bị trước)",
          formulaVi: "忘れない → 忘れずに / 入れる → 入れておきます",
          explanationVi:
            "Mẫu N4 cực xịn: 「V-ずに」 lịch sự và súc tích hơn 「ないで」; kết hợp 「〜ておきます」 thể hiện tác phong chuẩn bị sẵn sàng cho khách.",
          tipVi: "Bất quy tắc: する → せず(に).",
        },
      },
      {
        id: "k-6",
        timeLabel: "00:38",
        timeSec: 38,
        speaker: "Cửa hàng trưởng",
        gender: "female",
        jpRuby: "その調子[ちょうし]です！今日[きょう]も一緒[いっしょ]に頑張[がんば]りましょう。",
        romaji: "Sono chōshi desu! Kyō mo issho ni ganbarimashō.",
        vi: "Đúng tinh thần đó rồi! Hôm nay chúng ta cùng cố gắng nhé.",
        tokens: [
          { text: "その調子", reading: "そのちょうし", role: "Expr", meaningVi: "Đúng phong độ / nhịp độ đó" },
          { text: "一緒に", reading: "いっしょに", role: "Expr", meaningVi: "Cùng nhau" },
          { text: "頑張りましょう", reading: "がんばりましょう", role: "V", meaningVi: "Hãy cùng cố gắng nào", conjugatableWord: "頑張る" },
        ],
        grammarPoint: {
          pattern: "その調子です (Khích lệ đúng phong độ)",
          formulaVi: "Cụm khích lệ chuẩn Nhật tại nơi làm việc / thể thao",
          explanationVi:
            "「調子 (ちょうし)」 nghĩa là tình trạng, nhịp điệu. Khen ai đó làm tốt tiến bộ nhanh bằng 「その調子！」 rất tự nhiên.",
          tipVi: "Động từ 頑張る (がんばる) kết thúc る nhưng thuộc Nhóm I → 頑張って!",
        },
      },
    ],
    comprehensionQuiz: [
      {
        id: "kq-1",
        questionVi: "Câu nào thể hiện thái độ hối tiếc vì Minh lỡ in nhầm hóa đơn?",
        options: ["温めてもいいですか", "間違えてしまいました", "確認しましょう"],
        correctIndex: 1,
        explanationVi: "「Vて + しまいました」 diễn tả sự hối tiếc khi lỡ làm sai.",
      },
      {
        id: "kq-2",
        questionVi: "Để nhớ bỏ đũa và túi sẵn mà không quên, Minh dùng 2 cấu trúc nào?",
        options: ["〜ずに + 〜ておきます", "〜たばかり + 〜すぎる", "〜かもしれない + 〜はず"],
        correctIndex: 0,
        explanationVi: "「忘れずに」(không quên) và 「入れておきます」(bỏ sẵn chuẩn bị trước).",
      },
      {
        id: "kq-3",
        questionVi: "Cửa hàng trưởng khuyên Minh điều gì khi xử lý lỗi?",
        options: ["Nghỉ việc ngay lập tức", "Kiểm tra mã vạch từ từ ở lần sau", "Trừ vào lương"],
        correctIndex: 1,
        explanationVi: "「次からはバーコードをゆっくり確認しましょう」.",
      },
    ],
  },
  {
    id: "vid-kyoto-culture",
    slug: "van-hoa-nhat-kyoto-n3",
    level: "N3",
    episodeNo: 4,
    titleVi: "Chuyến đi Kyoto & Văn hóa Honne–Tatemae (N4–N3)",
    titleJp: "京都旅行と日本の本音・建前",
    sceneLabel: "Quán trà Matcha cổ Kyoto · Buổi chiều",
    backdropImage: "/images/japan-hero-fuji.webp",
    durationLabel: "00:40",
    summaryVi:
      "Luyện nghe giao tiếp N4–N3: kể trải nghiệm với ～たことがある, giữ thói quen ～ようにしている, cảm ơn ～おかげで và cách người Nhật nói giảm nói tránh.",
    sampleYoutubeNote: "Từ khóa YouTube: 日本文化 本音と建前 京都 会話 N3",
    lines: [
      {
        id: "ky-1",
        timeLabel: "00:00",
        timeSec: 0,
        speaker: "Bạn Nhật (Aoi)",
        gender: "female",
        jpRuby: "ミンさんは京都[きょうと]へ行[い]ったことがありますか。",
        romaji: "Min-san wa Kyōto e itta koto ga arimasu ka.",
        vi: "Minh đã từng đi Kyoto bao giờ chưa?",
        tokens: [
          { text: "京都へ", reading: "きょうとへ", role: "Part", meaningVi: "Hướng tới Kyoto" },
          { text: "行った", reading: "いった", role: "V", meaningVi: "Đã đi (bất quy tắc của 行く)", conjugatableWord: "行く" },
          { text: "ことがありますか", role: "Expr", meaningVi: "Đã từng có kinh nghiệm ... chưa?" },
        ],
        grammarPoint: {
          pattern: "Vた + ことがあります (Đã từng làm gì)",
          formulaVi: "Động từ thể た (quá khứ ngắn) + ことがあります",
          explanationVi:
            "Dùng để hỏi hoặc kể về kinh nghiệm từng trải qua trong đời. Lưu ý ngoại lệ kinh điển của 行く là 行った (itta), tuyệt đối không chia いいた!",
          tipVi: "Phân biệt: Vたことがある (từng trải nghiệm quá khứ) ≠ Vることがある (thỉnh thoảng có lúc làm).",
        },
      },
      {
        id: "ky-2",
        timeLabel: "00:08",
        timeSec: 8,
        speaker: "Minh",
        gender: "male",
        jpRuby: "ええ、去年[きょねん]のお寺[てら]はとても静[しず]かで綺麗[きれい]でしたよ。",
        romaji: "Ē, kyonen no otera wa totemo shizuka de kirei deshita yo.",
        vi: "Có rồi, ngôi chùa năm ngoái vừa yên tĩnh lại vừa đẹp lắm luôn.",
        tokens: [
          { text: "お寺", reading: "おてら", role: "N", meaningVi: "Ngôi chùa" },
          { text: "静かで", reading: "しずかで", role: "Adj", meaningVi: "Yên tĩnh và... (nối Tính từ な)", conjugatableWord: "静か" },
          { text: "綺麗でした", reading: "きれいでした", role: "Adj", meaningVi: "Đã rất đẹp (quá khứ Tính từ な)", conjugatableWord: "綺麗" },
        ],
        grammarPoint: {
          pattern: "Nối hai Tính từ な bằng ～で + Chia quá khứ ～でした",
          formulaVi: "Tính từ な (bỏ な + で) + Tính từ 2 + でした",
          explanationVi:
            "Bẫy hay gặp nhất: 綺麗 (kirei) có âm い cuối nhưng là Tính từ đuôi な! Vì vậy khi nối câu phải dùng 「綺麗で」(không phải 綺麗くて) và quá khứ là 「綺麗でした」.",
          tipVi: "Xem full bảng chia 9 dạng của 静か và 綺麗 ngay tại Phòng Chia Thể!",
        },
      },
      {
        id: "ky-3",
        timeLabel: "00:16",
        timeSec: 16,
        speaker: "Minh",
        gender: "male",
        jpRuby: "葵[あおい]さんのおかげで、日本語[にほんご]で話[はな]せるようになりました。",
        romaji: "Aoi-san no okage de, nihongo de hanaseru yō ni narimashita.",
        vi: "Nhờ có Aoi mà mình đã có thể nói chuyện bằng tiếng Nhật được rồi đấy.",
        tokens: [
          { text: "のおかげで", role: "Part", meaningVi: "Nhờ có... (kết quả tích cực)" },
          { text: "話せる", reading: "はなせる", role: "V", meaningVi: "Có thể nói (Khả năng của 話す)", conjugatableWord: "話す" },
          { text: "ようになりました", role: "Expr", meaningVi: "Đã trở nên có thể..." },
        ],
        grammarPoint: {
          pattern: "N + のおかげで ＆ V-khả năng + ようになりました",
          formulaVi: "Danh từ + のおかげで (Nhờ có) / V-ru・V-ない + ようになる (Biến đổi trạng thái)",
          explanationVi:
            "Hai mẫu N4–N3 cực kỳ đắt giá: 「～のおかげで」 tri ân nguyên nhân mang lại kết quả tốt (ngược với ～のせいで đổ lỗi kết quả xấu). 「V-khả năng + ようになる」 chỉ từ chỗ trước kia chưa làm được nay đã làm được!",
          tipVi: "Tự luyện chia 話せる → 話せるように bằng cách nhấn vào nút Từ vựng/Chia thể bên dưới!",
        },
      },
      {
        id: "ky-4",
        timeLabel: "00:23",
        timeSec: 23,
        speaker: "Bạn Nhật (Aoi)",
        gender: "female",
        jpRuby: "そう言[い]ってもらえると嬉[うれ]しいです。ちなみに、京都[きょうと]で驚[おどろ]いたことはありますか。",
        romaji: "Sō itte moraeru to ureshii desu. Chinami ni, Kyōto de odoroita koto wa arimasu ka.",
        vi: "Nghe Minh nói vậy mình vui lắm. Nhân tiện thì có điều gì khiến bạn ngạc nhiên ở Kyoto không?",
        tokens: [
          { text: "言ってもらえると", reading: "いってもらえると", role: "V", meaningVi: "Nếu được bạn nói vậy (Khả năng của もらう)" },
          { text: "ちなみに", role: "Expr", meaningVi: "Nhân tiện đây (chuyển mạch câu chuyện)" },
          { text: "驚いたこと", reading: "おどろいたこと", role: "V", meaningVi: "Điều làm bản thân ngạc nhiên" },
        ],
        grammarPoint: {
          pattern: "Vて + もらえる + と ＆ ちなみに (Liên từ chuyển ý N3)",
          formulaVi: "Vて + もらえる (nhận được thiện ý từ ai đó) + と (hễ/nếu)",
          explanationVi:
            "Thay vì nói 直 nói thẳng「うれしい」, người Nhật lồng 「言ってもらえると」(nhờ được bạn nói cho nghe như thế) rất mềm mại và lịch thiệp.",
          tipVi: "「ちなみに」 là từ nối N3 tuyệt hay để hỏi thêm chi tiết liên quan mà không bị cụt.",
        },
      },
      {
        id: "ky-5",
        timeLabel: "00:31",
        timeSec: 31,
        speaker: "Minh",
        gender: "male",
        jpRuby: "ええ、はっきり断[ことわ]らずに、優[やさ]しく遠回[とおまわ]しに表現[ひょうげん]するところですね。",
        romaji: "Ē, hakkiri kotowarazu ni, yasashiku tōmawashi ni hyōgen suru tokoro desu ne.",
        vi: "Có chứ, đó là việc mọi người không từ chối thẳng thừng mà diễn đạt khéo léo vòng vo nhẹ nhàng.",
        tokens: [
          { text: "はっきり", role: "Expr", meaningVi: "Rõ ràng, thẳng thắn" },
          { text: "断らずに", reading: "ことわらずに", role: "V", meaningVi: "Mà không từ chối" },
          { text: "遠回しに", reading: "とおまわしに", role: "Expr", meaningVi: "Một cách vòng vo, gián tiếp" },
          { text: "ところですね", role: "Part", meaningVi: "Chính điểm đó đấy" },
        ],
        grammarPoint: {
          pattern: "Vない bỏ ない + ずに ＆ ～ところ (Điểm / Khía cạnh N3)",
          formulaVi: "Mệnh đề bổ nghĩa danh từ + ところですね (Cái điểm/khía cạnh đó nhỉ)",
          explanationVi:
            "「遠回しに言う」 (nói vòng vo) là đặc trưng văn hóa Kyoto & 本音・建前 (Honne–Tatemae): tránh làm mất lòng người nghe.",
          tipVi: "Tính từ 優しい (dịu dàng) chuyển thành phó từ 優しく trước động từ.",
        },
      },
      {
        id: "ky-6",
        timeLabel: "00:37",
        timeSec: 37,
        speaker: "Bạn Nhật (Aoi)",
        gender: "female",
        jpRuby: "なるほど。日本[にほん]の空気[くうき]を読[よ]む文化[ぶんか]をよく理解[りかい]していますね！",
        romaji: "Naruhodo. Nihon no kūki o yomu bunka o yoku rikai shite imasu ne!",
        vi: "Ra vậy! Minh hiểu rất sâu sắc văn hóa 'đọc bầu không khí' của Nhật Bản rồi đấy!",
        tokens: [
          { text: "空気を読む", reading: "くうきをよむ", role: "Expr", meaningVi: "'Đọc bầu không khí' / tinh tế cảm nhận ngữ cảnh" },
          { text: "よく", role: "Expr", meaningVi: "Rất rõ / kỹ" },
          { text: "理解しています", reading: "りかいしています", role: "V", meaningVi: "Đang hiểu rõ (trạng thái tiếp diễn)" },
        ],
        grammarPoint: {
          pattern: "空気を読む (Thành ngữ văn hóa N3) ＆ Vて + いる (Trạng thái nhận thức)",
          formulaVi: "Động từ nhận thức (知る, 理解する, 覚える) luôn dùng ở thể ています!",
          explanationVi:
            "Ở Nhật, động từ chỉ tri thức ('hiểu', 'biết') khi muốn nói hiện đang biết/hiểu bắt buộc phải chia 「理解しています / 知っています」 chứ không dùng dạng 理解します.",
          tipVi: "Từ khóa văn hóa KY = 空気読めない (người không biết nhìn sắc mặt hoàn cảnh).",
        },
      },
    ],
    comprehensionQuiz: [
      {
        id: "kyq-1",
        questionVi: "Minh đã cảm nhận ngôi chùa ở Kyoto năm ngoái như thế nào?",
        options: ["Đông đúc và đắt đỏ", "Yên tĩnh và rất đẹp", "Ồn ào vào buổi sáng"],
        correctIndex: 1,
        explanationVi: "「とても静かで綺麗でしたよ」 — chú ý cả 静か và 綺麗 đều là Tính từ đuôi な.",
      },
      {
        id: "kyq-2",
        questionVi: "Điều gì làm Minh ấn tượng nhất về văn hóa giao tiếp của người Kyoto?",
        options: ["Nói thẳng không kiêng nể", "Không từ chối thẳng mà diễn đạt khéo léo vòng vo", "Luôn nói bằng tiếng Anh"],
        correctIndex: 1,
        explanationVi: "「はっきり断らずに、優しく遠回しに表現するところですね」.",
      },
      {
        id: "kyq-3",
        questionVi: "Cụm thành ngữ 「空気を読む」 trong bài mang nghĩa gì?",
        options: ["Dự báo thời tiết", "Tinh tế đọc hiểu bầu không khí & tâm ý đối phương", "Luyện thở trước khi phát biểu"],
        correctIndex: 1,
        explanationVi: "Đây là nét văn hóa Honne–Tatemae nổi tiếng tại Nhật Bản.",
      },
    ],
  },
  {
    id: "vid-interview-n2",
    slug: "phong-van-cong-ty-nhat-n2",
    level: "N2",
    episodeNo: 5,
    titleVi: "Phỏng vấn công ty Nhật & Kính ngữ thực chiến (N3–N2)",
    titleJp: "日系企業の面接と敬語実践",
    sceneLabel: "Phòng họp công ty IT Tokyo · Buổi sáng",
    backdropImage: "/images/japan-matsuri-games.webp",
    durationLabel: "00:38",
    summaryVi:
      "Làm chủ kính ngữ công sở và cấu trúc lập luận N3–N2: いただく, おっしゃる, ～ようにしています và ～わけではない.",
    sampleYoutubeNote: "Từ khóa YouTube: 日本語 面接 敬語 ビジネス会話 N2",
    lines: [
      {
        id: "i-1",
        timeLabel: "00:00",
        timeSec: 0,
        speaker: "Nhà tuyển dụng",
        gender: "female",
        jpRuby: "本日[ほんじつ]はお忙[いそが]しい中[なか]、お越[こ]しいただきありがとうございます。",
        romaji: "Honjitsu wa oisogashii naka, okoshi itadaki arigatō gozaimasu.",
        vi: "Cảm ơn bạn đã dành thời gian bận rộn đến tham dự buổi hôm nay.",
        tokens: [
          { text: "本日", reading: "ほんじつ", role: "N", meaningVi: "Hôm nay (trang trọng)" },
          { text: "お忙しい中", reading: "おいそがしいなか", role: "Expr", meaningVi: "Giữa lúc bận rộn" },
          { text: "お越しいただき", reading: "おこしいただき", role: "V", meaningVi: "Nhận được việc quý vị đến (Khiêm nhường ngữ)" },
        ],
        grammarPoint: {
          pattern: "お～いただき + ありがとうございます",
          formulaVi: "お + V-ます (hoặc cụm kính ngữ お越し) + いただく",
          explanationVi:
            "「お越しいただく」 là cách nói cực kỳ trang trọng thay cho 来てくれて (đến cho mình). Dùng thường xuyên trong email kinh doanh và phỏng vấn.",
          tipVi: "Khi người Nhật cảm ơn bằng câu này, bạn có thể đáp lại ngắn gọn: 「こちらこそ、よろしくお願いいたします」.",
        },
      },
      {
        id: "i-2",
        timeLabel: "00:09",
        timeSec: 9,
        speaker: "Minh",
        gender: "male",
        jpRuby: "日本語[にほんご]が完璧[かんぺき]というわけではありませんが、毎日[まいにち]勉強[べんきょう]するようにしています。",
        romaji: "Nihongo ga kanpeki to iu wake dewa arimasen ga, mainichi benkyō suru yō ni shite imasu.",
        vi: "Không hẳn là tiếng Nhật của em đã hoàn hảo, nhưng em luôn cố gắng học đều đặn mỗi ngày.",
        tokens: [
          { text: "完璧", reading: "かんぺき", role: "Adj", meaningVi: "Hoàn hảo (Tính từ な)" },
          { text: "というわけではありません", role: "Expr", meaningVi: "Không hẳn là... (N2)" },
          { text: "勉強する", reading: "べんきょうする", role: "V", meaningVi: "Học tập", conjugatableWord: "勉強する" },
          { text: "ようにしています", role: "Expr", meaningVi: "Đang duy trì thói quen cố gắng..." },
        ],
        grammarPoint: {
          pattern: "～というわけではない ＆ Vる + ようにしている",
          formulaVi: "Mệnh đề + というわけではない (Không có nghĩa là/Không hẳn là) / V-ru + ようにしている",
          explanationVi:
            "Mẫu N2 cực chuẩn khi khiêm tốn trình bày năng lực trong phỏng vấn: phủ nhận nhẹ điều tuyệt đối ('không hẳn hoàn hảo') rồi nhấn mạnh nỗ lực duy trì thói quen ('luôn cố gắng học mỗi ngày').",
          tipVi: "Phân biệt 「Vる + ようにする」 (cố gắng tạo thói quen) với 「Vる + ようになる」 (trở nên có thể).",
        },
      },
      {
        id: "i-3",
        timeLabel: "00:19",
        timeSec: 19,
        speaker: "Nhà tuyển dụng",
        gender: "female",
        jpRuby: "先[さき]ほどおっしゃった通[とお]り、チームでの協力[きょうりょく]が大切[たいせつ]ですね。",
        romaji: "Sakihodo osshatta tōri, chīmu de no kyōryoku ga taisetsu desu ne.",
        vi: "Đúng như điều bạn vừa chia sẻ lúc nãy, sự hợp tác trong nhóm rất quan trọng nhỉ.",
        tokens: [
          { text: "先ほど", reading: "さきほど", role: "N", meaningVi: "Lúc nãy (lịch sự của さっき)" },
          { text: "おっしゃった", role: "V", meaningVi: "Đã nói (Tôn kính ngữ của 言う)" },
          { text: "通り", reading: "とおり", role: "Part", meaningVi: "Đúng như là..." },
          { text: "協力", reading: "きょうりょく", role: "N", meaningVi: "Sự hợp tác" },
        ],
        grammarPoint: {
          pattern: "Vた (Tôn kính ngữ おっしゃる) + 通り (Đúng như...)",
          formulaVi: "おっしゃる (Tôn kính ngữ của 言う) → thể た: おっしゃった + 通り",
          explanationVi:
            "Trong môi trường công ty, khi nhắc lại lời của khách hàng hoặc ứng viên/cấp trên, ta đổi 言う thành tôn kính ngữ 「おっしゃる」 rồi ghép 「通り」 (theo đúng như).",
          tipVi: "Tra cứu thêm loạt động từ Tôn kính & Khiêm nhường tại tab Cẩm nang ở Phòng Chia Thể!",
        },
      },
      {
        id: "i-4",
        timeLabel: "00:25",
        timeSec: 25,
        speaker: "Minh",
        gender: "male",
        jpRuby: "前職[ぜんしょく]では意見[いけん]を交換[こうかん]した上[うえ]で、最善[さいぜん]の解決策[かいけつさく]を見[み]つけてまいりました。",
        romaji: "Zenshoku de wa iken o kōkan shita ue de, saizen no kaiketsusaku o mitsukete mairimashita.",
        vi: "Ở công việc trước, sau khi trao đổi kỹ ý kiến với mọi người, em đã luôn tìm ra giải pháp tối ưu nhất ạ.",
        tokens: [
          { text: "交換した上で", reading: "こうかんしたうえで", role: "Expr", meaningVi: "Sau khi đã trao đổi kỹ... (N2)" },
          { text: "最善", reading: "さいぜん", role: "N", meaningVi: "Tốt nhất, tối ưu" },
          { text: "見つけてまいりました", reading: "みつけてまいりました", role: "V", meaningVi: "Đã liên tục tìm ra (Khiêm nhường của てきました)" },
        ],
        grammarPoint: {
          pattern: "Vた + 上で ＆ Vて + まいりました (Kính ngữ N2)",
          formulaVi: "V-た + 上で (trên cơ sở làm V rồi mới bước tiếp) / V-て + まいる (= てくる trang trọng)",
          explanationVi:
            "Thay vì nói 「見つけてきました」, ứng viên dùng 「見つけてまいりました」 giúp giọng văn phỏng vấn đẳng cấp hẳn lên trình độ N2 business.",
          tipVi: "Ghi nhớ: 行く・来る khi biến thành phó động từ lịch sự đổi sang まいる!",
        },
      },
      {
        id: "i-5",
        timeLabel: "00:32",
        timeSec: 32,
        speaker: "Nhà tuyển dụng",
        gender: "female",
        jpRuby: "では、弊社[へいしゃ]に入社[にゅうしゃ]された際[さい]に挑戦[ちょうせん]したいことは何[なん]ですか。",
        romaji: "Dewa, heisha ni nyūsha sareta sai ni chōsen shitai koto wa nan desu ka.",
        vi: "Vậy khi gia nhập quý công ty chúng tôi, điều bạn muốn thử sức là gì?",
        tokens: [
          { text: "弊社", reading: "へいしゃ", role: "N", meaningVi: "Công ty chúng tôi (khiêm nhường)" },
          { text: "入社された際に", reading: "にゅうしゃされたさいに", role: "Expr", meaningVi: "Vào dịp được tuyển vào công ty (Tôn kính 〜れる + 際に)" },
          { text: "挑戦したい", reading: "ちょうせんしたい", role: "V", meaningVi: "Muốn thử thách" },
        ],
        grammarPoint: {
          pattern: "V-bị động trang trọng (〜された) + 際に (Vào dịp... — N2)",
          formulaVi: "V-ru / V-ta / N の + 際に (= ときに, trang trọng)",
          explanationVi:
            "Nhà tuyển dụng vừa dùng thể bị động tôn kính nhẹ 「入社された」(bạn vào làm) ghép cùng 「際に」 thay thế cho 「とき」 văn nói.",
          tipVi: "Khi bạn nói về công ty người nghe, đổi 弊社 thành 貴社 (きしゃ — khi viết) hoặc 御社 (おんしゃ — khi nói)!",
        },
      },
      {
        id: "i-6",
        timeLabel: "00:36",
        timeSec: 36,
        speaker: "Minh",
        gender: "male",
        jpRuby: "AI技術[ぎじゅつ]を活[い]かした学習[がくしゅう]サービスの改善[かいぜん]に全力[ぜんりょく]で取[と]り組[く]ませていただきたいです。",
        romaji: "AI gijutsu o ikashita gakushū sābisu no kaizen ni zenryoku de torikumasete itadakitai desu.",
        vi: "Em rất mong được phép dốc toàn lực tham gia cải tiến dịch vụ học tập ứng dụng công nghệ AI ạ.",
        tokens: [
          { text: "活かした", reading: "いかした", role: "V", meaningVi: "Tận dụng / phát huy" },
          { text: "改善", reading: "かいぜん", role: "N", meaningVi: "Cải tiến (Kaizen)" },
          { text: "取り組ませていただきたい", reading: "とりくませていただきたい", role: "V", meaningVi: "Rất mong được phép đảm nhận (Sai khiến + いただきたい)" },
        ],
        grammarPoint: {
          pattern: "V-(s)asete itadakitai desu (Tôi rất mong được phép làm... — Đỉnh cao N2)",
          formulaVi: "Động từ thể Sai khiến chia て + いただきたいです",
          explanationVi:
            "Câu chốt phòng phỏng vấn hoàn hảo tại Nhật: kết hợp thể Sai khiến 「取り組ませる」 + khiêm nhường ngữ 「いただく」 + mong muốn 「たい」, vừa nhiệt huyết vừa rất lễ phép.",
          tipVi: "Luyện biến âm Sai khiến + いただく với mọi động từ tại Phòng Chia Thể!",
        },
      },
    ],
    comprehensionQuiz: [
      {
        id: "iq-1",
        questionVi: "Mẫu N2 nào giúp Minh khiêm tốn thừa nhận tiếng Nhật chưa hoàn hảo?",
        options: ["〜というわけではありません", "〜に違いありません", "〜ざるを得ません"],
        correctIndex: 0,
        explanationVi: "「完璧というわけではありませんが...」 = Không hẳn là hoàn hảo, nhưng...",
      },
      {
        id: "iq-2",
        questionVi: "Khi nói với nhà tuyển dụng về công ty đối phương, bạn phải dùng từ nào thay 弊社?",
        options: ["貴社 / 御社 (おんしゃ)", "会社員", "こちら"],
        correctIndex: 0,
        explanationVi: "「弊社」(công ty mình) chỉ phía người nói dùng; nói chuyện trực tiếp với đối tác/nhà tuyển dụng dùng 「御社 (おんしゃ)」!",
      },
      {
        id: "iq-3",
        questionVi: "Câu chốt 「取り組ませていただきたいです」 dùng cấu trúc gì?",
        options: ["Thể Bị động + たい", "Thể Sai khiến (て) + いただきたい", "Thể Điều kiện + ほしい"],
        correctIndex: 1,
        explanationVi: "Sai khiến + いただきたい mang sắc thái 'xin phép được vinh hạnh đảm nhiệm việc...'.",
      },
    ],
  },
];
