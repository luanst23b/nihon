export type WordPos =
  | "verb-g1"
  | "verb-g2"
  | "verb-g3"
  | "adj-i"
  | "adj-na"
  | "noun";

export interface PresetConjugationWord {
  id: string;
  word: string;
  reading: string;
  romaji: string;
  meaningVi: string;
  sinoVi?: string;
  pos: WordPos;
  level: "N5" | "N4" | "N3" | "N2" | "N1";
  /** For nouns taking する or irregular notes */
  noteVi?: string;
}

export interface ConjugatedForm {
  id: string;
  tier: 1 | 2 | 3;
  tierLabel: "Cơ bản" | "Ứng dụng" | "Nâng cao";
  level: "N5" | "N4" | "N3";
  labelJp: string;
  labelVi: string;
  stem: string;
  ending: string;
  result: string;
  reading: string;
  ruleStepVi: string;
  usageVi: string;
  exampleJp: string;
  exampleVi: string;
}

export const POS_META: Record<
  WordPos,
  { label: string; jp: string; desc: string; badgeCls: string }
> = {
  "verb-g1": {
    label: "Động từ Nhóm I",
    jp: "五段動詞",
    desc: "Kết thúc bằng hàng う (う・く・ぐ・す・つ・ぬ・ぶ・む・る đặc biệt)",
    badgeCls: "border-[#b5d8c9] bg-[#e9f5ef] text-[#1e6b52]",
  },
  "verb-g2": {
    label: "Động từ Nhóm II",
    jp: "一段動詞",
    desc: "Đuôi ～いる / ～える — chỉ bỏ る rồi ghép đuôi mới, rất dễ chia!",
    badgeCls: "border-[#c4d5e8] bg-[#eef4fa] text-[#1f3a5f]",
  },
  "verb-g3": {
    label: "Động từ Nhóm III",
    jp: "不規則動詞",
    desc: "Bất quy tắc: する (làm) và 来る / くる (đến)",
    badgeCls: "border-[#f2c4be] bg-[#fff2f0] text-[#c9372c]",
  },
  "adj-i": {
    label: "Tính từ đuôi い",
    jp: "イ形容詞",
    desc: "Biến đổi trực tiếp ở âm い cuối từ (bỏ い → く・かった・くて...)",
    badgeCls: "border-[#ecd49c] bg-[#fff8e6] text-[#9f6a16]",
  },
  "adj-na": {
    label: "Tính từ đuôi な",
    jp: "ナ形容詞",
    desc: "Chia giống Danh từ với です / じゃない / だった; bổ danh từ thêm な",
    badgeCls: "border-[#f2c6d7] bg-[#fff3f7] text-[#b83260]",
  },
  noun: {
    label: "Danh từ",
    jp: "名詞",
    desc: "Khẳng định・Phủ định・Quá khứ đi kèm trợ động từ だ / です",
    badgeCls: "border-[#e5dac5] bg-[#faf5ea] text-[#5c636a]",
  },
};

