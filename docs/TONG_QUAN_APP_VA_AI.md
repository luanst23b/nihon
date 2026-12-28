# Báo cáo Hiện trạng Ứng dụng & Hệ thống AI — Haru Japanese (Mobile + NestJS)

> Tài liệu tổng hợp toàn bộ những gì ứng dụng **Haru Japanese** (`E:\web2244\nihon`) đang sở hữu (dựa 100% trên mã nguồn, schema, dữ liệu PostgreSQL thực tế và bộ test sau cùng), cùng kiến trúc **AI & Thuật toán thích ứng** vừa được nâng cấp.

---

## 1. Kiến trúc hệ thống & Nền tảng kỹ thuật

- **Ứng dụng Mobile (`mobile/`):** **React Native + Expo + Expo Router + NativeWind (Washi & Matcha)**, TypeScript, `@tanstack/react-query`, `zustand`, `react-native-reanimated`, `react-native-gesture-handler`, `@shopify/react-native-skia`, `expo-audio`, `expo-speech`, `expo-haptics`, `expo-secure-store`, `wanakana`. *(Frontend web Next.js cũ đã được gỡ bỏ hoàn toàn).*
- **Backend API (`backend/`):** **NestJS + TypeScript + Prisma ORM + PostgreSQL + Redis (`ioredis` kèm RAM fallback)**, `JWT` Bearer + `tokenVersion` thu hồi token tức thì, `HaruThrottlerGuard`, `ZodValidationPipe`, 3 tầng TTS (`Edge TTS` → `Gemini TTS` → fallback).
- **Thanh toán & Tuân thủ Store:** Trừu tượng hóa **In-App Purchase (RevenueCat)** cho iOS/Android và đối soát idempotent webhook, kèm cụm trang pháp lý công khai + xóa tài khoản trong app (`DELETE /users/me`) và trên web (`/api/legal/*`), lọc nội dung UGC + báo cáo/chặn người dùng (Luật 91/2025/QH15 & quy định App Store / Google Play).

---

## 2. Kho dữ liệu & Học liệu đã có (Kiểm chứng trực tiếp từ DB & Codebase)

