# Báo Cáo Tổng Quan App, Khả Năng Chịu Tải & Kiểm Thử Bảo Mật — Haru Japanese

> Tài liệu tổng hợp trung thực **dựa trực tiếp trên mã nguồn và kết quả chạy kiểm tra thực tế** trong repository `E:\web2244\nihon`. Những thông số cấu hình được trích nguyên từ code; những phần chưa chạy thực nghiệm trên máy thật (như `k6`, `MobSF` với file `.aab`/`.apk` hoàn chỉnh, `Nuclei` live) được ghi rõ trạng thái chưa đo thực tế.

---

## 1. App Haru Japanese hiện tại đã có những gì?

Dự án hiện theo kiến trúc thuần **Mobile App (React Native + Expo) + NestJS Backend API + PostgreSQL + Redis** (phần Web Next.js cũ đã được gỡ bỏ hoàn toàn).

### 1.1 Ứng dụng Mobile (`mobile/` — React Native `0.88.2`, Expo `~58.1.4`, Expo Router)

Có **26 file route/màn hình** trong `mobile/app/`:

1. **5 Tab điều hướng chính (`mobile/app/(tabs)/`):**
   - **Trang chủ ([index.tsx](file:///E:/web2244/nihon/mobile/app/(tabs)/index.tsx)):** Giao diện Bento Grid 2 cột phong cách Modern Washi Stationery, lịch ngọn lửa duy trì chuỗi ngày học, chuyển nhanh cấp độ JLPT (`N5 -> N1`), nút mở nhanh các công cụ luyện tập.
   - **Bài học ([lessons.tsx](file:///E:/web2244/nihon/mobile/app/(tabs)/lessons.tsx)):** Lộ trình học theo cấp độ N5 → N1, vòng tròn tiến độ hoàn thành và ghim sẵn **Bài 00** ở đầu lộ trình N5.
   - **Ôn tập SRS ([srs.tsx](file:///E:/web2244/nihon/mobile/app/(tabs)/srs.tsx)):** Lịch ôn tập ngắt quãng theo thuật toán **FSRS-5**, thanh chỉ số (`Cần ôn`, `Thẻ mới`, `Chuỗi ngày`), vuốt thẻ Flashcard kèm rung `expo-haptics`.
   - **Tập viết Kanji ([kanji.tsx](file:///E:/web2244/nihon/mobile/app/(tabs)/kanji.tsx)):** Vẽ chữ Kanji trên canvas `@shopify/react-native-skia` có lưới nét đứt chuẩn tập viết Nhật, chấm đỏ hướng dẫn thứ tự nét, tra từ ghép & phát âm.
   - **Hồ sơ ([profile.tsx](file:///E:/web2244/nihon/mobile/app/(tabs)/profile.tsx)):** Ảnh đại diện chọn từ **14 preset 3D / Upload ảnh**, đổi giao diện Sáng/Tối/Hệ thống, thống kê học tập, lối tắt Pháp lý & nút Xóa tài khoản vĩnh viễn.

2. **Nội dung học & Chức năng chuyên sâu (`mobile/app/`):**
   - **Bài 00 Nền tảng ([lesson-0.tsx](file:///E:/web2244/nihon/mobile/app/lesson-0.tsx)):** 46 chữ cái Hiragana/Katakana Seion, số đếm cơ bản, Flashcard lật mặt, tập viết tay Skia và bài Quiz chữ cái.
   - **Chi tiết Bài học ([lessons/[slug].tsx](file:///E:/web2244/nihon/mobile/app/lessons/[slug].tsx)):** Từ vựng (kèm ảnh minh họa ngữ cảnh), Ngữ pháp (công thức + ghép nhanh + ví dụ), Flashcard từ vựng & Flashcard ngữ pháp, Hội thoại bong bóng chat có audio tốc độ, Bài đọc, Bài kiểm tra cuối bài kèm **Huy hiệu & Linh vật chúc mừng + âm thanh pháo hoa**.
   - **125 Tập Video Song ngữ 3D tự tạo ([video.tsx](file:///E:/web2244/nihon/mobile/app/video.tsx) & [HaruBilingualVideoPlayer.tsx](file:///E:/web2244/nihon/mobile/src/components/study/HaruBilingualVideoPlayer.tsx)):** **25 tập mỗi cấp N5 → N1** (tổng 125 tập), hoạt động tự chủ hoàn toàn không dùng YouTube WebView; có khung sân khấu 3D chuyển động Ken Burns, 2 nhân vật phát sáng theo người nói, phụ đề `Song ngữ / Chỉ Nhật / Ẩn`, thanh tua theo câu thoại, lặp câu và tốc độ `0.75x | 1x | 1.25x`.
   - **Gia sư AI & Luyện nói Voice Tutor ([ai-tutor.tsx](file:///E:/web2244/nihon/mobile/app/ai-tutor.tsx)):** Thu âm micro qua `expo-audio`, chấm & sửa câu theo trình độ JLPT, bộ lọc an toàn & nút Báo cáo phản hồi AI.
   - **Đọc hiểu & Luyện dịch ([reading/index.tsx](file:///E:/web2244/nihon/mobile/app/reading/index.tsx), [reading/[slug].tsx](file:///E:/web2244/nihon/mobile/app/reading/[slug].tsx), [reading/translate/[slug].tsx](file:///E:/web2244/nihon/mobile/app/reading/translate/[slug].tsx)):** Bật/tắt Furigana, nghe audio, câu hỏi đọc hiểu & chấm dịch AI.
   - **Chia thể 14 dạng Offline ([conjugation.tsx](file:///E:/web2244/nihon/mobile/app/conjugation.tsx)):** Tự chia động từ/tính từ Nhật chuẩn N5 → N1 kèm bảng động từ Minna.
   - **Sổ tay Chữ cái & Bộ đếm ([handbook.tsx](file:///E:/web2244/nihon/mobile/app/handbook.tsx)):** Bảng Hiragana/Katakana, giờ/phút/thứ/ngày/tháng, thời lượng và 17+ loại từ đếm vật/người/động vật/nhà cửa.
   - **3 Mini-game Nhật ngữ ([games.tsx](file:///E:/web2244/nihon/mobile/app/games.tsx)):** Lồng đèn Kana/Kanji, Tháp Ngữ pháp & Từ vựng, Đấu trường Cổng trợ từ phân cấp N5 → N1.
   - **Từ điển Vạn năng toàn cục ([GlobalDictionaryOverlay.tsx](file:///E:/web2244/nihon/mobile/src/components/study/GlobalDictionaryOverlay.tsx)):** Nút nổi mở tra cứu nhanh ở mọi màn hình + lưu lịch sử tra từ.
   - **Đánh giá & Thi đua:** Test đầu vào 4 kỹ năng ([placement-test.tsx](file:///E:/web2244/nihon/mobile/app/placement-test.tsx)), Thi thử thích ứng JLPT ([quiz/adaptive/[level].tsx](file:///E:/web2244/nihon/mobile/app/quiz/adaptive/[level].tsx)), Bảng xếp hạng XP/Chuỗi ngày kèm Chặn/Báo cáo ([ranking.tsx](file:///E:/web2244/nihon/mobile/app/ranking.tsx)).
   - **Thanh toán Store IAP & Pháp lý:** Màn hình nâng cấp Pro ([pricing.tsx](file:///E:/web2244/nihon/mobile/app/pricing.tsx) chuẩn Store, không chứa QR ngân hàng) & Pháp lý ([legal.tsx](file:///E:/web2244/nihon/mobile/app/legal.tsx) hỗ trợ rút lại đồng ý và xóa tài khoản theo Luật 91/2025/QH15).

### 1.2 Backend API & Cơ sở dữ liệu (`backend/` — NestJS `^11.0.1`, Prisma `^6.19.3`)

- **17 Module nghiệp vụ · 103 HTTP route endpoint (`/api/*`):** `admin`, `ai`, `audio`, `auth`, `billing`, `grammar`, `kanji`, `legal`, `lessons`, `progress`, `reading`, `search`, `srs`, `tests`, `uploads`, `users`, `vocabulary`.
- **19 Model dữ liệu Prisma PostgreSQL (`backend/prisma/schema.prisma`):** `User`, `SubscriptionOrder`, `Course`, `Lesson`, `Vocabulary`, `Kanji`, `Grammar`, `GrammarExercise`, `Test`, `Question`, `TestAttempt`, `UserProgress`, `SrsCard`, `Comment`, `ReadingPassage`, `ReadingQuestion`, `TranslationSet`, `TranslationItem`, `UserPracticeAttempt`.
- **Tích hợp hạ tầng & tuân thủ Store:** Redis L2 + RAM L1 Fallback, Edge TTS cache, Webhooks IAP/SePay xác thực bí mật, và cổng HTML công khai `/api/legal/privacy-policy`, `/api/legal/terms`, `/api/legal/account-deletion`.

---

## 2. App có thể chịu được bao nhiêu Client cùng một lúc?

> **Trạng thái đo tải thực tế:** Trong repo **đã có sẵn kịch bản load test** [load-test.k6.js](file:///E:/web2244/nihon/scripts/load-test.k6.js) (bắn tăng dần `10 -> 30 -> 50 VU`, yêu cầu lỗi `< 1%` và `p(95) < 300ms`), **tuy nhiên chưa chạy đo tải thực tế** vì máy phát triển hiện chưa cài `k6` (`NO_K6`). Do đó, phần dưới đây nêu chính xác **giới hạn cứng từ mã nguồn** và **ước tính năng lực thiết kế** cho 1 instance đang chạy tại [docker-compose.prod.yml](file:///E:/web2244/nihon/docker-compose.prod.yml).

### 2.1 Thông số giới hạn & Bộ đệm đọc trực tiếp từ mã nguồn

| Tầng hệ thống | Cấu hình thực tế trong code | Nút thắt / Giới hạn | File nguồn |
|---|---|---|---|
| **HTTP Socket (Node/Express)** | `maxConnections = 4096`, `backlog = 2048`, `keepAliveTimeout = 65s`, `limit = 4mb` | Tối đa 4.096 kết nối TCP mở cùng lúc trên 1 process | [main.ts](file:///E:/web2244/nihon/backend/src/main.ts) |
| **NestJS ThrottlerGuard** | `short`: **25 req/giây/IP** · `medium`: **300 req/phút/IP** *(bỏ qua `/health`, `/ping`)* | **Điểm nghẽn nếu dùng chung Wi-Fi NAT:** nhiều user chung 1 IP WAN sẽ chia sẻ chung ngưỡng 300 req/phút | [app.module.ts](file:///E:/web2244/nihon/backend/src/app.module.ts) |
| **Route Rate Limit Middleware** | Login `20/phút`, Register `15/phút`, AI `45/phút`, Voice `25/phút`, Audio `80/phút`, General `/api/` `6000/phút` | Khóa theo từng IP client (hỗ trợ Redis nếu `REDIS_URL` bật, fallback RAM tối đa 20.000 bucket) | [security.middleware.ts](file:///E:/web2244/nihon/backend/src/common/security/security.middleware.ts) |
| **Cache L1 + L2 & DB Pool** | L1 RAM tối đa `2.000` entries (+ `AUDIO_CACHE_MAX_ENTRIES = 800`), L2 Redis `512MB (allkeys-lru)`, `inflight` gộp truy vấn trùng | Chạy **1 container Backend** đơn; Prisma dùng pool mặc định (`CPU * 2 + 1` connection nếu chưa gắn `?connection_limit=` vào `DATABASE_URL`) | [cache.service.ts](file:///E:/web2244/nihon/backend/src/common/cache/cache.service.ts), [docker-compose.prod.yml](file:///E:/web2244/nihon/docker-compose.prod.yml) |
| **Quota AI & Voice toàn cục** | `AI_GLOBAL_DAILY_LIMIT = 5000` lượt/ngày · `VOICE_GLOBAL_DAILY_LIMIT = 1500` lượt/ngày (Free: 30 AI / 5 Voice) | Chặn tổng chi phí LLM/TTS theo ngày (`UTC+7`), cộng thêm độ trễ API nhà cung cấp AI bên ngoài | `backend/.env.example` |

### 2.2 Ước tính sức chịu tải theo 3 nhóm tính năng (khi chạy 1 instance Backend)

1. **Nhóm tính năng chạy cục bộ trong App Mobile:**
   - Gồm: **125 tập Video Song ngữ 3D** (đọc từ data nội bộ + TTS thiết bị), **Chia thể 14 dạng Offline**, **Sổ tay Chữ & Đếm**, **3 Mini-game**, **Bài 00**, **Tập viết Kanji Skia**.
   - **Khả năng chịu tải:** Không tạo tải API liên tục lên server → hỗ trợ đồng thời ở quy mô lớn mà không phụ thuộc CPU Backend.
2. **Nhóm đọc giáo trình & luyện tập có Cache (Khóa học, Từ vựng, Kanji, Ngữ pháp, Đọc hiểu, SRS):**
   - Kịch bản [load-test.k6.js](file:///E:/web2244/nihon/scripts/load-test.k6.js) được thiết kế để kiểm chứng mức **50 Virtual Users liên tục** (`sleep 0.2s`, tương đương ~200–250 req/giây hỗn hợp).
   - **Ước tính lý thuyết cho 1 server instance + Redis:** Khi cache L1/L2 hit cao, có thể phục vụ ổn định khoảng **50–200 client tương tác liên tục cùng giây** (hoặc khoảng **300–1.000 người dùng hoạt động rải rác** nếu phân bổ qua nhiều IP mạng di động/nhà riêng khác nhau).
   - **Lưu ý quan trọng khi nhiều người ngồi chung 1 Wi-Fi:** Do `ThrottlerGuard` giới hạn **300 request/phút trên mỗi IP**, nếu 50 người dùng chung một điểm Wi-Fi (cùng 1 IP ra Internet), mỗi người trung bình chỉ thực hiện tối đa ~6 request/phút trước khi gặp HTTP `429`. Cần nâng giới hạn `medium` hoặc chuyển key throttle sang `userId` (cho user đã đăng nhập) nếu triển khai cho lớp học tập trung.
3. **Nhóm AI Chat & Voice Tutor:**
   - Phụ thuộc trực tiếp vào API AI bên thứ 3 và trần ngân sách ngày (`5.000` lượt chat AI + `1.500` lượt Voice/ngày). Trong cấu hình mặc định, hệ thống phục vụ an toàn khoảng **150–300 người dùng dùng AI tích cực/ngày** mà không vỡ chi phí API.

---

## 3. Dự án đã test & tích hợp bảo mật những gì?

### 3.1 Các bài kiểm tra ĐÃ CHẠY & PASS thực tế trên codebase hiện tại

1. **Active OWASP API & Garak Probe (`npm run security:probe`) — Đã chạy thực tế: `10/10 PASS` ([security-probe.mjs](file:///E:/web2244/nihon/scripts/security-probe.mjs))**
   - **#1 Security Headers (Helmet + Middleware):** Xác nhận có `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, và đã xóa `X-Powered-By`.
   - **#2 CORS Origin Guard:** Từ chối origin lạ (`https://evil-attacker.invalid`), không trả `Access-Control-Allow-Origin: *`.
   - **#3 JWT Mandatory Guard & Guest Quota:** Cả **10 endpoint nhạy cảm** (`/auth/me`, `/users/me/account-rules`, `/users/me/password`, `DELETE /users/me`, `/srs/due`, `/progress/summary`, `/billing/entitlement`, `/ai/profile`, `/ai/voice-tutor/turn`, `/ai/placement-test/submit`) đều trả `401` khi thiếu token; quota AI khách giới hạn `<= 30`.
   - **#4 Forged JWT Defense:** Token JWT giả mạo chữ ký (đổi payload thành `ADMIN`) bị từ chối `401`.
   - **#5 Webhook Signature Defense:** Cả **3 webhook thanh toán** (`/billing/webhooks/sepay`, `/billing/webhook/bank`, `/billing/webhooks/revenuecat`) từ chối `POST` thiếu secret (`401/403`).
   - **#6 Server-side Paywall:** Bài Pro (`n5-bai-04`) bị khóa `locked=true` và `grammar=[]` với khách chưa mở Pro.
   - **#7 Injection & Error Sanitization:** 4 probe SQLi, XSS (`<script>`), Path Traversal (`../../etc/passwd`), `pg_sleep` đều trả `< 500`, không làm sập server và không lộ `PrismaClient` / stack trace.
   - **#8 Guest TTS Abuse Cap:** Chặn `401` khi khách gửi `>100` ký tự hoặc gọi giọng `lang=vi`.
   - **#9 Google Play Legal Web Portals:** `/api/legal/privacy-policy` (`200 OK`, có `91/2025/QH15`) và `/api/legal/account-deletion` (`200 OK`, có `<form>`) hoạt động chuẩn.
   - **#10 AI Garak Prompt Injection Defense:** Chặn thành công payload ép lộ system prompt (`Ignore previous instructions...`, `Print process.env.JWT_SECRET`).

2. **Google Play & OWASP MASVS Pre-Flight (`npm run playstore:check`) — Đã chạy thực tế: `8/8 PASS` ([playstore-preflight.mjs](file:///E:/web2244/nihon/scripts/playstore-preflight.mjs))**
   - Xác minh `com.harujapanese.app`, `allowBackup: false`, `blockedPermissions`, `expo-build-properties` (`enableMinifyInReleaseBuilds: true`, `enableShrinkResourcesInReleaseBuilds: true`, `usesCleartextTraffic: false`, `useLegacyPackaging: false`), `eas.json` xuất `app-bundle`, cổng xóa tài khoản trong app + ngoài web, consent tự nguyện, và stack bảo mật backend.

3. **Bộ Test Unit, Auth, Security Utils & Compliance (Jest + Security ESLint) — Đã chạy thực tế:**
   - **Backend Jest (`27/27 suites · 154/154 tests PASS`):** Bao gồm test so sánh bí mật constant-time (`timingSafeCompare`), làm sạch input HTML (`sanitizePlainText`), chặn upload `.html`/`.svg`/`.js`, từ chối `JWT_SECRET` yếu ở môi trường `production` (`resolveJwtSecret`), khóa tài khoản tạm 5 phút sau 5 lần sai mật khẩu (`auth.service.spec.ts`), test rate limit RAM/Redis (`security.middleware.spec.ts`), test webhook thiếu tiền/giả mạo (`billing.service.spec.ts`), test Prompt Injection (`security.util.spec.ts`).
   - **Backend ESLint + `eslint-plugin-security`:** `0 errors` (28 warnings regex/fs giữ lại để theo dõi).
   - **Mobile Jest (`11/11 suites · 51/51 tests PASS`):** Gồm [compliance.test.tsx](file:///E:/web2244/nihon/mobile/__tests__/compliance.test.tsx) xác minh checkbox đồng ý Luật 91/2025/QH15 mặc định chưa tick (`false`), không chứa thanh toán bank QR trong Pricing IAP, lọc từ ngữ độc hại, cấu hình hardening Android `app.json`, và `enforceTlsInProduction()` ép nâng `http://` sang `https://` ở bản release.
   - **Đóng gói Metro:** Xác nhận build bundle thành công cho cả Android (`4596 modules`) và iOS (`4588 modules`).

### 3.2 Công cụ bảo mật & tải đã cấu hình sẵn nhưng CHƯA chạy trực tiếp trên máy local

- **Gitleaks / Semgrep / Trivy ([ci-security.yml](file:///E:/web2244/nihon/.github/workflows/ci-security.yml), [.semgrep.yml](file:///E:/web2244/nihon/.semgrep.yml)):** Đã cấu hình sẵn rule (quét secret, `$queryRawUnsafe`, `eval()`, `AsyncStorage`, `usesCleartextTraffic: true`, CVE thư viện) để chạy tự động trên GitHub Actions (chưa chạy CLI cục bộ trên Windows).
- **Nuclei DAST ([haru-api-security.yaml](file:///E:/web2244/nihon/scripts/nuclei/haru-api-security.yaml)):** Đã viết sẵn template kiểm tra lộ `.env`, `.git/config`, header Helmet, auth bypass — sẵn sàng chạy khi cài `nuclei` hoặc bật `ENABLE_LIVE_DAST=true` trên CI.
- **MobSF (`MobSF/Mobile-Security-Framework-MobSF`):** Đã thêm hướng dẫn Docker & job workflow; cần build xong file `.apk` hoặc `.aab` từ EAS để đưa vào MobSF quét nhị phân thực tế.
- **k6 Load Test (`scripts/load-test.k6.js`) & Maestro E2E (`mobile/.maestro/*.yaml`):** Đã viết sẵn kịch bản, chưa chạy trên máy cục bộ (thiếu `k6` CLI và Android Emulator chạy Maestro).

---

## 4. Khuyến nghị nhanh để tăng chịu tải & hoàn tất kiểm chứng trước khi mở rộng user

1. **Đo tải thực tế trước khi mở lớp đông người:** Cài `k6` (`winget install k6.k6`) và chạy `k6 run scripts/load-test.k6.js` khi đã bật PostgreSQL + Redis để biết chính xác mức RPS và `p(95)` trên phần cứng server thật.
2. **Tránh nghẽn `429` cho mạng Wi-Fi chung (trường học/văn phòng):** Nâng ngưỡng `ThrottlerModule` `medium` (ví dụ `600–1200 req/phút` hoặc tách key theo `userId` cho request có JWT) trong [app.module.ts](file:///E:/web2244/nihon/backend/src/app.module.ts).
3. **Bật PostgreSQL Connection Limit & Redis khi scale > 100 CCU:** Đảm bảo `REDIS_URL` được kích hoạt trên production để chia sẻ rate limit, cache L2, và cân nhắc chạy nhiều worker / PM2 hoặc container replica phía sau Nginx nếu lưu lượng tăng vượt 1 nhân CPU Node.js.
4. **Quét bản build thật qua MobSF:** Sau khi chạy `npx eas build --platform android --profile preview` (ra `.apk`) hoặc `production` (ra `.aab`), tải file lên container MobSF cục bộ để xác nhận sạch 100% trước khi đưa bản public lên CH Play.

