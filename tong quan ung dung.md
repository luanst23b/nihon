# Tổng Quan Ứng Dụng — Haru Japanese (Nihon)

> Tài liệu tổng hợp toàn bộ kiến trúc, dữ liệu học tập, tính năng Frontend, hệ thống API Backend và các luồng hoạt động thực tế của **Haru Japanese** (`E:\web2244\nihon`) — cập nhật theo trạng thái mã nguồn và cơ sở dữ liệu hiện tại.

---

## 1. Tổng quan kiến trúc, Công nghệ & Hạ tầng

Hệ thống **Haru Japanese** được thiết kế theo kiến trúc **Full-stack tách biệt (Decoupled Monorepo)** gồm 2 ứng dụng chính giao tiếp qua REST/SSE (`/api/*`) và hạ tầng dữ liệu dùng **PostgreSQL + Redis** (hỗ trợ cả chạy native trên Windows dev, VPS Docker + Nginx, lẫn Cloud Vercel + Render + Neon + Redis Cloud):

```mermaid
flowchart LR
    User["Trình duyệt / Mobile / PWA (React 19 + Next.js 16)"] -->|"/api/* hoặc NEXT_PUBLIC_DIRECT_API_URL (/api/ai, /api/audio, /api/ping)"| Proxy["Next.js Rewrites / Nginx Reverse Proxy"]
    Proxy -->|"/api/auth/session, callback, csrf..."| NextAuth["Next.js App Router (NextAuth)"]
    Proxy -->|"/api/auth/login|register|me|oauth & /api/*"| NestJS["NestJS API (:3001)"]
    NextAuth -->|"Credentials / Google OAuth Bridge (INTERNAL_API_URL)"| NestJS
    NestJS -->|"Prisma ORM"| PostgreSQL["PostgreSQL (+ pg_trgm GIN indexes)"]
    NestJS -->|"ioredis (tự fallback RAM nếu offline)"| Redis["Redis (Cache L2, Rate Limit, AI Quota)"]
    NestJS -->|"Fallback Chain & TTS"| AIProviders["Gemini / OpenAI / Groq / Ollama / Pollinations / Edge TTS"]
```

### 1.1 Công nghệ & Thư viện chính

| Tầng hệ thống | Công nghệ / Thư viện (phiên bản trong `package.json`) | Vai trò chính |
|---|---|---|
| **Frontend Framework** | `next` (`16.5.0`), `react` (`19.3.1`), `react-dom` (`19.3.1`), `typescript` (`^5`) | App Router, SSR/CSR, proxy `rewrites()`, security headers, chế độ `standalone` cho Docker |
| **UI & Animation** | `tailwindcss` (`4.3.3` + `@tailwindcss/turbopack`), `framer-motion` (`^14.14.0`), `lucide-react` (`^1.87.0`), `recharts` (`^3.11.3`), `clsx`, `tailwind-merge`, `class-variance-authority` | Giao diện Washi & Matcha (`DESIGN.md`), thẻ 3D / khối Kanji 3D, biểu đồ tiến độ học 7 ngày, tối ưu cảm ứng mobile `< 640px` |
| **State & Data Fetching** | `@tanstack/react-query` (`^5.108.4`), `zustand` (`^5.1.0`), `axios` (`^1.22.0`) | Cache client (`staleTime` 5 phút), hàng đợi SRS offline PWA, HTTP client chuẩn hóa `ApiError` & SSE stream |
| **Form, Validation & Nhật ngữ** | `react-hook-form` (`^7.92.0`), `@hookform/resolvers` (`^7.0.10`), `zod` (`^4.6.7`), `wanakana` (`^5.3.1`) | Validate form đăng nhập/đăng ký, chuyển đổi Romaji -> Hiragana/Katakana thời gian thực |
| **Auth phía Frontend** | `next-auth` (`^4.24.15`) | Phiên đăng nhập cookie JWT, Credentials + Google OAuth provider, bảo vệ route bằng middleware |
| **Backend Framework** | `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express` (`^11.0.1`), `@nestjs/config` (`^12.1.1`) | REST/SSE API có prefix toàn cục `/api`, module hóa 16 nhóm chức năng, phục vụ tĩnh `/uploads` |
| **ORM & Database** | `@prisma/client` & `prisma` (`^6.19.3`), PostgreSQL, `pg_trgm.sql` | 14 model dữ liệu, 7 enum, 4 chỉ mục GIN trigram tăng tốc tìm kiếm `ILIKE` |
| **Auth & Bảo mật Backend** | `@nestjs/jwt` (`^12.0.5`), `@nestjs/passport` (`^12.0.2`), `passport`, `passport-jwt`, `bcryptjs` (`^3.0.3`), `zod` (`^4.6.7`) | Cấp & xác thực Bearer JWT (`7d`), hash mật khẩu bcrypt (10 rounds), `ZodValidationPipe`, `RolesGuard` |
| **Cache, Rate Limit & AI/Audio** | `ioredis` (`^6.1.1`), `msedge-tts` (`^2.1.1`), `wanakana` (`^5.3.1`) | Cache L1/L2 (Redis + RAM fallback), đếm rate limit & AI quota `UTC+7`, tổng hợp giọng nói TTS |

### 1.2 Giao tiếp Frontend ↔ Backend, Lazy Loading & Cold-Start Cloud

1. **Client-side (`frontend/src/lib/api-client.ts` & `japanese.ts`):**
   - Mặc định gọi tương đối tới `/api/*` (`getApiBaseUrl()`). Trong dev/Vercel, `frontend/next.config.ts` dùng `rewrites()` chuyển tiếp sang `INTERNAL_API_URL` hoặc `NEXT_PUBLIC_API_URL` (mặc định `http://127.0.0.1:3001`).
   - **Tối ưu Cloud (`NEXT_PUBLIC_DIRECT_API_URL`):** `getApiBaseUrlForPath()` tự động định tuyến riêng `/api/ai/*` (bao gồm `chat/stream` SSE và `quota`), `/api/audio/*` và `/api/ping` gọi **thẳng** tới domain Backend (ví dụ Render) kèm JWT Bearer token, tránh giới hạn timeout 10–25s hoặc buffer SSE qua proxy rewrite trên Vercel Hobby.
2. **Đánh thức server & Lazy Loading:**
   - `Providers` (`frontend/src/components/providers.tsx`) gọi ngầm `GET /api/ping` tối đa 1 lần mỗi 10 phút trong phiên (`sessionStorage`) để đánh thức Render sớm mà không đánh thức Neon PostgreSQL.
   - Component `ColdStartNotice` hiển thị thông báo chờ thân thiện nếu tải dữ liệu lần đầu mất > 3,5 giây ở `/courses`, `/vocabulary`, `/grammar`, `/jlpt/[level]`.
   - Tải bất đồng bộ `next/dynamic` (`ssr: false`) cho các khối nặng phía client: `HaruAiChatbox`, `VoiceRoleplayPanel`, `KanjiWritingStudio`, `KanjiCube3D` và `WeeklyActivityChart` (Recharts).
3. **Production Docker + Nginx (`docker-compose.prod.yml`, `nginx/default.conf`):**
   - Nginx cổng 80/443 đẩy thẳng 4 route Auth NestJS (`/api/auth/login|register|me|oauth`) cùng toàn bộ `/api/*`, `/uploads/` sang `backend:3001` (nới `proxy_read_timeout 120s` cho `/api/ai/` và `/api/audio/`); các route NextAuth (`/api/auth/session`, `/callback/*`,...) và SSR sang `frontend:3000`.
