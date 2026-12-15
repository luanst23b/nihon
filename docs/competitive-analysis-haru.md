# Phân tích Cạnh tranh Chuyên sâu (**Competitive Analysis**) — **Haru Japanese**

*Ngày lập báo cáo: 07/12/2026*  
*Phạm vi đối chiếu: **Haru Japanese** vs **7 nền tảng học tiếng Nhật tiêu biểu** (`Bunpo`, `Manabi*`, `NihonGoAIR`, `StayJP`, `JA Sensei`, `Renshuu`, `WaniKani`) qua **40 tiêu chí** thuộc **6 trụ cột sản phẩm**.*

> **Ghi chú minh bạch phương pháp & nguồn dữ liệu:**
> - **Số liệu Haru Japanese** được kiểm toán trực tiếp từ mã nguồn và PostgreSQL tại thời điểm `07/12/2026` (**80 bài N5–N1**, **2.190 từ vựng**, **400 mẫu ngữ pháp**, **1.116 Kanji / 58 bộ thủ Khang Hy**, **1.595 bài tập**, **89 đề / 1.761 câu hỏi**).
> - **Số liệu 7 đối thủ** tổng hợp từ tài liệu công bố công khai trên App Store / Google Play / website sản phẩm và brief đối chiếu thị trường. Các tính năng không công bố công khai hoặc khác biệt giữa các phiên bản được ghi chú rõ là **[CSX — Chưa xác minh độc lập]** thay vì suy đoán.
> - **Lưu ý về `Manabi*`:** Thị trường có hệ sinh thái **Manabi** (Manabi Flashcards + Manabi Reader trên iOS/macOS, mạnh về FSRS & đọc hiểu immersion) và các app AI Sensei tích hợp FSRS/nhập vai trên Android/Mobile; bảng chấm hợp nhất theo mô tả tính năng mục tiêu trong brief + thông số xác minh từ web.

---

## 1. Tóm tắt Xếp hạng Tổng quan (40 Tiêu chí · Thang 0–5 · Tối đa 200 điểm)

| Xếp hạng | Nền tảng | Trụ cột I Học liệu (/40) | Trụ cột II AI & Voice (/40) | Trụ cột III Ghi nhớ & JLPT (/35) | Trụ cột IV Việt hóa (/25) | Trụ cột V Hạ tầng (/30) | Trụ cột VI Mở rộng (/30) | **Tổng (/200)** | **Tỷ lệ** |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | **Bunpo** | 32 | 25 | 18 | 8 | 24 | 16 | **123** | **61.5%** |
| **1** | **Manabi\*** | 31 | **30** | 18 | 5 | 23 | 16 | **123** | **61.5%** |
| **3** | **Haru Japanese** | 30 | 19 | 17 | **23** | 17 | 13 | **119** | **59.5%** |
| **4** | **Renshuu** | 33 | 4 | **28** | 5 | **26** | **21** | **117** | **58.5%** |
| **5** | **StayJP** | 30 | 25 | 18 | 8 | 21 | 12 | **114** | **57.0%** |
| **6** | **NihonGoAIR** | 28 | 23 | 18 | 5 | 18 | 16 | **108** | **54.0%** |
| **7** | **JA Sensei** | **36** | 4 | 14 | 4 | 24 | 12 | **94** | **47.0%** |
| **8** | **WaniKani** | 19 | 1 | 14 | 1 | 21 | 14 | **70** | **35.0%** |

> **Thông điệp cốt lõi từ bảng điểm:**
> 1. **Nếu cộng cả lợi thế thị trường Việt Nam (`Trụ cột IV: 23/25`):** Haru (`119/200`) đứng sát nhóm dẫn đầu (`123/200`).
> 2. **Nếu tách riêng năng lực lõi toàn cầu (`Trụ cột I + II + III + V`, tối đa 145đ):** Haru đạt **83/145**, hiện đang thua **Manabi\*** (`102`), **Bunpo** (`99`), **StayJP** (`94`) và **Renshuu** (`91`). Đây là khoảng cách thực chất cần ưu tiên thu hẹp nếu muốn giữ chân người học dài hạn.

---

## 2. Bảng Chấm điểm Chi tiết 40 Tiêu chí