export const PRESET_WORDS: PresetConjugationWord[] = [
  // Verb Group 1 (Godan)
  { id: "v-iku", word: "行く", reading: "いく", romaji: "iku", meaningVi: "đi", sinoVi: "HÀNH", pos: "verb-g1", level: "N5", noteVi: "Bất quy tắc ở thể て/た: 行って・行った (không phải いいて)." },
  { id: "v-kaku", word: "書く", reading: "かく", romaji: "kaku", meaningVi: "viết", sinoVi: "THƯ", pos: "verb-g1", level: "N5" },
  { id: "v-nomu", word: "飲む", reading: "のむ", romaji: "nomu", meaningVi: "uống", sinoVi: "ẨM", pos: "verb-g1", level: "N5" },
  { id: "v-yomu", word: "読む", reading: "よむ", romaji: "yomu", meaningVi: "đọc", sinoVi: "ĐỘC", pos: "verb-g1", level: "N5" },
  { id: "v-kau", word: "買う", reading: "かう", romaji: "kau", meaningVi: "mua", sinoVi: "MÃI", pos: "verb-g1", level: "N5" },
  { id: "v-au", word: "会う", reading: "あう", romaji: "au", meaningVi: "gặp gỡ", sinoVi: "HỘI", pos: "verb-g1", level: "N5" },
  { id: "v-matsu", word: "待つ", reading: "まつ", romaji: "matsu", meaningVi: "đợi, chờ", sinoVi: "ĐÃI", pos: "verb-g1", level: "N5" },
  { id: "v-hanasu", word: "話す", reading: "はなす", romaji: "hanasu", meaningVi: "nói chuyện", sinoVi: "THOẠI", pos: "verb-g1", level: "N5" },
  { id: "v-oyogu", word: "泳ぐ", reading: "およぐ", romaji: "oyogu", meaningVi: "bơi lội", sinoVi: "VỊNH", pos: "verb-g1", level: "N5" },
  { id: "v-asobu", word: "遊ぶ", reading: "あそぶ", romaji: "asobu", meaningVi: "đi chơi", sinoVi: "DU", pos: "verb-g1", level: "N5" },
  { id: "v-kaeru", word: "帰る", reading: "かえる", romaji: "kaeru", meaningVi: "trở về", sinoVi: "QUY", pos: "verb-g1", level: "N5", noteVi: "Đuôi える nhưng thuộc Nhóm I đặc biệt → 帰って / 帰らない." },
  { id: "v-hashiru", word: "走る", reading: "はしる", romaji: "hashiru", meaningVi: "chạy", sinoVi: "TẨU", pos: "verb-g1", level: "N5", noteVi: "Đuôi いる nhưng thuộc Nhóm I → 走って / 走らない." },
  { id: "v-shiru", word: "知る", reading: "しる", romaji: "shiru", meaningVi: "biết", sinoVi: "TRI", pos: "verb-g1", level: "N5", noteVi: "Nhóm I đặc biệt → 知って / 知らない." },
  { id: "v-hairu", word: "入る", reading: "はいる", romaji: "hairu", meaningVi: "bước vào", sinoVi: "NHẬP", pos: "verb-g1", level: "N5", noteVi: "Nhóm I đặc biệt → 入って / 入らない." },
  { id: "v-kiru", word: "切る", reading: "きる", romaji: "kiru", meaningVi: "cắt", sinoVi: "THIẾT", pos: "verb-g1", level: "N5", noteVi: "Phân biệt với 着る (mặc - Nhóm II): 切る (cắt) là Nhóm I → 切って." },
  { id: "v-aru", word: "ある", reading: "ある", romaji: "aru", meaningVi: "có (đồ vật)", pos: "verb-g1", level: "N5", noteVi: "Bất quy tắc ở thể ない: biến thẳng thành ない (không có あらない)." },
  { id: "v-tsukau", word: "使う", reading: "つかう", romaji: "tsukau", meaningVi: "sử dụng", sinoVi: "SỬ", pos: "verb-g1", level: "N5" },
  { id: "v-omou", word: "思う", reading: "おもう", romaji: "omou", meaningVi: "nghĩ", sinoVi: "TƯ", pos: "verb-g1", level: "N4" },
  { id: "v-ganbaru", word: "頑張る", reading: "がんばる", romaji: "ganbaru", meaningVi: "cố gắng", sinoVi: "NGOAN TRƯƠNG", pos: "verb-g1", level: "N4" },
  { id: "v-shinu", word: "死ぬ", reading: "しぬ", romaji: "shinu", meaningVi: "chết (duy nhất đuôi ぬ)", sinoVi: "TỬ", pos: "verb-g1", level: "N5", noteVi: "Động từ duy nhất trong tiếng Nhật hiện đại kết thúc bằng ぬ → 死んで・死んだ・死なない." },
  { id: "v-eru-need", word: "要る", reading: "いる", romaji: "iru", meaningVi: "cần thiết", sinoVi: "YẾU", pos: "verb-g1", level: "N4", noteVi: "Phân biệt với いる (ở/tồn tại - Nhóm II): 要る (cần) thuộc Nhóm I → 要って / 要らない!" },
  { id: "v-heru", word: "減る", reading: "へる", romaji: "heru", meaningVi: "giảm xuống", sinoVi: "GIẢM", pos: "verb-g1", level: "N3", noteVi: "Nhóm I đặc biệt → 減って / 減らない." },
  { id: "v-suberu", word: "滑る", reading: "すべる", romaji: "suberu", meaningVi: "trượt chân, trơn trượt", sinoVi: "HOẠT", pos: "verb-g1", level: "N4", noteVi: "Nhóm I đặc biệt → 滑って / 滑らない." },
  { id: "v-chiru", word: "散る", reading: "ちる", romaji: "chiru", meaningVi: "rụng (hoa đào), tản ra", sinoVi: "TÁN", pos: "verb-g1", level: "N3", noteVi: "Nhóm I đặc biệt → 散って / 散らない (thường dùng cho 桜が散る)." },
  { id: "v-kagiru", word: "限る", reading: "かぎる", romaji: "kagiru", meaningVi: "giới hạn, chỉ riêng", sinoVi: "HẠN", pos: "verb-g1", level: "N3", noteVi: "Nhóm I đặc biệt → 限って / 限らない." },
  { id: "v-aseru", word: "焦る", reading: "あせる", romaji: "aseru", meaningVi: "sốt ruột, vội vàng", sinoVi: "TIÊU", pos: "verb-g1", level: "N2", noteVi: "Nhóm I đặc biệt → 焦って / 焦らない." },
  { id: "v-narau", word: "習う", reading: "ならう", romaji: "narau", meaningVi: "học tập (từ thầy/ai đó)", sinoVi: "TẬP", pos: "verb-g1", level: "N5" },
  { id: "v-hataraku", word: "働く", reading: "はたらく", romaji: "hataraku", meaningVi: "làm việc", sinoVi: "ĐỘNG", pos: "verb-g1", level: "N5" },
  { id: "v-isogu", word: "急ぐ", reading: "いそぐ", romaji: "isogu", meaningVi: "vội vã", sinoVi: "CẤP", pos: "verb-g1", level: "N4" },
  { id: "v-daigaku-naosu", word: "直す", reading: "なおす", romaji: "naosu", meaningVi: "sửa chữa", sinoVi: "TRỰC", pos: "verb-g1", level: "N4" },
  { id: "v-erabu", word: "選ぶ", reading: "えらぶ", romaji: "erabu", meaningVi: "chọn lựa", sinoVi: "TUYỂN", pos: "verb-g1", level: "N4" },

  // Verb Group 2 (Ichidan)
  { id: "v-taberu", word: "食べる", reading: "たべる", romaji: "taberu", meaningVi: "ăn", sinoVi: "THỰC", pos: "verb-g2", level: "N5" },
  { id: "v-miru", word: "見る", reading: "みる", romaji: "miru", meaningVi: "xem, nhìn", sinoVi: "KIẾN", pos: "verb-g2", level: "N5" },
  { id: "v-okiru", word: "起きる", reading: "おきる", romaji: "okiru", meaningVi: "thức dậy", sinoVi: "KHỞI", pos: "verb-g2", level: "N5" },
  { id: "v-neru", word: "寝る", reading: "ねる", romaji: "neru", meaningVi: "ngủ", sinoVi: "TẨM", pos: "verb-g2", level: "N5" },
  { id: "v-oshieru", word: "教える", reading: "おしえる", romaji: "oshieru", meaningVi: "dạy, chỉ bảo", sinoVi: "GIÁO", pos: "verb-g2", level: "N5" },
  { id: "v-oboeru", word: "覚える", reading: "おぼえる", romaji: "oboeru", meaningVi: "ghi nhớ", sinoVi: "GIÁC", pos: "verb-g2", level: "N5" },
  { id: "v-akeru", word: "開ける", reading: "あける", romaji: "akeru", meaningVi: "mở ra", sinoVi: "KHAI", pos: "verb-g2", level: "N5" },
  { id: "v-deru", word: "出る", reading: "でる", romaji: "deru", meaningVi: "ra ngoài, tham gia", sinoVi: "XUẤT", pos: "verb-g2", level: "N5" },
  { id: "v-kariru", word: "借りる", reading: "かりる", romaji: "kariru", meaningVi: "mượn, vay", sinoVi: "TÁ", pos: "verb-g2", level: "N5", noteVi: "Tuy đọc giống りる nhưng 借りる thuộc Nhóm II → 借りて / 借りない!" },
  { id: "v-abiru", word: "浴びる", reading: "あびる", romaji: "abiru", meaningVi: "tắm, dội nước", sinoVi: "DỤC", pos: "verb-g2", level: "N5" },
  { id: "v-tariru", word: "足りる", reading: "たりる", romaji: "tariru", meaningVi: "đủ dùng", sinoVi: "TÚC", pos: "verb-g2", level: "N4" },
  { id: "v-shiraberu", word: "調べる", reading: "しらべる", romaji: "shiraberu", meaningVi: "tra cứu, điều tra", sinoVi: "ĐIỀU", pos: "verb-g2", level: "N4" },
  { id: "v-tsudzukeru", word: "続ける", reading: "つづける", romaji: "tsudzukeru", meaningVi: "tiếp tục", sinoVi: "TỤC", pos: "verb-g2", level: "N4" },
  { id: "v-kangaeru", word: "考える", reading: "かんがえる", romaji: "kangaeru", meaningVi: "suy nghĩ, cân nhắc", sinoVi: "KHẢO", pos: "verb-g2", level: "N4" },
  { id: "v-shinjiru", word: "信じる", reading: "しんじる", romaji: "shinjiru", meaningVi: "tin tưởng", sinoVi: "TÍN", pos: "verb-g2", level: "N3" },
  { id: "v-akirameru", word: "諦める", reading: "あきらめる", romaji: "akirameru", meaningVi: "từ bỏ", sinoVi: "ĐẾ", pos: "verb-g2", level: "N3" },
  { id: "v-mitomeru", word: "認める", reading: "みとめる", romaji: "mitomeru", meaningVi: "công nhận, thừa nhận", sinoVi: "NHẬN", pos: "verb-g2", level: "N2" },
  { id: "v-kuraberu", word: "比べる", reading: "くらべる", romaji: "kuraberu", meaningVi: "so sánh", sinoVi: "TỶ", pos: "verb-g2", level: "N4" },

  // Verb Group 3 (Irregular)
  { id: "v-suru", word: "する", reading: "する", romaji: "suru", meaningVi: "làm", pos: "verb-g3", level: "N5" },
  { id: "v-kuru", word: "来る", reading: "くる", romaji: "kuru", meaningVi: "đến", sinoVi: "LAI", pos: "verb-g3", level: "N5", noteVi: "Đọc đổi giữa く (kuru/kureba), き (kimasu/kita/kite) và こ (konai/korareru)." },
  { id: "v-benkyo", word: "勉強する", reading: "べんきょうする", romaji: "benkyousuru", meaningVi: "học tập", sinoVi: "MIỄN CƯỜNG", pos: "verb-g3", level: "N5" },
  { id: "v-renshu", word: "練習する", reading: "れんしゅうする", romaji: "renshuusuru", meaningVi: "luyện tập", sinoVi: "LUYỆN TẬP", pos: "verb-g3", level: "N4" },
  { id: "v-yoyaku", word: "予約する", reading: "よやくする", romaji: "yoyakusuru", meaningVi: "đặt trước", sinoVi: "DỰ ƯỚC", pos: "verb-g3", level: "N4" },
  { id: "v-kakunin", word: "確認する", reading: "かくにんする", romaji: "kakuninsuru", meaningVi: "xác nhận", sinoVi: "XÁC NHẬN", pos: "verb-g3", level: "N4" },
  { id: "v-soudan", word: "相談する", reading: "そうだんする", romaji: "soudansuru", meaningVi: "thảo luận, hỏi ý kiến", sinoVi: "TƯƠNG ĐÀM", pos: "verb-g3", level: "N3" },
  { id: "v-setsumei", word: "説明する", reading: "せつめいする", romaji: "setsumeisuru", meaningVi: "giải thích", sinoVi: "THUYẾT MINH", pos: "verb-g3", level: "N4" },

  // i-Adjectives
  { id: "ai-takai", word: "高い", reading: "たかい", romaji: "takai", meaningVi: "cao, đắt", sinoVi: "CAO", pos: "adj-i", level: "N5" },
  { id: "ai-oishii", word: "美味しい", reading: "おいしい", romaji: "oishii", meaningVi: "ngon", sinoVi: "MỸ VỊ", pos: "adj-i", level: "N5" },
  { id: "ai-atsui", word: "暑い", reading: "あつい", romaji: "atsui", meaningVi: "nóng (thời tiết)", sinoVi: "THỬ", pos: "adj-i", level: "N5" },
  { id: "ai-samui", word: "寒い", reading: "さむい", romaji: "samui", meaningVi: "lạnh (thời tiết)", sinoVi: "HÀN", pos: "adj-i", level: "N5" },
  { id: "ai-tanoshii", word: "楽しい", reading: "たのしい", romaji: "tanoshii", meaningVi: "vui vẻ", sinoVi: "LẠC", pos: "adj-i", level: "N5" },
  { id: "ai-muzukashii", word: "難しい", reading: "むずかしい", romaji: "muzukashii", meaningVi: "khó", sinoVi: "NAN", pos: "adj-i", level: "N5" },
  { id: "ai-yasashii", word: "優しい", reading: "やさしい", romaji: "yasashii", meaningVi: "hiền lành, dịu dàng", sinoVi: "ƯU", pos: "adj-i", level: "N4" },
  { id: "ai-warui", word: "悪い", reading: "わるい", romaji: "warui", meaningVi: "xấu, tệ", sinoVi: "ÁC", pos: "adj-i", level: "N5" },
  { id: "ai-isogashii", word: "忙しい", reading: "いそがしい", romaji: "isogashii", meaningVi: "bận rộn", sinoVi: "MANG", pos: "adj-i", level: "N5" },
  { id: "ai-natsukashii", word: "懐かしい", reading: "なつかしい", romaji: "natsukashii", meaningVi: "nhớ nhung, hoài niệm", sinoVi: "HOÀI", pos: "adj-i", level: "N3" },
  { id: "ai-ii", word: "いい", reading: "いい", romaji: "ii", meaningVi: "tốt, đẹp, được", pos: "adj-i", level: "N5", noteVi: "Khi chia biến âm quay về gốc よい → よくない / よかった / よくて!" },

  // na-Adjectives
  { id: "ana-shizuka", word: "静か", reading: "しずか", romaji: "shizuka", meaningVi: "yên tĩnh", sinoVi: "TĨNH", pos: "adj-na", level: "N5" },
  { id: "ana-kirei", word: "綺麗", reading: "きれい", romaji: "kirei", meaningVi: "đẹp, sạch sẽ", sinoVi: "LỆ", pos: "adj-na", level: "N5", noteVi: "Tuy kết thúc bằng い nhưng là Tính từ な (bổ danh từ dùng きれいな + N)!" },
  { id: "ana-genki", word: "元気", reading: "げんき", romaji: "genki", meaningVi: "khỏe mạnh, tràn đầy năng lượng", sinoVi: "NGUYÊN KHÍ", pos: "adj-na", level: "N5" },
  { id: "ana-benri", word: "便利", reading: "べんり", romaji: "benri", meaningVi: "tiện lợi", sinoVi: "TIỆN LỢI", pos: "adj-na", level: "N5" },
  { id: "ana-yuumei", word: "有名", reading: "ゆうめい", romaji: "yuumei", meaningVi: "nổi tiếng", sinoVi: "HỮU DANH", pos: "adj-na", level: "N5", noteVi: "Đuôi い nằm trong âm Hán 名(めい), thuộc Tính từ な!" },
  { id: "ana-jouzu", word: "上手", reading: "じょうず", romaji: "jouzu", meaningVi: "giỏi, khéo", sinoVi: "THƯỢNG THỦ", pos: "adj-na", level: "N5" },
  { id: "ana-shinsetsu", word: "親切", reading: "しんせつ", romaji: "shinsetsu", meaningVi: "tử tế, thân thiện", sinoVi: "THÂN THIẾT", pos: "adj-na", level: "N5" },
  { id: "ana-majime", word: "真面目", reading: "まじめ", romaji: "majime", meaningVi: "nghiêm túc, chăm chỉ", sinoVi: "CHÂN DIỆN MỤC", pos: "adj-na", level: "N4" },
  { id: "ana-hitsuyou", word: "必要", reading: "ひつよう", romaji: "hitsuyou", meaningVi: "cần thiết", sinoVi: "TẤT YẾU", pos: "adj-na", level: "N4" },
  { id: "ana-fukuzatsu", word: "複雑", reading: "ふくざつ", romaji: "fukuzatsu", meaningVi: "phức tạp", sinoVi: "PHỨC TẠP", pos: "adj-na", level: "N4" },

  // Nouns
  { id: "n-gakusei", word: "学生", reading: "がくせい", romaji: "gakusei", meaningVi: "học sinh, sinh viên", sinoVi: "HỌC SINH", pos: "noun", level: "N5" },
  { id: "n-ame", word: "雨", reading: "あめ", romaji: "ame", meaningVi: "cơn mưa", sinoVi: "VŨ", pos: "noun", level: "N5" },
  { id: "n-kaishain", word: "会社員", reading: "かいしゃいん", romaji: "kaishain", meaningVi: "nhân viên công ty", sinoVi: "HỘI XÃ VIÊN", pos: "noun", level: "N5" },
  { id: "n-yakusoku", word: "約束", reading: "やくそく", romaji: "yakusoku", meaningVi: "lời hứa, cuộc hẹn", sinoVi: "ƯỚC THÚC", pos: "noun", level: "N4" },
  { id: "n-keiken", word: "経験", reading: "けいけん", romaji: "keiken", meaningVi: "kinh nghiệm", sinoVi: "KINH NGHIỆM", pos: "noun", level: "N4" },

  // === JLPT N3 ===
  { id: "v-n3-kimeru", word: "決める", reading: "きめる", romaji: "kimeru", meaningVi: "quyết định", sinoVi: "QUYẾT", pos: "verb-g2", level: "N3" },
  { id: "v-n3-susumeru", word: "進める", reading: "すすめる", romaji: "susumeru", meaningVi: "tiến hành, xúc tiến", sinoVi: "TIẾN", pos: "verb-g2", level: "N3" },
  { id: "v-n3-mamoru", word: "守る", reading: "まもる", romaji: "mamoru", meaningVi: "bảo vệ, tuân thủ", sinoVi: "THỦ", pos: "verb-g1", level: "N3" },
  { id: "v-n3-kotowaru", word: "断る", reading: "ことわる", romaji: "kotowaru", meaningVi: "từ chối", sinoVi: "ĐOẠN", pos: "verb-g1", level: "N3" },
  { id: "v-n3-sankasuru", word: "参加する", reading: "さんかする", romaji: "sankasuru", meaningVi: "tham gia", sinoVi: "THAM GIA", pos: "verb-g3", level: "N3" },
  { id: "v-n3-junbisuru", word: "準備する", reading: "じゅんびする", romaji: "junbisuru", meaningVi: "chuẩn bị", sinoVi: "CHUẨN BỊ", pos: "verb-g3", level: "N3" },
  { id: "ai-n3-kanashii", word: "悲しい", reading: "かなしい", romaji: "kanashii", meaningVi: "buồn bã", sinoVi: "BI", pos: "adj-i", level: "N3" },
  { id: "ai-n3-kibishii", word: "厳しい", reading: "きびしい", romaji: "kibishii", meaningVi: "nghiêm khắc, khắt khe", sinoVi: "NGHIÊM", pos: "adj-i", level: "N3" },
  { id: "ana-n3-yutaka", word: "豊か", reading: "ゆたか", romaji: "yutaka", meaningVi: "phong phú, trù phú", sinoVi: "PHONG", pos: "adj-na", level: "N3" },
  { id: "n-n3-mokuhyou", word: "目標", reading: "もくひょう", romaji: "mokuhyou", meaningVi: "mục tiêu", sinoVi: "MỤC TIÊU", pos: "noun", level: "N3" },

  // === JLPT N2 ===
  { id: "v-n2-sasaeru", word: "支える", reading: "ささえる", romaji: "sasaeru", meaningVi: "chống đỡ, hỗ trợ", sinoVi: "CHI", pos: "verb-g2", level: "N2" },
  { id: "v-n2-kakaeru", word: "抱える", reading: "かかえる", romaji: "kakaeru", meaningVi: "ôm ấp, gánh vác (vấn đề)", sinoVi: "BÃO", pos: "verb-g2", level: "N2" },
  { id: "v-n2-aratameru", word: "改める", reading: "あらためる", romaji: "aratameru", meaningVi: "chỉnh sửa, cải thiện", sinoVi: "CẢI", pos: "verb-g2", level: "N2" },
  { id: "v-n2-fusegu", word: "防ぐ", reading: "ふせぐ", romaji: "fusegu", meaningVi: "phòng ngừa, ngăn chặn", sinoVi: "PHÒNG", pos: "verb-g1", level: "N2" },
  { id: "v-n2-nigiru", word: "握る", reading: "にぎる", romaji: "nigiru", meaningVi: "nắm chặt, nắm giữ", sinoVi: "ÁC", pos: "verb-g1", level: "N2", noteVi: "Nhóm I đặc biệt → 握って / 握らない." },
  { id: "v-n2-uragiru", word: "裏切る", reading: "うらぎる", romaji: "uragiru", meaningVi: "phản bội", sinoVi: "LÝ THIẾT", pos: "verb-g1", level: "N2", noteVi: "Ghép bởi 切る → thuộc Nhóm I: 裏切って / 裏切らない." },
  { id: "v-n2-hakaru", word: "測る", reading: "はかる", romaji: "hakaru", meaningVi: "đo lường", sinoVi: "TRẮC", pos: "verb-g1", level: "N2" },
  { id: "v-n2-kokufukusuru", word: "克服する", reading: "こくふくする", romaji: "kokufukusuru", meaningVi: "khắc phục, vượt qua", sinoVi: "KHẮC PHỤC", pos: "verb-g3", level: "N2" },
  { id: "v-n2-haakusuru", word: "把握する", reading: "はあくする", romaji: "haakusuru", meaningVi: "nắm bắt rõ ràng", sinoVi: "BẢ ÁC", pos: "verb-g3", level: "N2" },
  { id: "v-n2-koukensuru", word: "貢献する", reading: "こうけんする", romaji: "koukensuru", meaningVi: "cống hiến, đóng góp", sinoVi: "CỐNG HIẾN", pos: "verb-g3", level: "N2" },
  { id: "ai-n2-toboshii", word: "乏しい", reading: "とぼしい", romaji: "toboshii", meaningVi: "thiếu thốn, khan hiếm", sinoVi: "PHẠP", pos: "adj-i", level: "N2" },
  { id: "ai-n2-hageshii", word: "激しい", reading: "はげしい", romaji: "hageshii", meaningVi: "dữ dội, mãnh liệt", sinoVi: "KÍCH", pos: "adj-i", level: "N2" },
  { id: "ana-n2-aimai", word: "曖昧", reading: "あいまい", romaji: "aimai", meaningVi: "mơ hồ, không rõ ràng", sinoVi: "ÁI MUỘI", pos: "adj-na", level: "N2" },
  { id: "ana-n2-shinchou", word: "慎重", reading: "しんちょう", romaji: "shinchou", meaningVi: "thận trọng, cẩn tắc", sinoVi: "THẬN TRỌNG", pos: "adj-na", level: "N2" },
  { id: "n-n2-keikou", word: "傾向", reading: "けいこう", romaji: "keikou", meaningVi: "khuynh hướng, xu hướng", sinoVi: "KHUYNH HƯỚNG", pos: "noun", level: "N2" },

  // === JLPT N1 ===
  { id: "v-n1-kutsugaeru", word: "覆る", reading: "くつがえる", romaji: "kutsugaeru", meaningVi: "bị lật ngược, đảo lộn", sinoVi: "PHÚC", pos: "verb-g1", level: "N1", noteVi: "Đuôi える nhưng là Nhóm I đặc biệt → 覆って / 覆らない." },
  { id: "v-n1-saegiru", word: "遮る", reading: "さえぎる", romaji: "saegiru", meaningVi: "che chắn, cắt ngang", sinoVi: "GIÀ", pos: "verb-g1", level: "N1", noteVi: "Nhóm I đặc biệt → 遮って / 遮らない." },
  { id: "v-n1-yomigaeru", word: "蘇る", reading: "よみがえる", romaji: "yomigaeru", meaningVi: "hồi sinh, sống lại", sinoVi: "TÔ", pos: "verb-g1", level: "N1", noteVi: "Đuôi える nhưng là Nhóm I → 蘇って / 蘇らない." },
  { id: "v-n1-azakeru", word: "嘲る", reading: "あざける", romaji: "azakeru", meaningVi: "chế giễu, nhạo báng", sinoVi: "TRÀO", pos: "verb-g1", level: "N1", noteVi: "Nhóm I đặc biệt → 嘲って / 嘲らない." },
  { id: "v-n1-tsuchikau", word: "培う", reading: "つちかう", romaji: "tsuchikau", meaningVi: "bồi đắp, nuôi dưỡng", sinoVi: "BỒI", pos: "verb-g1", level: "N1" },
  { id: "v-n1-tsuranuku", word: "貫く", reading: "つらぬく", romaji: "tsuranuku", meaningVi: "xuyên suốt, kiên trì theo đuổi", sinoVi: "QUÁN", pos: "verb-g1", level: "N1" },
  { id: "v-n1-unagasu", word: "促す", reading: "うながす", romaji: "unagasu", meaningVi: "thúc giục, khuyến khích", sinoVi: "XÚC", pos: "verb-g1", level: "N1" },
  { id: "v-n1-okotaru", word: "怠る", reading: "おこたる", romaji: "okotaru", meaningVi: "lơ là, xao nhãng", sinoVi: "ĐÃI", pos: "verb-g1", level: "N1" },
  { id: "v-n1-kuwadateru", word: "企てる", reading: "くわだてる", romaji: "kuwadateru", meaningVi: "mưu tính, khởi xướng kế hoạch", sinoVi: "XÍ", pos: "verb-g2", level: "N1" },
  { id: "v-n1-samatageru", word: "妨げる", reading: "さまたげる", romaji: "samatageru", meaningVi: "cản trở, gây trở ngại", sinoVi: "PHƯƠNG", pos: "verb-g2", level: "N1" },
  { id: "v-n1-tetteisuru", word: "徹底する", reading: "てっていする", romaji: "tetteisuru", meaningVi: "triệt để, làm đến cùng", sinoVi: "TRIỆT ĐỂ", pos: "verb-g3", level: "N1" },
  { id: "v-n1-dakyousuru", word: "妥協する", reading: "だきょうする", romaji: "dakyousuru", meaningVi: "thỏa hiệp, nhượng bộ", sinoVi: "THỎA HIỆP", pos: "verb-g3", level: "N1" },
  { id: "ai-n1-nebarizuyoi", word: "粘り強い", reading: "ねばりづよい", romaji: "nebarizuyoi", meaningVi: "bền bỉ, kiên cường", sinoVi: "NIÊM CƯỜNG", pos: "adj-i", level: "N1" },
  { id: "ai-n1-ichijirushii", word: "著しい", reading: "いちじるしい", romaji: "ichijirushii", meaningVi: "rõ rệt, nổi bật", sinoVi: "TRỨ", pos: "adj-i", level: "N1" },
  { id: "ana-n1-kencho", word: "顕著", reading: "けんちょ", romaji: "kencho", meaningVi: "rõ rệt, hiển nhiên", sinoVi: "HIỂN TRỨ", pos: "adj-na", level: "N1" },
  { id: "ana-n1-mubou", word: "無謀", reading: "むぼう", romaji: "mubou", meaningVi: "liều lĩnh, thiếu suy xét", sinoVi: "VÔ MƯU", pos: "adj-na", level: "N1" },
  { id: "n-n1-mujun", word: "矛盾", reading: "むじゅん", romaji: "mujun", meaningVi: "mâu thuẫn", sinoVi: "MÂU THUẪN", pos: "noun", level: "N1" },
];