4. **Chuẩn hóa Request / Response (`backend/src/main.ts`):**
   - Bật `app.set('trust proxy', 1)`, `CORS` hỗ trợ nhiều origin cách nhau dấu phẩy qua `FRONTEND_URL`, tách nén Gzip khỏi Node khi `NODE_ENV === 'production'` (trừ khi bật `ENABLE_APP_GZIP=true`), `ResponseInterceptor` bọc JSON `{ data, meta? }` (ngoại trừ stream SSE `/ai/chat/stream` và nhị phân `/audio/tts`), và `GlobalExceptionFilter` chuẩn hóa lỗi `{ statusCode, message, code }`.

### 1.3 Cơ chế xác thực (NextAuth + JWT) & Phân quyền

- **2 lớp token:**
  - **NextAuth Session Cookie:** Chứa JWT của NextAuth (`session: { strategy: "jwt" }`, đọc `NEXTAUTH_SECRET` / `AUTH_SECRET`). `frontend/src/middleware.ts` bảo vệ `/dashboard/*`, `/progress/*`, `/settings/*`, `/admin/*` (chỉ `role === "ADMIN"` vào được `/admin/*`).
  - **Backend Access Token (Bearer JWT):** Cấp qua Credentials (`POST /api/auth/login`) hoặc Google OAuth (`POST /api/auth/oauth` với header `x-oauth-bridge-secret` so sánh `timingSafeCompare`). Frontend đính kèm header `Authorization: Bearer <accessToken>`.
- **Hạ bậc Pro tự động (`jwt.strategy.ts`):** `JwtStrategy.validate()` đọc cache `auth:user:${userId}` (TTL 15s) rồi fallback DB; nếu `plan === 'PRO'` nhưng `proExpiresAtMs < Date.now()`, request tự bị hạ về `FREE` (`PRO_LIFETIME` có `proExpiresAt = null` nên không hết hạn).
- **Công tắc phân quyền Pro (`ENABLE_PRO_BILLING` trong `common/utils/access.ts`):**
  - Khi `ENABLE_PRO_BILLING !== 'true'`, toàn bộ khóa học, từ vựng (bao gồm kho mở rộng N3–N1), ngữ pháp, đề thi, Voice Roleplay và AI Sinh bài nghe được mở trải nghiệm (riêng hạn mức lượt AI/ngày vẫn áp dụng theo cấp Free/Pro).
  - Khi `ENABLE_PRO_BILLING=true`, chỉ `ADMIN` hoặc `PRO` còn hạn (`hasProAccess`) mới xem đầy đủ bài Pro (`order > 3`), kho từ vựng/ngữ pháp mở rộng `N3–N1`, đề thi Pro, Voice Roleplay và AI Sinh bài nghe.

### 1.4 Database (Prisma + PostgreSQL) & Hệ thống Cache (Redis + RAM Fallback)

- **PostgreSQL & Prisma (`backend/prisma/schema.prisma`):**
  - 14 bảng: `User`, `SubscriptionOrder`, `Course`, `Lesson`, `Vocabulary`, `Kanji`, `Grammar`, `GrammarExercise`, `Test`, `Question`, `TestAttempt`, `UserProgress`, `SrsCard`, `Comment`.
  - `pg_trgm.sql` tạo 4 chỉ mục GIN trigram cho `Vocabulary(word, reading, meaningVi)` và `Grammar(pattern)` tăng tốc tìm kiếm `ILIKE`.
- **Redis & Tự lùi RAM (`RedisService` + `CacheService`):**
  - `RedisService` (`ioredis`) kết nối lười (`lazyConnect: true`, `maxRetriesPerRequest: 1`, `enableOfflineQueue: false`, tối đa 2 retry, timeout `1300ms`). Nếu Redis chưa chạy, tự chuyển về `fallback_memory` (kiểm tra tại `GET /api/health`).
  - `CacheService` 2 tầng (L1 `Map` tối đa 2.000 key + L2 Redis `cache:*`): học liệu tĩnh (`courses:*`, `lesson:v2:*`, `vocab:*`, `grammar:*`, `kanji:*`, `tests:*`, `test:*`) cache 30–60 phút và tự xóa đồng bộ khi Admin cập nhật.
  - Phân trang danh sách (`vocabulary`, `grammar`, `kanji`, `srs/due`) chặn trần **`limit <= 100`**.
  - `GET /api/progress/daily-plan` cache theo `progress:summary:${userId}:plan:${dateKey}` (`UTC+7`, TTL 3 phút) và tự xóa khi hoàn thành bài học, chấm FSRS hoặc nộp bài thi.
  - `AudioService` giới hạn cache RAM qua `AUDIO_CACHE_MAX_ENTRIES` (`40` ở production, `800` ở dev) kèm HTTP header `Cache-Control: public, max-age=2592000, immutable`. `GET /api/ping` không chạm Prisma hay Redis.

### 1.5 Quy mô dữ liệu & Học liệu hiện có trong hệ thống

Dữ liệu đã được nạp sạch, idempotent vào PostgreSQL (`backend/prisma/seed*.ts` + bộ media chuẩn hóa):

| Kho nội dung | Tổng số lượng thực tế | Chi tiết phân bổ & Điểm nổi bật |
|---|---|---|
| **Khóa học & Bài học** | **5 khóa · 80 bài học** | N5 (Bài 01–25), N4 (Bài 26–50), N3 (Bài 51–60), N2 (Bài 61–70), N1 (Bài 71–80). **Bài 01–10 học thuần Hiragana & Katakana** (không xen Kanji vào từ vựng, hội thoại, bài đọc; từ Bài 11 mở dần Kanji). **Bài 01–50 bám sát trình tự ngữ pháp Minna no Nihongo**, hội thoại và đoạn văn luyện nghe viết tự nhiên theo ngữ cảnh thực tế. |
| **Kho Từ vựng** | **7.460 từ vựng** | Gồm **2.460 từ** gắn 80 bài học + **5.000 từ kho mở rộng JLPT** (`lessonId: null`). Phân bổ: N5 (`1.372`), N4 (`1.165`), N3 (`1.638`), N2 (`1.741`), N1 (`1.544`). |
| **Kho Ngữ pháp & Bài tập** | **755 mẫu · 2.305 bài tập** | Gồm **400 mẫu** gắn 80 bài học + **355 mẫu kho mở rộng JLPT** (`lessonId: null`). Phân bổ: N5 (`153`), N4 (`187`), N3 (`145`), N2 (`135`), N1 (`135`). |
| **Kho Kanji & Bộ thủ** | **2.161 Kanji · 58 bộ thủ** | Phân bổ: N5 (`80`), N4 (`169`), N3 (`391`), N2 (`398`), N1 (`1.123`). **2.161 / 2.161 chữ (100%)** có sẵn dữ liệu nét vẽ `strokesSvg` từ KanjiVG để vẽ nét 2D và xoay khối 3D. |
| **Đề thi & Câu hỏi JLPT** | **95 đề thi · 1.897 câu hỏi** | Bao gồm các bộ đề kiểm tra từng bài (`LESSON_TEST`), các đề JLPT tổng hợp (`MOCK_JLPT` gồm cả bộ đề N4 & N3 mới với `promptFurigana` và giải thích tiếng Việt) và đề chuyên sâu Từ vựng/Ngữ pháp. Phân bổ: N5 (`28`), N4 (`31`), N3 (`14`), N2 (`11`), N1 (`11`). |
| **Kịch bản Roleplay Voice AI** | **83 kịch bản** | Phân bổ: N5 (`22`), N4 (`30`), N3 (`18`), N2 (`9`), N1 (`4`), kèm chế độ Trò chuyện tự do (`free`) cùng Haru Sensei. Đặc biệt nhóm N5–N4 ưu tiên câu ngắn, ít Kanji phức tạp, gần đời sống/baito tại Nhật. |

