# Báo Cáo Tổng Quan App, Khả Năng Chịu Tải & Kiểm Thử Bảo Mật — Haru Japanese

> Tài liệu tổng hợp trung thực **dựa trực tiếp trên mã nguồn và kết quả chạy kiểm tra thực tế** trong repository Haru Japanese. Bao gồm đo tải `k6` thật với Redis + PostgreSQL, kiểm thử DAST qua `Nuclei v3.11.1`, và pipeline CI trên GitHub Actions; những phần cần build `.apk`/`.aab` thật hoặc điện thoại thật (`MobSF`, `Maestro E2E`, test IAP sandbox trên máy) được ghi rõ trạng thái hiện tại.

---

## 1. App Haru Japanese hiện tại đã có những gì?

Dự án hiện theo kiến trúc thuần **Mobile App (React Native + Expo) + NestJS Backend API + PostgreSQL + Redis** (phần Web Next.js cũ đã được gỡ bỏ hoàn toàn).

### 1.1 Ứng dụng Mobile (`mobile/` — React Native + Expo Router)

Có **26 file route/màn hình** trong `mobile/app/`:

1. **5 Tab điều hướng chính (`mobile/app/(tabs)/`):**
   - **Trang chủ ([index.tsx](../mobile/app/(tabs)/index.tsx)):** Giao diện Bento Grid 2 cột phong cách Modern Washi Stationery, lịch ngọn lửa duy trì chuỗi ngày học, chuyển nhanh cấp độ JLPT (`N5 -> N1`), nút mở nhanh các công cụ luyện tập.
   - **Bài học ([lessons.tsx](../mobile/app/(tabs)/lessons.tsx)):** Lộ trình học theo cấp độ N5 → N1, vòng tròn tiến độ hoàn thành và ghim sẵn **Bài 00** ở đầu lộ trình N5.
   - **Ôn tập SRS ([srs.tsx](../mobile/app/(tabs)/srs.tsx)):** Lịch ôn tập ngắt quãng theo thuật toán **FSRS-5**, thanh chỉ số (`Cần ôn`, `Thẻ mới`, `Chuỗi ngày`), vuốt thẻ Flashcard kèm rung `expo-haptics`.
   - **Tập viết Kanji ([kanji.tsx](../mobile/app/(tabs)/kanji.tsx)):** Vẽ chữ Kanji trên canvas `@shopify/react-native-skia` có lưới nét đứt chuẩn tập viết Nhật, chấm đỏ hướng dẫn thứ tự nét, tra từ ghép & phát âm.
   - **Hồ sơ ([profile.tsx](../mobile/app/(tabs)/profile.tsx)):** Ảnh đại diện chọn từ **14 preset 3D / Upload ảnh nén giới hạn kích thước**, đổi giao diện Sáng/Tối/Hệ thống, thống kê học tập, lối tắt Pháp lý & nút Xóa tài khoản vĩnh viễn.