| Hạng mục | Quy mô thực tế | Chi tiết |
|---|---:|---|
| **Khóa học & Bài học chính** | **5 khóa · 80 bài học** | Đủ 5 cấp độ `N5` (Bài 01–25), `N4` (Bài 26–50), `N3` (Bài 51–60), `N2` (Bài 61–70), `N1` (Bài 71–80), kèm **Bài 00** nhập môn Hiragana, Katakana, số đếm và flashcard/tập viết chữ cái. |
| **Từ vựng** | **7.871 từ** | Phủ trọn `N5–N1` kèm phiên âm Kana, Romaji, Hán Việt, ví dụ song ngữ, Pitch Accent và minh họa ngữ cảnh. |
| **Ngữ pháp & Bài tập** | **828 mẫu · 2.616 bài tập** | Phân rã 4 khối cấu trúc + bài tập chọn đáp án / điền từ + Flashcard ngữ pháp `N5–N1` + Mini-Checkpoint sau học từ vựng. |
| **Chữ Hán (Kanji)** | **2.161 chữ Hán** | Đầy đủ nét vẽ SVG chuẩn KanjiVG (`strokesSvg`), đếm nét, Âm On/Kun, Hán Việt, gợi ý nhớ, tập viết trực tiếp bằng **Skia Canvas** + lưới mẫu giấy tập viết Nhật Bản. |
| **Đọc hiểu Trường văn** | **50 bài đọc · 230 câu hỏi** | Chia đều `10` bài/cấp độ (`N5–N1`), bật/tắt Furigana, audio, giải thích chi tiết & trích dẫn dẫn chứng (`evidenceQuote`). |
| **Luyện dịch Việt → Nhật** | **75 bộ · 1.050 câu dịch** | `15` bộ/cấp độ (`N5–N1`, `210` câu/cấp độ), độ khó tăng dần `1 → 3`, kèm đáp án mẫu Furigana, bóc tách từng cụm (`breakdown`) và bộ gõ Romaji → Hira/Kata thông minh trên mobile (`wanakana` + từ điển Katakana theo ngữ cảnh). |
| **Ngân hàng Đề thi JLPT** | **95 đề · 1.977 câu hỏi** | Kiểm tra cuối bài, đề tổng hợp & đề thi thích ứng theo từng cấp độ `N5–N1`. |
| **Video Song ngữ 3D** | **125 tập video** | `25` tập/cấp độ (`N5–N1`) tự dựng sân khấu 3D Ken Burns cục bộ (không phụ thuộc YouTube), phụ đề Song ngữ / Chỉ Nhật / Ẩn, tua câu, lặp câu, tốc độ `0.75x–1.25x`. |
| **Mini-game Nhật ngữ** | **6 trò chơi** | `Lồng đèn Kana/Kanji`, `Tháp Ngữ pháp`, `Cổng Trợ từ`, `Rút quẻ Omikuji`, `Baccarat Nhật ngữ`, `Xóc đĩa Cho-Han` — riêng Omikuji, Baccarat và Cho-Han mỗi trò có **≥ 1.000 câu không trùng lặp** (`N5–N1`), tách giới hạn Free (`50` câu / `10` câu mỗi lượt) và Pro (`1.000+` / `20` câu mỗi lượt). |
| **Sổ tay Chữ, Đếm & Chia thể** | **Đầy đủ Minna + 14 thể** | Bảng chia động từ/tính từ `14` dạng + Bảng chia thể Minna & N3–N1 + Sổ tay bảng chữ cái, giờ phút, thứ ngày tháng, thời lượng và 17 loại từ đếm. |
| **Kịch bản AI Voice & Test đầu vào** | **83 kịch bản · 25 câu + Nói/Viết** | `83` kịch bản nhập vai (Quán ăn, Phỏng vấn, Khách sạn, Bệnh viện, Công ty, Tự do…) + Bài test đầu vào 4 kỹ năng bắt buộc gợi ý sau đăng ký. |

---

## 3. Các màn hình Mobile đã hoàn thiện (`mobile/app/`)

- **5 Tab chính (`(tabs)/`):**
  1. `index.tsx` — **Trang chủ**: Lời chào, streak ngọn lửa `StreakFireCalendar`, banner Test đầu vào 4 kỹ năng, Bento Grid 2 cột toàn bộ không gian luyện tập, 3D Showcase (`Haru3DShowcase`), kế hoạch học 120 phút/ngày (`DailyPlan`).
  2. `lessons.tsx` & `lessons/[slug].tsx` — **Lộ trình & Chi tiết bài học**: Vòng tròn tiến độ, bộ lọc N5–N1, 4 tab (Từ vựng · Ngữ pháp · Hội thoại bong bóng chat + Audio · Kiểm tra + Vocab Checkpoint), hiệu ứng chúc mừng huy hiệu + linh vật Haru (`HaruCelebrationModal`).
  3. `srs.tsx` — **Ôn tập SRS & Flashcard**: 3 chế độ (SRS Hôm nay, Thẻ Từ vựng, Thẻ Ngữ pháp), **Dự báo trí nhớ 7 ngày**, vuốt thẻ Tinder-style (`Quên / Khó / Tốt / Dễ`), xem trước số ngày ôn tiếp theo.
  4. `kanji.tsx` — **Tập viết Kanji**: 2.161 chữ Hán + nét đứt gióng chữ + chấm đỏ thứ tự nét + chấm nét trực tiếp bằng Skia.
  5. `profile.tsx` — **Hồ sơ & Cài đặt**: Thống kê (Chuỗi / Mục tiêu / Bài học), đổi Avatar, chuyển Dark/Light/Hệ thống, nâng cấp Pro (`pricing.tsx`), Pháp lý & Xóa tài khoản (`legal.tsx`).