### 1.6 Tối ưu giao diện trên Điện thoại (Mobile Optimization)

- Tắt `background-attachment: fixed` trên màn hình `< 1024px` (`globals.css`) để cuộn mượt ở 60fps trên Safari/Chrome mobile; áp dụng `touch-action: manipulation` chống trễ tap.
- Chuẩn hóa cỡ chữ nhập liệu tối thiểu `16px` (`text-base sm:text-sm`) trên tất cả `<Input>` và `<input>`/`<textarea>` tìm kiếm, chat AI, đăng nhập/đăng ký để ngăn lỗi trình duyệt iOS tự zoom màn hình.
- Tối ưu khoảng an toàn `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)` cho thanh bottom navigation, nút nổi Haru AI và khung chat toàn màn hình trên mobile; bổ sung nút vào nhanh `/flashcard` ngay trên header mobile.
- Thêm dải chọn nhanh Kanji cuộn ngang trên mobile (`KanjiWritingStudio`), thanh tab cuộn 1 hàng trên trang bài học, thanh **Chọn nhanh câu hỏi & Nộp bài** ghim cạnh dưới ở trang thi (`quiz/[testId]`), và cụm nút điều khiển flashcard thuận ngón cái.

---

## 2. Danh sách toàn bộ tính năng & Trang trên Frontend (`frontend/src/app`)

Toàn bộ ứng dụng được bọc bởi `Providers` -> `AppShell` (`frontend/src/components/app-shell.tsx`, gồm thanh điều hướng trái desktop, bottom dock 5 mục + ngăn kéo trên mobile, thanh tìm kiếm nhanh `Ctrl/Cmd+K`, đồng bộ SRS offline PWA, menu tài khoản và nút mở trợ lý `HaruAiChatbox`).