**Thang điểm:** `0` = Chưa có · `1` = Sơ khai / thử nghiệm · `2` = Cơ bản · `3` = Đạt chuẩn · `4` = Tốt · `5` = Xuất sắc / Dẫn đầu phân khúc.

### Trụ cột I — Chương trình & Độ sâu Học liệu (`/40`)

| # | Tiêu chí đánh giá | Haru | Bunpo | Manabi\* | NihonGoAIR | StayJP | JA Sensei | Renshuu | WaniKani | Ghi chú thực tế |
| :-: | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Bao phủ lộ trình JLPT N5 → N1 | 4 | 5 | 3 | 5 | 5 | 5 | 5 | 4 | Haru đã đủ 80 bài N5–N1 (N3–N1 hiện 10 bài/cấp, mỏng hơn 25 bài/cấp của N5–N4) |
| 2 | Kho từ vựng & ví dụ theo ngữ cảnh | 3 | 4 | 4 | 4 | 5 | 5 | 5 | 4 | Haru `2.190` từ vs StayJP `7.710`, Bunpo `~7.000`, JA Sensei `136.900` từ điển |
| 3 | Ngữ pháp chuyên sâu (tầng giải thích & bẫy) | 4 | 5 | 4 | 4 | 4 | 4 | 4 | 0 | Haru `400` mẫu giải thích 4 tầng (`GrammarDeepBreakdown`); cần kiểm định thêm cấp N2–N1 |
| 4 | Kho Kanji & phân tích bộ thủ hệ thống | 4 | 4 | 3 | 4 | 4 | 5 | 5 | 5 | Haru `1.116` Kanji / `58` bộ thủ Khang Hy vs Bunpo `2.143`, JA Sensei `6.350`, Renshuu `12.000+` |
| 5 | Dạy viết nét Kanji (Stroke Order / Chấm nét) | **5** | 2 | 4 | 2 | 1 | 5 | 4 | 0 | Haru có SVG KanjiVG + chấm từng nét tay tương tác (`KanjiStroke.tsx`) |
| 6 | Hội thoại mẫu đa cảnh theo bài (`Kaiwa`) | 4 | 4 | 4 | 4 | 4 | 4 | 2 | 0 | Haru có 3 cảnh hội thoại/bài qua `lesson-media-pack.ts` + audio 3 tốc độ |
| 7 | Luyện đọc hiểu (`読解` / Immersion thực tế) | 3 | 3 | **5** | 2 | 3 | 3 | 3 | 1 | Haru có bài văn đọc hiểu theo bài; Manabi Reader vượt trội nhờ web/EPUB + furigana theo trình độ |
| 8 | Kiểm định học liệu & Minh bạch bản quyền | 3 | 5 | 4 | 3 | 4 | 5 | 5 | 5 | Haru đã ghi nguồn KanjiVG & bỏ tên sách ngoài; cần thêm bước rà soát chuyên gia ngôn ngữ cho N3–N1 |

### Trụ cột II — AI Sensei, Hội thoại Voice & Cá nhân hóa (`/40`)