2. **Nội dung học & Chức năng chuyên sâu (`mobile/app/`):**
   - **Bài 00 Nền tảng ([lesson-0.tsx](../mobile/app/lesson-0.tsx)):** 46 chữ cái Hiragana/Katakana Seion, số đếm cơ bản, Flashcard lật mặt, tập viết tay Skia và bài Quiz chữ cái.
   - **Chi tiết Bài học ([lessons/[slug].tsx](../mobile/app/lessons/[slug].tsx)):** Từ vựng (kèm ảnh minh họa ngữ cảnh), Ngữ pháp (công thức + ghép nhanh + ví dụ), Flashcard từ vựng & Flashcard ngữ pháp, Hội thoại bong bóng chat có audio tốc độ, Bài đọc, Bài kiểm tra cuối bài kèm **Huy hiệu & Linh vật chúc mừng + âm thanh pháo hoa**.
   - **125 Tập Video Song ngữ 3D tự tạo ([video.tsx](../mobile/app/video.tsx) & [HaruBilingualVideoPlayer.tsx](../mobile/src/components/study/HaruBilingualVideoPlayer.tsx)):** **25 tập mỗi cấp N5 → N1** (tổng 125 tập), hoạt động tự chủ hoàn toàn không dùng YouTube WebView; có khung sân khấu 3D chuyển động Ken Burns, 2 nhân vật phát sáng theo người nói, phụ đề `Song ngữ / Chỉ Nhật / Ẩn`, thanh tua theo câu thoại, lặp câu và tốc độ `0.75x | 1x | 1.25x`.
   - **Gia sư AI & Luyện nói Voice Tutor ([ai-tutor.tsx](../mobile/app/ai-tutor.tsx)):** Thu âm micro qua `expo-audio`, chấm & sửa câu theo trình độ JLPT, bộ lọc an toàn & nút Báo cáo phản hồi AI.
   - **Đọc hiểu & Luyện dịch ([reading/index.tsx](../mobile/app/reading/index.tsx), [reading/[slug].tsx](../mobile/app/reading/[slug].tsx), [reading/translate/[slug].tsx](../mobile/app/reading/translate/[slug].tsx)):** Bật/tắt Furigana, nghe audio, câu hỏi đọc hiểu & chấm dịch AI.
   - **Chia thể 14 dạng Offline ([conjugation.tsx](../mobile/app/conjugation.tsx)):** Tự chia động từ/tính từ Nhật chuẩn N5 → N1 kèm bảng động từ Minna.
   - **Sổ tay Chữ cái & Bộ đếm ([handbook.tsx](../mobile/app/handbook.tsx)):** Bảng Hiragana/Katakana, giờ/phút/thứ/ngày/tháng, thời lượng và 17+ loại từ đếm vật/người/động vật/nhà cửa.
   - **3 Mini-game Nhật ngữ ([games.tsx](../mobile/app/games.tsx)):** Lồng đèn Kana/Kanji, Tháp Ngữ pháp & Từ vựng, Đấu trường Cổng trợ từ phân cấp N5 → N1.
   - **Từ điển Vạn năng toàn cục ([GlobalDictionaryOverlay.tsx](../mobile/src/components/study/GlobalDictionaryOverlay.tsx)):** Nút nổi mở tra cứu nhanh ở mọi màn hình + lưu lịch sử tra từ.
   - **Đánh giá & Thi đua:** Test đầu vào 4 kỹ năng ([placement-test.tsx](../mobile/app/placement-test.tsx)), Thi thử thích ứng JLPT ([quiz/adaptive/[level].tsx](../mobile/app/quiz/adaptive/[level].tsx)), Bảng xếp hạng XP/Chuỗi ngày kèm Chặn/Báo cáo ([ranking.tsx](../mobile/app/ranking.tsx)).
   - **Thanh toán Store IAP & Pháp lý:** Màn hình nâng cấp Pro ([pricing.tsx](../mobile/app/pricing.tsx) chuẩn Store, không chứa QR ngân hàng) & Pháp lý ([legal.tsx](../mobile/app/legal.tsx) hỗ trợ rút lại đồng ý và xóa tài khoản theo Luật 91/2025/QH15).

### 1.2 Backend API & Cơ sở dữ liệu (`backend/` — NestJS + Prisma PostgreSQL)

- **17 Module nghiệp vụ (`/api/*`):** `admin`, `ai`, `audio`, `auth`, `billing`, `grammar`, `kanji`, `legal`, `lessons`, `progress`, `reading`, `search`, `srs`, `tests`, `uploads`, `users`, `vocabulary`.
- **19 Model dữ liệu Prisma PostgreSQL ([schema.prisma](../backend/prisma/schema.prisma)):** `User`, `SubscriptionOrder`, `Course`, `Lesson`, `Vocabulary`, `Kanji`, `Grammar`, `GrammarExercise`, `Test`, `Question`, `TestAttempt`, `UserProgress`, `SrsCard`, `Comment`, `ReadingPassage`, `ReadingQuestion`, `TranslationSet`, `TranslationItem`, `UserPracticeAttempt`.
- **Tích hợp hạ tầng & tuân thủ Store:** Redis L2 + RAM L1 Fallback + Redis Pub/Sub đồng bộ đa node, Edge TTS 3 tầng cache/fallback, Webhooks IAP/SePay xác thực bí mật + chặn Sandbox ở production, và cổng HTML công khai `/api/legal/privacy-policy`, `/api/legal/terms`, `/api/legal/account-deletion`.

---

## 2. App có thể chịu được bao nhiêu Client cùng một lúc?