| STT | Route URL | Nhóm / Quyền truy cập | Thành phần chính (`src/app/...`) | Tính năng & Thao tác của người dùng |
|---|---|---|---|---|
| 1 | `/` | Công khai *(cá nhân hóa goal/lộ trình khi đăng nhập)* | `page.tsx`, `KanjiCube3D`, `DailyStudyPlanCard`, `SpeakButton`, `HaruSticker` | Trang chủ: đổi mục tiêu `N5–N1`, xoay khối Kanji 3D, xem lộ trình học **2 tiếng/ngày** (6 chặng), học "Từ vựng hôm nay" (TTS & lưu local), xem vòng mục tiêu ngày, chuỗi tuần `T2–CN`, XP/Xu Sakura/Huy hiệu và mở nhanh bài học tiếp theo. |
| 2 | `/login` | Công khai (Khách) | `(auth)/login/page.tsx`, `GoogleAuthButton` | Đăng nhập bằng **Google OAuth** (`Tiếp tục với Google`) hoặc Email + Mật khẩu qua NextAuth `CredentialsProvider`, bật/tắt ẩn hiện mật khẩu, chuyển sang `/register`. |
| 3 | `/register` | Công khai (Khách) | `(auth)/register/page.tsx`, `GoogleAuthButton` | Đăng ký nhanh qua **Google** hoặc form Email (`name`, `email`, `password` >= 8 ký tự có chữ & số, chọn mục tiêu `N5–N1`), xác nhận điều khoản bảo mật NĐ 13/2023 (`/terms#privacy`), tự đăng nhập chuyển sang `/dashboard`. |
| 4 | `/courses` | Công khai *(gắn nhãn Free / PRO)* | `(learn)/courses/page.tsx`, `KanaFlip3DTile`, `ColdStartNotice` | Danh mục **80 bài học** chia theo 14 chặng: lọc `ALL / N5–N1`, tìm nhanh bài học, đóng/mở chặng, học **Bài 00 Nhập môn** (bảng lật 3D Hiragana/Katakana + mẫu câu lớp học phát âm TTS), xem tiến độ hoàn thành từng bài. |
| 5 | `/lessons/[slug]` | Công khai *(bài `>3` khóa preview khi bật Billing & chưa Pro)* | `(learn)/lessons/[slug]/page.tsx`, `VocabFlashcards`, `VocabGames`, `GrammarDeepBreakdown`, `LessonAudioStudio`, `KanjiWritingStudio` *(lazy)* | Phòng học chi tiết từng bài với **4 tab**: (1) **Từ vựng** (bảng/thẻ lật 3D/minigame & nạp cả bài vào SRS); (2) **Ngữ pháp** (phân tích 4 tầng & studio nghe hội thoại/bài đọc tự nhiên); (3) **Bài tập** (làm/chấm từng câu hoặc toàn bài, hoàn thành bài & chuyển sang `/quiz/[testId]`); (4) **Kanji** (Bài 01–10 học thuần Kana; từ Bài 11 mở bảng tập viết SVG + khối 3D); cộng bình luận hỏi đáp cuối bài. |
| 6 | `/vocabulary` | Công khai *(bài `>3` và kho mở rộng `N3–N1` khóa khi bật Billing & chưa Pro)* | `(learn)/vocabulary/page.tsx`, `LessonDeck3DGrid`, `JapaneseInput`, `VocabFlashcards`, `VocabGames`, `PitchAccentBadge`, `ColdStartNotice` | Kho **7.460 từ vựng** với chế độ **80 bài học** và **Kho mở rộng JLPT (5.000 từ · `lessonOrder=STANDALONE`)**: lọc theo JLPT/bài học, tìm Romaji/Kana/Kanji/nghĩa Việt, xem dạng thẻ/bảng, ẩn/hiện nghĩa, phát âm lần lượt cả trang, học thẻ 3D, chơi minigame và **nạp 25 từ theo cấp độ vào FSRS**. |
| 7 | `/grammar` | Công khai *(mẫu Pro ẩn giải thích chi tiết nếu bật Billing & chưa Pro)* | `(learn)/grammar/page.tsx`, `LessonDeck3DGrid`, `GrammarDeepBreakdown`, `ColdStartNotice` | Kho **755 mẫu ngữ pháp** (gồm cả 80 bài học lẫn **Kho mở rộng JLPT `STANDALONE`**): lọc JLPT/bài học, chọn chip chủ điểm nhanh, xem phân tích 4 tầng + ví dụ nghe TTS, làm bài tập ngay dưới mỗi mẫu. |
| 8 | `/grammar/practice` | Công khai *(chèn `ProPaywallCard` cho phần bài tập Pro)* | `(learn)/grammar/practice/page.tsx`, `JapaneseInput`, `ProPaywallCard` | Luyện tập tổng hợp từ **2.305 bài tập ngữ pháp** dạng trắc nghiệm (`CHOICE`) và điền từ gõ Romaji->Kana (`FILL_BLANK`), chấm điểm kèm giải thích tiếng Việt. |
| 9 | `/kanji` | Công khai | `(learn)/kanji/page.tsx`, `KanjiWritingStudio` *(lazy)*, `KanjiCard`, `KanjiStroke`, `KanjiCube3D` *(lazy)* | Trung tâm **2.161 Kanji & 58 Bộ thủ**: 4 chế độ: (1) **Viết theo Bài** (`11–80`); (2) **Viết theo Bộ thủ** (58 bộ Kangxi); (3) **Kho tra cứu** (tìm chữ Hán N5–N1, xem modal nét SVG 2D `KanjiStroke` hoặc xoay khối `KanjiCube3D`); (4) **Kiểm tra nhanh** Hán-Việt/nghĩa. |
| 10 | `/search` | Công khai | `(learn)/search/page.tsx`, `JapaneseInput` | Tra cứu toàn năng (tự đổi Romaji -> Hiragana): tìm đồng thời Từ vựng (TTS), Kanji, Ngữ pháp và Bài học liên quan. |
| 11 | `/flashcard` | Công khai *(Nghe/Hội thoại bài 1–3)*; **Đăng nhập** *(SRS)*; **Pro/Billing** *(AI Nghe & bài `>3`)* | `(practice)/flashcard/page.tsx`, `AiListeningStudio`, `LessonAudioStudio`, `LessonDropdown3D` | Trung tâm Luyện nghe & Thẻ SRS gồm **5 chế độ**: `listen` (nghe từ/câu hoặc chép chính tả 0.7x–1.15x, hỗ trợ Blind Mode), `ai-listen` (AI Gemini tạo đề nghe 100% tiếng Nhật N5–N1), `dialogue` (nghe hội thoại tự nhiên), `passage` (nghe đoạn văn), và `srs` (nạp từ theo bài, lật thẻ chuột/`Space`, chấm 4 mức FSRS `0/3/4/5` có hàng đợi offline tự đồng bộ). |
| 12 | `/jlpt/[level]` | Công khai *(Readiness cá nhân hóa khi đăng nhập)* | `(practice)/jlpt/[level]/page.tsx`, `ColdStartNotice` | Danh sách **95 đề thi** (`MOCK_JLPT` & kiểm tra cuối bài) theo `N5–N1`: hiển thị chỉ số sẵn sàng & xác suất đỗ (`/tests/readiness/:level`), nút vào **Thi thích ứng AI (`/quiz/adaptive/[level]`)**, lọc `all / mock / lesson` và tìm đề thi. |
| 13 | `/quiz/[testId]` | Xem đề công khai; **Đăng nhập** để nộp; **Pro** nếu bật Billing | `(practice)/quiz/[testId]/page.tsx`, `ProPaywallCard` | Phòng làm bài thi bấm giờ đếm ngược: chọn đáp án A/B/C/D, bảng điều hướng câu hỏi (có thanh **Chọn nhanh câu & Nộp bài** ghim cạnh dưới cho mobile), nộp bài chấm điểm + thưởng XP/Sakura và xem giải thích đúng/sai. |
| 14 | `/quiz/adaptive/[level]` | Công khai *(kèm token nếu đã đăng nhập)* | `(practice)/quiz/adaptive/[level]/page.tsx` | Phòng **Thi thích ứng JLPT (CAT / IRT)**: chọn 5 / 10 / 15 câu, hệ thống nâng/hạ độ khó Tier 1–3 theo từng câu trả lời và cập nhật `Theta (/100)` trực tiếp; kết thúc báo xác suất đỗ, điểm yếu và gợi ý đẩy sang Haru AI Sensei lập lộ trình ôn 7 ngày. |
| 15 | `/dashboard` | **Bắt buộc đăng nhập** (`middleware.ts`) | `(user)/dashboard/page.tsx`, `DailyStudyPlanCard`, `SenseiWeaknessCoach`, `WeeklyActivityChart` *(lazy Recharts)* | Bảng điều khiển học viên: 4 KPI tổng quan, kế hoạch học 2 tiếng hôm nay, **Sensei Weakness Coach** (soi lỗ hổng từ SRS & bài thi + sinh bài luyện vá lỗ hổng), XP/Cấp bậc/Huy hiệu Sticker, biểu đồ hoạt động 7 ngày và lịch sử bài thi gần đây. |
| 16 | `/progress` | **Bắt buộc đăng nhập** (`middleware.ts`) | `(user)/progress/page.tsx` | Thống kê chi tiết tiến độ 80 bài học, thẻ SRS đã học/đến hạn, bộ sưu tập 8 huy hiệu thành tựu và lịch sử làm bài kiểm tra. |
| 17 | `/settings` | **Bắt buộc đăng nhập** (`middleware.ts`) | `(user)/settings/page.tsx` | Hồ sơ cá nhân & **Bộ nhớ Haru AI**: chỉnh tên, tuổi, nơi sống, quê quán, ghi chú học tập, mục tiêu JLPT (`/users/me`), và xóa vĩnh viễn tài khoản (yêu cầu nhập `XOA TAI KHOAN`). |
| 18 | `/pricing` | Công khai *(bắt buộc đăng nhập khi thanh toán)* | `pricing/page.tsx`, `Tilt3DCard`, `Dialog` | Bảng giá gói Pro (`PRO_MONTHLY`, `PRO_YEARLY`, `PRO_LIFETIME`): kiểm tra cờ thanh toán (`/billing/config`), tạo mã **VietQR** (`/billing/checkout`), tự động poll `/billing/status` mỗi 10s, báo đã chuyển khoản, hủy đơn, xem lịch sử đơn. |
| 19 | `/terms` | Công khai | `terms/page.tsx` | Điều khoản sử dụng, chính sách bảo mật NĐ 13/2023/NĐ-CP, hướng dẫn xóa tài khoản, ghi nhận nguồn KanjiVG / TTS và quy định gói Pro. |
| 20 | `/admin/lessons` | **Chỉ `ADMIN`** (`middleware.ts` + `admin/layout.tsx`) | `admin/lessons/page.tsx` | Quản trị bài học: tạo bài học mới (`POST /admin/lessons`), xem và xóa bài học (`DELETE /admin/lessons/:id`). |
| 21 | `/admin/vocabulary` | **Chỉ `ADMIN`** (`middleware.ts` + `admin/layout.tsx`) | `admin/vocabulary/page.tsx` | Quản trị từ vựng: thêm từ mới (`POST /admin/vocabulary`), xem danh sách (tối đa 100 mục/lần) và xóa từ (`DELETE /admin/vocabulary/:id`). |
| 22 | `/admin/orders` | **Chỉ `ADMIN`** (`middleware.ts` + `admin/layout.tsx`) | `admin/orders/page.tsx` | Đối soát đơn VietQR: lọc `ALL / PENDING / ACTIVE / CANCELLED`, bấm **Duyệt nâng cấp Pro** (`/approve`) hoặc **Từ chối đơn** (`/reject`). |
| 23 | `/admin/users` | **Chỉ `ADMIN`** (`middleware.ts` + `admin/layout.tsx`) | `admin/users/page.tsx` | Quản lý người dùng & phân quyền 4 tầng: xem danh sách tài khoản, cấp gói Pro 30/365 ngày hoặc hạ Free, đổi role `STUDENT <-> ADMIN`. |
| 24 | `/api/auth/[...nextauth]` | Next.js API Route | `api/auth/[...nextauth]/route.ts` | Xử lý phiên NextAuth (`session`, `csrf`, `providers`, `callback`, `signin`, `signout`). |