interface GodanRow {
  a: string; // ない / 受身 / 使役 stem
  i: string; // ます stem
  u: string; // dictionary
  e: string; // 可能 / ば / 命令 stem
  o: string; // 意向 stem
  te: string; // て suffix
  ta: string; // た suffix
  teRule: string;
}

const GODAN_TABLE: Record<string, GodanRow> = {
  う: { a: "わ", i: "い", u: "う", e: "え", o: "お", te: "って", ta: "った", teRule: "Đuôi う đổi thành って / った (chú ý ない dùng わ không phải あ!)" },
  く: { a: "か", i: "き", u: "く", e: "け", o: "こ", te: "いて", ta: "いた", teRule: "Đuôi く đổi thành いて / いた (âm i)" },
  ぐ: { a: "が", i: "ぎ", u: "ぐ", e: "げ", o: "ご", te: "いで", ta: "いだ", teRule: "Đuôi ぐ đổi thành いで / いだ (có âm đục で/だ)" },
  す: { a: "さ", i: "し", u: "す", e: "せ", o: "そ", te: "して", ta: "した", teRule: "Đuôi す chuyển thành して / した" },
  つ: { a: "た", i: "ち", u: "つ", e: "て", o: "と", te: "って", ta: "った", teRule: "Đuôi つ đổi thành って / った" },
  ぬ: { a: "な", i: "に", u: "ぬ", e: "ね", o: "の", te: "んで", ta: "んだ", teRule: "Đuôi ぬ đổi thành んで / んだ" },
  ぶ: { a: "ば", i: "び", u: "ぶ", e: "べ", o: "ぼ", te: "んで", ta: "んだ", teRule: "Đuôi ぶ đổi thành んで / んだ" },
  む: { a: "ま", i: "み", u: "む", e: "め", o: "も", te: "んで", ta: "んだ", teRule: "Đuôi む đổi thành んで / んだ" },
  る: { a: "ら", i: "り", u: "る", e: "れ", o: "ろ", te: "って", ta: "った", teRule: "Đuôi る (Nhóm I) đổi thành って / った" },
};