| # | Tiêu chí đánh giá | Haru | Bunpo | Manabi\* | NihonGoAIR | StayJP | JA Sensei | Renshuu | WaniKani | Ghi chú thực tế (đã kiểm tra code Haru) |
| :-: | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 9 | AI Hỏi đáp ngữ pháp / Dịch song ngữ RAG | **5** | 4 | 4 | 4 | 4 | 0 | 0 | 0 | Haru RAG trực tiếp 80 bài + link sang `/vocabulary`, `/grammar`, `/kanji` |
| 10 | Bộ nhớ cá nhân dài hạn (`Long-term Memory`) | **4** | 2 | 4 | 2 | 2 | 0 | 0 | 0 | Haru nhớ Tên/Tuổi/Nơi ở/Quê/Note + mức độ JLPT & tiến độ SRS trong `User` DB |
| 11 | AI Voice real-time (độ trễ thấp / ngắt lời) | 3 | 4 | 4 | 4 | 4 | 0 | 0 | 0 | Haru dùng ghi âm từng lượt + VAD (`VoiceRoleplayPanel.tsx`), chưa streaming/barge-in tức thì |
| 12 | AI Nhập vai tình huống thực tế (Roleplay) | **2** | 4 | **5** | 4 | **5** | 0 | 0 | 0 | **Phát hiện code:** Backend có 6 kịch bản nhưng UI `VoiceRoleplayPanel.tsx:217` đang khóa cứng `scenario: "free"` |
| 13 | AI Phân tích điểm yếu (từ sai / SRS lapses) | **1** | 3 | 4 | 2 | 2 | 0 | 1 | 1 | Haru mới đếm `completed/srsDue`; chưa đọc `TestAttempt` sai hoặc `SrsCard.lapses` để tạo bài bù |
| 14 | AI Pronunciation Coach (trường âm/ngắt/ngữ điệu) | **0** | 3 | 3 | 3 | 4 | 1 | 0 | 0 | **Chưa có:** Haru chưa có phân tích phoneme / trường âm (`ー`) / âm ngắt (`っ`) / pitch khi nói |
| 15 | AI Listening Generator (tự tạo bài nghe N5–N1) | **0** | 2 | 2 | 2 | 2 | 0 | 0 | 0 | **Chưa có:** Haru hiện phát audio tĩnh từ DB bài học, chưa sinh hội thoại & đề nghe mới theo yêu cầu |
| 16 | Chia động từ & phân tích hình thái tự động | **4** | 3 | 4 | 2 | 2 | 3 | 3 | 0 | Haru có `japanese-conjugator.ts` chia tự động nhóm I/II/III + đầy đủ các thể |

### Trụ cột III — Phương pháp Ghi nhớ, Gamification & Luyện thi JLPT (`/35`)

| # | Tiêu chí đánh giá | Haru | Bunpo | Manabi\* | NihonGoAIR | StayJP | JA Sensei | Renshuu | WaniKani | Ghi chú thực tế |
| :-: | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 17 | Thuật toán lặp lại ngắt quãng (SRS) | 3 | 4 | **5** | 4 | 4 | 4 | **5** | 4 | Haru dùng **SM-2** (`sm2.ts`); **FSRS-6** (Manabi/Renshuu-style) tối ưu số lượt ôn hơn ~20–30% |
| 18 | Câu chuyện ghi nhớ Kanji/Từ vựng (`Mnemonics`) | **0** | 1 | 1 | 2 | 1 | 1 | 4 | **5** | **Thiếu rõ rệt:** Haru có Hán-Việt + bộ thủ nhưng chưa có truyện mẹo nhớ trực quan như WaniKani |
| 19 | Hiển thị & Luyện Pitch Accent (Cao–Thấp) | **0** | 1 | 4 | 1 | 1 | 2 | 4 | 2 | **Chưa có:** Chưa hiển thị đường Pitch Accent (`[0]`, `[1]` / đỉnh cao–thấp) trên từ vựng |
| 20 | Tương tác 3D & Mini-game ôn tập | **5** | 2 | 2 | 3 | 2 | 2 | **5** | 1 | Haru có `KanjiCube3D`, `Tilt3DCard`, `HaruRobotFull3D` và 3 mini-game từ vựng (`VocabGames`) |
| 21 | Ngân hàng đề luyện thi JLPT N5–N1 tự chấm | 4 | 4 | 2 | 4 | **5** | 3 | 3 | 0 | Haru có **89** bài kiểm tra / **1.761** câu hỏi cả 5 cấp; cần thêm phần Nghe chuẩn định dạng JLPT |
| 22 | JLPT Adaptive Exam & Dự báo tỷ lệ đỗ | **0** | 2 | 1 | 1 | 2 | 0 | 2 | 0 | **Chưa có:** `tests.service.ts` đang chấm đề tĩnh; chưa co giãn độ khó theo năng lực & dự báo điểm JLPT |
| 23 | Hệ thống Streak, XP, Huy hiệu, Sticker & Mục tiêu | **5** | 4 | 3 | 3 | 3 | 2 | **5** | 2 | Haru có XP, Sakura 🌸, 8 Sticker Nhật vẽ tay (`HaruStickers`), SVG ring mục tiêu 15p/ngày |

### Trụ cột IV — Trải nghiệm Việt hóa & Lợi thế Thị trường Việt Nam (`/25`)