*(Ngoài ra có Global Widget `HaruAiChatbox` + `VoiceRoleplayPanel` tích hợp trong `AppShell` — tải lazy qua `next/dynamic` khi mở — cho phép chat **SSE Streaming** với Haru AI Sensei, xem số lượt AI còn lại trong ngày, tự đọc câu trả lời và luyện **83 kịch bản Voice Roleplay**.)*

---

## 3. Danh sách toàn bộ API & Module trên Backend (`backend/src`)

Mọi controller chạy dưới prefix toàn cục **`/api`**. Dữ liệu JSON được `ResponseInterceptor` bọc trong `{ data, meta? }` (trừ stream SSE `/api/ai/chat/stream` và audio nhị phân `/api/audio/tts`).

### 3.1 `AppModule` (`app.controller.ts`) — Hệ thống & Giám sát

| Phương thức | Endpoint | Bảo vệ (Guard / Middleware) | Vai trò |
|---|---|---|---|
| `GET` | `/api` | Công khai | Trả chuỗi kiểm tra cơ bản `"Hello World!"`. |
| `GET` | `/api/ping` | Công khai *(miễn RateLimit)* | Trả `{ ok: true, ts }` **không chạm Prisma hay Redis** — dùng giữ thức Render mà vẫn để Neon tự ngủ. |
| `GET` | `/api/health` | Công khai *(miễn RateLimit)* | Kiểm tra `SELECT 1` PostgreSQL (lỗi `503 DB_UNAVAILABLE`), báo `redis: "connected" \| "fallback_memory"`, CPU, RAM, `cache.stats()` và `apiErrors`. |

### 3.2 `AuthModule` (`modules/auth/auth.controller.ts`) — Xác thực & OAuth

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `POST` | `/api/auth/register` | `ZodValidationPipe(registerSchema)` | Tạo user `STUDENT` (`FREE`), hash bcryptjs 10 rounds, trả JWT `accessToken` + `user`. |
| `POST` | `/api/auth/login` | `ZodValidationPipe(loginSchema)` + Khóa tạm RAM | Kiểm tra email/mật khẩu; sai >= 5 lần khóa 5 phút (`429 ACCOUNT_LOCKED`); đúng trả JWT + `user`. |
| `POST` | `/api/auth/oauth` | Header `x-oauth-bridge-secret` (`timingSafeCompare`) | Đồng bộ tài khoản Google OAuth từ NextAuth server vào DB và cấp Backend JWT. |
| `GET` | `/api/auth/me` | `JwtAuthGuard` | Lấy hồ sơ hiện tại của user (phục vụ NextAuth cập nhật trạng thái `plan`/`role`). |

### 3.3 `UsersModule` (`modules/users/users.controller.ts`) — Hồ sơ & Xóa tài khoản

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `GET` | `/api/users/me` | `JwtAuthGuard` | Lấy hồ sơ cá nhân gồm mục tiêu JLPT & bộ nhớ AI (`age`, `location`, `hometown`, `aiMemoryNote`). |
| `PATCH` | `/api/users/me` | `JwtAuthGuard`, `ZodValidationPipe(updateProfileSchema)` | Cập nhật hồ sơ (đã sanitize) và xóa cache `auth:user:`, `progress:summary:`, `ai:userctx:`. |
| `DELETE` | `/api/users/me` | `JwtAuthGuard` | Xóa tài khoản và toàn bộ cache liên quan. |

### 3.4 `LessonsModule` (`modules/lessons/lessons.controller.ts`) — Khóa học, Bài học & Bình luận

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `GET` | `/api/courses` | Công khai | Danh sách 5 khóa học kèm 80 bài & số từ/ngữ pháp (cache **60 phút**). |
| `GET` | `/api/lessons/:slug` | `OptionalJwtAuthGuard` | Chi tiết bài học (cache **30 phút** theo `slug + plan`), gắn bộ thủ Kanji, preview nếu khóa Pro, đính kèm `userProgress`. |
| `POST` | `/api/lessons/:slug/comments` | `JwtAuthGuard`, `ZodValidationPipe(createCommentSchema)` | Đăng bình luận/trả lời trong bài học và xóa cache `lesson:v2:${slug}:`. |

### 3.5 `VocabularyModule` (`modules/vocabulary/vocabulary.controller.ts`) — Kho Từ vựng

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `GET` | `/api/vocabulary/filters` | `OptionalJwtAuthGuard` | Danh sách 80 bài học kèm số lượng từ vựng & trạng thái khóa Pro (cache **30 phút**). |
| `GET` | `/api/vocabulary` | `OptionalJwtAuthGuard` | Phân trang kho **7.460 từ** (`level`, `lessonId`, `lessonOrder` hỗ trợ cả số `1..80` và `STANDALONE` = `lessonId: null`, `q`, `page`, `limit <= 100`, cache **30 phút**); khi bật Billing & chưa Pro, khóa bài `>3` và kho mở rộng `N3–N1` (trả preview 4 từ đầu hoặc ẩn câu ví dụ). |

### 3.6 `KanjiModule` (`modules/kanji/kanji.controller.ts`) — Kho Chữ Hán & Bộ thủ

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `GET` | `/api/kanji/filters` | Công khai | Bộ lọc bài học có Kanji và danh sách 58 bộ thủ Kangxi kèm số lượng chữ (cache **60 phút**). |
| `GET` | `/api/kanji` | Công khai | Phân trang **2.161 Kanji** (`limit <= 100`), gắn bộ thủ, bài học liên quan và tối đa 5 từ minh họa (cache **30 phút** / **5 phút** khi tìm theo `q`). |

### 3.7 `GrammarModule` (`modules/grammar/grammar.controller.ts`) — Ngữ pháp & Bài tập

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `GET` | `/api/grammar/filters` | `OptionalJwtAuthGuard` | Danh sách bài học kèm số mẫu ngữ pháp và trạng thái Pro (cache **30 phút**). |
| `GET` | `/api/grammar` | `OptionalJwtAuthGuard` | Phân trang **755 mẫu ngữ pháp** (`lessonOrder=STANDALONE` hỗ trợ kho mở rộng `lessonId: null`, `limit <= 100`, cache **30 phút**); ẩn giải thích/ví dụ/bài tập nếu mẫu Pro bị khóa. |
| `GET` | `/api/grammar/exercises/practice` | `OptionalJwtAuthGuard` | Lấy tối đa 30 câu từ **2.305 bài tập ngữ pháp** ngẫu nhiên theo `level` kèm `lockedCount` (cache **30 phút**). |
| `POST` | `/api/grammar/exercises/check` | `OptionalJwtAuthGuard`, `ZodValidationPipe` | Chấm 1 câu bài tập ngữ pháp và trả giải thích tiếng Việt (`403 PRO_REQUIRED` nếu khóa). |
| `GET` | `/api/grammar/:id/exercises` | `OptionalJwtAuthGuard` | Lấy bài tập thuộc 1 mẫu ngữ pháp cụ thể. |

### 3.8 `SearchModule` (`modules/search/search.controller.ts`) — Tìm kiếm đa thực thể