const GODAN_SPECIAL_RU = new Set([
  "帰る", "かえる", "走る", "はしる", "知る", "しる", "入る", "はいる",
  "切る", "きる", "要る", "いる", "滑る", "すべる", "減る", "へる",
  "しゃべる", "蹴る", "ける", "焦る", "あせる", "限る", "かぎる",
  "散る", "ちる", "参る", "まいる",
  "裏切る", "うらぎる", "遮る", "さえぎる", "覆る", "くつがえる",
  "蘇る", "よみがえる", "握る", "にぎる", "罵る", "ののしる",
  "嘲る", "あざける", "捻る", "ひねる",
]);

export interface GojuonRowSlot {
  dan: "あ" | "い" | "う" | "え" | "お" | "て";
  danLabel: string;
  roleVi: string;
  stem: string;
  pivotKana: string;
  suffix: string;
  fullResult: string;
  highlightColor: string;
}

export function getGodanFiveRowBreakdown(
  word: string,
  pos: WordPos,
): GojuonRowSlot[] | null {
  if (!pos.startsWith("verb")) return null;
  if (pos === "verb-g3") {
    const isKuru = word === "来る" || word === "くる";
    const prefix = word.endsWith("する") ? word.slice(0, -2) : isKuru ? "" : word;
    if (isKuru) {
      return [
        { dan: "あ", danLabel: "Hàng こ", roleVi: "Phủ định / Bị động", stem: "", pivotKana: "こ", suffix: "ない / られる", fullResult: "こない / こられる", highlightColor: "#c9372c" },
        { dan: "い", danLabel: "Hàng き", roleVi: "Lịch sự ます", stem: "", pivotKana: "き", suffix: "ます / たい", fullResult: "きます / きたい", highlightColor: "#1e6b52" },
        { dan: "う", danLabel: "Nguyên mẫu", roleVi: "Từ điển", stem: "", pivotKana: "く", suffix: "る", fullResult: "くる (来る)", highlightColor: "#1f3a5f" },
        { dan: "え", danLabel: "Điều kiện", roleVi: "Mệnh lệnh / ば", stem: "", pivotKana: "く", suffix: "れば / こい", fullResult: "くれば / こい", highlightColor: "#5b3b9c" },
        { dan: "お", danLabel: "Ý chí", roleVi: "Rủ rê / Dự định", stem: "", pivotKana: "こ", suffix: "よう", fullResult: "こよう", highlightColor: "#b47b2b" },
        { dan: "て", danLabel: "Âm き", roleVi: "Te / Ta", stem: "", pivotKana: "き", suffix: "て / た", fullResult: "きて / きた", highlightColor: "#0f5c7a" },
      ];
    }
    return [
      { dan: "あ", danLabel: "Biến し", roleVi: "Phủ định ない", stem: prefix, pivotKana: "し", suffix: "ない / させる", fullResult: `${prefix}しない`, highlightColor: "#c9372c" },
      { dan: "い", danLabel: "Biến し", roleVi: "Lịch sự ます", stem: prefix, pivotKana: "し", suffix: "ます / たい", fullResult: `${prefix}します`, highlightColor: "#1e6b52" },
      { dan: "う", danLabel: "Nguyên mẫu", roleVi: "Từ điển", stem: prefix, pivotKana: "す", suffix: "る", fullResult: `${prefix}する`, highlightColor: "#1f3a5f" },
      { dan: "え", danLabel: "Khả năng", roleVi: "Tự động thành できる", stem: prefix, pivotKana: "でき", suffix: "る / れば", fullResult: `${prefix}できる`, highlightColor: "#5b3b9c" },
      { dan: "お", danLabel: "Ý chí", roleVi: "Rủ rê", stem: prefix, pivotKana: "し", suffix: "よう", fullResult: `${prefix}しよう`, highlightColor: "#b47b2b" },
      { dan: "て", danLabel: "Nối câu", roleVi: "Te / Ta", stem: prefix, pivotKana: "し", suffix: "て / た", fullResult: `${prefix}して`, highlightColor: "#0f5c7a" },
    ];
  }

  if (pos === "verb-g2") {
    const stem = word.endsWith("る") ? word.slice(0, -1) : word;
    return [
      { dan: "あ", danLabel: "Bỏ る", roleVi: "Phủ định ない", stem, pivotKana: "×", suffix: "ない", fullResult: `${stem}ない`, highlightColor: "#c9372c" },
      { dan: "い", danLabel: "Bỏ る", roleVi: "Lịch sự ます", stem, pivotKana: "×", suffix: "ます", fullResult: `${stem}ます`, highlightColor: "#1e6b52" },
      { dan: "う", danLabel: "Nguyên mẫu", roleVi: "Giữ đuôi る", stem, pivotKana: "る", suffix: "", fullResult: `${stem}る`, highlightColor: "#1f3a5f" },
      { dan: "え", danLabel: "Bỏ る", roleVi: "Khả năng / れば", stem, pivotKana: "×", suffix: "られる / れば", fullResult: `${stem}られる`, highlightColor: "#5b3b9c" },
      { dan: "お", danLabel: "Bỏ る", roleVi: "Ý chí よう", stem, pivotKana: "×", suffix: "よう", fullResult: `${stem}よう`, highlightColor: "#b47b2b" },
      { dan: "て", danLabel: "Bỏ る", roleVi: "Te / Ta", stem, pivotKana: "×", suffix: "て / た", fullResult: `${stem}て`, highlightColor: "#0f5c7a" },
    ];
  }

  const last = word.slice(-1);
  const row = GODAN_TABLE[last];
  if (!row) return null;
  const stem = word.slice(0, -1);
  const isIku = word === "行く" || word === "いく";
  const isAru = word === "ある";
  return [
    {
      dan: "あ",
      danLabel: `Cột あ (${row.a})`,
      roleVi: "Phủ định / Bị động / Sai khiến",
      stem: isAru ? "" : stem,
      pivotKana: isAru ? "ない" : row.a,
      suffix: isAru ? "(bất quy tắc)" : "ない / れる",
      fullResult: isAru ? "ない" : `${stem}${row.a}ない`,
      highlightColor: "#c9372c",
    },
    {
      dan: "い",
      danLabel: `Cột い (${row.i})`,
      roleVi: "Lịch sự ます / たい",
      stem,
      pivotKana: row.i,
      suffix: "ます / たい",
      fullResult: `${stem}${row.i}ます`,
      highlightColor: "#1e6b52",
    },
    {
      dan: "う",
      danLabel: `Cột う (${row.u})`,
      roleVi: "Nguyên mẫu Từ điển",
      stem,
      pivotKana: row.u,
      suffix: "",
      fullResult: `${stem}${row.u}`,
      highlightColor: "#1f3a5f",
    },
    {
      dan: "え",
      danLabel: `Cột え (${row.e})`,
      roleVi: "Khả năng / Điều kiện ば",
      stem,
      pivotKana: row.e,
      suffix: "る / ば",
      fullResult: `${stem}${row.e}る`,
      highlightColor: "#5b3b9c",
    },
    {
      dan: "お",
      danLabel: `Cột お (${row.o})`,
      roleVi: "Ý chí / Rủ rê 〜う",
      stem,
      pivotKana: row.o,
      suffix: "う",
      fullResult: `${stem}${row.o}う`,
      highlightColor: "#b47b2b",
    },
    {
      dan: "て",
      danLabel: "Âm biến Te",
      roleVi: "Thể て / Quá khứ た",
      stem,
      pivotKana: isIku ? "って" : row.te,
      suffix: isIku ? "/ った (đặc biệt)" : `/ ${row.ta}`,
      fullResult: `${stem}${isIku ? "って" : row.te}`,
      highlightColor: "#0f5c7a",
    },
  ];
}

export function detectWordPos(rawWord: string, rawReading?: string): WordPos {
  const w = rawWord.trim();
  const r = (rawReading || w).trim();
  const found = PRESET_WORDS.find((p) => p.word === w || p.reading === w);
  if (found) return found.pos;

  if (w === "する" || w.endsWith("する") || w === "来る" || r === "くる") {
    return "verb-g3";
  }
  if (w.endsWith("だ") || w.endsWith("な")) return "adj-na";
  if (w.endsWith("い") && r.endsWith("い") && w.length >= 2) {
    return "adj-i";
  }
  if (w.endsWith("る")) {
    if (GODAN_SPECIAL_RU.has(w) || GODAN_SPECIAL_RU.has(r)) return "verb-g1";
    const before = r.slice(-2, -1);
    const iAndE = "いきぎしじちぢにひびぴみりえけげせぜてでねへべぺめれ";
    return iAndE.includes(before) ? "verb-g2" : "verb-g1";
  }
  const last = w.slice(-1);
  if (last in GODAN_TABLE) return "verb-g1";
  return "noun";
}

function makeForm(
  partial: Omit<ConjugatedForm, "result" | "tierLabel"> & {
    result?: string;
  },
): ConjugatedForm {
  const tierLabel =
    partial.tier === 1
      ? "Cơ bản"
      : partial.tier === 2
        ? "Ứng dụng"
        : "Nâng cao";
  return {
    ...partial,
    tierLabel,
    result: partial.result ?? `${partial.stem}${partial.ending}`,
  };
}