| # | Tiêu chí đánh giá | Haru | Bunpo | Manabi\* | NihonGoAIR | StayJP | JA Sensei | Renshuu | WaniKani | Ghi chú thực tế |
| :-: | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 24 | Giao diện & Giải thích bản địa hóa Tiếng Việt | **5** | 3 | 1 | 1 | 1 | 0 | 0 | 0 | Bunpo có UI Tiếng Việt nhưng Haru biên soạn gốc bằng tư duy giảng dạy cho người Việt |
| 25 | Đối chiếu Hán-Việt hệ thống (Từ vựng & Kanji) | **5** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | **Lợi thế độc quyền thực sự:** Mọi Kanji & từ vựng Hán đều gắn âm Hán-Việt rõ ràng |
| 26 | AI hiểu & phản hồi song ngữ Việt ↔ Nhật | **5** | 2 | 1 | 1 | 1 | 0 | 0 | 0 | Haru AI giải thích mẹo nhớ bằng tiếng Việt, so sánh bẫy người Việt hay sai & dạy song ngữ |
| 27 | Nội dung hướng tới du học / công sở Nhật (cho VN) | 3 | 1 | 1 | 1 | 4 | 1 | 0 | 0 | Haru có kính ngữ & góc văn hóa; cần bổ sung module phỏng vấn/IT/Tokutei chuyên sâu |
| 28 | Giá & Thanh toán nội địa VNĐ / VietQR | **5** | 2 | 2 | 2 | 2 | 3 | **5** | 1 | Haru hỗ trợ VietQR VNĐ minh bạch không tự gia hạn (`pricing/page.tsx`) & đang mở miễn phí |

### Trụ cột V — Hạ tầng, Đa nền tảng & Pháp lý Vận hành (`/30`)

| # | Tiêu chí đánh giá | Haru | Bunpo | Manabi\* | NihonGoAIR | StayJP | JA Sensei | Renshuu | WaniKani | Ghi chú thực tế |
| :-: | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 29 | Responsive Web App (Desktop · Laptop · Mobile) | **5** | 4 | 2 | 3 | 4 | 1 | **5** | **5** | Haru chuẩn Washi & Matcha, hover-rail không nhảy layout, bottom nav mobile |
| 30 | Ứng dụng Native iOS / Android (Stores) | **0** | **5** | **5** | 4 | **5** | 4 | **5** | 2 | **Chưa có:** Haru hiện chạy Web / Mobile Browser; chưa đóng gói app App Store / Google Play |
| 31 | Chế độ Offline / PWA hoàn chỉnh | **0** | 3 | 4 | 2 | 2 | **5** | 3 | 1 | **Chưa có:** Haru chưa có `manifest.json` & Service Worker cache bài học/SRS offline |
| 32 | Chất lượng Audio (Giọng bản xứ vs TTS miễn phí) | **2** | 4 | 4 | 3 | 3 | **5** | 4 | **5** | Haru dùng Web Speech + `msedge-tts` cache (600 audio); chưa có audio thu bản xứ/TTS thương mại |
| 33 | Tìm kiếm đa chiều (Kanji/Kana/Romaji/Việt) | **5** | 4 | 4 | 3 | 4 | **5** | **5** | 4 | Haru tích hợp `pg_trgm` + `wanakana` tìm được từ Romaji sang cả Từ, Kanji, Ngữ pháp & Bài |
| 34 | Minh bạch Pháp lý VN, Opt-in & Xóa tài khoản | **5** | 4 | 4 | 3 | 3 | 4 | 4 | 4 | Haru có `/terms` tuân thủ NĐ 13/2023 & NĐ 52, Opt-in checkbox và nút xóa sạch tài khoản |

### Trụ cột VI — Tính năng Độc đáo & Hệ sinh thái Mở rộng (`/30`)