| Phương thức | Endpoint | Bảo vệ | Vai trò |
|---|---|---|---|
| `GET` | `/api/search` | Công khai | Tìm đồng thời `vocabulary` (20), `kanji` (15), `grammar` (15), `lessons` (10) cho `q` (<= 100 ký tự, hỗ trợ `wanakana.toHiragana`), cache **5 phút**. |

### 3.9 `SrsModule` (`modules/srs/srs.controller.ts`) — Lặp lại ngắt quãng FSRS

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `GET` | `/api/srs/due` | `JwtAuthGuard` | Lấy thẻ SRS đến hạn (`dueDate <= now`, giới hạn `1..100`, mặc định `20`) + tổng số thẻ. |
| `POST` | `/api/srs/enroll/:lessonId` | `JwtAuthGuard` | Nạp toàn bộ từ vựng của 1 bài học vào `SrsCard` bằng `$transaction` (kiểm tra `lesson.isPro`) & xóa cache tiến độ. |
| `POST` | `/api/srs/enroll-level/:level` | `JwtAuthGuard` | Nạp nhanh 1 lô tối đa **30 từ/lần** (mặc định `25`) từ kho từ vựng (ưu tiên kho mở rộng JLPT hoặc kèm theo bài nếu `includeLessons=true`; kiểm tra Pro cho `N3–N1`) vào `SrsCard` & xóa cache tiến độ. |
| `POST` | `/api/srs/review` | `JwtAuthGuard`, `ZodValidationPipe(reviewSchema)` | Chấm thẻ với `quality: 0 \| 3 \| 4 \| 5` theo thuật toán **FSRS** (`calculateFsrs`), cập nhật streak và xóa `progress:summary:${userId}`. |

### 3.10 `TestsModule` (`modules/tests/tests.controller.ts`) — Đề thi & Thi thích ứng CAT

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `GET` | `/api/tests` | Công khai | Liệt kê **95 đề thi** theo `level`, `type` (cache **30 phút**). |
| `GET` | `/api/tests/readiness/:level` | `OptionalJwtAuthGuard` | Tính điểm sẵn sàng & xác suất đỗ JLPT cho `level` từ tiến độ bài học, từ vựng & 15 bài thi gần nhất. |
| `POST` | `/api/tests/adaptive/start` | `OptionalJwtAuthGuard`, `ZodValidationPipe` | Khởi tạo phiên thi thích ứng CAT (lấy pool 140 câu phân 3 Tier, lưu state trong Cache 30 phút). |
| `POST` | `/api/tests/adaptive/answer` | `OptionalJwtAuthGuard`, `ZodValidationPipe` | Chấm câu hiện tại, cập nhật `theta` & `currentTier`, trả câu tiếp hoặc tổng kết. |
| `GET` | `/api/tests/:id` | `OptionalJwtAuthGuard` | Lấy đề thi & câu hỏi (đã bỏ `correctAnswer`, cache **30 phút**, kiểm tra Pro nếu bật Billing). |
| `POST` | `/api/tests/:id/attempt` | `JwtAuthGuard`, `ZodValidationPipe` | Nộp & chấm điểm toàn bài, lưu `TestAttempt` vào PostgreSQL và xóa `progress:summary:${userId}`. |

### 3.11 `ProgressModule` (`modules/progress/progress.controller.ts`) — Tiến độ & Kế hoạch 2h/ngày

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `GET` | `/api/progress/summary` | `JwtAuthGuard` | Tổng hợp mục tiêu 120 phút/ngày, lịch học tuần `T2–CN` (`UTC+7`), biểu đồ 7 ngày, XP, Xu Sakura, Rank và 8 Huy hiệu (cache 10s). |
| `GET` | `/api/progress/daily-plan` | `JwtAuthGuard` | Sinh kế hoạch 120 phút cá nhân hóa theo ngày `UTC+7` (6 chặng) + tổng kết hôm qua; cache theo `progress:summary:${userId}:plan:${dateKey}` trong **3 phút**. |
| `POST` | `/api/progress/complete` | `JwtAuthGuard`, `ZodValidationPipe` | Lưu `UserProgress` bài học và gọi `invalidatePrefixAsync('progress:summary:${userId}')`. |

### 3.12 `AiModule` (`modules/ai/ai.controller.ts`) — Haru AI Sensei, SSE Streaming, Roleplay & Quota

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `GET` | `/api/ai/roleplay-scenarios` | Công khai | Trả danh sách **83 kịch bản** đối thoại thực tế (`N5: 22`, `N4: 30`, `N3: 18`, `N2: 9`, `N1: 4`) kèm câu mở đầu. |
| `GET` | `/api/ai/quota` | `OptionalJwtAuthGuard` | Trả trạng thái lượt hỏi AI trong ngày `UTC+7` (`used`, `limit`, `remaining`, `plan`, `resetAfterSeconds`, `proBillingEnabled`). |
| `GET` | `/api/ai/weaknesses` | `JwtAuthGuard` | Thống kê điểm yếu của user từ `SrsCard` và các câu sai trong `TestAttempt`. |
| `POST` | `/api/ai/remedial-drill` | `JwtAuthGuard`, `ZodValidationPipe` | Sinh bài tập trắc nghiệm vá lỗ hổng cá nhân (chạy nội bộ DB + logic, không tốn quota LLM). |
| `POST` | `/api/ai/listening-generate` | `JwtAuthGuard`, `ZodValidationPipe` | Sinh bài nghe + câu hỏi 100% tiếng Nhật qua LLM (đồng bộ `isProBillingEnabled()`; trừ AI quota ngày). |
| `POST` | `/api/ai/chat` | `OptionalJwtAuthGuard`, `ZodValidationPipe` | Chat cùng Haru Sensei (giới hạn 8 tin nhắn lịch sử gần nhất `MAX_LLM_HISTORY_MESSAGES`, cache **6 giờ** `AI_CHAT_CACHE_TTL_MS` cho câu hỏi kiến thức không mang lịch sử riêng tư, tính toán an toàn, chia động từ, RAG DB, dịch, Wikipedia & LLM chain). |
| `POST` | `/api/ai/chat/stream` | `OptionalJwtAuthGuard`, `ZodValidationPipe` | Phiên bản **Streaming (SSE)** (`text/event-stream`, event `delta` + `done` kèm metadata `quota`) cho cảm giác phản hồi tức thì, vẫn dùng chung cache **6 giờ** và trừ AI quota khi gọi LLM. |
| `POST` | `/api/ai/voice-roleplay` | `JwtAuthGuard`, `ZodValidationPipe` | Hội thoại giọng nói/text nhập vai (đồng bộ `isProBillingEnabled()`, chặn kích thước `audioBase64` tối đa `2.621.440` ký tự ~2.5MB để bảo vệ RAM 512MB, trừ AI quota ngày ở các lượt trả lời). |
| `GET` / `PATCH` / `DELETE` | `/api/ai/profile` | `JwtAuthGuard` | Đọc, cập nhật hoặc xóa bộ nhớ cá nhân hóa AI trên bảng `User` (giữ lại `name` khi xóa). |

### 3.13 `AudioModule` (`modules/audio/audio.controller.ts`) — Tổng hợp giọng đọc TTS

| Phương thức | Endpoint | Bảo vệ | Vai trò |
|---|---|---|---|
| `GET` | `/api/audio/tts` | Công khai | Phát audio MP3/WAV theo `text`, `lang`, `gender`, `style` (Gemini Native Audio TTS -> Edge Neural TTS -> Google TTS fallback; cache RAM LRU `AUDIO_CACHE_MAX_ENTRIES`; header `Cache-Control: public, max-age=2592000, immutable`). |