export function conjugateJapaneseWord(input: {
  word: string;
  reading?: string;
  pos?: WordPos;
  meaningVi?: string;
}): {
  word: string;
  reading: string;
  pos: WordPos;
  noteVi?: string;
  forms: ConjugatedForm[];
} {
  const rawWord = input.word.trim() || "食べる";
  const preset = PRESET_WORDS.find(
    (p) => p.word === rawWord || p.reading === rawWord,
  );
  const word = preset?.word ?? rawWord;
  const reading = (input.reading?.trim() || preset?.reading || word).trim();
  const pos = input.pos ?? preset?.pos ?? detectWordPos(word, reading);

  if (pos === "verb-g3") {
    const isKuru = word === "来る" || word === "くる" || reading === "くる";
    if (isKuru) {
      const kStem = word.includes("来") ? "来" : "";
      const f = (
        id: string,
        tier: 1 | 2 | 3,
        level: "N5" | "N4" | "N3",
        labelJp: string,
        labelVi: string,
        endingKanji: string,
        rFull: string,
        ruleStepVi: string,
        usageVi: string,
        exampleJp: string,
        exampleVi: string,
      ) =>
        makeForm({
          id,
          tier,
          level,
          labelJp,
          labelVi,
          stem: kStem,
          ending: endingKanji,
          reading: rFull,
          ruleStepVi,
          usageVi,
          exampleJp,
          exampleVi,
        });

      return {
        word,
        reading,
        pos,
        noteVi: preset?.noteVi ?? "来る đổi âm đọc linh hoạt giữa く・き・こ.",
        forms: [
          f("dict", 1, "N5", "辞書形", "Thể Từ điển", "くる".replace("く", kStem ? "る" : "くる"), "くる", "Gốc nguyên thể đọc là くる.", "Tra từ điển, đứng trước ことができます・前に.", "友達が来る。", "Bạn tôi sẽ đến."),
          f("masu", 1, "N5", "ます形", "Thể Lịch sự (ます)", kStem ? "ます" : "きます", "きます", "来 đổi đọc thành き + ます.", "Giao tiếp lịch sự hàng ngày.", "あした学校へ来ます。", "Ngày mai tôi đến trường."),
          f("nai", 1, "N5", "ない形", "Thể Phủ định (ない)", kStem ? "ない" : "こない", "こない", "来 đổi đọc đặc biệt thành こ + ない!", "Phủ định, mẫu Vないでください・Vなければ.", "今日は来ないそうです。", "Nghe nói hôm nay bạn ấy không đến."),
          f("ta", 1, "N5", "た形", "Thể Quá khứ (た)", kStem ? "た" : "きた", "きた", "来 đọc là き + た.", "Kể chuyện đã qua hoặc mẫu ～たことがある.", "先生はもう来た。", "Thầy giáo đã đến rồi."),
          f("nakatta", 1, "N5", "なかった", "Quá khứ phủ định", kStem ? "なかった" : "こなかった", "こなかった", "Phủ định quá khứ đổi đọc thành こ + なかった.", "Hành động đã không đến trong quá khứ.", "きのう友達は来なかった。", "Hôm qua bạn tôi đã không đến."),
          f("te", 1, "N5", "て形", "Thể て", kStem ? "て" : "きて", "きて", "来 đọc là き + て.", "Nối hành động, nhờ vả ～てください.", "ここへ来てください。", "Xin hãy đến đây."),
          f("tai", 2, "N5", "たい形", "Mong muốn (～たい)", kStem ? "たい" : "きたい", "きたい", "Lấy gốc ます (き) + たい.", "Diễn đạt muốn làm gì.", "日本へまた来たいです。", "Tôi muốn đến Nhật lần nữa."),
          f("pot", 2, "N4", "可能形", "Thể Khả năng", kStem ? "られる" : "こられる", "こられる", "Bất quy tắc: 来られる (こられる).", "Chỉ khả năng có thể đến.", "今週の日曜日に来られますか。", "Chủ nhật tuần này bạn có thể đến không?"),
          f("vol", 2, "N4", "意向形", "Thể Ý chí (Rủ rê)", kStem ? "よう" : "こよう", "こよう", "Bất quy tắc: 来よう (こよう).", "Dự định/rủ rê thân mật.", "一緒に来ようよ。", "Cùng đến nhé!"),
          f("ba", 2, "N4", "ば形", "Điều kiện (～ば)", kStem ? "れば" : "くれば", "くれば", "Nhóm III: 来れば (くれば).", "Nếu đến...", "早く来れば間に合います。", "Nếu đến sớm thì sẽ kịp."),
          f("tara", 2, "N4", "たら形", "Điều kiện (～たら)", kStem ? "たら" : "きたら", "きたら", "Lấy thể た + ら → 来たら (きたら).", "Khi/Nếu đến thì...", "家に来たら電話して。", "Khi đến nhà thì gọi điện nhé."),
          f("pas", 3, "N4", "受身形", "Thể Bị động", kStem ? "られる" : "こられる", "こられる", "Giống khả năng: 来られる (こられる).", "Bị/chịu việc ai đó đến (bị động phiền toái).", "急に友人に来られて驚いた。", "Bị bạn bất ngờ đến nên tôi hết hồn."),
          f("cau", 3, "N4", "使役形", "Thể Sai khiến", kStem ? "させる" : "こさせる", "こさせる", "Nhóm III: 来させる (こさせる).", "Cho phép/bắt ai đó đến.", "社員をオフィスに来させた。", "Bảo nhân viên đến văn phòng."),
          f("cau-pas", 3, "N3", "使役受身", "Bị sai khiến", kStem ? "させられる" : "こさせられる", "こさせられる", "Nhóm III: 来させられる (こさせられる).", "Miễn cưỡng bị bắt phải đến.", "休みの日に会社へ来させられた。", "Bị bắt phải đến công ty vào ngày nghỉ."),
        ],
      };
    }

    // する or Noun + する
    const stem = word.endsWith("する") ? word.slice(0, -2) : word;
    const rStem = reading.endsWith("する") ? reading.slice(0, -2) : reading;
    const mk = (
      id: string,
      tier: 1 | 2 | 3,
      level: "N5" | "N4" | "N3",
      labelJp: string,
      labelVi: string,
      end: string,
      ruleStepVi: string,
      usageVi: string,
      exEnd: string,
      exVi: string,
    ) =>
      makeForm({
        id,
        tier,
        level,
        labelJp,
        labelVi,
        stem,
        ending: end,
        reading: `${rStem}${end}`,
        ruleStepVi,
        usageVi,
        exampleJp: `${stem}${exEnd}`,
        exampleVi: exVi,
      });

    return {
      word,
      reading,
      pos,
      noteVi: preset?.noteVi ?? "Danh động từ Nhóm III chia thẳng phần đuôi する.",
      forms: [
        mk("dict", 1, "N5", "辞書形", "Thể Từ điển", "する", "Giữ nguyên đuôi する.", "Mệnh đề định ngữ, ～ことができる.", "するつもりです。", "Tôi dự định sẽ làm."),
        mk("masu", 1, "N5", "ます形", "Thể Lịch sự (ます)", "します", "Đổi する thành します.", "Nói lịch sự với người đối diện.", "します。", "Tôi làm (lịch sự)."),
        mk("nai", 1, "N5", "ない形", "Thể Phủ định (ない)", "しない", "Đổi する thành しない.", "Phủ định thông thường hoặc ～ないで.", "しない方がいいです。", "Tốt hơn là không nên làm."),
        mk("ta", 1, "N5", "た形", "Thể Quá khứ (た)", "した", "Đổi する thành した.", "Việc đã làm xong.", "しました／した。", "Đã làm rồi."),
        mk("nakatta", 1, "N5", "なかった", "Quá khứ phủ định", "しなかった", "Đổi する thành しなかった.", "Việc đã không làm.", "しなかった。", "Đã không làm."),
        mk("te", 1, "N5", "て形", "Thể て", "して", "Đổi する thành して.", "Nối câu, ～ている, ～てください.", "してください。", "Xin hãy làm."),
        mk("tai", 2, "N5", "たい形", "Mong muốn (～たい)", "したい", "Bỏ ます ở します + たい.", "Diễn tả ý muốn thực hiện.", "したいです。", "Tôi muốn làm."),
        mk("pot", 2, "N4", "可能形", "Thể Khả năng", "できる", "する đổi hoàn toàn thành できる!", "Có thể thực hiện được.", "できますか。", "Bạn làm được không?"),
        mk("vol", 2, "N4", "意向形", "Thể Ý chí (Rủ rê)", "しよう", "Đổi する thành しよう.", "Cùng nhau làm / định làm.", "しよう！", "Cùng làm nào!"),
        mk("ba", 2, "N4", "ば形", "Điều kiện (～ば)", "すれば", "Đổi する thành すれば.", "Nếu làm việc này thì...", "すれば分かります。", "Hễ làm là sẽ hiểu."),
        mk("tara", 2, "N4", "たら形", "Điều kiện (～たら)", "したら", "Thể た (した) + ら → したら.", "Nếu/sau khi làm xong...", "したら休みましょう。", "Làm xong thì nghỉ ngơi nhé."),
        mk("pas", 3, "N4", "受身形", "Thể Bị động", "される", "Đổi する thành される.", "Được/bị tác động bởi ai đó.", "された。", "Đã được / bị thực hiện."),
        mk("cau", 3, "N4", "使役形", "Thể Sai khiến", "させる", "Đổi する thành させる.", "Cho phép hoặc yêu cầu ai làm.", "させた。", "Đã cho phép / bắt làm."),
        mk("cau-pas", 3, "N3", "使役受身", "Bị sai khiến", "させられる", "Đổi する thành させられる.", "Bị ép buộc làm gì đó.", "させられた。", "Bị bắt phải làm."),
      ],
    };
  }

  if (pos === "verb-g2") {
    const stem = word.endsWith("る") ? word.slice(0, -1) : word;
    const rStem = reading.endsWith("る") ? reading.slice(0, -1) : reading;
    const mk = (
      id: string,
      tier: 1 | 2 | 3,
      level: "N5" | "N4" | "N3",
      labelJp: string,
      labelVi: string,
      end: string,
      ruleStepVi: string,
      usageVi: string,
      exJp: string,
      exVi: string,
    ) =>
      makeForm({
        id,
        tier,
        level,
        labelJp,
        labelVi,
        stem,
        ending: end,
        reading: `${rStem}${end}`,
        ruleStepVi,
        usageVi,
        exampleJp: exJp,
        exampleVi: exVi,
      });

    return {
      word,
      reading,
      pos,
      noteVi: preset?.noteVi ?? "Động từ Nhóm II (Ichidan): chỉ việc bỏ る rồi gắn đuôi tương ứng.",
      forms: [
        mk("dict", 1, "N5", "辞書形", "Thể Từ điển", "る", "Giữ nguyên gốc + る.", "Tra từ điển, trước 前に・ことができる.", `${stem}ることができます。`, "Có thể thực hiện hành động này."),
        mk("masu", 1, "N5", "ます形", "Thể Lịch sự (ます)", "ます", "Bỏ る + ます.", "Câu lịch sự tiêu chuẩn trong đời sống.", `${stem}ます。`, "Thực hiện (lịch sự)."),
        mk("nai", 1, "N5", "ない形", "Thể Phủ định (ない)", "ない", "Bỏ る + ない.", "Phủ định thông thường, ～ないで・～なければならない.", `${stem}ない方がいいです。`, "Không nên làm thì hơn."),
        mk("ta", 1, "N5", "た形", "Thể Quá khứ (た)", "た", "Bỏ る + た.", "Kể chuyện đã xảy ra, ～たことがある.", `${stem}たことがあります。`, "Đã từng trải nghiệm rồi."),
        mk("nakatta", 1, "N5", "なかった", "Quá khứ phủ định", "なかった", "Bỏ る + なかった.", "Đã không làm (quá khứ thông thường).", `${stem}なかった。`, "Hôm đó đã không làm."),
        mk("te", 1, "N5", "て形", "Thể て", "て", "Bỏ る + て.", "Nối tiếp hành động, ～ている, ～てください.", `${stem}てください。`, "Xin vui lòng hãy làm."),
        mk("tai", 2, "N5", "たい形", "Mong muốn (～たい)", "たい", "Bỏ る + たい.", "Diễn đạt nguyện vọng của bản thân.", `${stem}たいです。`, "Tôi rất muốn làm."),
        mk("pot", 2, "N4", "可能形", "Thể Khả năng", "られる", "Bỏ る + られる (khẩu ngữ hay rút thành れる).", "Diễn đạt có năng lực hoặc điều kiện làm.", `${stem}られます。`, "Có thể làm được."),
        mk("vol", 2, "N4", "意向形", "Thể Ý chí (Rủ rê)", "よう", "Bỏ る + よう.", "Rủ rê hoặc biểu thị ý định làm.", `${stem}ようと思う。`, "Tôi đang định sẽ làm."),
        mk("ba", 2, "N4", "ば形", "Điều kiện (～ば)", "れば", "Bỏ る + れば.", "Điều kiện giả định 'Nếu mà...'.", `${stem}れば大丈夫です。`, "Chỉ cần làm vậy là ổn."),
        mk("tara", 2, "N4", "たら形", "Điều kiện (～たら)", "たら", "Bỏ る + たら.", "Nếu / Sau khi làm xong thì...", `${stem}たら出かけよう。`, "Xong rồi thì đi ra ngoài thôi."),
        mk("pas", 3, "N4", "受身形", "Thể Bị động", "られる", "Bỏ る + られる.", "Bị/được chủ thể khác tác động.", `${stem}られた。`, "Đã bị / được làm."),
        mk("cau", 3, "N4", "使役形", "Thể Sai khiến", "させる", "Bỏ る + させる.", "Sai bảo hoặc cho phép ai thực hiện.", `${stem}させた。`, "Đã cho phép / yêu cầu làm."),
        mk("cau-pas", 3, "N3", "使役受身", "Bị sai khiến", "させられる", "Bỏ る + させられる.", "Bị cấp trên/ai đó bắt buộc phải làm.", `${stem}させられた。`, "Bị ép phải làm."),
      ],
    };
  }

  if (pos === "verb-g1") {
    const lastKana = reading.slice(-1);
    const row = GODAN_TABLE[lastKana] ?? GODAN_TABLE["る"];
    const stem = word.slice(0, -1);
    const rStem = reading.slice(0, -1);

    const isIku = word === "行く" || word === "いく";
    const isAru = word === "ある";

    const teSuffix = isIku ? "って" : row.te;
    const taSuffix = isIku ? "った" : row.ta;
    const teRule = isIku
      ? "行く là ngoại lệ duy nhất: không theo く→いて mà đổi thành 行って!"
      : row.teRule;

    const naiEnding = isAru ? "ない" : `${row.a}ない`;
    const naiStem = isAru ? "" : stem;
    const naiRead = isAru ? "ない" : `${rStem}${row.a}ない`;
    const nakattaStem = isAru ? "" : stem;
    const nakattaEnd = isAru ? "なかった" : `${row.a}なかった`;
    const nakattaRead = isAru ? "なかった" : `${rStem}${row.a}なかった`;

    return {
      word,
      reading,
      pos,
      noteVi:
        preset?.noteVi ??
        `Nhóm I đuôi 「${lastKana}」 chạy dọc 5 cột bảng 50 âm: あ(${row.a})・い(${row.i})・う(${row.u})・え(${row.e})・お(${row.o}).`,
      forms: [
        makeForm({ id: "dict", tier: 1, level: "N5", labelJp: "辞書形", labelVi: "Thể Từ điển", stem, ending: lastKana, reading, ruleStepVi: `Giữ nguyên cột う (${row.u}).`, usageVi: "Dạng nguyên thể tra từ điển, ～ことができる.", exampleJp: `${word}つもりです。`, exampleVi: "Tôi định sẽ làm việc này." }),
        makeForm({ id: "masu", tier: 1, level: "N5", labelJp: "ます形", labelVi: "Thể Lịch sự (ます)", stem, ending: `${row.i}ます`, reading: `${rStem}${row.i}ます`, ruleStepVi: `Chuyển đuôi ${row.u} sang hàng い (${row.i}) + ます.`, usageVi: "Giao tiếp lịch sự hàng ngày.", exampleJp: `${stem}${row.i}ます。`, exampleVi: "Thực hiện (dạng lịch sự)." }),
        makeForm({ id: "nai", tier: 1, level: "N5", labelJp: "ない形", labelVi: "Thể Phủ định (ない)", stem: naiStem, ending: naiEnding, reading: naiRead, ruleStepVi: isAru ? "ある phủ định bất quy tắc thành thẳng ない!" : `Chuyển ${row.u} sang hàng あ (${row.a}) + ない (đuôi う đổi thành わ).`, usageVi: "Phủ định thông thường, ～ないでください.", exampleJp: `${naiStem}${naiEnding}でください。`, exampleVi: "Xin đừng làm vậy." }),
        makeForm({ id: "ta", tier: 1, level: "N5", labelJp: "た形", labelVi: "Thể Quá khứ (た)", stem, ending: taSuffix, reading: `${rStem}${taSuffix}`, ruleStepVi: teRule.replace("て", "た").replace("で", "だ"), usageVi: "Hành động đã hoàn thành, ～たことがある.", exampleJp: `きのう${stem}${taSuffix}。`, exampleVi: "Hôm qua đã làm rồi." }),
        makeForm({ id: "nakatta", tier: 1, level: "N5", labelJp: "なかった", labelVi: "Quá khứ phủ định", stem: nakattaStem, ending: nakattaEnd, reading: nakattaRead, ruleStepVi: "Lấy gốc thể ない bỏ い + かった.", usageVi: "Hành động đã không diễn ra.", exampleJp: `${nakattaStem}${nakattaEnd}です。`, exampleVi: "Đã không làm." }),
        makeForm({ id: "te", tier: 1, level: "N5", labelJp: "て形", labelVi: "Thể て", stem, ending: teSuffix, reading: `${rStem}${teSuffix}`, ruleStepVi: teRule, usageVi: "Nối hành động, ～てください, ～ている.", exampleJp: `${stem}${teSuffix}います。`, exampleVi: "Đang thực hiện." }),
        makeForm({ id: "tai", tier: 2, level: "N5", labelJp: "たい形", labelVi: "Mong muốn (～たい)", stem, ending: `${row.i}たい`, reading: `${rStem}${row.i}たい`, ruleStepVi: `Lấy gốc hàng い (${row.i}) + たい.`, usageVi: "Bày tỏ mong muốn của người nói.", exampleJp: `${stem}${row.i}たいです。`, exampleVi: "Tôi muốn làm." }),
        makeForm({ id: "pot", tier: 2, level: "N4", labelJp: "可能形", labelVi: "Thể Khả năng", stem, ending: `${row.e}る`, reading: `${rStem}${row.e}る`, ruleStepVi: `Chuyển ${row.u} sang hàng え (${row.e}) + る (chia tiếp như Nhóm II).`, usageVi: "Có khả năng / biết làm gì đó.", exampleJp: `${stem}${row.e}ます。`, exampleVi: "Có thể làm được." }),
        makeForm({ id: "vol", tier: 2, level: "N4", labelJp: "意向形", labelVi: "Thể Ý chí (Rủ rê)", stem, ending: `${row.o}う`, reading: `${rStem}${row.o}う`, ruleStepVi: `Chuyển ${row.u} sang hàng お (${row.o}) + う.`, usageVi: "Cùng nhau làm gì / と思う dự định.", exampleJp: `${stem}${row.o}う！`, exampleVi: "Làm thôi nào!" }),
        makeForm({ id: "ba", tier: 2, level: "N4", labelJp: "ば形", labelVi: "Điều kiện (～ば)", stem, ending: `${row.e}ば`, reading: `${rStem}${row.e}ば`, ruleStepVi: `Chuyển ${row.u} sang hàng え (${row.e}) + ば.`, usageVi: "Điều kiện tất yếu / giả định nếu...", exampleJp: `${stem}${row.e}ばいいです。`, exampleVi: "Nếu làm vậy thì tốt." }),
        makeForm({ id: "tara", tier: 2, level: "N4", labelJp: "たら形", labelVi: "Điều kiện (～たら)", stem, ending: `${taSuffix}ら`, reading: `${rStem}${taSuffix}ら`, ruleStepVi: `Lấy thể た (${stem}${taSuffix}) + ら.`, usageVi: "Nếu / Khi làm xong thì...", exampleJp: `${stem}${taSuffix}ら教えます。`, exampleVi: "Khi nào xong tôi sẽ báo." }),
        makeForm({ id: "pas", tier: 3, level: "N4", labelJp: "受身形", labelVi: "Thể Bị động", stem, ending: `${row.a}れる`, reading: `${rStem}${row.a}れる`, ruleStepVi: `Chuyển ${row.u} sang hàng あ (${row.a}) + れる.`, usageVi: "Bị/được ai đó thực hiện hành động lên.", exampleJp: `${stem}${row.a}れた。`, exampleVi: "Đã bị / được làm." }),
        makeForm({ id: "cau", tier: 3, level: "N4", labelJp: "使役形", labelVi: "Thể Sai khiến", stem, ending: `${row.a}せる`, reading: `${rStem}${row.a}せる`, ruleStepVi: `Chuyển ${row.u} sang hàng あ (${row.a}) + せる.`, usageVi: "Cho phép hoặc bắt ai làm gì.", exampleJp: `${stem}${row.a}せた。`, exampleVi: "Đã cho phép / bắt làm." }),
        makeForm({ id: "cau-pas", tier: 3, level: "N3", labelJp: "使役受身", labelVi: "Bị sai khiến", stem, ending: `${row.a}せられる`, reading: `${rStem}${row.a}せられる`, ruleStepVi: `Ghép Sai khiến + Bị động → ${row.a}せられる (trừ đuôi す, khẩu ngữ hay rút thành ${row.a}される).`, usageVi: "Miễn cưỡng bị bắt phải làm.", exampleJp: `${stem}${row.a}せられた。`, exampleVi: "Bị ép phải làm." }),
      ],
    };
  }

  if (pos === "adj-i") {
    const isIi = word === "いい" || word === "良い" || reading === "いい";
    const stem = isIi ? (word === "良い" ? "良" : "") : word.slice(0, -1);
    const rStem = isIi ? "よ" : reading.slice(0, -1);
    const baseTail = isIi ? (word === "良い" ? "い" : "いい") : "い";
    const mk = (
      id: string,
      tier: 1 | 2 | 3,
      level: "N5" | "N4" | "N3",
      labelJp: string,
      labelVi: string,
      s: string,
      end: string,
      rEnd: string,
      ruleStepVi: string,
      usageVi: string,
      exJp: string,
      exVi: string,
    ) =>
      makeForm({
        id,
        tier,
        level,
        labelJp,
        labelVi,
        stem: s,
        ending: end,
        reading: `${rStem}${rEnd}`,
        ruleStepVi,
        usageVi,
        exampleJp: exJp,
        exampleVi: exVi,
      });

    const yoStem = isIi && word !== "良い" ? "よ" : stem;
    return {
      word,
      reading,
      pos,
      noteVi: preset?.noteVi ?? "Tính từ đuôi い bỏ い cuối cùng để ghép các hậu tố chia thể.",
      forms: [
        mk("pres", 1, "N5", "現在形", "Hiện tại (tính/khẳng định)", isIi ? "" : stem, baseTail, isIi ? "いい" : "い", "Giữ nguyên い (thêm です để lịch sự).", "Miêu tả tính chất hiện tại hoặc đứng trước Danh từ.", `${word}ですね。`, "Đúng là như vậy nhỉ."),
        mk("neg", 1, "N5", "否定形", "Phủ định (～くない)", yoStem, "くない", "くない", isIi ? "いい quay về gốc よ + くない → よくない!" : "Bỏ い + くない.", "Phủ định tính chất (lịch sự thêm です hoặc ありません).", `${yoStem}くないです。`, "Không như vậy đâu."),
        mk("past", 1, "N5", "過去形", "Quá khứ (～かった)", yoStem, "かった", "かった", "Bỏ い + かった (lịch sự thêm です).", "Nhận xét việc đã qua.", `${yoStem}かったです。`, "Đã rất..."),
        mk("past-neg", 1, "N5", "過去否定", "Quá khứ phủ định", yoStem, "くなかった", "くなかった", "Lấy gốc phủ định (～くない) bỏ い + かった.", "Lúc đó đã không...", `${yoStem}くなかったです。`, "Lúc đó đã không như thế."),
        mk("te", 1, "N5", "て形", "Thể て nối tính từ", yoStem, "くて", "くて", "Bỏ い + くて.", "Nối 2 tính từ cùng chiều hoặc nguyên nhân.", `${yoStem}くて、とても便利です。`, "Vừa... lại vừa rất tiện."),
        mk("adv", 2, "N5", "副詞化", "Trạng từ (～く + Động từ)", yoStem, "く", "く", "Bỏ い + く đứng trước động từ như なります・します.", "Thay đổi mức độ / hành động một cách...", `${yoStem}くなりました。`, "Đã trở nên... hơn."),
        mk("ba", 2, "N4", "ば形", "Điều kiện (～ければ)", yoStem, "ければ", "ければ", "Bỏ い + ければ.", "Nếu mà ... thì...", `${yoStem}ければ買います。`, "Nếu vậy thì tôi sẽ mua."),
        mk("tara", 2, "N4", "たら形", "Điều kiện (～かったら)", yoStem, "かったら", "かったら", "Lấy thể quá khứ かった + ら.", "Nếu giả sử...", `${yoStem}かったらいいのに。`, "Giá mà được như vậy thì hay."),
        mk("noun", 3, "N4", "名詞化", "Danh từ hóa mức độ (～さ)", yoStem, "さ", "さ", "Bỏ い + さ biến tính từ thành Danh từ đo lường (Độ cao, độ ngon...).", "Nói về kích cỡ, mức độ trừu tượng.", `${yoStem}さを測る。`, "Đo mức độ của tính chất."),
      ],
    };
  }

  // adj-na or noun share copula pattern (differ in modifier + 名詞化)
  const isNa = pos === "adj-na";
  const mkCopula = (
    id: string,
    tier: 1 | 2 | 3,
    level: "N5" | "N4" | "N3",
    labelJp: string,
    labelVi: string,
    end: string,
    ruleStepVi: string,
    usageVi: string,
    exVi: string,
  ) =>
    makeForm({
      id,
      tier,
      level,
      labelJp,
      labelVi,
      stem: word,
      ending: end,
      reading: `${reading}${end}`,
      ruleStepVi,
      usageVi,
      exampleJp: `${word}${end}`,
      exampleVi: exVi,
    });

  return {
    word,
    reading,
    pos,
    noteVi:
      preset?.noteVi ??
      (isNa
        ? "Tính từ đuôi な chia hệt như Danh từ khi làm vị ngữ, nhưng thêm 「な」 khi bổ nghĩa cho Danh từ."
        : "Danh từ ghép trực tiếp với だ / です; khi bổ nghĩa cho Danh từ khác dùng trợ từ 「の」."),
    forms: [
      mkCopula("pres", 1, "N5", "丁寧・普通", "Hiện tại (です / だ)", "です", "Ghép thẳng です (lịch sự) hoặc だ (thân mật).", "Khẳng định ở hiện tại.", "Là ..."),
      mkCopula("neg", 1, "N5", "否定形", "Phủ định (じゃない)", "じゃないです", "Thêm じゃない / ではありません.", "Phủ định ở hiện tại.", "Không phải là ..."),
      mkCopula("past", 1, "N5", "過去形", "Quá khứ (でした / だった)", "でした", "Thêm でした (lịch sự) hoặc だった (thân mật).", "Xác nhận việc trong quá khứ.", "Đã là ..."),
      mkCopula("past-neg", 1, "N5", "過去否定", "Quá khứ phủ định", "じゃなかったです", "Đổi じゃない → じゃなかった (+ です).", "Trước đây đã không phải...", "Trước kia đã không phải là ..."),
      mkCopula("te", 1, "N5", "て形 (で)", "Nối câu (～で)", "で", "Thêm trợ từ で để nối sang mệnh đề tiếp theo.", "Vừa là A vừa là B / Do A nên B.", "Vừa ... vừa ..."),
      mkCopula("mod", 1, "N5", isNa ? "名詞修飾 (な)" : "名詞修飾 (の)", isNa ? "Bổ nghĩa Danh từ (+ な)" : "Bổ nghĩa Danh từ (+ の)", isNa ? "な + 名詞" : "の + 名詞", isNa ? "Tính từ な thêm な trước Danh từ." : "Danh từ thêm の trước Danh từ chính.", "Tạo cụm danh từ miêu tả.", "Cụm danh từ miêu tả."),
      mkCopula("adv", 2, "N5", "副詞・変化", "Đi với V / なります (+ に)", "になります", "Thêm に + động từ (なる / する).", "Trở nên / Làm cho trở thành...", "Trở nên ... hơn."),
      mkCopula("nara", 2, "N4", "なら形", "Điều kiện (～なら)", "なら", "Gắn thẳng なら phía sau (không dùng だ).", "Nếu nói về chủ đề này thì...", "Nếu là ... thì..."),
      ...(isNa
        ? [
            mkCopula("sa", 3, "N4", "名詞化 (～さ)", "Danh từ hóa (～さ)", "さ", "Bỏ な + さ thành danh từ chỉ mức độ.", "Sự yên tĩnh, độ tiện lợi...", "Mức độ của tính chất."),
          ]
        : []),
    ],
  };
}