| # | Tiêu chí đánh giá | Haru | Bunpo | Manabi\* | NihonGoAIR | StayJP | JA Sensei | Renshuu | WaniKani | Ghi chú thực tế |
| :-: | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 35 | Camera / AR quét chữ & vật thể thực tế | 0 | 3 | 0 | **5** | 0 | 0 | 0 | 0 | Bunpo có Snap, NihonGoAIR mạnh AR Lens; không bắt buộc nhưng là điểm cộng trên mobile |
| 36 | Sentence Mining từ báo / EPUB / web ngoài | 0 | 1 | **5** | 1 | 1 | 2 | 3 | 0 | Manabi Reader rất mạnh cho trung–cao cấp N3–N1 nạp thẻ trực tiếp từ tin tức/sách thật |
| 37 | Lịch học tùy biến theo nhiều giáo trình ngoài | 1 | 2 | 2 | 2 | 2 | 2 | **5** | 1 | Renshuu cho chọn Genki, Tobira, tự trộn lịch; Haru đi theo 1 lộ trình chuẩn 80 bài |
| 38 | Thảo luận bài học & Cộng đồng | 3 | 2 | 2 | 1 | 2 | 1 | **5** | **5** | Haru có bình luận theo từng bài (`/lessons/[slug]`); WaniKani & Renshuu có forum rất sôi động |
| 39 | Chống spam AI, Rate-limit & Monitoring kỹ thuật | 4 | 4 | 4 | 3 | 3 | 4 | 4 | **5** | Haru có rate limit IP, `/api/health`, backup PG script, cache LRU, bcrypt |
| 40 | Độ liên thông Bài ↔ Từ ↔ Ngữ ↔ Kanji ↔ AI RAG | **5** | 4 | 3 | 4 | 4 | 3 | 4 | 3 | Bấm chip Kanji ở Từ vựng sang Luyện viết bài đó, nạp SRS 1 chạm & hỏi AI ngay ngữ cảnh bài |

---

## 3. Phân tích Chuyên sâu: Haru Đã Có — Còn Thiếu — Lợi thế Riêng

### A. Những gì Haru ĐÃ CÓ & đang làm tốt (đã xác minh trong codebase)
1. **Hệ sinh thái học tập liên thông 80 bài (N5 → N1)**: Tách rõ 4 tab sạch trong mỗi bài (`01 Từ vựng` + nút nạp SRS 1 chạm + chip Kanji · `02 Ngữ pháp 4 tầng` + hội thoại/bài văn · `03 Bài tập` + kiểm tra cuối bài · `04 Viết Kanji theo bài`).
2. **Phòng luyện viết Kanji VG & 58 bộ thủ Khang Hy (`KanjiStroke.tsx`, `kanji-radicals.ts`)**: Không nhiều app web vừa có xoay khối 3D vừa có mũi bút chạy cong và chấm từng nét kéo bằng chuột/cảm ứng cho toàn bộ 1.116 Kanji.
3. **Haru AI Sensei nói tiếng Việt duyên dáng có Bộ nhớ dài hạn (`ai.service.ts`)**: Hiểu tiếng Việt tự nhiên, tự chia động từ (`japanese-conjugator.ts`), tra cứu trực tiếp PostgreSQL 80 bài và lưu hồ sơ nhớ (*Tên, tuổi, nơi ở, quê quán, mục tiêu JLPT, số bài xong*).
4. **Hạ tầng kỹ thuật & Pháp lý VN bài bản**: Rate-limit phân tầng theo `cf-connecting-ip`, backup PostgreSQL tự động, chính sách `/terms` theo NĐ 13/2023 & NĐ 52, Opt-in và `DELETE /api/users/me`.