### 3.14 `BillingModule` (`modules/billing/billing.controller.ts`) — Gói Pro & Thanh toán VietQR

| Phương thức | Endpoint | Bảo vệ / Validation | Vai trò |
|---|---|---|---|
| `GET` | `/api/billing/config` | Công khai | Trả `{ proPaymentsEnabled, freeAccessOpen }` theo `ENABLE_PRO_BILLING`. |
| `GET` | `/api/billing/plans` | Công khai | Trả 3 gói `PRO_MONTHLY` (99.000đ / 30d), `PRO_YEARLY` (799.000đ / 365d), `PRO_LIFETIME` (1.490.000đ / vĩnh viễn). |
| `GET` | `/api/billing/status` | `JwtAuthGuard` | Trả trạng thái gói `plan`, `proExpiresAt` và 10 đơn `SubscriptionOrder` gần nhất. |
| `POST` | `/api/billing/checkout` | `JwtAuthGuard`, `ZodValidationPipe` | Tạo đơn `PENDING` với mã `NIHON-XXXXXX` và ảnh QR VietQR (`403 BILLING_PAUSED` nếu chưa bật Billing). |
| `POST` | `/api/billing/orders/:id/report-transfer` | `JwtAuthGuard`, `ZodValidationPipe` | Gửi ghi chú báo đã chuyển khoản (đơn giữ `PENDING` chờ đối soát). |
| `POST` | `/api/billing/orders/:id/cancel` | `JwtAuthGuard` | Học viên tự hủy đơn `PENDING` của chính mình. |
| `POST` | `/api/billing/orders/:id/confirm` | `JwtAuthGuard` | **Khóa cứng (`403 ADMIN_VERIFICATION_REQUIRED`)** — cấm client tự kích hoạt Pro. |
| `POST` | `/api/billing/webhook/bank` | Header `x-webhook-secret` / `authorization` (`timingSafeCompare`) | Nhận webhook ngân hàng tự động khớp mã `NIHON-XXXX` và số tiền để gọi `activateOrder()`. |

### 3.15 `AdminModule` & `UploadsModule` (`admin.controller.ts`, `uploads.controller.ts`) — Quản trị viên

Mọi endpoint đều yêu cầu **`JwtAuthGuard` + `RolesGuard` + `@Roles(Role.ADMIN)`**:

- **Bài học:** `GET /api/admin/lessons`, `POST /api/admin/lessons`, `PATCH /api/admin/lessons/:id`, `DELETE /api/admin/lessons/:id` *(tự xóa cache `courses:`, `lesson:`, `vocab:filters:`, `grammar:filters:`, `kanji:meta:`, `search:`, `tests:`)*.
- **Từ vựng:** `POST /api/admin/vocabulary`, `PATCH /api/admin/vocabulary/:id`, `DELETE /api/admin/vocabulary/:id` *(tự xóa cache `vocab:`, `lesson:`, `kanji:`, `search:`)*.
- **Kanji:** `POST /api/admin/kanji`, `PATCH /api/admin/kanji/:id`, `DELETE /api/admin/kanji/:id` *(tự xóa cache `kanji:`, `lesson:`, `search:`)*.
- **Ngữ pháp:** `POST /api/admin/grammar`, `PATCH /api/admin/grammar/:id`, `DELETE /api/admin/grammar/:id` *(tự xóa cache `grammar:`, `lesson:`, `search:`)*.
- **Người dùng:** `GET /api/admin/users`, `PATCH /api/admin/users/:id/role` *(cấm tự hạ quyền bản thân)*, `PATCH /api/admin/users/:id/plan` *(cấp/hạ Pro + ngày hết hạn)*.
- **Đơn hàng & Upload:** `GET /api/admin/orders`, `PATCH /api/admin/orders/:id/approve` *(kích hoạt Pro)*, `PATCH /api/admin/orders/:id/reject` *(hủy đơn)*, `POST /api/admin/upload` *(Multer tối đa 10MB, chỉ nhận ảnh/audio an toàn, lưu vào `UPLOAD_DIR`)*.

---

## 4. Các luồng hoạt động cốt lõi (End-to-End Flows)

### 4.1 Luồng Đăng ký / Đăng nhập (Email & Google) & Phân quyền (`User / Pro / Admin`)

```mermaid
flowchart TD
    UI["User dùng Google OAuth hoặc Email/MK tại /login, /register"] -->|"signIn('google' | 'credentials') / apiPost('/auth/register')"| NextAuth["Next.js NextAuth Route / Rewrite"]
    NextAuth -->|"POST /api/auth/login|register|oauth (INTERNAL_API_URL)"| RL["RateLimitMiddleware (Redis / RAM)"]
    RL --> AuthSvc["AuthService (bcrypt / oauth-bridge-secret + khóa 5 lần sai = 5p)"]
    AuthSvc -->|"Truy vấn / Upsert User"| DB["PostgreSQL"]
    AuthSvc -->|"Ký JWT accessToken + trả user (role, plan, proExpiresAt)"| NextAuth
    NextAuth -->|"Đóng gói cookie NextAuth JWT"| Browser["Trình duyệt lưu Session + accessToken"]
    Browser -->|"Truy cập /admin/* hoặc /dashboard"| MW["Next.js middleware.ts (kiểm tra token & role ADMIN)"]
    Browser -->|"Gọi API với Authorization: Bearer accessToken"| JwtGuard["NestJS JwtStrategy.validate()"]
    JwtGuard -->|"Đọc Cache auth:user:id (15s) -> fallback DB"| ExpCheck["Kiểm tra proExpiresAtMs < now -> tự hạ FREE"]
    ExpCheck -->|"hasProAccess / RolesGuard(@Roles ADMIN)"| Handler["Controller & Service trả dữ liệu theo quyền"]
```

1. **Đăng ký / Đăng nhập:** Tại `/login` và `/register`, người dùng có thể bấm **Tiếp tục với Google** (`GoogleAuthButton` kiểm tra `/api/auth/providers` và gọi `signIn("google")` -> đồng bộ qua `POST /api/auth/oauth`) hoặc đăng ký/đăng nhập Email (nhập sai >= 5 lần bị khóa 5 phút `429 ACCOUNT_LOCKED`).
2. **Bảo vệ route & API:** `middleware.ts` bảo vệ các trang cá nhân/admin; Backend `JwtStrategy` xác thực Bearer token, đọc cache `auth:user:${sub}` 15 giây -> kiểm tra `proExpiresAtMs` -> `RolesGuard` kiểm tra `Role.ADMIN` và `hasProAccess(user) || !isProBillingEnabled()` điều tiết học liệu.

### 4.2 Luồng Học bài, Ôn tập SRS (FSRS) & Làm bài thi JLPT