export interface ParticleCompareItem {
  pair: string;
  level: "N5" | "N4" | "N3";
  summaryVi: string;
  left: { tag: string; ruleVi: string; exJp: string; exVi: string };
  right: { tag: string; ruleVi: string; exJp: string; exVi: string };
}

export const PARTICLE_COMPARISONS: ParticleCompareItem[] = [
  {
    pair: "は (wa) vs が (ga)",
    level: "N5",
    summaryVi: "Chủ đề câu muốn nói tới vs Chủ thể/Thông tin mới trọng tâm.",
    left: {
      tag: "は — Chủ đề (Topic)",
      ruleVi: "Giới thiệu chủ đề đã biết, nhấn mạnh phần vị ngữ đứng sau は.",
      exJp: "わたしは学生です。",
      exVi: "Còn về tôi thì (tôi) là học sinh.",
    },
    right: {
      tag: "が — Chủ ngữ mới (Focus)",
      ruleVi: "Nhấn mạnh ai/cái gì là đối tượng thực hiện (hay đi với từ hỏi 誰・何・好き・ある).",
      exJp: "だれが日本語を教えますか。",
      exVi: "Ai là người dạy tiếng Nhật vậy?",
    },
  },
  {
    pair: "に (ni) vs で (de)",
    level: "N5",
    summaryVi: "Điểm tồn tại/đích đến tĩnh vs Nơi diễn ra hành động/phương tiện.",
    left: {
      tag: "に — Điểm đến / Tồn tại tĩnh",
      ruleVi: "Dùng với いる・ある・住む・着く・乗る hoặc mốc thời gian cụ thể.",
      exJp: "教室に先生がいます。",
      exVi: "Ở trong phòng học có thầy giáo.",
    },
    right: {
      tag: "で — Nơi hành động / Công cụ",
      ruleVi: "Dùng khi hành động động diễn ra tại địa điểm, hoặc phương tiện/cách thức.",
      exJp: "図書館で日本語を勉強します。",
      exVi: "Tôi học tiếng Nhật ở thư viện.",
    },
  },
  {
    pair: "まで (made) vs までに (made ni)",
    level: "N4",
    summaryVi: "Kéo dài liên tục tới mốc nào đó vs Hạn chót phải xong trước mốc đó.",
    left: {
      tag: "まで — Liên tục cho tới...",
      ruleVi: "Hành động diễn ra xuyên suốt tới thời điểm kết thúc (làm việc tới 5h).",
      exJp: "５時まで働きます。",
      exVi: "Tôi làm việc liên tục đến 5 giờ.",
    },
    right: {
      tag: "までに — Hạn chót trước...",
      ruleVi: "Deadline: hành động chốt xong trước thời hạn (nộp bài trước 5h).",
      exJp: "５時までにレポートを出してください。",
      exVi: "Hãy nộp báo cáo chậm nhất trước 5 giờ.",
    },
  },
  {
    pair: "から (kara) vs ので (node)",
    level: "N4",
    summaryVi: "Nguyên nhân chủ quan / giao tiếp thường vs Nguyên nhân khách quan lịch sự.",
    left: {
      tag: "から — Lý do chủ quan",
      ruleVi: "Nhấn mạnh ý chí, lý do cá nhân của người nói; dùng nhiều trong văn nói.",
      exJp: "忙しいから、行けません。",
      exVi: "Vì bận nên tôi không đi được.",
    },
    right: {
      tag: "ので — Khách quan, nhẹ nhàng",
      ruleVi: "Nghe mềm mại, khách quan và lịch sự hơn khi xin phép/từ chối (Nhớ chia な trước ので!).",
      exJp: "用事がありますので、お先に失礼します。",
      exVi: "Vì có việc riêng nên xin phép về trước ạ.",
    },
  },
];