- **Các màn hình chuyên sâu khác:** `lesson-0.tsx`, `ai-tutor.tsx`, `reading/index.tsx`, `reading/[slug].tsx`, `reading/translate/[slug].tsx`, `conjugation.tsx`, `handbook.tsx`, `video.tsx`, `games.tsx`, `placement-test.tsx`, `quiz/adaptive/[level].tsx`, `ranking.tsx`, cộng với **Từ điển Vạn năng nổi toàn cục (`GlobalDictionaryOverlay`)** mở được ở mọi màn hình.

---

## 4. Hệ thống AI & Thuật toán mạnh nhất vừa được nâng cấp

1. **Mô hình Nhận thức Người học Hợp nhất — Hidden Markov BKT (`backend/src/modules/ai/cognitive-learner.engine.ts`):**
   - Theo dõi xác suất thông thạo `P(Mastered)` cho cả **7 kỹ năng** (`Từ vựng`, `Ngữ pháp`, `Hán tự`, `Đọc hiểu`, `Luyện dịch`, `Nghe hiểu`, `Giao tiếp AI`) qua công thức Bayes `pInit / pTransit / pSlip / pGuess` kết hợp **hàm phân rã trí nhớ theo thời gian (`decayBktWithMemory`)**.
   - Xuất điểm **Độ sẵn sàng thi JLPT (`examReadinessPct`)** qua `GET /api/ai/cognitive-profile`, đồng bộ thẳng vào ngữ cảnh nhắc lệnh của Chatbot/Voice AI và giao diện **Hồ sơ năng lực AI** trên tab Studio của `ai-tutor.tsx`.
2. **Định hạng Năng lực Động Glicko-2 (`computeGlicko2Rating`):**
   - Tính điểm năng lực thực chiến (`850–2550`) kèm độ bất định `RD` từ kết quả thi, CAT, luyện dịch, đọc hiểu và mini-game, tự động quy đổi cấp độ `JLPT N5–N1` tương đương.
3. **Bộ Đề xuất Học tập Multi-Armed Bandit UCB1 (`rankStudyActionsBandit`) & Định tuyến LLM Bandit (`llm-circuit-breaker.ts`):**
   - Chọn bước học tiếp theo tối đa hóa **Điểm tăng trưởng kỳ vọng / phút** (`UCB1 exploration + FSRS forgetting penalty + BKT gap`).
   - Nâng cấp `LlmCircuitBreaker` định tuyến các model LLM theo **UCB1 Latency-Reliability Utility + EWMA Latency + Half-Open probe**.
4. **Động cơ Thi thích ứng KL-IRT 3PL (`backend/src/modules/tests/irt-engine.ts`, `tests.service.ts`):**
   - Kết hợp **Thông tin phân kỳ Kullback-Leibler (`irt3plKlInfo`)** trên toàn bộ lưới 81 điểm hậu nghiệm với **Maximum Fisher Information (`irt3plFisherInfo`)** theo độ bất định `se`.
   - Tính thêm **khoảng tin cậy Bayes 95% (`thetaCi95`)** và bóc tách năng lực **từng kỹ năng (`skillBreakdown`)** cuối phiên thi thích ứng.
5. **Thuật toán Trí nhớ FSRS-5++ (`backend/src/modules/srs/fsrs.ts`, `srs.service.ts`, `GET /api/srs/forecast`):**
   - Giữ nền tảng FSRS-5 19 tham số, bổ sung:
     - **Hiệu chuẩn tốc độ nhớ cá nhân (`computePersonalStabilityMultiplier`, `[0.80–1.25]`)** từ lịch sử thẻ của chính người dùng.
     - **Làm lệch chu kỳ bất biến (`fuzzFsrsIntervalDays`)** ngăn "bão thẻ" dồn ứ vào cùng một ngày.
     - **Phát hiện & giải cứu thẻ Leech (`isLeechCard`)** + đồng bộ điểm sai từ Mini-game/Checkpoint sang ưu tiên hàng đợi SRS.
     - **Dự báo khối lượng ôn 7 ngày (`forecastSrsWorkload`)** hiển thị trực quan trên tab `SRS Hôm nay`.
