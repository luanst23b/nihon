# Tổng quan Nền tảng Học Tiếng Nhật **Haru Japanese**

*Cập nhật mới nhất: 09/12/2026*  
Tài liệu tổng hợp đầy đủ kiến trúc kỹ thuật, dữ liệu học tập thực tế (JLPT N5 → N1), toàn bộ chức năng đã hoàn thiện (bao gồm AI Sensei song ngữ & giọng đọc Gemini Native Audio, lộ trình 2 tiếng/ngày 120 phút, giao diện thủ công Kyoto 3D 5 sắc độ), đánh giá bản quyền – pháp lý, tình trạng bảo mật 10 hạng mục vận hành và lộ trình mở thương mại của dự án **Haru Japanese**.

---

## 1. Kiến trúc hệ thống & Công nghệ

| Thành phần | Công nghệ & Phiên bản chính | Chi tiết |
| :--- | :--- | :--- |
| **Frontend** | Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3`, TanStack Query, NextAuth, `framer-motion`, `recharts`, `wanakana` | [`frontend/`](frontend) — **22 route**, chuẩn hóa [`DESIGN.md`](DESIGN.md), tương thích Desktop, Laptop, iOS & Android |
| **Backend** | NestJS `11.0.1`, TypeScript `5.7.3`, Prisma ORM `6.19.3`, PostgreSQL (`pg_trgm`), JWT Auth + Role Guards, `bcryptjs`, `msedge-tts`, `wanakana`, Zod | [`backend/`](backend) — **15 module** API tại `/api/*` |
| **Kiểm thử & Build** | Jest `30.0.0`, ESLint, Prettier, TypeScript compiler | Backend **10/10 test suites (36/36 tests)**, Prettier `0` lỗi, `eslint --max-warnings 0`, `tsc --noEmit` & `nest build` (`0` lỗi); Frontend **22/22 routes**, `tsc --noEmit` & `eslint src --max-warnings 0` (`0` lỗi, `0` cảnh báo) |

### Danh sách 15 Module Backend (`backend/src/modules`)
`admin` · `ai` · `audio` · `auth` · `billing` · `grammar` · `kanji` · `lessons` · `progress` · `search` · `srs` · `tests` · `uploads` · `users` · `vocabulary`

---

## 2. Dữ liệu học liệu thực tế trong PostgreSQL (`nihon`)

| Hạng mục | Số lượng thực tế | Nguồn gốc & Ghi chú |
| :--- | ---: | :--- |
| Khóa học (`Course`) | **5** | Trọn bộ 5 cấp độ JLPT: **N5, N4, N3, N2, N1** |
| Bài học (`Lesson`) | **80** | Bài 01–25 (**N5**), 26–50 (**N4**), 51–60 (**N3**), 61–70 (**N2**), 71–80 (**N1**) |
| Từ vựng (`Vocabulary`) | **2.190** | N5: 754 · N4: 739 · N3: 214 · N2: 240 · N1: 243 (kèm Kana, Romaji, Hán-Việt, ví dụ) |
| Ngữ pháp (`Grammar`) | **400** | N5: 125 · N4: 125 · N3: 50 · N2: 50 · N1: 50 (mỗi bài 5 mẫu chuẩn JLPT, giải thích 4 tầng) |
| Bài tập (`GrammarExercise`) | **1.595** | Sinh từ bộ tạo bài tập TypeScript (`grammar-drill-builder.ts` + module mở rộng N3–N1) |
| Chữ Hán (`Kanji`) | **1.116** | N5: 498 · N4: 262 · N3: 110 · N2: 91 · N1: 155 — chuẩn **KanjiVG** (CC BY-SA 3.0) qua **58 bộ thủ Khang Hy** |
| Đề kiểm tra (`Test`) | **89** | 80 đề kiểm tra cuối bài + 9 đề tổng hợp/thi thử JLPT (N5–N1) từ `test-builder.ts` |
| Câu hỏi (`Question`) | **1.761** | Chấm điểm tự động kèm giải thích từng đáp án |

---

## 3. Các chức năng Website đã hoàn thiện

### A. Giao diện Thủ Công Kyoto & Trải Nghiệm Đa Thiết Bị (Desktop · Laptop · Điện thoại)
- **Hệ thẩm mỹ Washi, Kyoto Craft & 5 sắc độ 3D** (`globals.css`, `HaruCraftMotifs.tsx`, `LessonSelector3D.tsx`, `app-shell.tsx`, `card.tsx`):
  - Nền giấy Washi (`#f6f4ed`), lưới Genkōyōshi, họa tiết Seigaiha, con dấu đỏ **HankoSeal**, cánh hoa anh đào **SakuraDriftLayer** (`pointer-events-none`) và khung nội dung rộng tối ưu `max-w-[1720px]`.
  - Đồng bộ nút bấm & thẻ nổi 3D vát cạnh (`border-b-[4px]`/`[5px]` kèm `motion-reduce`) với **5 bảng màu truyền thống** cho từng phân hệ: **Vàng Hổ phách Kitsune** (`/vocabulary`), **Đỏ son Torii** (`/kanji` `accent="vermilion"`), **Chàm Aizome** (`/grammar`), **Ngọc lam Asagi** (`/flashcard`), **Tím Edo** (`/jlpt/[level]`) và thẻ bài 3D trên `/courses`.
- **Sidebar desktop tự thu gọn thông minh**: thu thành thanh icon `w-[68px]` với ô vương miện vàng Pro tinh gọn (chỉ bung thẻ promo khi mở rộng thanh), **tự mở rộng mượt mà khi lướt chuột tới** và không làm nhảy bố cục nội dung chính.
- **Giao diện điện thoại tối ưu**: thanh điều hướng 5 nút dưới đáy (`bottom nav`) có `safe-area-inset-bottom`, menu drawer vuốt chạm, ô tìm kiếm nhanh `⌘K` (`/search`).

### B. Hệ thống học tiếng Nhật (22 route · N5 → N1)
1. **Trang chủ & Dashboard cá nhân** (`/`, `/dashboard`, `/progress`, `/settings`):
   - Bộ chuyển đổi 5 cấp **N5 → N1**, lời chào song ngữ Nhật–Việt theo khung giờ, *Từ mới hôm nay* + *Khối Kanji 3D* riêng cho cả 5 cấp độ, vòng tròn tiến độ SVG, chuỗi Streak và thẻ luyện đề JLPT N5–N1.
   - Biểu đồ thống kê 7 ngày (`Recharts`), hệ thống **XP**, **Sakura 🌸** và bộ **8 Sticker Nhật Bản SVG tự vẽ** (`HaruStickers.tsx`).
   - Cho phép chỉnh sửa hồ sơ học viên, bật/tắt thông tin AI và **Xóa tài khoản vĩnh viễn** (`DELETE /api/users/me`).
2. **Lộ trình học 80 bài N5 → N1** (`/courses`, `/lessons/[slug]`):
   - Dòng thời gian **14 chặng** (`復習 A → N`) kèm nhập môn Hiragana/Katakana, bảng màu & sticker phân tầng riêng từng cấp N5–N1, đánh dấu hoàn thành bài và bình luận trao đổi.
   - **10 bài đầu (Bài 01–10) thuần Hiragana & Katakana (0 chữ Kanji)** ở toàn bộ từ vựng, hội thoại, ngữ pháp và đề kiểm tra; **từ Bài 11 trở đi mới mở khóa dần chữ Hán đơn giản (1–4 nét) và nâng dần độ khó lên 20 nét** ở Bài 25 trước khi lên N4–N1.
   - Chi tiết từng bài học tách rõ 4 phần: *01 Từ vựng (có nút nạp toàn bộ vào SRS & chip nhảy viết Kanji từ Bài 11)* · *02 Ngữ pháp & Hội thoại/Đọc hiểu* · *03 Bài tập & Kiểm tra* · *04 Viết Kanji theo bài (mở từ Bài 11)*.
   - Hiện tại **mở học miễn phí toàn bộ N5 → N1** cho tài khoản đã đăng ký (`ENABLE_PRO_BILLING=false`).
3. **Kho Từ vựng & Mini-Game** (`/vocabulary`):
   - Lọc đủ 5 cấp N5–N1 và theo từng bài (Bài 01–80), che/hiện nghĩa nhanh, xem dạng thẻ hoặc bảng, gắn liên kết Kanji sang trang luyện viết, Flashcard 3D lật thẻ và **3 mini-game tương tác** (`VocabGames.tsx`).
4. **Ngữ pháp 4 tầng & 1.595 Bài tập** (`/grammar`, `/grammar/practice`):
   - Mổ xẻ chi tiết 400 mẫu câu theo 4 lớp (*Bản chất · Quy tắc ghép · Mổ xẻ ví dụ · Bẫy Sai/Đúng* trong `GrammarDeepBreakdown.tsx`) và bộ lọc luyện bài tập đủ 5 cấp `N5 → N1`.
5. **Phòng Luyện Viết Kanji 3D theo Bài & Bộ thủ** (`/kanji`):
   - 4 chế độ học: *Theo Bài học (01–80)*, *Theo Bộ thủ Khang Hy (58 bộ)*, *Tra cứu 3D (1.116 chữ N5–N1)* và *Trắc nghiệm nhanh*.
   - Khối lập phương Kanji 3D xoay 6 mặt (`KanjiCube3D`), hoạt ảnh nét vẽ có mũi bút chạy theo từng đường cong và chế độ **tự viết kiểm tra từng nét** bằng chuột/cảm ứng (`KanjiStroke.tsx`), kèm ghi nguồn **KanjiVG (CC BY-SA 3.0)**.
6. **Luyện nghe & Flashcard SRS SM-2** (`/flashcard`, `LessonAudioStudio.tsx`):
   - Hỗ trợ đủ 5 cấp **N5 → N1** (cả 80 bài), nâng cấp từ SM-2 sang thuật toán **FSRS** (`stability`, `difficulty`, `state`, `reps`) hiển thị dự báo lịch ôn và **Pitch Accent chuẩn Tokyo**, hỗ trợ lưu chụp & chấm thẻ **PWA Offline** tự đồng bộ khi có mạng.
   - Tích hợp thêm tab **AI Sinh Bài Nghe (100% Tiếng Nhật · Pro)** (`AiListeningStudio.tsx`) và điều hướng trực tiếp từng tab qua query URL (`/flashcard?mode=srs`, `?mode=ai-listen`).
   - Studio luyện nghe từ vựng, nghe–chép lại (dictation), nghe hội thoại nhiều cảnh (3 tốc độ `0.72x / 1.0x / 1.15x`) và nghe bài văn (`読解`).
7. **Luyện thi JLPT & Tra cứu toàn kho** (`/jlpt/[level]`, `/quiz/[testId]`, `/search`):
   - 89 đề thi từ N5 đến N1 chấm điểm tự động kèm giải thích từng câu; trang `/search` tra cứu song ngữ Nhật–Việt (cả Romaji `wanakana`) hiển thị đồng thời **Từ vựng · Kanji · Ngữ pháp · Bài học**.

### C. Haru AI Sensei 3D, Hài hước & Bộ nhớ thông minh
- **Hỏi đáp AI đa năng** (`HaruAiChatbox.tsx`, `AiService`):
  - Giữ mạch hội thoại từ đầu đến cuối, chia động từ Nhật (`japanese-conjugator.ts`), tra cứu RAG trực tiếp từ PostgreSQL trên toàn bộ **80 bài N5 → N1 (2.190 từ · 400 ngữ pháp · 1.116 Kanji)**, dịch Việt ↔ Nhật kèm phân tích Kanji/Hán Việt.
  - Phong cách trò chuyện **hài hước, duyên dáng 1 xíu** (`temperature: 0.62–0.68`) giúp việc học đỡ khô khan nhưng vẫn chuẩn xác kiến thức.
  - Đọc thành tiếng câu trả lời bằng Robot Haru 3D.
- **Đối thoại trực tiếp bằng giọng nói 1–1 cùng Haru Sensei Chibi** (`VoiceRoleplayPanel.tsx`, `AudioService`):
  - Tích hợp trọn vẹn trong tab **Đối thoại trực tiếp** của popup `Haru AI Sensei` với 2 chế độ: **Giáo viên Haru 1-1** nói chuyện song ngữ Nhật–Việt phong cách hài hước tự nhiên (khuyến khích/trêu dí dỏm khi sửa lỗi), chủ động gợi mở qua 3 nút khởi động nhanh (**Tạo tình huống thực tế · Luyện nói & sửa phát âm · Kiểm tra phản xạ**) bốc ngẫu nhiên từ **60 chủ đề** và tự làm mới khi thoát, cùng **52 kịch bản nhập vai 100% tiếng Nhật (`N5 → N1`)**.
  - Cho phép chuyển giọng **👦 Thầy / 👧 Cô** (`senseiGender`), bật/tắt **🔊 Song ngữ / 🇯🇵 Chỉ Nhật**, kết hợp âm thanh kép: **Gemini Native Audio TTS** (`gemini-3.8-flash-tts` → `gemini-3.8-flash-lite-tts` → `gemini-3.1-flash-tts-preview` với giọng `Puck`, `Aoede`, `Kore` xuất `audio/wav` tự nhiên cho câu Sensei tiếng Việt/song ngữ) và **MsEdgeTTS** (`ja-JP-NanamiNeural` / `ja-JP-KeitaNeural`, `vi-VN-HoaiMyNeural` / `vi-VN-NamMinhNeural` chạy theo hàng đợi tuần tự từng giọng, timeout `4.2s`).
  - Vận hành trên chuỗi Gemini đa phương thức (`gemini-3.1-flash-lite-preview` → `gemini-3-flash-preview` → `gemini-flash-lite-latest`) kết hợp **RAG 80 bài + chia động từ (`buildVoiceRagContext`)**, chấm phát âm Mora (`Pronunciation Coach`).
- **Bộ nhớ thông tin cá nhân dài hạn**:
  - Tự động trích xuất **Tên, Tuổi, Nơi ở hiện tại, Quê quán, Ghi chú** từ câu nói tiếng Việt/Nhật (kết hợp regex & Gemini `<haru_memory>` / `memoryUpdate`) lưu vào PostgreSQL (`User`) và đồng bộ `localStorage` (`ai-memory.ts`).
  - Có nút quản lý *Hồ sơ Haru AI* ngay trên chatbox và trong `/settings`, kèm thông báo quyền riêng tư và nút xóa sạch bộ nhớ tức thì.

### D. Chính sách Người dùng & Thanh toán Haru Pro
- **Trang Chính sách đầy đủ (`/terms`)** tuân thủ pháp luật Việt Nam (Luật Giao dịch điện tử 2023, Luật BVQLNTD 2023, NĐ 52/2013 & 85/2021, NĐ 13/2023/NĐ-CP):
  1. Liên hệ hỗ trợ (`support@harujapanese.vn`, phản hồi tối đa 24h làm việc)
  2. Điều khoản sử dụng
  3. Chính sách quyền riêng tư & cơ chế **xin phép chủ động (Opt-in checkbox)** tại `/register` và chatbox AI
  4. Chính sách lưu trữ & chức năng **Xóa tài khoản vĩnh viễn** (`DELETE /api/users/me` tại `/settings`)
  5. Bản quyền học liệu (KanjiVG CC BY-SA 3.0 cho 1.116 Kanji, 80 bài học N5–N1 tự biên soạn, định hướng TTS)
  6. Chính sách thanh toán & hoàn tiền Haru Pro
- **Cổng Haru Pro (`/pricing`, `BillingService`)**:
  - Hỗ trợ luồng 4 gói (`Free 0đ`, `Pro 1 Tháng 99k`, `Pro 1 Năm 799k`, `Pro Trọn Đời 1.490k`), sinh VietQR MB Bank riêng theo mã `NIHON-...`, rà soát điều khoản trước khi tạo QR và hủy đơn `PENDING`.
  - Hiện đang được **khóa tạm thời qua cờ `ENABLE_PRO_BILLING=false`** (`GET /api/billing/config` → `proPaymentsEnabled: false`) để ưu tiên giai đoạn mở miễn phí N5 → N1 và chỉ mở thu tiền sau khi hoàn tất đăng ký kinh doanh, thuế và thông báo Bộ Công Thương.

---

## 4. Tình trạng Rà soát Bản quyền & Pháp lý Thương mại

| Hạng mục | Đánh giá hiện tại | Việc cần làm thêm nếu thu phí thương mại rộng rãi |
| :--- | :--- | :--- |
| **Mã nguồn, Sticker & Giải thích** | **An toàn bản quyền**: Source code Next.js/NestJS, 8 sticker SVG (`HaruStickers.tsx`), thư viện npm (MIT/Apache-2.0) và Google Fonts (OFL) đều hợp lệ thương mại. | Không cần thêm (giữ nguyên thông báo license thư viện). |
| **Nhãn hiệu giáo trình** | **Đã xử lý**: Đã gỡ bỏ hoàn toàn tên thương hiệu sách bên ngoài khỏi giao diện, lộ trình, paywall và AI system prompt; thay bằng nhãn *Lộ trình Haru Japanese N5 → N1*. | Tiếp tục dùng nội dung hội thoại, ví dụ và bài tập tự biên soạn / tự sinh. |
| **Dữ liệu nét Kanji** | **Đã xử lý Attribution**: Tọa độ nét chuẩn **KanjiVG (CC BY-SA 3.0)** cho toàn bộ 1.116 Kanji đã được ghi nguồn & gắn link giấy phép công khai tại `/kanji` và `/terms#copyright`. | Giữ nguyên attribution theo quy định CC BY-SA 3.0. |
| **Giọng đọc TTS** | **Đã nâng cấp Gemini Native Audio + Edge Neural + LRU 800 bản ghi**: Câu giảng Sensei tiếng Việt/song ngữ ưu tiên **Gemini TTS** (`gemini-3.8-flash-tts`...), tiếng Nhật dùng pooled `MsEdgeTTS`; vẫn giữ fallback cuối `translate_tts` khi lỗi mạng. | Khi chạy thương mại quy mô lớn, nên tắt fallback `translate_tts` công cộng và dùng 100% **Gemini TTS trả phí** / **Google Cloud TTS** / **Azure Speech Service**. |
| **Kinh doanh, Thuế & TMĐT VN** | **Đã khóa thu phí tạm thời** (`ENABLE_PRO_BILLING=false`) và hoàn thiện đầy đủ trang `/terms`, checkbox đồng ý & quy trình hoàn tiền/hủy đơn. | Đăng ký Hộ kinh doanh / Công ty, kê khai thuế, điền MST/địa chỉ/SĐT thật vào `/terms`, thông báo website tại `online.gov.vn` (Bộ Công Thương), sau đó mới bật `ENABLE_PRO_BILLING=true`. |

---

## 5. Kết quả kiểm tra 10 hạng mục kỹ thuật vận hành

| # | Hạng mục | Trạng thái trên hệ thống Haru |
| :-: | :--- | :--- |
| 1 | **Bảo mật Secret / Key** | `.gitignore` chặn `.env*`; `JWT_SECRET`, `GEMINI_API_KEY`, `DATABASE_URL` lưu server-side; `auth.module.ts` & `jwt.strategy.ts` từ chối khởi động production nếu thiếu `JWT_SECRET`. |
| 2 | **Database Isolation** | PostgreSQL & Redis trong `docker-compose.yml` chỉ bind `127.0.0.1` (`5433`, `6379`); Cloudflare Tunnel chỉ forward cổng `3000`. |
| 3 | **Authentication** | Băm mật khẩu bằng `bcryptjs` (`cost = 10`), khóa tạm 5 phút sau 5 lần đăng nhập sai liên tiếp (`auth.service.ts`). |
| 4 | **Chống spam AI** | `security.middleware.ts` đọc IP thật `cf-connecting-ip`, giới hạn **25 req/phút** (`/api/ai/voice-roleplay`) và **45 req/phút** (`/api/ai/`). |
| 5 | **Cache Audio TTS** | `audio.service.ts` dùng LRU cache tối đa **800 bản ghi** (tách khóa `lang:gender:style`), hàng đợi tuần tự per-voice, chống gọi trùng (`inflight`), timeout `4.2s` và cooldown `12s` tách riêng `ja`/`vi`. |
| 6 | **Upload an toàn** | `uploads.controller.ts` giới hạn quyền `ADMIN`, dung lượng tối đa **10 MB**, kiểm tra extension + MIME, đổi tên UUID, header `nosniff` + `CSP`. |
| 7 | **Performance** | `pagination.ts`, `CacheService` (`maxEntries: 2000`), nén `gzipMiddleware` (`main.ts`), index Prisma & `pg_trgm`. |
| 8 | **Backup PostgreSQL** | Script [`backend/scripts/backup-db.ps1`](backend/scripts/backup-db.ps1) tự động xuất `pg_dump` vào `backups/` và giữ 14 ngày (đã chạy thử thành công `3446 KB`). |
| 9 | **Monitoring (CPU/RAM/Lỗi)** | `GET /api/health` trả trạng thái DB, uptime, số nhân CPU, `loadAvg1m`, `processCpuSec`, RAM (`memoryMb`, `heapUsedMb`, `osMemoryMb`), cache và `apiErrors` (`total4xx`, `total5xx`, `lastErrorAt`). |
| 10 | **Mobile (iOS / Android)** | Hỗ trợ `audio/mp4` (iOS Safari) & `audio/webm` (Android Chrome), `viewport-fit=cover`, bottom navigation; khuyến nghị kiểm thử thêm trực tiếp trên máy thật trước ngày mở bán rộng rãi. |

---

## 6. Đối chiếu Cạnh tranh (Competitive Analysis) & Lộ trình Tiếp theo

> Báo cáo chấm điểm chi tiết **40 tiêu chí × 8 nền tảng** đã được lập tại [`COMPETITIVE_ANALYSIS_HARU.md`](COMPETITIVE_ANALYSIS_HARU.md).

- **Xếp hạng tổng hợp (/200 điểm):** **Bunpo** `123` · **Manabi\*** `123` · **Haru Japanese** `119` (`59.5%`) · **Renshuu** `117` · **StayJP** `114` · **NihonGoAIR** `108` · **JA Sensei** `94` · **WaniKani** `70`.
- **Lợi thế vượt trội của Haru (`Trụ cột IV: 23/25`):** Bản địa hóa tiếng Việt 100%, hệ thống **Hán-Việt + 58 bộ thủ Khang Hy + viết nét SVG 3D**, **Haru AI Sensei** có bộ nhớ dài hạn song ngữ Việt ↔ Nhật và thanh toán nội địa **VNĐ / VietQR**.
- **Định hướng xuyên suốt & 8 Hạng mục Phát triển Ưu tiên ([`COMPETITIVE_ANALYSIS_HARU.md#4`](COMPETITIVE_ANALYSIS_HARU.md)):** Định vị **Haru là AI Sensei dành riêng cho người Việt** theo thứ tự triển khai 1 → 8:
  1. **Mở khóa 6 kịch bản Roleplay → 30+ tình huống** (gỡ khóa `scenario: "free"` ở `VoiceRoleplayPanel.tsx` & `ord <= 80` ở `ai.service.ts`)
  2. **AI Phân tích Điểm yếu** (khai thác lỗi từ `TestAttempt` & `SrsCard.lapses`)
  3. **Kiểm định N3–N1** (nâng độ chuẩn xác 30 bài 51–80 trước khi mở rộng thêm)
  4. **AI Listening Generator** (tự sinh bài nghe N5–N1 theo trình độ)
  5. **FSRS + Pitch Accent** (nâng cấp `sm2.ts` → FSRS & đánh dấu trọng âm cao–thấp)
  6. **PWA Offline** (`manifest.json` + Service Worker ôn không cần mạng)
  7. **AI Voice Real-time** (độ trễ thấp, ngắt lời & Pronunciation Coach)
  8. **JLPT Adaptive** (đề thi thích ứng & dự báo tỷ lệ đỗ).

---

## 7. Đã Triển Khai Hoàn Tất Hệ Sinh Thái AI-Sensei-First (Cập nhật 08/12/2026)

Toàn bộ **9 hạng mục nâng cấp** biến Haru từ website tĩnh thành nền tảng AI Sensei cá nhân hóa N5 → N1 cho người Việt đã được hiện thực hóa và tích hợp đầu–cuối trong codebase:

1. **52 Kịch Bản AI Voice Roleplay 100% Tiếng Nhật + Chế độ Giáo viên Haru 1-1 (`roleplay-scenarios.ts`, `RoleplayScenarioPicker.tsx`)**:
   - Phủ 4 nhóm: *Tự do & Giao lưu* (6 kịch bản + mode `Haru Sensei 1-1` đối thoại tự nhiên & chủ động kiểm tra người dùng), *Đời sống tại Nhật* (20: Konbini, Nhà hàng, Nhà ga, Khám bệnh, Hiệu thuốc, Ngân hàng, Bưu điện, Tòa thị chính, Thuê nhà, Cắt tóc, Izakaya, Đổi trả hàng, Siêu thị, Trễ tàu, Đăng ký Gym, Báo mất đồ, Nha khoa, Đổi bằng lái xe, Bão/động đất, Hoàn thuế/Nenkin), *Công sở Nhật Bản* (16: Báo cáo sáng, Nghe điện thoại Keigo, Hou-Ren-Sou, Họp phản biện, Xin nghỉ/đi muộn, Tiếp khách Meishi, Đàm phán deadline, Xin lỗi B2B, Thuyết trình Kaizen, Daily Stand-up IT BrSE, Tiệc Nomikai, Xin nghỉ ốm sáng sớm, Thanh toán công tác phí, Làm rõ yêu cầu mập mờ, Họp hậu sự cố, Đánh giá lương thưởng N1), và *Phỏng vấn & Du học* (10: Arubaito, Kỹ sư IT, Tokutei Ginou, Nhập học Senmon, Nhập cảnh sân bay, Chào hàng xóm, Kiểm tra nói JLPT, Học bổng MEXT/JASSO, Seminar ĐH, Phỏng vấn vòng cuối Giám đốc).
   - Truy cập trực tiếp qua tab **Đối thoại trực tiếp** trên popup Chatbox `Haru AI Sensei` (mặc định là chế độ **Giáo viên 1-1** trò chuyện song ngữ Nhật–Việt tự nhiên & kiểm tra phản xạ, hoặc chọn 1 trong **52 kịch bản nhập vai 100% tiếng Nhật** ngay trong hộp chọn).
   - Bỏ giới hạn `ord <= 50` ở `ai.service.ts` (mở toàn bộ Bài 01–80).
2. **AI Phân Tích Điểm Yếu & Vá Lỗ Hổng (`GET /api/ai/weaknesses`, `POST /api/ai/remedial-drill`, `SenseiWeaknessCoach.tsx`)**:
   - Đọc trực tiếp thẻ SRS hay quên (`SrsCard.lapses`, `difficulty`, `ease`) và các câu làm sai gần đây từ `TestAttempt` để nhúng vào ngữ cảnh `getLearnerContextNote` của Haru AI Sensei.
   - Cho phép học viên tại `/dashboard` bấm *"Tạo bài luyện vá lỗ hổng"* hoặc *"Hỏi Sensei"* mở ngay Chatbox với lời nhắc đúng lỗi đang mắc.
3. **Kiểm Định Toàn Bộ N3–N1 & Chuẩn Hóa Bài Tập Ngữ Pháp**:
   - Kiểm tra tự động toàn bộ `80` bài học, `400` mẫu ngữ pháp, `1.595` bài tập ngữ pháp, `2.190` từ vựng, `1.116` Kanji và `1.761` câu hỏi (0 trường rỗng, 0 đáp án lệch `options.includes(correctAnswer)`).
   - Làm sạch `675` bài tập trắc nghiệm ngữ pháp N3–N1 loại bỏ hoàn toàn phương án nhiễu máy móc khỏi `grammar-drill-builder.ts` và PostgreSQL bằng câu ví dụ đối chứng tự nhiên.
4. **AI Listening Generator N5–N1 100% Tiếng Nhật — Haru Pro (`POST /api/ai/listening-generate`, `AiListeningStudio.tsx`)**:
   - Khóa quyền truy cập **Haru Pro** cả Frontend (`ProPaywallCard` + Crown badge trên tab) lẫn Backend (`JwtAuthGuard` + `hasProAccess` → `PRO_REQUIRED`).
   - Toàn bộ đầu bài, lời thoại, từ khóa, 3–4 câu hỏi trắc nghiệm, 4 đáp án & giải thích đáp án được sinh **100% bằng tiếng Nhật chuẩn JLPT**, ưu tiên lồng ghép từ hay quên từ SRS cá nhân kèm 3 tốc độ nghe (`0.75x`, `0.95x`, `1.15x`).
5. **FSRS Scheduling + Pitch Accent + Mẹo Nhớ Kanji Hán-Việt (`fsrs.ts`, `PitchAccentBadge.tsx`, `pitch-mnemonic-data.ts`)**:
   - Nâng cấp thuật toán SRS từ SM-2 sang FSRS (`stability`, `difficulty`, `state`, `reps`) duy trì tương thích ngược cột `ease` và hiển thị dự báo ngày ôn trên thẻ.
   - Bổ sung biểu đồ cao–thấp chuẩn Tokyo (`[0]`, `[1]`, `[2+]`) cho từ vựng xác thực trong từ điển mẫu (`vocabulary/page.tsx`, `lessons/[slug]/page.tsx`, `flashcard/page.tsx`) và `1.116` câu chuyện ghi nhớ Kanji theo Bộ thủ Khang Hy + Âm Hán-Việt trên `KanjiCard.tsx` & `KanjiWritingStudio.tsx`.
6. **PWA Offline & Hàng Đợi Đồng Bộ SRS (`manifest.json`, `sw.js`, `offline-sync.ts`, `providers.tsx`)**:
   - Cài đặt ứng dụng như Web App độc lập, cache tài nguyên học tập & chụp nhanh bộ thẻ SRS (`localStorage`), tự động xếp hàng các lần chấm thẻ khi mất mạng và đồng bộ lại server khi online (`app-shell.tsx` hiển thị trạng thái ngoại tuyến / chờ đồng bộ).
7. **AI Voice Thông Minh Đa Lượt, RAG Giọng Nói, Barge-in & Pronunciation Coach (`ai.service.ts`, `sensei-coach.helper.ts`, `VoiceRoleplayPanel.tsx`)**:
   - Sửa lỗi cấu hình model và chuẩn hóa chuỗi Gemini live (`gemini-3.1-flash-lite-preview` → `gemini-3-flash-preview` → `gemini-flash-lite-latest`, `maxOutputTokens >= 2048`), tự động fallback qua text LLM khi có phụ đề Web Speech (`userSpeech`) đi kèm `audioBase64`.
   - Thêm hàm `buildVoiceRagContext` trích xuất **bảng chia động từ (`conjugateJapaneseVerb`) + Ngữ pháp + Từ vựng DB** nạp thẳng vào ngữ cảnh hội thoại giọng nói, giúp Sensei vừa nhập vai tự nhiên vừa sửa chuẩn lỗi trợ từ/chia thì vào `coachingTip`.
   - Hỗ trợ chạm Robot ngắt lời tức thì (*barge-in*), hiển thị phụ đề tạm thời, thẻ phản hồi nhanh + chip gợi ý trả lời ở cả chế độ Chatbox thu gọn (`compact`), rút ngắn độ trễ ngắt VAD xuống `850ms` và chấm điểm phát âm Mora (`Trường âm ー`, `Âm ngắt っ`, `Âm đục/mũi`, `Ngữ điệu`).
8. **JLPT Adaptive Exam & Dự Báo Sẵn Sàng Thi (`POST /api/tests/adaptive/start`, `POST /api/tests/adaptive/answer`, `GET /api/tests/readiness/:level`, `/quiz/adaptive/[level]`)**:
   - Cơ chế phân tầng độ khó 3 cấp (Tier 1–3) điều chỉnh chỉ số năng lực `theta` theo từng câu trả lời, ước tính xác suất đỗ và tổng hợp mức sẵn sàng từ tiến độ bài học, thẻ SRS và điểm thi tại `/jlpt/[level]`.
9. **Tự Phân Tích Từng Người Dùng & Lộ Trình Học 2 Tiếng Mỗi Ngày (`GET /api/progress/daily-plan`, `DailyStudyPlanCard.tsx`)**:
   - Tổng kết tự động **Hôm qua đã học gì** (`yesterdayRecap` theo múi giờ Việt Nam `UTC+7`): số bài đã học xong/đang dở, số thẻ FSRS đã ôn, đề kiểm tra & điểm trung bình, kèm liên kết mở lại nhanh nội dung vừa học hôm qua.
   - Nâng cấp lên **lộ trình 2 tiếng mỗi ngày (`DAILY_STUDY_TARGET_MINUTES = 120` phút)** chia thành **6 chặng học xen kẽ đa kỹ năng** (`Chặng 1` Ôn thẻ FSRS / Nạp từ vựng & Pitch `15–20p` → `Chặng 2` Học sâu bài chính `30p` → `Chặng 3` Viết Kanji 3D `20p` → `Chặng 4` Luyện nghe & chép chính tả `20p` → `Chặng 5` Vá lỗ hổng / Chia thể động từ `15p` → `Chặng 6` Kiểm tra cuối bài & phản xạ nói với Sensei phần bù đủ `120p`).
   - UI `DailyStudyPlanCard.tsx` đồng bộ với vòng tròn **Mục tiêu hôm nay (120 phút / ngày)** trên Trang chủ (`page.tsx`) và Dashboard (`dashboard/page.tsx`): hiển thị thanh tiến độ theo phút (`Đã học X/120 phút`), hộp phân bổ 3 nhóm kỹ năng và **nút tích đầu từng chặng** (đồng bộ `localStorage` qua `useSyncExternalStore`) bên cạnh trạng thái hoàn thành tự động từ backend (`doneToday`); tự động điều hướng Chặng 3 sang luyện đọc thuần Kana cho Bài 01–10 và luyện viết Kanji tăng cấp từ Bài 11.
10. **Lộ Trình Chữ Viết Hai Giai Đoạn: 10 Bài Đầu Thuần Kana → Tăng Cấp Kanji Dần Từ Bài 11 (`kana-kanji-progression.ts`)**:
   - Toàn bộ từ vựng, câu ví dụ, hội thoại, đoạn văn, giải thích/bài tập ngữ pháp và đề kiểm tra của **Bài 01–10** được chuẩn hóa **100% Hiragana & Katakana (0 chữ Kanji)**, vẫn giữ nguyên Pitch Accent chuẩn Tokyo.
   - **Từ Bài 11 đến Bài 25**, chữ Hán được mở khóa theo trần số nét tăng dần (`Bài 11–12`: `1–4` nét → `Bài 13–14`: `5` nét → `Bài 15–16`: `6` nét → `Bài 17`: `7` nét → `Bài 18`: `8` nét → `Bài 19`: `9` nét → `Bài 20`: `10` nét → `Bài 21`: `11` nét → `Bài 22`: `12` nét → `Bài 23`: `13–14` nét → `Bài 24`: `15` nét → `Bài 25`: trọn bộ `16–20` nét N5), giúp người mới không bị choáng và vẫn bao phủ đủ kho Kanji N5 trước khi bước lên N4–N1.

### Trạng thái Kiểm thử & Vận hành Thực tế (Cập nhật 09/12/2026)
- **Backend (`cd backend`):** `10/10` test suites (**36/36 unit tests** gồm `fsrs.spec.ts`, `progress.service.spec.ts`, `tests.service.spec.ts`, `ai.service.spec.ts`), `prettier --check`, `tsc --noEmit`, `eslint "{src,test}/**/*.ts" --max-warnings 0` (đã xử lý toàn bộ 699 lỗi format/style cũ) và `nest build` đều đạt `0` lỗi, `0` cảnh báo.
- **Frontend (`cd frontend`):** `tsc --noEmit`, `eslint src --max-warnings 0` (`0` lỗi, `0` cảnh báo) và `next build` (**22/22 routes**) đạt `0` lỗi.
- **Database & API Live:** PostgreSQL (`postgresql-x64-18`) chạy với `80` bài / `2.190` từ (`313` có Pitch Accent chuẩn Tokyo) / `400` ngữ pháp / `1.595` bài tập (`675` bài N3–N1 đã chuẩn hóa) / `1.116` Kanji đều có `mnemonicVi`; Backend (`:3001`), Frontend (`:3000`) và Cloudflare Quick Tunnel đang chạy ổn định (`HTTP 200`).