```mermaid
flowchart TD
    Study["User học /lessons/[slug], /vocabulary, /flashcard (SRS), /quiz/[testId] hoặc CAT"] -->|"GET học liệu / đề thi"| Proxy["Next.js Rewrite / Nginx"]
    Proxy --> Service["LessonsService / VocabularyService / TestsService / SrsService"]
    Service -->|"Kiểm tra Redis L2 -> L1 RAM"| CacheHit{"Trúng Cache?"}
    CacheHit -->|"Có (TTL 30-60 phút)"| ReturnData["Trả học liệu (kèm userProgress nếu có userId)"]
    CacheHit -->|"Không"| PrismaDB["Truy vấn PostgreSQL -> Lưu Redis + L1"] --> ReturnData
    ReturnData --> Action["Hoàn thành bài / Nạp 25 từ SRS / Chấm FSRS (0,3,4,5) / Nộp bài thi"]
    Action -->|"POST /progress/complete | /srs/enroll* | /srs/review | /tests/:id/attempt (hoặc offline queue)"| Mutate["Cập nhật UserProgress / SrsCard / TestAttempt"]
    Mutate -->|"Lưu PostgreSQL"| PrismaWrite["PostgreSQL"]
    Mutate -->|"invalidatePrefixAsync('progress:summary:userId')"| ClearCache["Xóa cache summary + daily-plan (UTC+7)"]
    ClearCache --> Refresh["Frontend Refetch /dashboard & lộ trình 2h/ngày"]
```

1. **Học bài (`/lessons/[slug]`):** Bài 01–10 tập trung thuần Hiragana/Katakana + mẫu câu/hội thoại tự nhiên theo Minna no Nihongo; từ Bài 11 mở thêm bảng viết KanjiVG + khối 3D. Khi bấm **Hoàn thành bài học**, `POST /api/progress/complete` lưu `UserProgress` và xóa cache tiến độ của `userId`.
2. **Ôn tập FSRS (`/vocabulary` & `/flashcard?mode=srs`):** Người dùng nạp cả bài học (`POST /api/srs/enroll/:lessonId`) hoặc nạp nhanh 25 từ từ kho mở rộng JLPT (`POST /api/srs/enroll-level/:level`). Khi chấm thẻ (`0, 3, 4, 5`), `SrsService.reviewCard` tính `stability/difficulty/interval` bằng FSRS, cập nhật streak và tự đồng bộ lại từ hàng đợi offline PWA khi có mạng.
3. **Thi JLPT & Thi thích ứng CAT:** Đề chuẩn (trong 95 đề) chấm điểm kèm giải thích tiếng Việt và cập nhật tiến độ; thi thích ứng CAT lưu session `adaptive:${sessionId}` 30 phút trong cache, điều chỉnh Tier 1–3 và điểm `Theta` theo từng câu.

### 4.3 Luồng Gọi AI (SSE Streaming, Voice Roleplay, AI Nghe) & Chống đốt Quota

```mermaid
flowchart TD
    UI["User chat Haru Sensei / Nói Voice Roleplay / Tạo bài nghe / Nghe TTS"] -->|"Ưu tiên NEXT_PUBLIC_DIRECT_API_URL khi có"| Net["Nginx (timeout 120s) hoặc Render trực tiếp"]
    Net --> RL["RateLimitMiddleware (Redis INCR+EXPIRE / RAM): /voice-roleplay 25/m, /ai/ 45/m, /audio/ 300/m"]
    RL -->|"Vượt ngưỡng IP -> 429 RATE_LIMIT_EXCEEDED"| UI
    RL --> CacheCheck{"POST /ai/chat[/stream] không lịch sử -> hit cache 6 giờ?"}
    CacheCheck -->|"Trúng Cache"| FastResp["Stream delta từ cache + cập nhật quota (không trừ lượt)"]
    CacheCheck -->|"Chưa Cache / Voice / Listening"| Quota["AiQuotaService.consumeOrThrow (UTC+7): Free=30, Pro=300, Global=5000"]
    Quota -->|"Chạm ngưỡng -> 429 AI_DAILY_QUOTA_EXCEEDED / CIRCUIT_BREAKER"| UI
    Quota -->|"Còn lượt"| Engine["Cắt 8 msg lịch sử + RAG PostgreSQL -> LLM Chain (Gemini -> OpenAI -> Groq -> Ollama -> Pollinations)"]
    Engine -->|"Hoặc AudioService TTS (cache RAM 40 mục prod + Cache-Control 30 ngày)"| Resp["Stream SSE (delta -> done) / Trả audio & giải thích"]
```

1. **Streaming SSE & Fallback:** `HaruAiChatbox` gửi `POST /api/ai/chat/stream` để hiển thị chữ từng nhịp (`event: delta` -> `event: done` kèm `quota` hiển thị lượt còn lại trong ngày), tự fallback sang `POST /api/ai/chat` nếu mạng không hỗ trợ SSE.
2. **Bảo vệ Quota & RAM:** Cache chung **6 giờ** cho các câu hỏi kiến thức tiếng Nhật không mang ngữ cảnh riêng tư (không trừ lượt khi hit cache); cắt lịch sử hội thoại gửi LLM còn tối đa **8 tin nhắn**; `voice-roleplay` giới hạn `audioBase64 <= ~2.5MB` tránh tràn RAM 512MB.
3. **Tối ưu lượt AI theo ngày `UTC+7` (`AiQuotaService`):** Free `30` lượt/ngày, Pro `300` lượt/ngày, trần hệ thống `5.000` lượt/ngày; đếm nguyên tử trên Redis (fallback Map khi offline).

### 4.4 Luồng Nâng cấp gói Pro & Thanh toán / Duyệt đơn hàng (`Billing`)

```mermaid
flowchart TD
    Pricing["User chọn gói tại /pricing & đồng ý Điều khoản"] -->|"POST /api/billing/checkout (Bearer JWT)"| CheckFlag{"ENABLE_PRO_BILLING === 'true'?"}
    CheckFlag -->|"false"| Paused["403 BILLING_PAUSED"]
    CheckFlag -->|"true"| CreateOrder["Tạo SubscriptionOrder (PENDING, mã NIHON-XXXXXX) + QR VietQR"]
    CreateOrder --> UIQR["Hiển thị QR trên /pricing (auto-poll /billing/status mỗi 10s)"]
    UIQR -->|"Nhánh A: Chuyển khoản đúng nội dung NIHON-XXXXXX"| Webhook["POST /api/billing/webhook/bank (xác thực secret & số tiền)"]
    UIQR -->|"Nhánh B: Báo đã CK -> Admin vào /admin/orders"| AdminApprove["PATCH /api/admin/orders/:id/approve (hoặc /reject)"]
    Webhook -->|"Khớp mã & đủ tiền"| Activate["BillingService.activateOrder()"]
    AdminApprove -->|"Duyệt đơn"| Activate
    Activate -->|"Idempotent check + prisma.$transaction"| DBUpdate["Order=ACTIVE, User.plan=PRO, proExpiresAt"]
    DBUpdate -->|"invalidatePrefix('auth:user:id', 'progress:summary:id')"| Refresh["useSession().update() -> Mở khóa Pro toàn app"]
```

1. **Khởi tạo đơn VietQR:** Sinh đơn `PENDING` với mã duy nhất `NIHON-XXXXXX`; chặn `403 ADMIN_VERIFICATION_REQUIRED` nếu client gọi `/orders/:id/confirm` trái phép.
2. **Kích hoạt idempotent:** Webhook ngân hàng (kiểm tra `BANK_WEBHOOK_SECRET`, tiền vào và đủ số tiền) hoặc Admin duyệt trên `/admin/orders` cùng đi qua `activateOrder()` chạy transaction cập nhật gói, xóa cache user và đẩy session NextAuth làm mới quyền Pro ngay lập tức.