export interface CounterRow {
  unit: string;
  reading: string;
  usageVi: string;
  examples: { num: string; jp: string; irregular?: boolean }[];
}

export const JAPANESE_COUNTERS: CounterRow[] = [
  {
    unit: "～つ",
    reading: "つ (Đếm chung N5)",
    usageVi: "Đồ vật nhỏ, tuổi dưới 10, gọi số lượng món",
    examples: [
      { num: "1", jp: "ひとつ" },
      { num: "2", jp: "ふたつ" },
      { num: "3", jp: "みっつ" },
      { num: "4", jp: "よっつ" },
      { num: "10", jp: "とお", irregular: true },
    ],
  },
  {
    unit: "～人",
    reading: "にん (Đếm người)",
    usageVi: "Số lượng người (ngoại lệ đặc biệt số 1 & 2!)",
    examples: [
      { num: "1", jp: "ひとり", irregular: true },
      { num: "2", jp: "ふたり", irregular: true },
      { num: "3", jp: "さんにん" },
      { num: "4", jp: "よにん", irregular: true },
      { num: "10", jp: "じゅうにん" },
    ],
  },
  {
    unit: "～本",
    reading: "ほん / ぽん / ぼん",
    usageVi: "Vật thon dài (bút, chai, dù, cây, chuyến tàu)",
    examples: [
      { num: "1", jp: "いっぽん", irregular: true },
      { num: "2", jp: "にほん" },
      { num: "3", jp: "さんぼん", irregular: true },
      { num: "6", jp: "ろっぽん", irregular: true },
      { num: "10", jp: "じゅっぽん", irregular: true },
    ],
  },
  {
    unit: "～分",
    reading: "ふん / ぷん",
    usageVi: "Đếm phút (biến âm sokuon tại 1, 3, 4, 6, 8, 10)",
    examples: [
      { num: "1", jp: "いっぷん", irregular: true },
      { num: "2", jp: "にふん" },
      { num: "3", jp: "さんぷん", irregular: true },
      { num: "5", jp: "ごふん" },
      { num: "10", jp: "じゅっぷん", irregular: true },
    ],
  },
];

