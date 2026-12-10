export type QuickVoiceCategory = "scenario" | "speaking" | "quiz";

export interface VoiceTopicSeed {
  id: string;
  label: string;
  prompt: string;
}

export const VOICE_TOPIC_POOLS: Record<QuickVoiceCategory, VoiceTopicSeed[]> = {
  scenario: [
    {
      id: "sc-ramen",
      label: "🍜 Gọi Ramen & tách bill",
      prompt:
        "Hãy mở ngay tình huống thực tế: mình bước vào quán Ramen đông khách giờ trưa ở Tokyo. Sensei đóng vai nhân viên hỏi bàn, gọi món thêm topping, rồi mở lời trước bằng tiếng Nhật + dịch Việt dí dỏm để mình đáp nhé!",
    },
    {
      id: "sc-konbini",
      label: "🏪 Konbini lúc khuya",
      prompt:
        "Tạo ngay tình huống thực tế ở Konbini 11h đêm: Sensei đóng vai thu ngân hỏi có cần hâm nóng hộp Bento, túi nilon hay dùng thẻ Suica không, bắt đầu nhập vai luôn nhé!",
    },
    {
      id: "sc-uniqlo",
      label: "👕 Đổi size áo Uniqlo",
      prompt:
        "Nhập vai ngay tình huống đi đổi size áo mua nhầm ở Uniqlo Shibuya: Sensei làm nhân viên quầy đổi trả hỏi lý do và hóa đơn bằng tiếng Nhật tự nhiên nhé!",
    },
    {
      id: "sc-kyoto-hotel",
      label: "🏨 Check-in Ryokan Kyoto",
      prompt:
        "Tạo bối cảnh check-in nhà trọ truyền thống Ryokan ở Kyoto: Sensei làm lễ tân hỏi tên đặt phòng, dặn giờ ăn tối và đề xuất chỗ gửi hành lý nhé!",
    },
    {
      id: "sc-clinic",
      label: "🩺 Khám cảm ở phòng mạch",
      prompt:
        "Vào vai phòng khám nội ở Nhật: Sensei đóng vai bác sĩ hỏi xem mình bị sốt hay đau họng từ bao lâu rồi và có dị ứng thuốc không nhé!",
    },
    {
      id: "sc-last-train",
      label: "🚆 Lỡ chuyến tàu cuối Shinjuku",
      prompt:
        "Tình huống khẩn cấp: vừa lỡ mất chuyến tàu cuối ở ga Shinjuku! Sensei làm nhân viên trực ga hỏi mình muốn về ga nào để chỉ tuyến xe buýt đêm hoặc cách xử lý nhé!",
    },
    {
      id: "sc-izakaya-booking",
      label: "📞 Gọi điện đặt bàn tiệc 6 người",
      prompt:
        "Nhập vai gọi điện thoại đặt bàn cho nhóm 6 người tối thứ Bảy tại quán Izakaya: Sensei làm quản lý quán hỏi khung giờ, tên và có hút thuốc không nhé!",
    },
    {
      id: "sc-brse-deadline",
      label: "💻 Xin lùi deadline (IT BrSE)",
      prompt:
        "Tình huống công sở IT: Sensei làm Tech Lead Nhật hỏi tiến độ feature thanh toán đang trễ 1 ngày do phát sinh bug production — bắt đầu cuộc họp đứng ngay nào!",
    },
    {
      id: "sc-bank-transfer",
      label: "🏦 Mở thẻ ngân hàng Nhật",
      prompt:
        "Vào vai quầy giao dịch ngân hàng Nhật: Sensei làm giao dịch viên hỏi mục đích mở tài khoản và kiểm tra thẻ ngoại kiều của mình nhé!",
    },
    {
      id: "sc-baito-cafe",
      label: "☕ Phỏng vấn làm thêm quán Cafe",
      prompt:
        "Tạo tình huống phỏng vấn Arubaito ở quán cà phê: Sensei làm Tenchou vui tính hỏi mỗi tuần làm được mấy ca và làm được cuối tuần không nhé!",
    },
    {
      id: "sc-engineer-interview",
      label: "👔 Phỏng vấn Kỹ sư tại Tokyo",
      prompt:
        "Nhập vai phỏng vấn vòng 1 cho doanh nghiệp Nhật: Sensei làm HR mời mình tự giới thiệu bản thân ngắn gọn và hỏi điểm mạnh nhất của mình nhé!",
    },
    {
      id: "sc-kouban",
      label: "🚓 Báo rơi ví ở Kouban",
      prompt:
        "Tình huống thực tế: vừa làm rơi ví trên tàu Yamanote! Sensei đóng vai chú cảnh sát đồn Kouban hỏi xem trong ví có gì và đánh rơi lúc mấy giờ nhé!",
    },
    {
      id: "sc-nomikai",
      label: "🍻 Tiệc Nomikai & từ chối rượu",
      prompt:
        "Tình huống tiệc chào mừng công ty (Nomikai): Sensei làm tiền bối nhiệt tình mời bia, mình tập nhận lời hoặc từ chối khéo để uống trà Ô Long nhé!",
    },
    {
      id: "sc-rent-room",
      label: "🔑 Đi xem thuê phòng trọ Tokyo",
      prompt:
        "Bối cảnh văn phòng bất động sản Tokyo: Sensei làm nhân viên tư vấn hỏi tiêu chí tiền thuê nhà, khoảng cách đi bộ ra ga và tiền lễ Reikin nhé!",
    },
    {
      id: "sc-sick-call",
      label: "🤒 Gọi sếp xin nghỉ ốm sáng sớm",
      prompt:
        "Tình huống 8 giờ sáng gọi điện cho trưởng phòng: Sensei làm Kacho nhấc máy, mình phải xin phép nghỉ ốm lịch sự và nhờ bàn giao công việc gấp nhé!",
    },
    {
      id: "sc-hair-salon",
      label: "✂️ Cắt tóc ở salon Tokyo",
      prompt:
        "Vào vai tiệm cắt tóc Nhật Bản: Sensei làm thợ cắt tóc hỏi hôm nay muốn cắt ngắn bao nhiêu cm và có tỉa mái hay không nhé!",
    },
    {
      id: "sc-shinkansen",
      label: "🚄 Mua vé Shinkansen ngắm núi Phú Sĩ",
      prompt:
        "Quầy vé JR Midori no Madoguchi: Sensei làm nhân viên bán vé hỏi mình muốn đi Osaka chuyến mấy giờ, ghế thường hay ghế đặt trước và ngồi phía thấy núi Phú Sĩ nhé!",
    },
    {
      id: "sc-neighbor",
      label: "🏡 Chào hàng xóm mới & hỏi lịch rác",
      prompt:
        "Ngày đầu dọn tới chung cư Nhật: Sensei làm bác hàng xóm mở cửa nhận món quà nhỏ và bắt chuyện hỏi mình từ đâu chuyển tới nhé!",
    },
    {
      id: "sc-post-office",
      label: "📦 Gửi bưu phẩm về Việt Nam",
      prompt:
        "Tình huống quầy Bưu điện Nhật: Sensei làm nhân viên hỏi gói hàng gửi đi Việt Nam bên trong có đồ pin/chất lỏng không và chọn đường bay EMS nhé!",
    },
    {
      id: "sc-dentist",
      label: "🦷 Hẹn khám răng đau bất ngờ",
      prompt:
        "Phòng khám nha khoa Nhật: Sensei làm lễ tân hỏi mình đau răng hàm bên nào và đặt lịch khám sớm nhất trong tuần nhé!",
    },
    {
      id: "sc-n5-100yen",
      label: "🛍️ Mua đồ ở tiệm 100 yên (N5 Ít Kanji)",
      prompt:
        "Vào vai mua đồ ở cửa hàng 100 yên (câu ngắn N5, viết nhiều Hiragana hạn chế Kanji khó): Sensei làm nhân viên hỏi mình tìm bát đĩa hay móc áo và báo giá 110 yên có thuế nhé!",
    },
    {
      id: "sc-n5-takeout",
      label: "🥤 Gọi đồ uống mang đi (N5 Ít Kanji)",
      prompt:
        "Tình huống quán cà phê buổi sáng trình độ N5 (dùng Hiragana dễ đọc): Sensei hỏi mình chọn size S/M/L, uống đá hay nóng và có mang đi (もちかえり) không nhé!",
    },
    {
      id: "sc-n5-supermarket",
      label: "🛒 Hỏi tìm quầy trứng & giảm giá (N5 Ít Kanji)",
      prompt:
        "Nhập vai đi siêu thị buổi tối (N5 câu ngắn, ít Kanji): Sensei làm nhân viên chỉ mình chỗ để trứng/sữa và báo hộp cơm giảm giá 30% nhé!",
    },
    {
      id: "sc-n5-bus",
      label: "🚌 Hỏi trạm xe buýt & cách trả tiền (N5 Ít Kanji)",
      prompt:
        "Tình huống mới qua Nhật hỏi đi xe buýt (N5 câu ngắn gọn, ưu tiên Hiragana): Sensei đóng vai tài xế trả lời xem xe có qua ga tàu không và dặn chạm thẻ khi xuống nhé!",
    },
    {
      id: "sc-n4-shift-swap",
      label: "🔄 Nhờ đồng nghiệp đổi ca làm thêm (N4)",
      prompt:
        "Tình huống đi làm thêm (trình độ N4 ít Kanji, kèm Hiragana rõ): Sensei đóng vai đồng nghiệp để mình xin đổi ca thứ Bảy sang Chủ Nhật vì có việc bận nhé!",
    },
    {
      id: "sc-n4-coin-laundry",
      label: "🧺 Dùng máy sấy ở tiệm giặt tự động (N4)",
      prompt:
        "Vào vai tiệm giặt tự động ngày mưa (N4 tự nhiên, ít Kanji khó): Sensei làm bác hàng xóm chỉ mình chỗ đổi tiền xu 100 yên và hẹn giờ sấy khô áo nhé!",
    },
    {
      id: "sc-n4-redelivery",
      label: "📦 Hẹn giao lại bưu kiện vắng mặt (N4)",
      prompt:
        "Nhập vai gọi hẹn giao lại gói hàng (さいはいたつ - N4 gọn gàng ít Kanji): Sensei làm nhân viên giao hàng hỏi chọn khung giờ tối 19h–21h ngày mai nhé!",
    },
  ],
  speaking: [
    {
      id: "sp-long-vowel",
      label: "🎵 Bẫy trường âm dễ nhầm",
      prompt:
        "Chào Sensei! Hôm nay mình muốn luyện phát âm bẫy trường âm kiểu おばさん vs おばあさん hay ビル vs ビール. Sensei giải thích thật hài hước dễ hiểu rồi cho mình đọc thử 1 câu chấm điểm ngay nha!",
    },
    {
      id: "sp-sokuon",
      label: "⚡ Âm ngắt 「っ」 nín hơi",
      prompt:
        "Sensei hướng dẫn mình cách phát âm âm ngắt 「っ」 trong các từ như ちょっと, きって, ざっし một cách vui nhộn dễ nhớ rồi nghe mình đọc chấm sửa phát âm nhé!",
    },
    {
      id: "sp-dakuten",
      label: "🔔 Âm đục & Âm mũi 「ん」",
      prompt:
        "Hôm nay luyện phân biệt âm đục が/ざ/だ/ば và âm mũi 「ん」 nhé Sensei! Thầy/cô bày mẹo khẩu hình dễ hiểu rồi ra 1 câu mẫu cho mình nói thử đi!",
    },
    {
      id: "sp-vn-food",
      label: "🥖 Kể về món Việt siêu ngon",
      prompt:
        "Mình muốn tập giới thiệu món Phở hoặc Bánh mì Việt Nam bằng tiếng Nhật thật tự nhiên. Sensei hỏi mở đầu và sửa câu giúp mình sao cho nghe hấp dẫn nhé!",
    },
    {
      id: "sp-weekend",
      label: "🌿 Kế hoạch cuối tuần của bạn",
      prompt:
        "Sensei rủ mình nói chuyện thoải mái về kế hoạch cuối tuần với mẫu 「〜たり〜たりします」 nhé — nhớ giải thích vui và chấm phát âm câu mình nói nha!",
    },
    {
      id: "sp-anime-music",
      label: "🎧 Anime & J-Pop yêu thích",
      prompt:
        "Mình muốn tâm sự bằng tiếng Nhật về bộ Anime hoặc bài nhạc Nhật mình thích. Sensei gợi câu hỏi mở và chỉnh cho câu của mình tự nhiên hơn nhé!",
    },
    {
      id: "sp-morning-routine",
      label: "☀️ Thói quen sáng – tối hằng ngày",
      prompt:
        "Sensei cùng mình luyện kể lịch sinh hoạt từ sáng tới tối dùng thể て nhé — thầy/cô hỏi trước 1 câu hài hước đi nào!",
    },
    {
      id: "sp-travel-memory",
      label: "✈️ Kỷ niệm du lịch nhớ đời",
      prompt:
        "Mình tập kể lại 1 chuyến đi chơi đáng nhớ bằng thì quá khứ 「〜ました / 〜たことがある」. Sensei bắt đầu hỏi để mình luyện nói và sửa lỗi phát âm nha!",
    },
    {
      id: "sp-hobby",
      label: "🎮 Sở thích khi rảnh rỗi",
      prompt:
        "Tán gẫu chủ đề sở thích lúc rảnh rỗi nhé Sensei! Nhớ giúp mình luyện mẫu 「〜のが好きです」 và sửa xem mình đọc trôi chảy chưa nha.",
    },
    {
      id: "sp-japanese-manners",
      label: "⏰ Văn hóa đúng giờ & xếp hàng Nhật",
      prompt:
        "Sensei cùng mình bàn luận nhẹ bằng tiếng Nhật về chuyện đúng giờ, đi tàu yên tĩnh của Nhật với góc nhìn hài hước dễ hiểu nhé!",
    },
    {
      id: "sp-filler-words",
      label: "💬 Từ đệm bản xứ (ええと・なるほど)",
      prompt:
        "Sensei dạy mình cách dùng các từ nối tự nhiên như ええと, そうですね, 実は để câu tiếng Nhật đỡ giống Google Dịch, kèm 1 lượt nói thử chấm điểm luôn nha!",
    },
    {
      id: "sp-intonation",
      label: "🎙️ Lên xuống giọng câu hỏi tự nhiên",
      prompt:
        "Tập ngữ điệu lên giọng nhẹ cuối câu hỏi 「〜か？」 và câu cảm thán 「〜ね！」 cùng Sensei — chỉ giúp mình chỗ hay bị ngang giọng kiểu người Việt nhé!",
    },
    {
      id: "sp-soft-refusal",
      label: "🙅 Cách từ chối mềm mỏng kiểu Nhật",
      prompt:
        "Sensei giải thích dí dỏm tại sao người Nhật hay nói 「ちょっと…」 khi từ chối rồi cho mình tập nói 1 câu từ chối khéo đi nhé!",
    },
    {
      id: "sp-self-intro",
      label: "✨ Tự giới thiệu 30 giây ấn tượng",
      prompt:
        "Mình muốn tập màn Jikoshoukai (tự giới thiệu) thật mượt để làm quen bạn mới. Sensei gợi ý 1 khung 30 giây vui vẻ rồi nghe mình nói thử nhé!",
    },
    {
      id: "sp-seasons",
      label: "🌸 Bốn mùa anh đào & lá đỏ",
      prompt:
        "Trò chuyện về thời tiết bốn mùa Nhật Bản và mùa bạn thích nhất nhé Sensei — chỉ mình vài từ miêu tả thời tiết hay ho rồi hỏi mình câu mở đầu đi!",
    },
    {
      id: "sp-today-mood",
      label: "☕ Tâm sự ngày hôm nay của bạn",
      prompt:
        "Hôm nay đi học/làm có gì vui hay căng não không? Sensei hỏi thăm tự nhiên bằng song ngữ và dạy mình cách diễn đạt cảm xúc thật tự nhiên nhé!",
    },
    {
      id: "sp-one-year-goal",
      label: "🚀 Mục tiêu 1 năm tới & JLPT",
      prompt:
        "Tập nói về ước mơ và kế hoạch thi JLPT 1 năm tới với mẫu 「〜たいです / 〜ようと思っています」 cùng lời khuyên dí dỏm từ Sensei nhé!",
    },
    {
      id: "sp-praise-thanks",
      label: "💐 Khen khéo & cảm ơn tinh tế",
      prompt:
        "Sensei dạy mình vài câu khen khéo đồng nghiệp/bạn bè và đáp lại khi được khen kiểu Nhật một cách hài hước dễ nhớ rồi cho mình thực hành ngay nhé!",
    },
    {
      id: "sp-street-food",
      label: "🍡 Ẩm thực vỉa hè Việt vs Nhật",
      prompt:
        "So sánh đồ ăn vặt vỉa hè Việt Nam với Takoyaki/Yatai Nhật Bản cùng Sensei nào! Mở lời 1 câu tiếng Nhật để mình tập nói và chấm phát âm nhé!",
    },
    {
      id: "sp-study-hack",
      label: "🧠 Bí kíp học không buồn ngủ",
      prompt:
        "Tâm sự cách học từ vựng và Kanji sao cho đỡ quên — Sensei chia sẻ 1 mẹo nhớ vui nhộn rồi kiểm tra mình đọc 1 câu tiếng Nhật liên quan nhé!",
    },
    {
      id: "sp-n5-hiragana-daily",
      label: "🌱 Hội thoại N5 siêu ngắn 100% Hiragana",
      prompt:
        "Mình mới học N5 nên còn ngợp Kanji! Sensei nói chuyện thật chậm bằng câu ngắn N5 (viết chủ yếu Hiragana, giải thích vui) về chủ đề ăn uống và giờ giấc hôm nay nhé!",
    },
    {
      id: "sp-n5-shopping-polite",
      label: "🛍️ Luyện nói câu mua sắm 〜を ください (N5)",
      prompt:
        "Cùng mình tập nói lưu loát 3 mẫu mua sắm đơn giản (これを ください, いくらですか, スイカで おねがいします) bằng Hiragana rõ ràng để ra Konbini nói mượt nha Sensei!",
    },
    {
      id: "sp-n4-reason-ndesu",
      label: "💡 Luyện giải thích lý do bằng 〜んです (N4)",
      prompt:
        "Sensei giúp mình tập dùng mẫu N4 「〜んです / 〜ので」 (viết ít Kanji hoặc kèm Hiragana) để giải thích lý do đi muộn hay đau bụng thật tự nhiên nhé!",
    },
    {
      id: "sp-n4-baito-keigo",
      label: "🛎️ Câu cửa miệng khi làm thêm Arubaito (N4)",
      prompt:
        "Tập phát âm chuẩn mấy câu cửa miệng siêu hữu ích khi đi làm thêm tại Nhật như いらっしゃいませ, かしこまりました, おまたせしました nhé Sensei!",
    },
  ],
  quiz: [
    {
      id: "qz-particles",
      label: "⚔️ Đấu trường trợ từ は / が / に / で",
      prompt:
        "Sensei mở vòng kiểm tra phản xạ về trợ từ は, が, に, で nhé! Giải thích luật chơi ngắn gọn hài hước dễ hiểu rồi đưa câu đố đầu tiên cho mình trả lời ngay!",
    },
    {
      id: "qz-te-nai",
      label: "🔄 Chia nhanh Thể て & Thể ない",
      prompt:
        "Kiểm tra phản xạ chia động từ sang Thể て / Thể ない 3 nhóm nhé Sensei! Tung ngay 1 động từ kèm mẹo nhớ vui rồi chờ mình đọc đáp án nha!",
    },
    {
      id: "qz-counters",
      label: "🔢 Thử thách từ đếm (つ・枚・本・冊)",
      prompt:
        "Đố phản xạ từ đếm đồ vật dễ lộn trong tiếng Nhật đi Sensei (như đếm tờ giấy 枚, chai/cây dài 本, quyển sách 冊)! Cho 1 tình huống đố vui ngay nào!",
    },
    {
      id: "qz-srs-weak",
      label: "🧩 Ôn lại từ vựng SRS hay quên",
      prompt:
        "Sensei nhìn dữ liệu từ vựng SRS hay quên / tiến độ của mình trong DB để bốc ra ngay 1 từ kiểm tra cách đọc và bắt đặt câu nhanh nha!",
    },
    {
      id: "qz-refusal-reflex",
      label: "😅 Phản xạ từ chối lời rủ khéo léo",
      prompt:
        "Đố tình huống: sếp hoặc bạn Nhật rủ đi nhậu tối nay nhưng mình bận muốn về ngủ — Sensei kiểm tra xem mình đáp từ chối thế nào cho chuẩn tự nhiên nhất nhé!",
    },
    {
      id: "qz-keigo",
      label: "🎩 Đố Kính ngữ & Khiêm nhường ngữ",
      prompt:
        "Kiểm tra nhanh cặp Kính ngữ - Khiêm nhường ngữ hay dùng ở công ty (nói về sếp vs nói về mình) kèm cách nhớ hài hước dễ hiểu đi Sensei!",
    },
    {
      id: "qz-survival",
      label: "🛒 Dịch tốc độ câu sinh tồn ở Nhật",
      prompt:
        "Sensei đọc 1 câu tình huống sinh tồn thường gặp ở siêu thị / ga tàu bằng tiếng Việt để mình bật phản xạ nói ngay sang tiếng Nhật trong 5 giây nha!",
    },
    {
      id: "qz-grammar-pair",
      label: "⚖️ Phân biệt cặp mẫu câu dễ lộn",
      prompt:
        "Kiểm tra mình phân biệt cặp ngữ pháp hay nhầm (như ために vs ように, hay てみる vs ておく)! Dùng ví dụ hài hước dễ nhớ rồi hỏi thử mình 1 câu đi Sensei!",
    },
    {
      id: "qz-onomatopoeia",
      label: "✨ Từ tượng thanh siêu vui (ワクワク・ペラペラ)",
      prompt:
        "Đố vui từ tượng thanh tiếng Nhật như ワクワク, ドキドキ, ぐっすり, ペラペラ nhé Sensei! Cho mình đoán nghĩa và tập đặt 1 câu nói luôn nha!",
    },
    {
      id: "qz-5w1h",
      label: "❓ Phản xạ đặt câu hỏi 5W1H",
      prompt:
        "Kiểm tra tốc độ đặt câu hỏi Khi nào / Ở đâu / Bao nhiêu tiền / Tại sao bằng tiếng Nhật nào! Sensei đưa gợi ý đầu tiên để mình đáp ngay nhé!",
    },
    {
      id: "qz-permission",
      label: "🙋 Bẫy Xin phép vs Nhờ vả lịch sự",
      prompt:
        "Test phản xạ phân biệt 「〜てもいいですか」 (xin phép làm gì) vs 「〜ていただけますか」 (nhờ ai làm giúp) bằng tình huống thực tế vui nhộn nhé Sensei!",
    },
    {
      id: "qz-experience",
      label: "📸 Đố mẫu Kể trải nghiệm (~たことがある)",
      prompt:
        "Sensei hỏi mình vài câu trắc nghiệm phản xạ dùng mẫu 「〜たことがある」 (đã từng làm) và sửa giúp mình ngay xem chia thể た chuẩn chưa nhé!",
    },
    {
      id: "qz-adjectives",
      label: "🎨 Bẫy Tính từ đuôi い vs đuôi な",
      prompt:
        "Thử thách nối & phủ định tính từ đuôi い vs đuôi な (như きれい, 好き, 忙しい) để hết nhầm 「くない」 với 「じゃない」 nhé Sensei — ra câu đố ngay đi!",
    },
    {
      id: "qz-kanji-compound",
      label: "🀄 Giải đố Kanji ghép 2 chữ quen thuộc",
      prompt:
        "Sensei đố mình đọc và đoán nghĩa hài hước 1 cặp chữ Kanji ghép hay gặp ngoài đường Nhật (ví dụ 電話, 駅員, 約束, 入口) đi nào!",
    },
    {
      id: "qz-emergency",
      label: "🚨 Phản xạ xử lý sự cố bất ngờ",
      prompt:
        "Đặt mình vào 1 tình huống dở khóc dở cười (lạc đường, điện thoại hết pin, đau bụng nhẹ) và chấm xem mình nói 1 câu tiếng Nhật cầu cứu chuẩn chưa nhé!",
    },
    {
      id: "qz-emotions",
      label: "🎭 Bày tỏ bất ngờ, khen & xin lỗi",
      prompt:
        "Kiểm tra phản xạ giao tiếp cảm xúc thật: ngạc nhiên, cảm thông, hay xin lỗi trang trọng vs thân mật khác nhau sao — cho mình 1 câu test ngay Sensei!",
    },
    {
      id: "qz-spot-error",
      label: "🕵️ Đảo vai: Bắt lỗi câu nói của Sensei!",
      prompt:
        "Chơi trò đảo ngược vai nha Sensei: thầy/cô cố tình nói 1 câu tiếng Nhật sai lỗi trợ từ hoặc chia thể ngớ ngẩn để xem mình có bắt thóp sửa đúng được không!",
    },
    {
      id: "qz-casual-speech",
      label: "🎧 Thử thách văn nói rút gọn (~てる・~ちゃう)",
      prompt:
        "Kiểm tra hiểu văn nói đời thường trong Anime kiểu 食べてる, 忘れちゃった, 行かなきゃ khác văn lịch sự sao bằng cách nhớ siêu dễ hiểu rồi đố mình 1 câu nha!",
    },
    {
      id: "qz-numbers-money",
      label: "💴 Bẫy đọc số tiền Yên & giờ giấc",
      prompt:
        "Test phản xạ nghe & nói nhanh số tiền Yên, giờ phút (như 4 giờ よじ, 10 phút じゅっぷん, 300 yên さんびゃくえん) cho khỏi trả nhầm tiền nào Sensei!",
    },
    {
      id: "qz-jlpt-sprint",
      label: "🏆 Mini-test tốc độ đúng trình độ JLPT",
      prompt:
        "Dựa theo cấp JLPT trong hồ sơ của mình, Sensei tổ chức ngay 1 bài kiểm tra phản xạ tốc độ từng câu (hỏi 1 câu -> chờ mình đáp -> chấm điểm & giải thích hài hước) nhé!",
    },
    {
      id: "qz-n5-hiragana-only",
      label: "🐣 Đố phản xạ N5 thuần Hiragana không Kanji",
      prompt:
        "Kiểm tra phản xạ giao tiếp N5 cho người mới bằng câu ngắn 100% Hiragana (không dùng Kanji khó): Sensei hỏi 1 câu hỏi đời sống đơn giản để mình đáp lại ngay nhé!",
    },
    {
      id: "qz-n5-time-dates",
      label: "📅 Đố ngày thứ & giờ giấc hay nhầm (N5)",
      prompt:
        "Đố phản xạ nhanh ngày mùng 1–10 (ついたち, ふつか...) và thứ trong tuần (げつようび〜にちようび) bằng mẹo nhớ hài hước nhé Sensei!",
    },
    {
      id: "qz-n4-te-kureru-morau",
      label: "🎁 Bẫy Cho - Nhận hành động (~てあげる / ~てもらう)",
      prompt:
        "Kiểm tra mình phân biệt 3 mẫu N4 hay lộn nhất: てあげる, てくれる, てもらう qua 1 tình huống thực tế vui nhộn (viết kèm Hiragana rõ ràng) nha Sensei!",
    },
    {
      id: "qz-n4-baito-emergency",
      label: "🚨 Phản xạ xử lý ca làm thêm (N4 Ít Kanji)",
      prompt:
        "Thử thách N4: Sensei tung 1 tình huống bất ngờ khi đi làm thêm (khách làm rơi đồ, xin đổi ca, gọi xin nghỉ sốt) viết bằng Hiragana dễ đọc để mình bật câu đối đáp nhé!",
    },
  ],
};

export function pickFreshRandomTopic(
  category: QuickVoiceCategory,
  recentIds: string[],
): VoiceTopicSeed {
  const pool = VOICE_TOPIC_POOLS[category];
  const recentSet = new Set(recentIds.slice(-14));
  const unseen = pool.filter((item) => !recentSet.has(item.id));
  const candidates = unseen.length > 0 ? unseen : pool;
  const picked = candidates[Math.floor(Math.random() * candidates.length)];
  return picked ?? pool[0];
}