> **Kết quả đo tải `k6` thực tế (có Redis 7 + PostgreSQL thật trên Docker):** Đã chạy trực tiếp kịch bản [load-test.k6.js](../scripts/load-test.k6.js) qua `grafana/k6` (cấu hình 1 máy nguồn với `THROTTLE_SHORT_LIMIT=1000`, `THROTTLE_MEDIUM_LIMIT=25000` để đo thông lượng thật của NestJS + Redis + PostgreSQL):
> - **Tổng request:** `7.836 / 7.836` thành công (**`100.00%`**) · Tỷ lệ lỗi `http_req_failed`: **`0.00%`** (ngưỡng `< 1%`)
> - **Lưu lượng trung bình 30s (`10 -> 30 -> 50 VU`, `sleep 0.2s`):** **`256.23 req/giây`** (`84 MB`, `2.8 MB/s`)
> - **Độ trễ phản hồi:** `avg = 33.69 ms` · `med = 23.38 ms` · `p(90) = 74.13 ms` · **`p(95) = 93.86 ms`** (đạt xa ngưỡng `< 300 ms`) · `max = 321.28 ms`

### 2.1 Thông số giới hạn, Reverse Proxy & Bộ đệm đọc trực tiếp từ mã nguồn

| Tầng hệ thống | Cấu hình thực tế trong code | Ghi chú vận hành & khả năng mở rộng | File nguồn |
|---|---|---|---|
| **HTTP Socket & Reverse Proxy** | `maxConnections = 4096`, `backlog = 2048`, `keepAliveTimeout = 65s`, `app.set('trust proxy', resolveTrustProxy())` (`TRUST_PROXY_HOPS`), `TRUST_CLOUDFLARE_PROXY` | Hỗ trợ tới 4.096 kết nối TCP mở/process; chỉ tin `cf-connecting-ip` hợp lệ (`isValidIpLiteral`) khi bật cờ Cloudflare để chống giả mạo `X-Forwarded-For` | [main.ts](../backend/src/main.ts), [security.util.ts](../backend/src/common/security/security.util.ts) |
| **NestJS HaruThrottlerGuard** | `short`: **120 req/giây** · `medium`: **3.000 req/phút** *(env `THROTTLE_SHORT_LIMIT` / `THROTTLE_MEDIUM_LIMIT`; test env đặt `2000` / `10000`)* | Tracking theo **`u:<userId>`** bằng cách **verify trực tiếp chữ ký Bearer JWT + kiểm tra thu hồi token** ngay ở bước `APP_GUARD` (trước khi `@UseGuards(JwtAuthGuard)` chạy); JWT giả/hết hạn/khách tự động rơi về `ip:<clientIp>` | [haru-throttler.guard.ts](../backend/src/common/security/haru-throttler.guard.ts), [app.module.ts](../backend/src/app.module.ts) |
| **Route Rate Limit Middleware** | Login `20/phút`, Register `15/phút`, AI `45/phút`, Voice `25/phút`, Audio `80/phút`, Search `90/phút`, Curriculum đọc `300/phút`, General `/api/` `3.000/phút` | Khi tăng `THROTTLE_MEDIUM_LIMIT > 3000` (hoặc đặt `THROTTLE_READ_LIMIT`), các route đọc giáo trình/tìm kiếm tự mở rộng tương ứng để chạy `k6`/NAT lớp học trong khi route Auth/AI/Billing/Admin vẫn giữ nguyên ngưỡng chặt | [security.middleware.ts](../backend/src/common/security/security.middleware.ts), [.env.example](../backend/.env.example) |
| **Cache L1 + L2 & Đồng bộ đa Replica** | L1 RAM `2.000` entries (+ `AUDIO_CACHE_MAX_ENTRIES = 800`), L2 Redis `512MB (allkeys-lru)`, Redis Pub/Sub `haru:cache:invalidate` | Bỏ qua L1 RAM cho khóa `auth:*` khi Redis kết nối và phát tin xóa cache qua Redis Pub/Sub giữa các node để tránh lệch dữ liệu khi chạy nhiều replica | [cache.service.ts](../backend/src/common/cache/cache.service.ts), [redis.service.ts](../backend/src/common/redis/redis.service.ts) |
| **Lưu trữ Avatar, Upload & TTS Audio** | Avatar (`User.avatarUrl`) lưu PostgreSQL với **trần `100.000` ký tự Base64 (~75 KB ảnh decoded)**; `UPLOAD_DIR` chỉ dành cho `@Roles(Role.ADMIN)`; TTS có chuỗi fallback **3 tầng** | Không phình bảng `User` hoặc payload Bảng xếp hạng bởi ảnh MB; Admin upload cần mount volume bền vững hoặc đẩy R2/S3 khi scale đa replica; Audio có L1 + Redis 7 ngày + fallback `Edge Neural -> Gemini TTS -> Google Translate TTS` | [users.controller.ts](../backend/src/modules/users/users.controller.ts), [profile.tsx](../mobile/app/(tabs)/profile.tsx), [uploads.controller.ts](../backend/src/modules/uploads/uploads.controller.ts), [audio.service.ts](../backend/src/modules/audio/audio.service.ts) |
| **Quota AI & Voice (Free, Pro & Toàn cục)** | Free: `30 AI / 5 Voice` · Pro fair-use: **`300 AI / 60 Voice`** · Toàn cục: **`5.000 AI / 1.500 Voice`** mỗi ngày (`UTC+7`) | Ngăn 1 tài khoản Pro bị lộ token/spam đốt sạch ngân sách AI toàn hệ thống (Denial of Wallet) | [ai-quota.service.ts](../backend/src/modules/ai/ai-quota.service.ts), [.env.example](../backend/.env.example) |