### B. Những gì Haru ĐANG THIẾU hoặc đang bị nghẽn ngay trong code
1. **Nhập vai tình huống thực tế (`#12`) đang bị "cửa khóa mặt tiền"**: Backend `ai.service.ts` đã khai báo 6 bối cảnh (`free`, `daily`, `restaurant`, `konbini`, `station`, `office`) kèm `coachingTip` và `suggestedReplies`, **nhưng** frontend `VoiceRoleplayPanel.tsx` dòng `217` đang gán cứng `scenario: "free"`, đồng thời line `2433` backend vẫn giới hạn tra cứu bài `ord <= 50` (chưa mở đến 80).
2. **AI Voice chưa real-time & chưa chấm phát âm (`#11`, `#14`)**: Hiện dùng cơ chế ghi âm trọn đoạn → upload base64 → chờ LLM → phát TTS nối tiếp nên có độ trễ vài giây, chưa ngắt lời (barge-in), và hoàn toàn thiếu module phân tích lỗi âm ngắt `っ`, trường âm `ー`, âm đục `が/か` hay ngữ điệu Pitch Accent.
3. **Thiếu vòng lặp thích ứng từ lỗi sai (`#13`, `#22`)**: `getLearnerContextNote` chỉ đếm tổng số bài xong & thẻ SRS đến hạn; chưa truy vấn các câu hỏi làm sai trong `TestAttempt` hay thẻ có `lapses` cao trong `SrsCard` để AI tự sinh bài luyện bù đúng điểm yếu, và chưa có đề thi JLPT thích ứng (Adaptive).
4. **Kho N3–N1 & độ sâu từ vựng chưa ngang tầm đối thủ lâu năm (`#1`, `#2`, `#4`, `#7`)**: N3–N1 mới có 10 bài/cấp (`214–243` từ, `50` ngữ pháp/cấp), tổng kho `2.190` từ / `1.116` Kanji còn cách xa StayJP (`7.710` từ), Bunpo (`~7.000` từ, `2.143` Kanji) hay JA Sensei (`6.350` Kanji). Cần tiếp tục mở rộng dày thêm nhưng phải **kiểm định chất lượng từng câu ví dụ/giải thích**.
5. **Thiếu công cụ tăng tốc nhớ (`#17`, `#18`, `#19`)**: Đang dùng SM-2 thay vì **FSRS**, chưa có **câu chuyện gợi nhớ Kanji bằng tiếng Việt**, và chưa có **hiển thị Pitch Accent** trên từ vựng.
6. **Thiếu Audio bản xứ đồng bộ & Offline PWA (`#30`, `#31`, `#32`)**: Chưa có `manifest.json`/Service Worker cho phép ôn Flashcard/Kanji khi mất mạng, và `audio.service.ts` vẫn cần lộ trình thay fallback TTS miễn phí bằng giọng bản xứ / Google Cloud TTS hoặc Gemini Live Audio trước khi thương mại hóa rộng.

### C. Lợi thế RIÊNG (Moat) giúp Haru khác biệt và có thể thắng tại Việt Nam
1. **Trục "Âm Hán-Việt + Bộ thủ Khang Hy + Viết nét 3D" dành riêng cho người Việt**: Người Việt học Kanji có lợi thế khổng lồ là 70%+ âm Hán-Việt tương đồng. Các app quốc tế (Bunpo, WaniKani, Manabi, StayJP) buộc người Việt học qua tiếng Anh (*fire = hỏa*). Haru có thể biến Hán-Việt + truyện gợi nhớ văn hóa Việt thành vũ khí số 1 để học Kanji nhanh gấp đôi.
2. **AI Sensei hiểu đúng "bẫy tư duy tiếng Việt → tiếng Nhật"**: Người Việt rất hay nhầm `に vs で`, `てあげる vs てくれる`, `ように vs ために`, `なる vs する`, hoặc dùng trực dịch ngôi xưng. Một AI được tinh chỉnh riêng cho lỗi của người Việt giá trị hơn AI đa ngôn ngữ chung chung.
3. **Lộ trình thực chiến chuẩn cộng đồng Việt Nam (JLPT · Du học · Kỹ sư · Tokutei · Phỏng vấn công ty Nhật)** thanh toán gọn bằng **VNĐ / VietQR** không rào cản thẻ Visa.

---

## 4. Định hướng Cốt lõi & Thứ tự Phát triển Ưu tiên (1 → 8)

> **Định hướng xuyên suốt (North Star Principle):**  
> **Haru là một AI Sensei dành riêng cho người Việt học tiếng Nhật (N5 → N1)** — mọi bài học, thẻ SRS, Kanji, luyện nghe và đề thi đều là học liệu & dữ liệu đầu vào do **Haru Sensei điều phối xoay quanh từng người học**, chứ **không** phải một website chứa tĩnh nhiều bài học rồi gắn thêm chatbot ở góc màn hình.

### Bảng Thứ tự Phát triển Chính thức (8 Hạng mục theo Mức ưu tiên 1 → 8)