export const KEIGO_MATRIX = [
  { plain: "行く / 来る (đi / đến)", respect: "いらっしゃる / おいでになる", humble: "参る (まいる) / 伺う (うかがう)" },
  { plain: "いる (có mặt)", respect: "いらっしゃる / おいでになる", humble: "おる" },
  { plain: "する (làm)", respect: "なさる", humble: "いたす" },
  { plain: "食べる / 飲む (ăn / uống)", respect: "召し上がる (めしあがる)", humble: "いただく" },
  { plain: "言う (nói)", respect: "おっしゃる", humble: "申す / 申し上げる" },
  { plain: "見る (xem)", respect: "ご覧になる (ごらんになる)", humble: "拝見する (はいけんする)" },
  { plain: "知っている (biết)", respect: "ご存じだ (ごぞんじだ)", humble: "存じる (ぞんじる)" },
];

export interface CompoundChainItem {
  id: string;
  level: "N5" | "N4" | "N3";
  patternLabel: string;
  titleVi: string;
  builtJp: string;
  builtReading: string;
  nuanceVi: string;
}

export function buildCompoundAuxiliaryChains(
  conj: {
    pos: WordPos;
    forms: ConjugatedForm[];
  },
): CompoundChainItem[] {
  if (!conj.pos.startsWith("verb")) return [];
  const get = (id: string) => conj.forms.find((f) => f.id === id);
  const te = get("te");
  const ta = get("ta");
  const masu = get("masu");
  const nai = get("nai");
  if (!te || !ta || !masu || !nai) return [];

  const masuStem = masu.result.endsWith("ます") ? masu.result.slice(0, -2) : masu.stem;
  const masuRStem = masu.reading.endsWith("ます") ? masu.reading.slice(0, -2) : masu.reading;
  const naiStem = nai.result.endsWith("ない") ? nai.result.slice(0, -2) : nai.stem;
  const naiRStem = nai.reading.endsWith("ない") ? nai.reading.slice(0, -2) : nai.reading;

  return [
    {
      id: "te-iru",
      level: "N5",
      patternLabel: "Vて + いる / います",
      titleVi: "Đang thực hiện / Trạng thái duy trì",
      builtJp: `${te.result}います`,
      builtReading: `${te.reading}います`,
      nuanceVi: "Diễn tả hành động đang diễn ra ngay lúc nói hoặc kết quả còn giữ nguyên.",
    },
    {
      id: "te-miru",
      level: "N5",
      patternLabel: "Vて + みる / みます",
      titleVi: "Làm thử xem sao",
      builtJp: `${te.result}みる`,
      builtReading: `${te.reading}みる`,
      nuanceVi: "Thử làm để cảm nhận kết quả ra sao (rất hay đi cùng ～てみてください).",
    },
    {
      id: "te-shimau",
      level: "N4",
      patternLabel: "Vて + しまう (khẩu ngữ: ちゃう / じゃう)",
      titleVi: "Hoàn tất dứt điểm / Lỡ làm mất",
      builtJp: `${te.result}しまった`,
      builtReading: `${te.reading}しまった`,
      nuanceVi: "Mang sắc thái hoàn thành sạch sẽ HOẶC tiếc nuối vì lỡ làm việc gì ngoài ý muốn.",
    },
    {
      id: "te-oku",
      level: "N4",
      patternLabel: "Vて + おく (khẩu ngữ: とく)",
      titleVi: "Chuẩn bị sẵn từ trước",
      builtJp: `${te.result}おきます`,
      builtReading: `${te.reading}おきます`,
      nuanceVi: "Làm sẵn trước một việc để chuẩn bị cho bước tiếp theo hoặc giữ nguyên trạng thái.",
    },
    {
      id: "masu-yasui",
      level: "N4",
      patternLabel: "Vます (bỏ ます) + やすい / にくい",
      titleVi: "Dễ làm / Khó thực hiện",
      builtJp: `${masuStem}やすい`,
      builtReading: `${masuRStem}やすい`,
      nuanceVi: "Đánh giá đặc tính khách quan của đồ vật/việc làm (やす: dễ, にく: khó).",
    },
    {
      id: "masu-sugiru",
      level: "N4",
      patternLabel: "Vます (bỏ ます) + すぎる",
      titleVi: "Làm quá mức / Quá đà",
      builtJp: `${masuStem}すぎる`,
      builtReading: `${masuRStem}すぎる`,
      nuanceVi: "Hành động vượt ngưỡng bình thường (thường mang nghĩa tiêu cực/khuyên bớt lại).",
    },
    {
      id: "nai-kereba",
      level: "N5",
      patternLabel: "Vない (bỏ い) + ければならない",
      titleVi: "Bắt buộc phải làm",
      builtJp: `${naiStem}ければならない`,
      builtReading: `${naiRStem}ければならない`,
      nuanceVi: "Nghĩa vụ bắt buộc (trong giao tiếp thường rút gọn thành ～なくちゃ).",
    },
    {
      id: "ta-bakari",
      level: "N4",
      patternLabel: "Vた + ばかりだ",
      titleVi: "Vừa mới xong (cảm nhận gần)",
      builtJp: `${ta.result}ばかりです`,
      builtReading: `${ta.reading}ばかりです`,
      nuanceVi: "Nhấn mạnh theo cảm nhận chủ quan của người nói rằng sự việc mới diễn ra.",
    },
  ];
}

export interface TransitiveIntransitivePair {
  level: "N4" | "N3";
  meaningVi: string;
  ruleHintVi: string;
  intransitive: { word: string; reading: string; exampleJp: string; exampleVi: string };
  transitive: { word: string; reading: string; exampleJp: string; exampleVi: string };
}

export const TRANSITIVE_INTRANSITIVE_PAIRS: TransitiveIntransitivePair[] = [
  {
    level: "N4",
    meaningVi: "Mở (tự mở vs ai đó mở)",
    ruleHintVi: "～く tự mở (trợ từ が) ↔ ～ける mở ra (trợ từ を)",
    intransitive: { word: "開く", reading: "あく", exampleJp: "ドアが開いた。", exampleVi: "Cửa tự mở ra." },
    transitive: { word: "開ける", reading: "あける", exampleJp: "ドアを開けた。", exampleVi: "Tôi đã mở cửa." },
  },
  {
    level: "N4",
    meaningVi: "Đóng (đóng lại vs đóng vào)",
    ruleHintVi: "Đuôi ～まる là Tự động từ ↔ ～める là Tha động từ",
    intransitive: { word: "閉まる", reading: "しまる", exampleJp: "窓が閉まっている。", exampleVi: "Cửa sổ đang đóng." },
    transitive: { word: "閉める", reading: "しめる", exampleJp: "窓を閉めてください。", exampleVi: "Xin hãy đóng cửa sổ lại." },
  },
  {
    level: "N4",
    meaningVi: "Bật / Sáng (tự bật vs bật lên)",
    ruleHintVi: "つく (điện tự sáng) ↔ つける (tay bật công tắc)",
    intransitive: { word: "つく", reading: "つく", exampleJp: "電気がついた。", exampleVi: "Đèn sáng lên rồi." },
    transitive: { word: "つける", reading: "つける", exampleJp: "電気をつけた。", exampleVi: "Tôi đã bật đèn." },
  },
  {
    level: "N4",
    meaningVi: "Tắt / Biến mất (tự tắt vs tắt đi)",
    ruleHintVi: "Đuôi ～える tự biến mất ↔ ～す luôn là Tha động từ",
    intransitive: { word: "消える", reading: "きえる", exampleJp: "火が消えた。", exampleVi: "Ngọn lửa đã tắt." },
    transitive: { word: "消す", reading: "けす", exampleJp: "エアコンを消す。", exampleVi: "Tắt điều hòa đi." },
  },
  {
    level: "N4",
    meaningVi: "Bắt đầu (chương trình tự khởi đầu vs ai bắt đầu)",
    ruleHintVi: "Đuôi ～まる tự bắt đầu ↔ ～める chủ động khởi xướng",
    intransitive: { word: "始まる", reading: "はじまる", exampleJp: "授業が始まる。", exampleVi: "Tiết học bắt đầu." },
    transitive: { word: "始める", reading: "はじめる", exampleJp: "勉強を始めよう。", exampleVi: "Hãy bắt đầu học thôi." },
  },
  {
    level: "N4",
    meaningVi: "Hỏng / Làm vỡ",
    ruleHintVi: "Đuôi ～れる tự vỡ/hỏng ↔ ～す tác động làm hỏng",
    intransitive: { word: "壊れる", reading: "こわれる", exampleJp: "パソコンが壊れた。", exampleVi: "Máy tính bị hỏng mất rồi." },
    transitive: { word: "壊す", reading: "こわす", exampleJp: "弟が時計を壊した。", exampleVi: "Em trai làm hỏng đồng hồ." },
  },
  {
    level: "N4",
    meaningVi: "Rơi (tự rơi vs đánh rơi)",
    ruleHintVi: "Đuôi ～ちる tự rơi ↔ ～とす đánh rơi",
    intransitive: { word: "落ちる", reading: "おちる", exampleJp: "葉が落ちる。", exampleVi: "Lá cây rơi xuống." },
    transitive: { word: "落とす", reading: "おとす", exampleJp: "財布を落とした。", exampleVi: "Tôi đánh rơi mất ví tiền." },
  },
  {
    level: "N3",
    meaningVi: "Quyết định (được chốt vs mình chốt)",
    ruleHintVi: "きまる (lịch được ấn định) ↔ きめる (chủ động chọn quyết định)",
    intransitive: { word: "決まる", reading: "きまる", exampleJp: "日程が決まった。", exampleVi: "Lịch trình đã được chốt." },
    transitive: { word: "決める", reading: "きめる", exampleJp: "進路を決める。", exampleVi: "Quyết định hướng đi tương lai." },
  },
];