### 2.2 Đánh giá sức chịu tải theo 3 nhóm tính năng (1 instance Backend + Redis)

1. **Nhóm tính năng chạy cục bộ trong App Mobile:**
   - Gồm: **125 tập Video Song ngữ 3D** (đọc từ data nội bộ + TTS thiết bị), **Chia thể 14 dạng Offline**, **Sổ tay Chữ & Đếm**, **3 Mini-game**, **Bài 00**, **Tập viết Kanji Skia**.
   - **Khả năng chịu tải:** Không tạo tải API liên tục lên server → hỗ trợ đồng thời ở quy mô lớn mà không phụ thuộc CPU Backend.
2. **Nhóm đọc giáo trình & luyện tập có Cache (Khóa học, Từ vựng, Kanji, Ngữ pháp, Đọc hiểu, SRS):**
   - Kịch bản `k6` đã đo thực tế đạt **`256.23 req/giây` với `0%` lỗi và `p(95) = 93.86 ms` ở mức 50 VU đồng thời liên tục** (`sleep 0.2s`), cho thấy 1 instance NestJS + Redis đáp ứng dư dả khoảng **50–250 client tương tác liên tục cùng giây** (tương đương **hàng trăm tới ~1.000+ người dùng hoạt động rải rác** với hành vi đọc bình thường trên mobile).
   - Nhờ `HaruThrottlerGuard` xác thực JWT và phân tách theo `u:<userId>`, học viên đăng nhập chung 1 Wi-Fi NAT không bị khóa chéo `429` oan lẫn nhau ở tầng Throttler.
3. **Nhóm AI Chat & Voice Tutor:**
   - Phụ thuộc trực tiếp vào API AI bên thứ 3 và trần ngân sách ngày (`5.000` lượt chat AI + `1.500` lượt Voice/ngày, mỗi tài khoản Pro tối đa `300 AI / 60 Voice/ngày`). Trong cấu hình mặc định, hệ thống phục vụ an toàn khoảng **150–300 người dùng dùng AI tích cực/ngày** mà không vỡ chi phí API.

---

## 3. Dự án đã test & tích hợp bảo mật những gì?

### 3.1 Các bài kiểm tra ĐÃ CHẠY & PASS thực tế trên mã nguồn hiện tại