| Ưu tiên | Hạng mục | Mục tiêu sản phẩm | Điểm chạm trực tiếp trong kiến trúc Haru |
| :-: | :--- | :--- | :--- |
| **1** | **Mở khóa 6 kịch bản Roleplay → 30+ tình huống** | Biến luyện nói rảnh tay thành thực chiến đời sống, công sở, phỏng vấn Nhật Bản | Gỡ khóa `scenario: "free"` tại [`VoiceRoleplayPanel.tsx`](frontend/src/components/japanese/VoiceRoleplayPanel.tsx#L217); bỏ chặn `ord <= 50` tại [`ai.service.ts`](backend/src/modules/ai/ai.service.ts#L2433); mở rộng từ 6 bối cảnh lên **30+ tình huống** (*Konbini, Ga tàu, Bệnh viện, Thuê nhà, Văn phòng Horenso, Phỏng vấn Tokutei/Kỹ sư*), kèm `coachingTip` & gợi ý phản hồi theo cấp N5–N1 |
| **2** | **AI Phân tích Điểm yếu** | Học & ôn đúng lỗi sai thực tế của từng học viên Việt | Đọc trực tiếp thẻ hay quên (`SrsCard`: `lapses`, `ease`), câu sai (`TestAttempt.answers`) trong `getLearnerContextNote`; cung cấp endpoint gợi ý bài ôn & AI tự sinh bài tập khắc phục bẫy người Việt hay nhầm |
| **3** | **Kiểm định N3–N1** | Đảm bảo 100% độ chính xác học thuật trước khi scale người dùng | Rà soát & chuẩn hóa 30 bài (51–80), 697 từ vựng N3–N1, 150 mẫu ngữ pháp + 600 câu drill + văn đọc hiểu trong `n3/n2/n1-lessons` & `n3/n2/n1-full-extra`, ưu tiên giải thích chuẩn sắc thái thay vì chạy số lượng |
| **4** | **AI Listening Generator** | Tự sinh bài nghe sát trình độ & lỗi yếu của người học | API sinh kịch bản hội thoại N5–N1 theo chủ đề/từ mới đang học + audio đa giọng/tốc độ + 3–5 câu hỏi hiểu + transcript ẩn/hiện & giải thích |
| **5** | **FSRS + Pitch Accent** | Tối ưu lịch nhớ dài hạn & chuẩn hóa phát âm ngay từ đầu | Nâng cấp [`sm2.ts`](backend/src/modules/srs/sm2.ts) → **FSRS** (thêm `stability`, `difficulty` vào `SrsCard`), hiển thị Pitch Accent (`[0]`, `[1]` / đường cao–thấp) trên `Vocabulary` & gắn **truyện nhớ Hán-Việt Kanji** |
| **6** | **PWA Offline** | Học từ vựng, SRS & luyện viết Kanji mọi lúc không cần mạng | Bổ sung `manifest.json`, Service Worker cache bài học/SVG KanjiVG và hàng đợi đồng bộ lượt ôn SRS cục bộ khi kết nối mạng trở lại |
| **7** | **AI Voice Real-time** | Hội thoại độ trễ thấp, tự nhiên, ngắt lời được + chấm lỗi phát âm | Chuyển từ ghi âm HTTP clip sang streaming/WebRTC Real-time Audio (< 500ms, hỗ trợ barge-in) kết hợp **Pronunciation Coach** phát hiện lỗi âm ngắt `っ`, trường âm `ー`, âm đục |
| **8** | **JLPT Adaptive** | Đề thi thích ứng & ước tính khả năng đỗ kỳ thi JLPT thật | Nâng cấp [`tests.service.ts`](backend/src/modules/tests/tests.service.ts) co giãn độ khó câu hỏi theo câu trả lời thực tế + phân tích điểm mạnh/yếu từng kỹ năng (*Từ vựng · Ngữ pháp · Kanji · Đọc · Nghe*) |

---

### Sơ đồ Kiến trúc Chuyển đổi: "Website + Chatbot" → "Haru AI Sensei Trung tâm"

```text
   [Bài học 80 bài] ──┐
   [SRS / FSRS]     ──┼──▶  [Hồ sơ Điểm yếu & Mục tiêu (User + SrsCard + TestAttempt)]
   [Đề thi JLPT]    ──┘                       │
                                              ▼
                       ┌─────────────────────────────────────────────┐
                       │         HARU AI SENSEI (Bilingual VN-JP)    │
                       │  • Giải thích bẫy tiếng Việt & Hán-Việt     │
                       │  • Nhập vai 30+ tình huống thực tế (Voice)  │
                       │  • Sinh bài nghe & bài tập sửa đúng lỗi sai │
                       └─────────────────────────────────────────────┘
                                              │
                                              ▼
                       [Đề xuất lộ trình học hôm nay cá nhân hóa]
```

> **Nguyên tắc kiểm soát chất lượng xuyên suốt:** Không đánh đổi độ chuẩn xác lấy số lượng. Mọi nội dung sinh tự động hoặc mở rộng từ N5 đến N1 phải bám chặt **chuẩn ngữ pháp JLPT + giải thích dễ hiểu cho người Việt + audio rõ ràng**.

---

## 6. Báo cáo Hiện thực hóa 8 Hạng mục Nâng cấp AI-Sensei-First (08/12/2026)

Sau khi thống nhất kiến trúc **AI Sensei trung tâm**, toàn bộ 8 hạng mục trọng điểm trong lộ trình đã được triển khai trực tiếp vào mã nguồn Frontend/Backend & PostgreSQL:

| Ưu tiên | Hạng mục | Thành phần kỹ thuật đã hoàn thành | Trạng thái |
| :-: | :--- | :--- | :---: |
| **1** | **Mở rộng & khóa Pro Roleplay (52 kịch bản 100% JP) + Sensei 1-1** | `backend/src/modules/ai/roleplay-scenarios.ts` (52 kịch bản 100% tiếng Nhật N5–N1 + mode `free` Giáo viên 1-1 tự nhiên & kiểm tra người học), ép `immersionMode: 'ja-only'`, `RoleplayScenarioPicker.tsx` | **Hoàn tất** |
| **2** | **AI Phân tích điểm yếu & vá lỗ hổng** | `sensei-coach.helper.ts`, `GET /api/ai/weaknesses`, `POST /api/ai/remedial-drill`, nhúng lỗi SRS/Quiz vào `getLearnerContextNote`, widget `SenseiWeaknessCoach.tsx` tại `/dashboard` | **Hoàn tất** |
| **3** | **Kiểm định N3–N1 & sạch hóa bài tập** | Audit tự động 80 bài / 400 ngữ pháp / 1.595 drills / 1.761 câu hỏi; chuẩn hóa `675` bài tập ngữ pháp trong `grammar-drill-builder.ts` và PostgreSQL | **Hoàn tất** |
| **4** | **AI Listening Generator N5–N1 (Pro · 100% JP)** | Khóa Pro `JwtAuthGuard` + `hasProAccess` trên `POST /api/ai/listening-generate`, `ProPaywallCard` ở `AiListeningStudio.tsx`, 100% câu hỏi/đáp án/giải thích tiếng Nhật | **Hoàn tất** |
| **5** | **FSRS + Pitch Accent + Mẹo Kanji Hán-Việt** | Thuật toán `fsrs.ts` (+ `fsrs.spec.ts`), `PitchAccentBadge.tsx` (313 từ vựng chuẩn Tokyo), `1.116` câu chuyện Kanji bộ thủ Hán-Việt (`KanjiWritingStudio.tsx`, `KanjiCard.tsx`) | **Hoàn tất** |
| **6** | **PWA Offline & hàng đợi SRS** | `manifest.json`, `icons/haru-icon.svg`, `sw.js`, `offline-sync.ts`, đồng bộ tự động tại `providers.tsx` & chỉ báo trên `app-shell.tsx` | **Hoàn tất** |
| **7** | **AI Voice Barge-in & Pronunciation Coach** | Chạm Robot ngắt lời (*barge-in*), phụ đề trực tiếp Web Speech fallback, chấm điểm Mora (`ー`, `っ`, `゛/゜`, ngữ điệu) trong `VoiceRoleplayPanel.tsx` | **Hoàn tất** |
| **8** | **JLPT Adaptive Exam & Readiness Predictor** | `POST /api/tests/adaptive/start`, `POST /api/tests/adaptive/answer`, `GET /api/tests/readiness/:level` (`tests.service.ts`), giao diện `/quiz/adaptive/[level]` & banner tại `/jlpt/[level]` | **Hoàn tất** |