6. **Voice AI Đa tầng + Chấm Phách Mora Nhật (`voice-tutor.service.ts`, `sensei-coach.helper.ts`):**
   - **Phân tích đối chiếu phách Mora (`computeJapaneseMoraAlignment`)** bằng quy hoạch động Wagner-Fischer: bắt chính xác lỗi nuốt trường âm (`ー`, `おう`, `えい`), rớt âm ngắt `っ` và sai trợ từ khi Shadowing.
   - Bổ sung **failover tự động sang Groq (`llama-3.3-70b-versatile`) / OpenAI (`gpt-4o-mini`)** ở lượt văn bản nếu Gemini tạm thời bận/giới hạn tải.
7. **Chấm dịch Lớp 1 Thông minh + Rào chắn Cực tính/Thì (`reading.utils.ts`) & Bộ gõ Romaji Ngữ cảnh (`romaji-ime.ts`):**
   - Phát hiện xung đột **Khẳng định ↔ Phủ định** (`POLARITY`) và **Quá khứ ↔ Hiện tại** (`TENSE`) ngay ở Lớp 1 trước khi gửi AI, tránh chấm nhầm câu sai nghĩa hẳn.
   - Mobile hỗ trợ chuyển Romaji → Hiragana/Katakana tự động đúng từ vựng của bài theo thời gian thực.
8. **AI Cục bộ trên Mobile: Game FSRS-Lite (`game-adaptive-ai.ts`) & Kanji DTW (`kanji-stroke-matcher.ts`):**
   - Mini-game nâng cấp từ đếm đúng/sai đơn giản sang **độ bền trí nhớ liên tục (`stabilityHours`, `difficulty`, `nextDueAt`, `computeGameRetrievability`)** — câu làm sai cắt mạnh `stability` để hiện lại trước lúc quên.
   - Chấm nét viết Kanji nâng cấp sang **Dynamic Time Warping có ràng buộc dải Sakoe-Chiba (`dtwMeanDistance`)** kết hợp **Cosine góc vector (`strokeDirectionCosine`)** — chấp nhận tốc độ kéo tay tự nhiên nhưng chặn dứt khoát nét vẽ ngược chiều.

---

## 5. Kết quả kiểm chứng kỹ thuật sau bản nâng cấp cuối

- **Backend (`E:\web2244\nihon\backend`):**
  - `npx tsc --noEmit`: đạt (`0` lỗi).
  - `npm run lint`: đạt (`0` lỗi, `0` cảnh báo).
  - `npm test`: **32/32 test suites đạt (`177/177` test passed)** — bao gồm bộ test mới `cognitive-learner.engine.spec.ts`.
  - `npm run build`: biên dịch NestJS sạch sẽ (`0` lỗi).
- **Mobile (`E:\web2244\nihon\mobile`):**
  - `npx tsc --noEmit`: đạt (`0` lỗi).
  - `npx jest --maxWorkers=2`: **16/16 test suites đạt (`74/74` test passed)** — bao gồm bộ test mới `ai-algorithms.test.ts`, `romaji-ime.test.ts`, `translation-screen.test.tsx`, `japanese-games.test.tsx`.
- **PostgreSQL & Kiểm định học liệu:**
  - `verify-reading-translation.ts`: `50` bài đọc hiểu & `75` bộ dịch (`1.050` câu) đạt chuẩn 100%.
  - PostgreSQL đang chứa: `5` courses, `80` lessons, `7.871` từ vựng, `2.161` Kanji, `828` ngữ pháp, `2.616` bài tập ngữ pháp, `95` đề thi (`1.977` câu), `50` bài đọc (`230` câu hỏi), `75` bộ dịch (`1.050` câu).