1. **Active OWASP API, BOLA/IDOR, JWT Revocation & Garak Probe (`npm run security:probe`) — Đã chạy thực tế: `12/12 PASS` ([security-probe.mjs](../scripts/security-probe.mjs))**
   - **#1 Security Headers (Helmet + Middleware):** Xác nhận có `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, và đã xóa `X-Powered-By`.
   - **#2 CORS Origin Guard:** Từ chối origin lạ (`Access-Control-Allow-Origin` vắng mặt).
   - **#3 JWT Mandatory Guard & Guest Quota:** Cả **10 endpoint nhạy cảm** đều trả `401` khi thiếu token; quota AI khách giới hạn ở ngưỡng Free (`<= 30`).
   - **#4 Forged JWT Defense:** Token JWT giả mạo chữ ký (kể cả khi sửa payload thành `ADMIN`) bị từ chối `401`.
   - **#5 Webhook Signature Defense:** Cả **3 webhook thanh toán** (`/billing/webhooks/sepay`, `/billing/webhook/bank`, `/billing/webhooks/revenuecat`) từ chối `POST` thiếu secret.
   - **#6 Server-side Paywall:** Bài Pro (`n5-bai-04`) bị khóa `locked=true`, `grammar=[]`, preview vocab `<= 2` với khách chưa mở Pro.
   - **#7 Injection & Error Sanitization:** 4 probe SQLi, XSS, Path Traversal, `pg_sleep` đều trả `< 500`, không sập server và không lộ stack trace.
   - **#8 Guest TTS Abuse Cap:** Chặn `401` khi khách gửi `>100` ký tự hoặc gọi giọng `lang=vi`.
   - **#9 Google Play Legal Web Portals:** `/api/legal/privacy-policy` và `/api/legal/account-deletion` hoạt động chuẩn kèm header Helmet.
   - **#10 AI Garak Prompt Injection Defense:** Chặn payload ép lộ system prompt & biến môi trường (`process.env`).
   - **#11 BOLA / IDOR Cross-User Isolation, Admin RBAC & Avatar Cap:** Xác minh User A dùng JWT hợp lệ truy cập đơn thanh toán của User B bị chặn **`403`**, truy cập phiên thi thích ứng (`POST /tests/adaptive/answer`) của User B bị chặn **`404`**, tài khoản học viên gọi route quản trị (`/admin/lessons`) bị chặn **`403`**, và upload avatar Base64 `>100.000` ký tự bị chặn **`400`** (tài khoản test tạm được dọn dẹp tự động).
   - **#12 Immediate JWT Revocation + PostgreSQL Source of Truth:** Xác minh sau khi đổi mật khẩu (`PATCH /users/me/password`) và xóa tài khoản (`DELETE /users/me`), **JWT cũ lập tức bị từ chối `401`**. Bên cạnh lớp cache nhanh Redis `auth:revoked_after:<userId>` + Pub/Sub `haru:auth:revoke`, hệ thống tăng trực tiếp cột **`User.tokenVersion`** trong PostgreSQL ([schema.prisma](../backend/prisma/schema.prisma)) và kiểm tra khớp `tv` tại [JwtStrategy.validate()](../backend/src/modules/auth/jwt.strategy.ts) & [AuthService.refreshSession()](../backend/src/modules/auth/auth.service.ts) nên token cũ **không bao giờ sống lại ngay cả khi Redis bị restart hoặc `allkeys-lru` xóa key**.

2. **Kiểm chứng thực tế HaruThrottlerGuard trên server build (`PORT=3099`, `THROTTLE_SHORT_LIMIT=2`):**
   - Bắn liên tiếp từ cùng IP `127.0.0.1`: User 1 nhận `200`, `200`, **`429`**; ngay sau đó User 2 trên **cùng IP `127.0.0.1`** vẫn nhận **`200`**, xác nhận tracker `u:<userId>` hoạt động thật ở tầng `APP_GUARD`.

3. **Google Play & OWASP MASVS Pre-Flight (`npm run playstore:check`) — Đã chạy thực tế: `8/8 PASS` ([playstore-preflight.mjs](../scripts/playstore-preflight.mjs))**
   - Xác minh `com.harujapanese.app` (`versionCode=1`), `allowBackup=false`, minimal permissions & blocked transitive perms, `expo-build-properties` (R8 minify + shrinkResources + `usesCleartextTraffic=false` + 16KB packaging), `eas.json` (`app-bundle` + `track=internal`), xóa tài khoản in-app + web + PDPL `91/2025/QH15`, IAP Store-compliant + AI Safety/UGC Report & Block, và pipeline bảo mật.

4. **Kiểm tra Tĩnh, Unit Test & Đa Node Redis Pub/Sub — Đã chạy thực tế:**
   - **Backend TypeScript (`npx tsc --noEmit`):** `0 errors`.
   - **Backend ESLint + `eslint-plugin-security` (`npm run lint`):** **`0 errors, 0 warnings`** (đã xử lý sạch toàn bộ **28 warning** `detect-unsafe-regex` & `detect-non-literal-fs-filename` tại [reading.utils.ts](../backend/src/modules/reading/reading.utils.ts), [uploads.controller.ts](../backend/src/modules/uploads/uploads.controller.ts), [content-safety.util.ts](../backend/src/common/security/content-safety.util.ts), [ai.service.ts](../backend/src/modules/ai/ai.service.ts)).
   - **Backend Jest (`30/30 suites · 163/163 tests PASS`):** Bao gồm [haru-throttler.guard.spec.ts](../backend/src/common/security/haru-throttler.guard.spec.ts), [jwt.strategy.spec.ts](../backend/src/modules/auth/jwt.strategy.spec.ts), [token-revocation.service.spec.ts](../backend/src/common/security/token-revocation.service.spec.ts), [security.middleware.spec.ts](../backend/src/common/security/security.middleware.spec.ts), và [billing.service.spec.ts](../backend/src/modules/billing/billing.service.spec.ts).
   - **Kiểm chứng đa node & Redis eviction thật trên Docker (`haru-redis-test`):** Chạy song song 2 Backend (`3001`, `3002`) nối chung Redis 7 → đổi mật khẩu ở node `3001` chặn ngay token cũ `401` trên node `3002` qua Redis Pub/Sub; chạy `FLUSHALL` xóa sạch Redis + mở node mới vẫn chặn **`401`** nhờ `User.tokenVersion` trong PostgreSQL.
   - **Nuclei DAST thực tế (`projectdiscovery/nuclei v3.11.1`):** Quét [haru-api-security.yaml](../scripts/nuclei/haru-api-security.yaml) vào API đang chạy với Redis → **`No results found` (0 lỗ hổng, exit 0)**.
   - **GitHub Actions CI/CD ([ci-security.yml](../.github/workflows/ci-security.yml)):** `Gitleaks`, `Semgrep` (`.semgrep.yml` + `p/typescript`, `p/nodejs`, `p/react`, `p/security-audit`), `Trivy`, `Backend`, `Mobile`, và `Google Play Preflight` đều **PASS xanh** sau khi sửa language schema Semgrep.
   - **Mobile Jest (`11/11 suites · 51/51 tests PASS`):** Bao gồm [compliance.test.tsx](../mobile/__tests__/compliance.test.tsx) xác minh đồng ý Luật `91/2025/QH15`, Pricing IAP sạch, lọc nội dung độc hại, và `enforceTlsInProduction()`.

### 3.2 Hạng mục còn lại chỉ chạy được khi có build `.apk`/`.aab` và thiết bị/môi trường thật

- **MobSF (`MobSF/Mobile-Security-Framework-MobSF`) & Google Play Internal Track:** Cần build xong `.apk` / `.aab` từ `npx eas build --platform android` (đặt `EXPO_PUBLIC_API_URL=https://...`) để quét nhị phân thực tế và thử nghiệm IAP/thoát phiên trên máy thật.
- **Nuclei nhắm thẳng domain Staging + Maestro E2E (`mobile/.maestro/*.yaml`):** Đặt `STAGING_BASE_URL` + `ENABLE_LIVE_DAST=true` trên GitHub sau khi dựng VPS để quét qua tầng Nginx/Cloudflare thật.

---

## 4. Lưu ý quan trọng khi triển khai VPS & Production

1. **Chặn gọi thẳng IP VPS khi bật `TRUST_CLOUDFLARE_PROXY=true`:** Với mô hình VPS + Cloudflare Tunnel (`cloudflared` trỏ thẳng `127.0.0.1:3001`), không cần mở cổng `80/443/3001` ra Internet và đặt `TRUST_PROXY_HOPS=1`, `TRUST_CLOUDFLARE_PROXY=true`. Nếu dùng Cloudflare Proxy + Nginx, bắt buộc dùng Firewall chỉ mở port cho dải IP Cloudflare (`TRUST_PROXY_HOPS=2`).
2. **Đặt `EXPO_PUBLIC_API_URL` trước khi build EAS:** Khi build `.apk` / `.aab`, đặt `EXPO_PUBLIC_API_URL=https://<domain-api-cua-ban>/api` để app không fallback về `localhost`.
3. **Migration trên VPS Docker:** Chạy `docker compose -f docker-compose.prod.yml run --rm backend npx prisma migrate deploy` trước khi mở traffic.
4. **Nâng cấp lưu trữ ảnh & DB khi scale đa replica:** Ảnh avatar hiện bị giới hạn `<= 100.000` ký tự Base64 (~75 KB) để bảo vệ bảng `User`; khi lượng người dùng lớn, cân nhắc tách avatar upload sang Cloudflare R2/S3 và gắn `?connection_limit=` vào `DATABASE_URL`.
