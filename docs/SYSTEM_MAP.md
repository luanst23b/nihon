# Haru Japanese (`nihon`) — System Map & Technical Inventory

> Tài liệu này được lập **hoàn toàn dựa trên mã nguồn, lịch sử git (`40` commits trên `main`) và cấu hình thực tế trên đĩa** tại `E:\web2244\nihon` (không suy đoán, không sửa mã ứng dụng).

---

## 0. Web này có gì & Đã làm được những gì?

### 0.1. Web này có gì? (Sản phẩm & Tính năng thực tế)

**Haru Japanese** là nền tảng **tự học tiếng Nhật toàn diện chuẩn JLPT N5 → N1** (giao diện tiếng Việt) tích hợp không gian 3D WebGL, thuật toán ghi nhớ FSRS và gia sư AI đa phương thức:

- **Lộ trình 80 bài học & Vở học 3D (`/courses`, `/lessons/[slug]`):**
  - Chia theo 5 cấp độ tại màn hình chọn đền (`Pavilion`): **N5** (`Bài 01–25`), **N4** (`Bài 26–50`), **N3** (`Bài 51–60`), **N2** (`Bài 61–70`), **N1** (`Bài 71–80`).
  - Thiết kế học theo dạng **Vở học 3D lật trang thực tế** (`LessonNotebook`), hỗ trợ luyện viết chữ/ghi chú trực tiếp trên canvas (`localStorage`), phát âm từng câu/hội thoại và giữ nguyên quy tắc sư phạm **Bài 01–10 thuần Hiragana/Katakana không Kanji**, mở dần Kanji theo độ nét từ Bài 11 trở đi.
- **Kho học liệu chuẩn hóa theo sách giáo khoa (`HARU_STATS` trong `frontend/src/lib/curriculum-meta.ts`):**
  - **`8.666` từ vựng** sắp xếp đúng thứ tự `orderIndex`, có phiên âm, nghĩa Hán Việt, ví dụ, mẫu cao độ Pitch Accent và nút phát âm chuẩn Tokyo.
  - **`956` mẫu ngữ pháp** (mỗi bài có 6 mẫu trọng tâm xếp Dễ → Khó với cấu trúc giải thích 4 tầng tại `GrammarDeepBreakdown`) + **`2.630` bài tập thực hành**.
  - **`2.161` chữ Kanji** (`KanjiVG` luyện viết nét SVG tương tác theo thứ tự nét + `58` bộ thủ Khang Hy + khối lập phương Kanji 3D `WebGLKanjiStage3D`).
  - **`95` bộ đề thi JLPT & kiểm tra cuối bài** (`50` câu cho N5/N4, `40` câu cho N3/N2/N1), kèm **Đề thi thích ứng IRT CAT** (`/quiz/adaptive/[level]`) và chỉ số mức độ sẵn sàng thi JLPT (`/tests/readiness/:level`).
- **Hub Đọc hiểu Trường văn & Luyện dịch Việt → Nhật (`/reading`):**
  - **`50` bài Đọc hiểu** N5–N1 cho phép bật/tắt Furigana, đối chiếu dịch từng đoạn, làm trắc nghiệm và tô sáng dẫn chứng ngay trong bài (mở miễn phí N5 Bài 01–05, khóa Pro từ Bài 06+).
  - **`50` bộ / `350` câu Luyện dịch** chấm 2 lớp: chấm khớp từ khóa/ruby Kana tức thì ở backend (Layer 1) kết hợp nhận xét ngữ pháp chuyên sâu từ AI Sensei (Layer 2).
- **Xưởng Chia thể 14 dạng & Kính ngữ (`/conjugation`) + Rạp Video Song ngữ (`/video`):**
  - `/conjugation` chạy 100% engine chia thể client với 3 tab: *Bảng chia tự động 14 thể*, *Phòng luyện chia thể*, và *Sổ tay Trợ từ · Số đếm · Kính ngữ*.
  - `/video` có **`50` tập hội thoại song ngữ** (`10` video mỗi cấp từ `N5` đến `N1`), ghép phụ đề tách từng từ + nghĩa tiếng Việt + quiz nhanh đi kèm âm thanh TTS.
- **Từ điển Tra cứu Hợp nhất (`/search`) & Ôn tập FSRS Offline PWA (`/flashcard`, `/dashboard`):**
  - Gộp tra cứu Từ vựng (tự tách động từ/tính từ đã chia qua `japanese-deconjugator.ts`), Kanji, Ngữ pháp và **Tra cứu phổ quát bằng AI** (`/search/universal`) + lưu lịch sử tìm kiếm.
  - Flashcard áp dụng thuật toán **FSRS** (`fsrs.ts`), có Service Worker (`/sw.js`) và hàng đợi `localStorage` cho phép ôn tập cả khi ngoại tuyến rồi tự đồng bộ khi có mạng; màn hình `/dashboard` sinh **Kế hoạch 6 chặng 120 phút/ngày**, Streak và thống kê 7 ngày.
- **Hệ sinh thái Gia sư AI Haru Sensei (`/ai-tutor`, `/placement-test`, Chatbox nổi):**
  - **Bài Test Đầu vào 4 Kỹ năng** (`/placement-test`, modal mời lớn ở giữa màn hình với bộ ngân hàng `27` mục gồm trắc nghiệm, viết và nói) tự phân tích năng lực và **đồng bộ trình độ JLPT (`N5–N1`)** cho toàn bộ trang web.
  - **Gia sư Giọng nói Thích ứng (`/ai-tutor`):** Thu âm bằng `MediaRecorder` + kiểm tra ngưỡng âm thanh (`Web Audio API`), lưu phiên hội thoại 10 lượt trên Redis, tự điều chỉnh độ khó theo trình độ thực tế, lồng ghép từ vựng FSRS đến hạn, đọc phản hồi sửa phát âm bằng giọng TTS và kiểm soát quota ngày (mặc định `5` Free / `60` Pro).
  - **Chatbox AI Sensei SSE**, lưu hồ sơ ghi nhớ cá nhân hóa (`User.aiMemoryNote`), phân tích điểm yếu từ `SrsCard`/`TestAttempt` và sinh bài luyện/bài nghe AI.
- **Đấu trường Game Học 3D Matsuri (`/games`):**
  - **`8` trò chơi tương tác:** `4` game 3D WebGL (*Lồng đèn 3D Kyoto*, *Tháp Khối 3D Vật lý* dùng `cannon-es`, *Đấu trường Cổng 3D*, *Thẻ 3D & Kanji Cube*) và `4` game Matsuri (*Săn chữ tốc độ*, *Nghe & Bắt chữ*, *Ghép câu trợ từ*, *Dojo Kana 46 chữ*).
- **Trải nghiệm Thị giác 3D toàn trang & Thương mại hóa (`/pricing`, `/admin/*`):**
  - Nền WebGL 3D *Bình minh Phú Sĩ — Hồ Kawaguchiko — Cổng Senbon Torii — Kyoto*, chuyển màu không khí theo từng trang, hiệu ứng **đèn chiếu hover (`HaruStageSpotlight`)**, bìa sách gập 3D thành menu Sidebar khi đăng nhập/đăng xuất (`BookAuthLayout`), menu Shoji tự thu/mở, giao diện kính Washi sáng & mực Sumi.
  - Thanh toán tự động **SePay + VietQR** với 2 gói `Pro 1 Tháng` (`99.000đ`) và `Pro 1 Năm` (`799.000đ`), phân quyền `GUEST` / `FREE` / `PRO` / `ADMIN` và trang quản trị Admin CRUD.

---

### 0.2. Dự án đã làm được những gì? (Tổng hợp từ `40` commits thực tế trên `main`)

1. **Hạ tầng Production, Bảo mật, SEO & Thanh toán (`c9e169a` → `4da2d31`, `e1636c8` → `4820fda`):**
   - Dựng stack Docker Compose + Nginx tách luồng `/api/auth/*` của NextAuth vs NestJS, nén gzip, rate-limit Redis/RAM, khóa brute-force đăng nhập, chống cache stampede (`90dfd14`), Google OAuth bridge và AI SSE/quota (`faa530a`).
   - Bổ sung bộ test Playwright E2E, script load-test k6, GitHub CI (`42fe12b`), 4 trang pháp lý, tối ưu SEO/SSR/ISR & AdSense CSP (`e1636c8`), mở bán gói Pro tháng/năm qua Webhook SePay (bỏ gói trọn đời, khóa nội dung Pro từ Bài 04+, `4820fda`) và siết chặt bảo mật Webhook/TTS quota (`21ea39c`).
2. **Chuẩn hóa Sư phạm & Nội dung Học tập (`b877df3`, `11b0679`, `4a84953`):**
   - Chuẩn hóa thứ tự ngữ pháp 80 bài từ Dễ → Khó kèm bài tập phân tầng (`b877df3`), thêm Hub Đọc hiểu 50 bài + Luyện dịch 350 câu (`11b0679`), đánh lại `orderIndex` cho từ vựng theo sách giáo khoa, tách đủ 6 mẫu ngữ pháp/bài và tách sạch Kana ở Bài 01–10 (`4a84953`).
3. **Nâng cấp AI Sensei, Test Đầu vào & Công cụ Học sâu (`d45f0cd`, `18c91ab`, `b62cda0`, `ae784d0`, `9fd1737`, `e17d406`, `b5bb9ec`):**
   - Xây dựng Adaptive Voice Tutor Engine lưu session Redis (`d45f0cd`), thêm giọng nhận xét phát âm kiểu Sensei (`ae784d0`), triển khai bài Test 4 kỹ năng mở rộng + modal giữa màn hình + đồng bộ cấp độ JLPT toàn trang (`9fd1737`, `e17d406`).
   - Hợp nhất trang tra cứu từ điển kèm lịch sử (`b62cda0`), xây Xưởng Chia thể 14 dạng (`18c91ab`), và mở rộng Rạp Video song ngữ lên `50` tập đủ 5 cấp (`b5bb9ec`).
4. **Nâng cấp Thẩm mỹ 3D, Vở học & Đấu trường Game (`662a56a` → `021a874`, `e814938`, `ddaed1e`):**
   - Xây phong cách Washi & Trúc giản (`662a56a`), sách gập 3D khi đăng nhập (`7e432d5`), Vở học 3D lật trang thực tế (`6584689`), menu Shoji tự đóng mở (`021a874`).
   - Tích hợp 3 đấu trường Game 3D Three.js/`cannon-es` + nâng cấp live voice (`e814938`), phủ cảnh 3D Nhật Bản toàn web (`c8afea8`), tinh chỉnh mobile (`d050522`), rồi nâng sáng toàn cảnh Bình minh Phú Sĩ 3D, đồng bộ kính Washi sáng/chữ Sumi, thêm hiệu ứng đèn chiếu hover và xử lý triệt để lỗi kẹt cuộn khi zoom (`ddaed1e`).
5. **Tối ưu Hiệu năng & Dọn mã (`d5694f2`, `a717967`, `4bdbed3`):**
   - Gỡ bỏ project C# dư & component cũ (`d5694f2`), dọn mã chết, tối ưu lazy-load bằng `next/dynamic` (`a717967`) và thống nhất hệ thẻ Washi gọn gàng (`4bdbed3`).

---

## 1. Cấu trúc & Thành phần Hệ thống

### 1.1. Tech Stack tổng quan

| Tầng | Công nghệ / Thư viện chính (theo `package.json`, `docker-compose*.yml`, `nginx/default.conf`) |
| --- | --- |
| **Frontend Web** | Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `^5`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) |
| **Auth Frontend** | `next-auth` `^4.24.15` (Credentials + Google OAuth, `strategy: "jwt"`) |
| **State & Data Fetching** | `@tanstack/react-query` `^5.108.4`, `zustand` `^5.1.0`, `axios` `^1.22.0`, `react-hook-form` `^7.92.0`, `zod` `^4.6.7`, `@hookform/resolvers` |
| **UI, 3D & Motion** | `three` `^0.187.0`, `cannon-es` `^0.20.0`, `ogl` `^1.0.11`, `cobe` `^2.2.1`, `framer-motion` `^14.14.0`, `gsap` `^3.15.1`, `lenis` `^1.3.31`, `animejs` `^5.0.1`, `canvas-confetti`, `recharts` `^3.11.3`, `lucide-react`, `wanakana` `^5.3.1` |
| **Backend API** | NestJS `^11.0.1` (`@nestjs/platform-express`), Node.js `22-alpine` (Docker), TypeScript `^5.7.3`, `passport` + `passport-jwt`, `bcryptjs` `^3.0.3`, `zod` `^4.6.7`, `wanakana` `^5.3.1` |
| **ORM & Database** | Prisma `^6.19.3` (`@prisma/client`), PostgreSQL (`postgres:16-alpine` dev / `postgres:18-alpine` prod) |
| **Cache, Queue & Rate Limit** | Redis (`redis:7-alpine`) qua `ioredis` `^6.1.1` (tự fallback RAM khi thiếu/ngắt Redis) |
| **AI & Audio** | Google Gemini REST/SSE API (LLM + Multimodal Audio + TTS), fallback OpenAI / Groq / Ollama / Pollinations, `msedge-tts` `^2.1.1`, Google Translate TTS, Web Speech / MediaRecorder |
| **Reverse Proxy & Infra** | Nginx `1.27-alpine` (`nginx/default.conf`), Docker Compose (`docker-compose.yml`, `docker-compose.prod.yml`) |
| **QA & Load Test** | Playwright (`@playwright/test` via root `package.json`, `e2e/`), Jest `^30.0.0` (`backend`), k6 (`scripts/load-test.k6.js`) |

---

### 1.2. Cây thư mục & File chính

```text
nihon/
├── package.json                       # Script QA root: test:e2e, test:e2e:headed, test:e2e:ui
├── playwright.config.ts               # Cấu hình Playwright (workers: 1, chặn domain prod, global-teardown)
├── docker-compose.yml                 # Local dev: postgres:16-alpine (127.0.0.1:5433) + redis:7-alpine (6379)
├── docker-compose.prod.yml            # Prod stack: postgres:18, redis:7, backend:3001, frontend:3000, nginx:80/443
├── .env.prod.example                  # Mẫu biến môi trường production
├── .gitignore
├── nginx/default.conf                 # Reverse proxy /api/auth/* (tách NextAuth vs NestJS), /api/ai, /api/audio, /uploads
├── scripts/load-test.k6.js            # Script load test k6 cho 4 endpoint GET public
├── backups/                           # 5 file dump SQL (.sql) ngày 06-09/12/2026 (ignored trong git)
├── docs/                              # api.md, erd.md, roadmap.md, QA_AND_SECURITY.md, competitive-analysis-haru.md, tong-quan-ung-dung.md, SYSTEM_MAP.md
├── e2e/
│   ├── global-teardown.ts             # Tự xóa dữ liệu tài khoản e2e-test-* trong Postgres cục bộ
│   ├── haru-core.spec.ts              # 11 E2E test luồng chính, RBAC, SePay, Free/Pro gate, Placement Modal
│   └── reading-translation.spec.ts    # 5 E2E test Đọc hiểu, Dịch Việt->Nhật, Pro gate Bài 06+, Mobile
├── backend/
│   ├── Dockerfile                     # Multi-stage Node 22 Alpine (USER node, CMD dist/src/main)
│   ├── .dockerignore                  # Loại trừ .env*, test, *.spec.ts, prisma/.vocab-cache, prisma/.kanjivg-cache
│   ├── package.json
│   ├── prisma/
│   │   ├── schema.prisma              # 7 enums, 16 models
│   │   ├── pg_trgm.sql                # SQL bật pg_trgm & index GIN thủ công (chưa nằm trong migrations)
│   │   ├── migrations/                # 5 migration bổ sung (thiếu migration_lock.toml & initial base migration)
│   │   ├── curriculum/                # Dữ liệu nguồn 80 bài học N5-N1, từ vựng, ngữ pháp, kanji, media, test-builder
│   │   ├── data/reading-translation/  # Nguồn bài đọc hiểu & bộ câu dịch
│   │   ├── scripts/                   # seed-reading-translation.ts, sync-grammar-order.ts, verify-reading-translation.ts
│   │   ├── seed.ts                    # Seed 80 bài (prod bắt buộc đặt SEED_ADMIN_PASSWORD & SEED_STUDENT_PASSWORD)
│   │   ├── seed-sync-curriculum.ts    # Đồng bộ giữ nguyên ID cũ, cập nhật orderIndex & xóa cache Redis
│   │   └── seed-*.ts                  # Các script seed/vá chuyên biệt (vocab, grammar, kanji, kana, jlpt)
│   └── src/
│       ├── main.ts                    # Bootstrap Express, CORS, gzip, security headers, rate limit, /uploads, prefix /api
│       ├── app.module.ts              # Nạp ConfigModule + Redis + Cache + Prisma + 16 feature modules
│       ├── app.controller.ts          # GET /api, /api/ping, /api/health
│       ├── app.service.ts             # getHello() -> "Hello World!"
│       ├── prisma/                    # PrismaModule (@Global), PrismaService
│       ├── common/
│       │   ├── cache/cache.service.ts # L1 Map (2000 keys) + L2 Redis + inflight dedup
│       │   ├── redis/redis.service.ts # ioredis wrapper (timeout 1300ms, fallback_memory)
│       │   ├── decorators/            # CurrentUser, Roles
│       │   ├── guards/                # JwtAuthGuard, OptionalJwtAuthGuard, RolesGuard
│       │   ├── filters/               # GlobalExceptionFilter (tracking 4xx/5xx metrics)
│       │   ├── interceptors/          # ResponseInterceptor (bọc { data, meta? })
│       │   ├── pipes/                 # ZodValidationPipe
│       │   ├── security/              # createRateLimitMiddleware, securityHeadersMiddleware, timingSafeCompare, resolveJwtSecret
│       │   └── utils/                 # access.ts (hasProAccess, isProBillingEnabled), pagination.ts
│       └── modules/                   # 16 module: admin, ai, audio, auth, billing, grammar, kanji, lessons, progress, reading, search, srs, tests, uploads, users, vocabulary
└── frontend/
    ├── Dockerfile                     # Standalone Node 22 Alpine (USER nextjs, CMD server.js)
    ├── next.config.ts                 # Rewrites /api/* -> backend, CSP + Security Headers, images.unoptimized: true
    ├── package.json
    ├── public/
    │   ├── manifest.json, sw.js       # PWA Service Worker (cache-first static, network-first API, skip auth/billing)
    │   ├── icons/haru-icon.svg
    │   └── images/                    # haru-logo.png, haru-sensei-chibi.jpg, og-cover.png, japan-*.webp
    └── src/
        ├── middleware.ts              # NextAuth withAuth bảo vệ /admin/*, /dashboard/*, /progress/*, /settings/*
        ├── data/                      # Dữ liệu Video tĩnh (50 bài chia theo N5..N1)
        ├── stores/flashcard-store.ts  # Zustand UI state cho flashcard
        ├── types/                     # Types frontend & augmentation NextAuth Session/JWT
        ├── lib/                       # api-client, server-api, auth, site-config, curriculum-meta, japanese, japanese-conjugator, offline-sync, ai-memory, srs, use-voice-recorder, route-atmosphere, v.v.
        ├── components/                # app-shell, bamboo-sidebar, providers, pro-paywall, navigation-progress, auth/*, ui/*, games/*, japanese/*, dashboard/*, vocabulary/*
        └── app/                       # App Router pages, layouts, sitemap.ts, robots.ts, error.tsx, not-found.tsx
```

---

### 1.3. Frontend Routes (`frontend/src/app/**`)

| Nhóm | Route | File chính | Chế độ Render & Fetch dữ liệu |
| --- | --- | --- | --- |
| **Root & SEO** | `/` | `src/app/page.tsx`, `home-client.tsx` | SSR shell + JSON-LD (`WebSite`, `EducationalOrganization`); `HomeClient` fetch client `/courses`, `/progress/summary` |
| | `/robots.ts`, `/sitemap.ts` | `src/app/robots.ts`, `src/app/sitemap.ts` | Dynamic `sitemap.ts` fetch `/courses`, `/reading/passages`, `/reading/translation-sets` |
| | Global UI boundaries | `error.tsx`, `not-found.tsx`, `(practice)/loading.tsx` | Client error boundary / 404 |
| **Auth** | `/login`, `/register` | `(auth)/login/page.tsx`, `(auth)/register/page.tsx` | Client form + hiệu ứng sách 3D (`BookAuthLayout`), Google OAuth |
| | `/api/auth/[...nextauth]` | `api/auth/[...nextauth]/route.ts` | Route Handler NextAuth (`GET`, `POST`) |
| **Learn** | `/courses` | `(learn)/courses/{page.tsx,CoursesClient.tsx}` | ISR 3600 (`GET /courses`) + client re-fetch |
| | `/lessons/[slug]` | `(learn)/lessons/[slug]/{page.tsx,LessonDetailClient.tsx}` | ISR 3600 (`GET /lessons/:slug`, `/kanji`); bỏ `initialData` khi có token để mở khóa Pro |
| | `/kanji` | `(learn)/kanji/{page.tsx,KanjiClient.tsx}` | ISR 3600 (`GET /kanji/filters`, `/kanji`) + luyện viết nét SVG |
| | `/vocabulary`, `/grammar` | `(learn)/vocabulary/page.tsx`, `(learn)/grammar/page.tsx` | Redirect sang `/search?type=vocab` và `/search?type=grammar` |
| | `/grammar/practice` | `(learn)/grammar/practice/page.tsx` | Client fetch `/grammar/exercises/practice`, `/grammar/exercises/check` |
| | `/conjugation` | `(learn)/conjugation/{page.tsx,ConjugationStudioClient.tsx}` | 100% client engine từ `src/lib/japanese-conjugator.ts` |
| | `/reading` | `(learn)/reading/{page.tsx,ReadingHubClient.tsx}` | ISR 3600 (`passages`, `translation-sets`) + client re-fetch khi có session |
| | `/reading/[slug]` | `(learn)/reading/[slug]/{page.tsx,ReadingPassageClient.tsx}` | ISR 3600 + `POST /reading/passages/:slug/submit` |
| | `/reading/translate/[slug]` | `(learn)/reading/translate/[slug]/{page.tsx,TranslationSetClient.tsx}` | ISR 3600 + `POST /reading/translation-items/:id/check` |
| | `/search` | `(learn)/search/page.tsx` | Client search (`/search`, `/search/universal`) + lịch sử `localStorage` |
| | `/video` | `(learn)/video/{page.tsx,VideoImmersionClient.tsx}` | Tĩnh 50 bài (`src/data/video-lessons.ts`), YouTube nocookie + TTS |
| | `/ai-tutor` | `(learn)/ai-tutor/page.tsx` | Dynamic `AdaptiveVoiceTutor` (`ssr: false`), gửi audio/text tới `/ai/voice-tutor/turn` |
| | `/placement-test` | `(learn)/placement-test/page.tsx` | Client `/ai/placement-test/{questions,status,submit}`, gọi `update()` sync JLPT |
| **Practice** | `/flashcard` | `(practice)/flashcard/page.tsx` | FSRS SRS (`/srs/due`, `/srs/review`, offline queue) + luyện nghe |
| | `/games` | `(practice)/games/{page.tsx,GamesArcadeClient.tsx}` | ISR 3600 (`/vocabulary`, `/grammar`) + 4 WebGL 3D games + 4 Matsuri games |
| | `/jlpt/[level]` | `(practice)/jlpt/[level]/page.tsx` | Client fetch `/tests?level=...` & `/tests/readiness/:level` |
| | `/quiz/[testId]` | `(practice)/quiz/[testId]/page.tsx` | Client fetch `/tests/:id`, nộp bài `POST /tests/:id/attempt` |
| | `/quiz/adaptive/[level]` | `(practice)/quiz/adaptive/[level]/page.tsx` | Client IRT CAT `POST /tests/adaptive/start`, `POST /tests/adaptive/answer` |
| **User (Protected)** | `/dashboard`, `/progress`, `/settings` | `(user)/*/page.tsx` | Bảo vệ bởi `middleware.ts`. Gọi `/progress/summary`, `/progress/daily-plan`, `/users/me` |
| **Pricing & Legal** | `/pricing`, `/about`, `/contact`, `/privacy`, `/terms` | `app/*/page.tsx` | `/pricing`: checkout VietQR / SePay, báo CK, hủy đơn, polling trạng thái |
| **Admin (Protected)** | `/admin/lessons`, `/admin/vocabulary`, `/admin/orders`, `/admin/users` | `app/admin/{layout.tsx,*/page.tsx}` | Bảo vệ bởi `middleware.ts` (`role === 'ADMIN'`). **Lưu ý: thiếu `/admin/page.tsx`** |

---

### 1.4. Components Frontend chính (`frontend/src/components/**`)

- **Shell & Điều hướng:** `providers.tsx` (`SessionProvider`, `QueryClientProvider`, `OfflinePwaBootstrap`), `app-shell.tsx` (Topbar, Shoji Auto-Collapse `bamboo-sidebar.tsx`, Modal mời làm Placement Test, Footer, Mobile Dock), `navigation-progress.tsx`, `pro-paywall.tsx`, `common/SearchParamsSync.tsx`.
- **Auth & Chuyển cảnh sách 3D:** `auth/{AuthBookTransitionContext, BookAuthLayout, BookCoverFaces, GoogleAuthButton}.tsx`.
- **Nền & Hiệu ứng 3D toàn trang:**
  - `japanese/HaruFullWeb3DBackdrop.tsx` + `HaruJapan3DBuilders.ts`: cảnh 3D Nhật Bản nhiều hồi (Núi Phú Sĩ, Hồ Kawaguchiko, Cổng Senbon Torii, Chùa Ngũ Trùng, Rừng Trúc, Kyoto, Anh đào & Hạc giấy).
  - `japanese/HaruSkyFlight3DStage.tsx`: lớp HUD trong suốt trên hero đồng bộ theo tiến độ cuộn GSAP/ScrollTrigger.
  - `japanese/ScholarShaders3D.tsx`: shader nền gỗ & cánh đào cho màn hình học bài (`/lessons/[slug]`).
  - `japanese/MotionEngine.tsx`: `RouteColorThemeSync`, `RouteAtmosphereBadge`, `PageStageTransition`, `SmoothScrollProvider` (Lenis + ScrollTrigger), `HaruStageSpotlight` (đèn chiếu hover desktop), `GsapMagneticCta`, `JapanSpatialParallaxStage`.
  - `japanese/JapanJourneyGlobe3D.tsx` (`cobe`), `WebGLKanjiStage3D.tsx` (khối lập phương Kanji Three.js), `Interactive3D.tsx`.
- **Vở học 3D & Nội dung học:** `japanese/{LessonNotebook, NotebookHardcoverShell, NotebookInkLayer, NotebookInteriorPages, LessonAudioStudio, LessonSelector3D, GrammarDeepBreakdown, KanjiCard, KanjiStroke, KanjiWritingStudio, PitchAccentBadge, SpeakButton, RubyText, FuriganaText, JapaneseInput}.tsx`.
- **AI & Luyện nói:** `japanese/{HaruAiChatbox, AdaptiveVoiceTutor, VoiceLiveComponents, AiListeningStudio, SenseiWeaknessCoach, DailyStudyPlanCard, HaruAiAvatar3D, ColdStartNotice}.tsx`.
- **Games & Dashboard & UI:** `games/{LanternShooter3DGame, ToriiGateRunner3DGame, VocabStackTower3DGame, MatsuriGames, webgl-game-helpers}`, `dashboard/WeeklyActivityChart.tsx`, `vocabulary/{VocabFlashcards, VocabGames}.tsx`, `ui/{badge, button, card, dialog, input}.tsx`.

---

### 1.5. Backend API Endpoints (`backend/src/modules/**`, prefix `/api`)

| Controller & Prefix | Endpoints chính | Guard / Auth | Service |
| --- | --- | --- | --- |
| `AppController` (`/api`) | `GET /`, `GET /ping`, `GET /health` | Public | `AppService`, `PrismaService`, `RedisService`, `CacheService` |
| `AuthController` (`/api/auth`) | `POST /register`, `POST /login`, `POST /oauth`, `GET /me` | `/oauth` kiểm tra header `x-oauth-bridge-secret`; `/me` dùng `JwtAuthGuard` | `AuthService` |
| `UsersController` (`/api/users`) | `GET /me`, `PATCH /me`, `DELETE /me` | `JwtAuthGuard` | `UsersService` |
| `CoursesController` (`/api/courses`) & `LessonsController` (`/api/lessons`) | `GET /courses?level=`, `GET /lessons/:slug`, `POST /lessons/:slug/comments` | `GET` dùng `OptionalJwtAuthGuard`; `POST comments` dùng `JwtAuthGuard` | `LessonsService` |
| `VocabularyController` (`/api/vocabulary`) | `GET /filters`, `GET /` | `OptionalJwtAuthGuard` (che nghĩa/ví dụ nếu bài Pro) | `VocabularyService` |
| `KanjiController` (`/api/kanji`) | `GET /filters`, `GET /` (`lite=1`), `GET /:id` | Public | `KanjiService` |
| `GrammarController` (`/api/grammar`) | `GET /filters`, `GET /`, `GET /exercises/practice`, `POST /exercises/check`, `GET /:id/exercises` | `OptionalJwtAuthGuard` (chặn `403 PRO_REQUIRED` với mẫu Pro) | `GrammarService` |
| `ReadingController` (`/api/reading`) | `GET /passages`, `GET /passages/:slug`, `POST /passages/:slug/submit`, `GET /translation-sets`, `GET /translation-sets/:slug`, `POST /translation-items/:id/check` | `OptionalJwtAuthGuard` (mở miễn phí N5 Bài 01–05; AI chấm layer-2 yêu cầu `user.id`) | `ReadingService` (+ `AiService`) |
| `SearchController` (`/api/search`) | `GET /universal`, `GET /` | `OptionalJwtAuthGuard` | `SearchService` |
| `SrsController` (`/api/srs`) | `GET /due`, `POST /enroll/:lessonId`, `POST /enroll-level/:level`, `POST /review` | `JwtAuthGuard` (chặn Pro ở bài Pro & cấp N3–N1) | `SrsService` |
| `TestsController` (`/api/tests`) | `GET /`, `GET /readiness/:level`, `POST /adaptive/start`, `POST /adaptive/answer`, `GET /:id`, `POST /:id/attempt` | `GET /` Public; `/:id/attempt` `JwtAuthGuard`; còn lại `OptionalJwtAuthGuard` | `TestsService` |
| `ProgressController` (`/api/progress`) | `GET /summary`, `GET /daily-plan`, `POST /complete` | `JwtAuthGuard` | `ProgressService` |
| `AiController` (`/api/ai`) | `GET/Dismiss/Submit placement-test/*`, `GET placement-test/questions`, `GET voice-tutor/quota`, `POST voice-tutor/turn`, `GET weaknesses`, `POST remedial-drill`, `POST listening-generate`, `POST voice-roleplay`, `GET/PATCH/DELETE profile`, `GET roleplay-scenarios` (Public), `GET quota`, `POST chat`, `POST chat/stream` (`OptionalJwtAuthGuard`) | `JwtAuthGuard` cho các route cá nhân/voice/drill/listening; `OptionalJwtAuthGuard` cho chat/quota | `AiService`, `VoiceTutorService`, `PlacementTestService`, `AiQuotaService` |
| `AudioController` (`/api/audio`) | `GET /tts?text=&lang=&gender=&style=` | `OptionalJwtAuthGuard` (`style=sensei`, `lang=vi`, hoặc guest `>100` ký tự -> `401`) | `AudioService` |
| `BillingController` (`/api/billing`) | `GET /config`, `GET /plans`, `GET /status`, `POST /checkout`, `POST /orders/:id/report-transfer`, `POST /orders/:id/cancel`, `POST /orders/:id/confirm` (bị chặn `403`), `POST /webhook/bank`, `POST /webhooks/sepay` | `JwtAuthGuard` cho `/status`, `/checkout`, `/orders/*`; Webhook dùng secret header (`Apikey` / `x-webhook-secret`) | `BillingService` |
| `AdminController` (`/api/admin`) | CRUD `lessons`, `vocabulary`, `kanji`, `grammar`; `GET /users`, `PATCH /users/:id/{role,plan}`; `GET /orders`, `PATCH /orders/:id/{approve,reject}` | `JwtAuthGuard` + `RolesGuard` (`@Roles(Role.ADMIN)`) | `LessonsService`, `VocabularyService`, `KanjiService`, `GrammarService`, `UsersService`, `BillingService` |
| `UploadsController` (`/api/admin/upload`) | `POST /` (multipart field `file`, max `10MB`) | `JwtAuthGuard` + `RolesGuard` (`@Roles(Role.ADMIN)`) | Disk storage (`multer`) |

---

### 1.6. Prisma Schema (`backend/prisma/schema.prisma`)

- **7 Enums:** `Role` (`STUDENT`, `ADMIN`), `PlanTier` (`FREE`, `PRO`), `SubscriptionStatus` (`PENDING`, `ACTIVE`, `CANCELLED`, `EXPIRED`), `ExerciseType` (`CHOICE`, `FILL_BLANK`), `JlptLevel` (`N5`–`N1`), `ProgressStatus` (`NOT_STARTED`, `IN_PROGRESS`, `COMPLETED`), `TestType` (`VOCAB`, `GRAMMAR`, `KANJI`, `LISTENING`, `MOCK_JLPT`).
- **16 Models & Quan hệ chính:**
  - `User` -> `progress` (`UserProgress`), `srsCards` (`SrsCard`), `attempts` (`TestAttempt`), `comments` (`Comment`), `orders` (`SubscriptionOrder`), `practiceAttempts` (`UserPracticeAttempt`). Lưu thêm `aiMemoryNote`, `streakDays`, `lastStudyDate`, `proExpiresAt`, `jlptLevel`.
  - `SubscriptionOrder`: `userId`, `transferCode @unique`, `sepayTransactionId? @unique`, `status`, `amountVnd`, `gateway`, `referenceCode`. Index: `[userId, createdAt]`, `[status]`, `[createdAt]`.
  - `Course` -> `lessons` (`Lesson`). Index: `[level, order]`.
  - `Lesson` -> `vocabulary`, `grammar`, `tests`, `progress`, `comments`. Index: `[courseId, order]`.
  - `Vocabulary` <-> M2M `Kanji`; `Vocabulary` -> `SrsCard`. Index: `[word]`, `[reading]`, `[level]`, `[lessonId, orderIndex]`.
  - `Kanji`: `char @unique`, `strokesSvg Json?`, `mnemonicVi?`. Index: `[level]`.
  - `Grammar` -> `exercises` (`GrammarExercise`). Index: `[level]`, `[pattern]`, `[lessonId, orderIndex]`, `[level, difficulty, orderIndex]`.
  - `Test` -> `questions` (`Question`), `attempts` (`TestAttempt`). Index: `[level, type]`, `[lessonId]`.
  - `UserProgress`: `@@unique([userId, lessonId])`.
  - `SrsCard`: trường FSRS & SM-2 (`stability`, `difficulty`, `state`, `reps`, `ease`, `interval`, `lapses`, `dueDate`). `@@unique([userId, vocabId])`, `@@index([userId, dueDate])`.
  - `Comment`: self-relation `CommentReplies` (`parentId?`). `@@index([lessonId, createdAt])`.
  - `ReadingPassage` -> `questions` (`ReadingQuestion` với `@@unique([passageId, orderIndex])`). `@@index([level, orderIndex])`.
  - `TranslationSet` -> `items` (`TranslationItem` với `@@unique([setId, orderIndex])`). `@@index([level, difficulty, orderIndex])`.
  - `UserPracticeAttempt`: lưu lịch sử luyện đọc / dịch / kết quả placement test (`type`, `targetId`, `score`, `passed`, `meta Json?`). Index: `[userId, type, targetId]`, `[userId, passed]`.

---

### 1.7. Danh sách Biến Môi trường (`.env` / `.env.example` / `.env.prod.example` / Code)

> **Lưu ý bảo mật:** Chỉ liệt kê tên biến và vai trò theo code thực tế, không ghi giá trị bí mật.

| Nhóm | Tên biến | Nơi đọc & Giá trị mặc định / Vai trò |
| --- | --- | --- |
| **PostgreSQL** | `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `DATABASE_URL`, `SKIP_DB_CONNECT` | `schema.prisma:7`, `docker-compose.prod.yml:6-8`, `prisma.service.ts:10` |
| **Redis** | `REDIS_URL` | `redis.service.ts:25` (rỗng hoặc `off` -> chạy RAM cục bộ `fallback_memory`) |
| **Auth & Security** | `JWT_SECRET`, `JWT_EXPIRES_IN`, `NEXTAUTH_SECRET`, `AUTH_SECRET`, `NEXTAUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `TRUST_CLOUDFLARE_PROXY` | `auth.module.ts`, `auth.controller.ts:45`, `frontend/src/lib/auth.ts:10,52,62`, `security.middleware.ts:40` |
| **Network & Build** | `PORT`, `NODE_ENV`, `HOSTNAME`, `FRONTEND_URL`, `INTERNAL_API_URL`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_DIRECT_API_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `ENABLE_APP_GZIP`, `DISABLE_NEXT_COMPRESS`, `NEXT_STANDALONE`, `UPLOAD_DIR` | `main.ts`, `next.config.ts`, `api-client.ts`, `site-config.ts`, `uploads.controller.ts`, `Dockerfiles` |
| **AI Providers & Quota** | `GEMINI_API_KEY`, `GEMINI_MODEL`, `GEMINI_TTS_MODEL`, `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`, `GROQ_API_KEY`, `GROQ_MODEL`, `OLLAMA_BASE_URL`, `OLLAMA_MODEL`, `POLLINATIONS_API_KEY`, `AI_DAILY_LIMIT_FREE`, `AI_DAILY_LIMIT_PRO`, `AI_GLOBAL_DAILY_LIMIT`, `VOICE_DAILY_LIMIT_FREE`, `VOICE_DAILY_LIMIT_PRO`, `VOICE_GLOBAL_DAILY_LIMIT` | `ai.service.ts`, `voice-tutor.service.ts`, `placement-test.service.ts`, `search.service.ts`, `audio.service.ts`, `ai-quota.service.ts:78-89` (mặc định 30/300/5000 và 5/60/1500) |
| **Audio / TTS** | `AUDIO_CACHE_MAX_ENTRIES`, `TTS_PRO_DAILY_LIMIT`, `TTS_FREE_DAILY_LIMIT`, `TTS_GUEST_DAILY_LIMIT` | `audio.service.ts` (cache RAM 40 prod / 800 dev; limit 800 Pro / 120 Free / 40 Guest) |
| **Thanh toán & SePay** | `ENABLE_PRO_BILLING`, `SEPAY_WEBHOOK_SECRET`, `SEPAY_ACCOUNT_NUMBER`, `SEPAY_BANK_CODE`, `SEPAY_ACCOUNT_NAME`, `BANK_WEBHOOK_SECRET`, `BANK_CODE`, `BANK_NAME`, `BANK_ACCOUNT_NO`, `BANK_ACCOUNT_NAME` | `access.ts:39`, `billing.service.ts:96-105, 429, 455` |

---

## 2. Luồng hoạt động (User & Data Flow)

### 2.1. Luồng Khởi tạo, Đăng nhập (Credentials / Google OAuth) & Phân quyền Route

1. Trình duyệt mở trang: `RootLayout` nạp `Providers` (`frontend/src/components/providers.tsx`). Component `OfflinePwaBootstrap` đăng ký `/sw.js`, gọi `GET /ping` (giới hạn mỗi 10 phút qua `sessionStorage`) để đánh thức backend, đồng bộ `session.accessToken` cho bộ phát âm (`setClientSpeechToken`), và replay hàng đợi ôn tập offline nếu có.
2. Nếu người dùng truy cập `/dashboard/*`, `/progress/*`, `/settings/*`, `/admin/*`: `frontend/src/middleware.ts` (`withAuth`) kiểm tra JWT cookie của NextAuth. Nếu thiếu token -> chuyển về `/login`; nếu vào `/admin/*` mà `token.role !== "ADMIN"` -> chuyển về `/dashboard`.
3. Khi đăng nhập Email/Mật khẩu: Form gọi `signIn("credentials")` -> NextAuth server gửi `POST ${API_URL}/auth/login` -> `AuthService` kiểm tra khóa chống brute-force (`auth:fail:*`, `auth:lock:*`), đối chiếu `bcryptjs` -> ký Bearer `accessToken`.
4. Khi đăng nhập Google: `signIn("google")` -> Google xác thực xong -> callback `signIn` của NextAuth gọi `POST ${API_URL}/auth/oauth` kèm header `x-oauth-bridge-secret` (ký bằng `JWT_SECRET`) -> NestJS upsert `User` và trả `accessToken`. NextAuth lưu `accessToken`, `role`, `plan`, `proExpiresAt`, `jlptLevel` vào NextAuth JWT và đưa ra client qua `session.accessToken`.

```mermaid
sequenceDiagram
    actor U as "User (Browser / PWA)"
    participant MW as "Next.js Middleware"
    participant NA as "NextAuth (/api/auth/*)"
    participant GG as "Google OAuth"
    participant NX as "Nginx / Next Rewrites"
    participant BE as "NestJS AuthController"
    participant RD as "Redis (or RAM Fallback)"
    participant PG as "PostgreSQL (Prisma)"

    U->>MW: "Truy cap /dashboard hoac /admin"
    alt "Chua co NextAuth JWT cookie"
        MW-->>U: "Redirect -> /login"
    else "Co cookie, sai role /admin"
        MW-->>U: "Redirect -> /dashboard"
    end

    alt "Dang nhap Email + Password"
        U->>NA: "signIn credentials"
        NA->>BE: "POST /api/auth/login"
        BE->>RD: "Kiem tra auth:lock:* / auth:fail:*"
        BE->>PG: "user.findUnique(email) + bcrypt.compare"
        BE-->>NA: "{ accessToken, user }"
    else "Dang nhap Google OAuth"
        U->>NA: "signIn google"
        NA->>GG: "OAuth Authorization Code Flow"
        GG-->>NA: "Profile (email, name, image)"
        NA->>BE: "POST /api/auth/oauth (x-oauth-bridge-secret)"
        BE->>PG: "user.upsert(email)"
        BE-->>NA: "{ accessToken, user }"
    end
    NA-->>U: "Set NextAuth JWT Cookie & Session"

    U->>NX: "API Request (/api/*, Bearer accessToken)"
    NX->>BE: "Forward (Auth + RateLimit + JwtAuthGuard)"
    BE->>RD: "Check cache auth:user:{id} (15s)"
    BE->>PG: "Query / Mutation"
    BE-->>U: "{ data, meta? } (ResponseInterceptor)"
```

---

### 2.2. Luồng Học tập, Cache & Ôn tập FSRS Offline

- **Public ISR vs Client Unlock:** Các trang catalog/chi tiết (`/courses`, `/lessons/[slug]`, `/kanji`, `/reading`, `/reading/[slug]`, `/reading/translate/[slug]`, `/games`) render sẵn bản Public qua `fetchPublicApiEnvelope` (`revalidate = 3600`). Khi user đã đăng nhập (`session.accessToken`), client chủ động gọi lại API có Bearer token để NestJS `OptionalJwtAuthGuard` + `hasProAccess` kiểm tra `plan`/`proExpiresAt` và trả nội dung đầy đủ thay vì bản che/preview.
- **Lớp Cache Backend:** Các service tĩnh (`Courses`, `Lessons`, `Vocabulary`, `Grammar`, `Kanji`) bọc truy vấn bằng `CacheService.getOrSet()` (L1 Map 2000 keys + L2 Redis `cache:*`, chống thundering herd qua `inflight` Map).
- **FSRS & Offline Queue:** Khi review thẻ ở `/flashcard`, client `POST /api/srs/review` -> `SrsService.reviewCard` tính lịch `calculateFsrs()`, cập nhật `SrsCard` & `User.streakDays` trong `PostgreSQL`, và xóa cache `progress:summary:${userId}`. Nếu mất mạng, payload được xếp hàng trong `localStorage` (`haru_srs_offline_queue_v1`) và tự đồng bộ khi có mạng lại (`Providers`).

```mermaid
flowchart LR
    UI["Client UI (/lessons, /flashcard, /reading)"] -->|Public ISR| SSR["Next Server fetchPublicApiEnvelope"]
    UI -->|Authenticated Axios| API["api-client.ts (/api/* or Direct Bypass)"]
    API -->|Bearer JWT| GUARD["JwtAuthGuard / OptionalJwtAuthGuard"]
    GUARD --> SVC["NestJS Service (Lessons / SRS / Reading)"]
    SVC --> CACHE{"CacheService L1 RAM + L2 Redis"}
    CACHE -->|Hit| RES["ResponseInterceptor { data }"]
    CACHE -->|Miss| DB[("PostgreSQL via Prisma")]
    DB --> CACHE
    UI -.->|Offline SRS fallback| LS["localStorage Queue + /sw.js Cache"]
    LS -.->|Online event| API
```

---

### 2.3. Luồng Voice Tutor AI & Thanh toán tự động SePay Webhook

1. **Voice Tutor (`/ai-tutor` -> `POST /api/ai/voice-tutor/turn`):** Client thu âm qua `MediaRecorder` + kiểm tra ngưỡng RMS qua `AudioContext` -> gửi audio/text + `sessionId` + `lessonId`. Backend kiểm tra Pro lock nếu là bài học Pro -> đọc lịch sử phiên từ Redis (`voice_session:{userId}:{sessionId}`, TTL 2h, tối đa 10 lượt) + ngữ cảnh từ vựng/ngữ pháp bài học + từ FSRS đến hạn từ PostgreSQL -> gọi **Gemini Multimodal `generateContent`** -> lưu trạng thái phiên mới, trừ quota AI & Voice (`AiQuotaService`), trả JSON + kích hoạt phát âm qua `/api/audio/tts` (cache Redis 7 ngày `tts:v1:<sha256>` -> fallback `msedge-tts` / Google TTS).
2. **Thanh toán Pro SePay (`/pricing` -> `POST /api/billing/webhooks/sepay`):** User gọi `POST /api/billing/checkout` -> sinh đơn `PENDING` với mã `NIHON-XXXXXX` và ảnh VietQR `img.vietqr.io`. Khi tiền về ngân hàng, SePay gửi `POST /api/billing/webhooks/sepay` kèm header `Authorization: Apikey <secret>`. `BillingService.handleSepayWebhook` kiểm tra `timingSafeCompare`, `transferType === "in"`, `SEPAY_ACCOUNT_NUMBER`, khớp mã `NIHON-...`, kiểm tra đủ tiền, chạy **`$transaction`** (`findUnique(sepayTransactionId)` + `updateMany` điều kiện `status: PENDING`) để nâng cấp `User.plan = PRO` + cộng `proExpiresAt`, đồng thời xóa cache `auth:user:*` và `progress:summary:*`.

```mermaid
sequenceDiagram
    actor U as "Học viên"
    participant FE as "Frontend (/pricing, /ai-tutor)"
    participant BE as "NestJS Backend"
    participant RD as "Redis"
    participant DB as "PostgreSQL"
    participant GM as "Google Gemini + TTS"
    participant SP as "SePay Webhook"

    Note over U,GM: "Luong A: Voice Tutor 1-1"
    U->>FE: "Thu am noi qua MediaRecorder"
    FE->>BE: "POST /api/ai/voice-tutor/turn (Bearer JWT)"
    BE->>RD: "Lay voice_session:{userId}:{sessionId}"
    BE->>DB: "Lay Vocabulary/Grammar bai hoc & FSRS due"
    BE->>GM: "POST :generateContent (Multimodal Audio JSON)"
    GM-->>BE: "Transcript, detectedLevel, replyJa, correction, missions"
    BE->>RD: "Cap nhat session & tru quota UTC+7"
    BE-->>FE: "JSON response"
    FE->>BE: "GET /api/audio/tts?text=replyJa"
    BE-->>FE: "MP3 Audio (Redis cache / Edge TTS / Gemini TTS)"

    Note over U,SP: "Luong B: Thanh toan tu dong SePay"
    U->>FE: "Chon Pro 1 Thang / 1 Nam"
    FE->>BE: "POST /api/billing/checkout"
    BE->>DB: "Tao SubscriptionOrder (PENDING, NIHON-XXXXXX)"
    BE-->>FE: "Hien thi QR img.vietqr.io"
    SP->>BE: "POST /api/billing/webhooks/sepay (Authorization: Apikey ...)"
    BE->>DB: "$transaction: check sepayTransactionId + updateMany(PENDING->ACTIVE) + update User(PRO)"
    BE->>RD: "Invalidate auth:user:{id} & progress:summary:{id}"
    BE-->>SP: "HTTP 200 { matched: true }"
```

---

## 3. Sơ đồ Kết nối (Connections Architecture)

```mermaid
flowchart LR
    Browser["Browser / Mobile PWA (/sw.js, localStorage)"]
    Nginx["Nginx Reverse Proxy (:80 / :443, gzip)"]
    FE["Next.js 16 SSR & Auth (:3000)"]
    BE["NestJS 11 REST & SSE (:3001)"]
    PG[("PostgreSQL 16/18 (:5432/5433)")]
    RD[("Redis 7 (:6379)")]
    ExtAuth["Google OAuth (accounts/oauth2.googleapis.com)"]
    ExtAI["LLM: Gemini / OpenAI / Groq / Ollama / Pollinations"]
    ExtTTS["Audio: msedge-tts WS / Google Translate TTS"]
    ExtRef["Knowledge: MyMemory API / vi.wikipedia.org"]
    ExtPay["Payment: SePay Webhook -> Backend | Frontend -> img.vietqr.io"]

    Browser -->|"HTTP/HTTPS"| Nginx
    Nginx -->|"/ , /_next/* , /api/auth/*"| FE
    Nginx -->|"/api/* , /uploads/*"| BE
    Browser -.->|"Direct Bypass /ai/*, /audio/*, /ping (optional env)"| BE
    FE -->|"Next Rewrites & Server Fetch (HTTP, x-oauth-bridge-secret)"| BE
    FE -->|"OAuth2 HTTPS"| ExtAuth
    Browser -->|"HTTPS IMG & Iframe"| ExtPay
    BE -->|"Prisma TCP/TLS"| PG
    BE -->|"ioredis TCP/TLS"| RD
    BE -->|"HTTPS REST / SSE (?key=)"| ExtAI
    BE -->|"WSS / HTTPS"| ExtTTS
    BE -->|"HTTPS GET"| ExtRef
    ExtPay -->|"HTTPS POST (Authorization: Apikey)"| BE
```

### Bảng chi tiết các kết nối & giao thức

| Kết nối | Giao thức / Cơ chế | Xác thực / Bảo mật | File phụ trách chính |
| --- | --- | --- | --- |
| **Browser <-> Next.js (`:3000`)** | HTTP/HTTPS, NextAuth Cookie (`jwt`), Axios (`/api/*`), SW `/sw.js` | NextAuth JWE cookie + `middleware.ts` (`withAuth`), CSP trong `next.config.ts` | `frontend/src/lib/api-client.ts`, `frontend/src/middleware.ts`, `frontend/next.config.ts` |
| **Browser <-> NestJS (`:3001`)** *(khi bật `NEXT_PUBLIC_DIRECT_API_URL`)* | HTTPS REST/SSE bỏ qua proxy Next đối với `/ai*`, `/audio*`, `/ping` | `Authorization: Bearer <accessToken>` + CORS whitelist `FRONTEND_URL` | `frontend/src/lib/api-client.ts:11-41`, `backend/src/main.ts:69-91` |
| **Nginx <-> FE / BE (`prod`)** | HTTP keepalive (`32`), định tuyến regex tách `/api/auth/(register\|login\|me\|oauth)` khỏi NextAuth `/api/auth/*`, tăng timeout `120s` cho `/api/ai/` & `/api/audio/` | `X-Real-IP`, `X-Forwarded-For`, `CF-Connecting-IP`, `client_max_body_size 12m` | `nginx/default.conf:1-96` |
| **NextAuth Server <-> NestJS Auth** | HTTP/HTTPS `POST /api/auth/login`, `POST /api/auth/oauth`, `GET /api/auth/me` | Shared secret header `x-oauth-bridge-secret` (`OAUTH_BRIDGE_SECRET` hoặc `JWT_SECRET`, fail-closed ở prod) | `frontend/src/lib/auth.ts`, `backend/src/modules/auth/auth.controller.ts` |
| **NestJS <-> PostgreSQL** | TCP via `@prisma/client` (`DATABASE_URL`) | DB credentials | `backend/src/prisma/prisma.service.ts`, `backend/prisma/schema.prisma` |
| **NestJS <-> Redis** | TCP via `ioredis` (`REDIS_URL`, timeout `1300ms`, fallback RAM) | Cache `cache:*`, rate-limit `rl:*`, lock đăng nhập `auth:*`, TTS `tts:v1:*`, voice session `voice_session:*`, quota | `backend/src/common/redis/redis.service.ts`, `backend/src/common/cache/cache.service.ts` |
| **Next.js / Browser <-> Google OAuth** | OAuth 2.0 HTTPS (`accounts.google.com`, `oauth2.googleapis.com`) | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | `frontend/src/lib/auth.ts:52-59`, `frontend/src/components/auth/GoogleAuthButton.tsx` |
| **NestJS <-> Gemini & LLM Providers** | HTTPS `fetch` (`:generateContent`, `:streamGenerateContent?alt=sse`, OpenAI/Groq chat completions, Ollama/Pollinations) | API key qua URL query `?key=` (Gemini) hoặc header Bearer | `backend/src/modules/ai/*.ts`, `search/search.service.ts`, `audio/audio.service.ts` |
| **NestJS <-> Edge / Google TTS** | WebSocket (`msedge-tts`) & HTTPS `GET` (`translate.google.com/translate_tts`) | Không cần API key; giới hạn quota theo user/IP & cache 7 ngày | `backend/src/modules/audio/audio.service.ts:236-346` |
| **SePay / Bank <-> NestJS Billing** | Webhook `POST /api/billing/webhooks/sepay` & `/webhook/bank`; Frontend hiển thị ảnh VietQR `img.vietqr.io` | `Authorization: Apikey <SEPAY_WEBHOOK_SECRET>` hoặc `x-webhook-secret` (`timingSafeCompare`) | `backend/src/modules/billing/billing.controller.ts`, `billing.service.ts`, `frontend/src/app/pricing/page.tsx` |

---

## 4. Điểm Rủi ro, Nợ kỹ thuật & Trạng thái Dọn mã

### 4.1. Các vấn đề Bảo mật & Lỗi vừa được khắc phục (đợt Clean & Hardening)

- **Đã sửa bug mất dữ liệu Zod v4 `.partial()` + `.default()` trên Admin `PATCH`:** Tách schema `update*Schema` không dính `.default(...)` tại `lessons.schemas.ts`, `vocabulary.service.ts`, `kanji.service.ts`, `grammar.service.ts` và gắn `ZodValidationPipe` cho `AdminController.rejectOrder`.
- **Đã tách `OAUTH_BRIDGE_SECRET` & xóa STK thật khỏi repo công khai:** `frontend/src/lib/auth.ts` + `auth.controller.ts` hỗ trợ `OAUTH_BRIDGE_SECRET` (fail-closed ở production); toàn bộ STK ngân hàng chuyển sang đọc qua env & `GET /api/billing/config` (`paymentBank`), xóa sạch mật khẩu mặc định khỏi `README.md` và chặn `seed.ts` tạo tài khoản yếu ở production.
- **Đã chặn HTTP 500 `PrismaClientValidationError`:** `GlobalExceptionFilter` (`http-exception.filter.ts`) trả `400 BAD_REQUEST` (`INVALID_QUERY_PARAM`) khi query enum sai.
- **Đã sửa lỗi Frontend, Sitemap & Số liệu:** Thêm `frontend/src/app/admin/page.tsx` redirect `/admin/lessons`, xóa trùng `/search` trong `sitemap.ts`, gọi `stopJapaneseAudio()` khi dừng đọc toàn bài trong `ReadingPassageClient.tsx`, đồng bộ số liệu `HARU_STATS` trên `admin/users`, `grammar/practice`, `quiz/[testId]`, mở rộng regex `ai.service.ts` hỗ trợ đủ `Bài 01–80`.
- **Đã dọn File dư & Mã chết:** Gỡ `nihon.slnx`, `japan-fullweb-bg.webp`, `sm2.ts` / `sm2.spec.ts`, `courseFilterSchema`, `LESSONS_SEED`, 3 file `curriculum/n*-full-*.ts` không dùng, các export no-op (`BambooCordPins`, `HempCordTie`, `BambooScrollEndCap`, `BronzeBellIcon`, `ScholarStudyInkWashBackdrop`, `SakuraDriftLayer`, `Tilt3DLayer`, `MotionReveal`), gỡ `class-validator`/`class-transformer` thừa, tối ưu `.dockerignore` backend, viết lại `README.md` + `backend/README.md`.

### 4.2. Điểm Rủi ro & Nợ kỹ thuật còn tồn tại (cần lưu ý khi vận hành/mở rộng)

1. **Lộ Backend Bearer `accessToken` ra Client JS (`auth.ts:171`) + CSP `'unsafe-inline' 'unsafe-eval'` (`next.config.ts:27`):** `session.accessToken` đọc được từ `useSession()`. Dài hạn nên chuyển sang BFF/httpOnly cookie proxy thay vì đưa token thô ra JS trình duyệt.
2. **Chênh lệch Múi giờ UTC vs UTC+7 & Race condition nhẹ:**
   - `progress.service.ts` (`dailyGoal`) & `ai-quota.service.ts` tính theo **UTC+7**, nhưng `weeklyChart` (`progress.service.ts:258-293`) và `touchStreak` (`srs.service.ts`) cắt ngày theo **UTC** -> lệch 1 ngày trong khung `00:00`–`07:00` VN.
   - `UserPracticeAttempt` (`schema.prisma:395-410`) thiếu `@@unique([userId, type, targetId])` nên `reading.service.ts` & `placement-test.service.ts` dùng `findFirst -> create/update` có thể sinh dòng trùng khi gửi song song.
3. **Lỗ hổng nhỏ ở Rate Limit, Quota & Webhook:**
   - `RATE_RULES` (`security.middleware.ts:15-31`) để rate limit mặc định `/api/` tới `6000 req/min` cho nhiều endpoint nhạy cảm (`comments`, `tests/adaptive/*`, `reading/translation-items/:id/check`, `users/me`).
   - `SearchController.universal` (`search.controller.ts:14-17`) gọi Gemini chưa gắn `JwtAuthGuard` hay `AiQuotaService` (chỉ có IP limit 35/phút).
   - `AudioService` & `AiService` trừ quota trước khi chắc chắn upstream AI/TTS thành công hoặc nhánh offline; `audio.controller.ts:78` trả `Cache-Control: public` cho cả audio cần auth (`sensei`/`vi`).
   - `AuthService` fallback RAM `failedAttempts` chưa gắn TTL hết hạn cho các lượt `< 5`; `VoiceTutorService.activeTurns` khóa trong RAM process và chưa kiểm tra `AI_GLOBAL_DAILY_LIMIT`.
   - `handleBankWebhook` (`/api/billing/webhook/bank`) dùng `BANK_WEBHOOK_SECRET` và regex khác với `handleSepayWebhook`; `createCheckoutOrder` dùng `Math.random()` tạo `transferCode` không có retry khi đụng `P2002`.
   - `TestsController` gán chung `userKey = 'guest'` cho mọi phiên adaptive chưa đăng nhập; `UploadsController` chỉ kiểm tra đuôi file + MIME HTTP header (chưa kiểm tra magic bytes).
4. **Không có Initial Baseline Migration (`backend/prisma/migrations/`):** `migrations/` mới có 5 file SQL bổ sung (`20261210`–`20261215`), chưa có base migration tạo bảng lõi nên DB trống phải chạy `npx prisma db push` kèm `prisma/pg_trgm.sql` (chưa áp tự động).
5. **UX & Hiệu năng nâng cao:**
   - Nút "Lưu vào sổ từ" trên Trang chủ (`home-client.tsx`) mới lưu `useState` tạm; nhãn `"SRS SM-2"` vẫn còn trong text giao diện `flashcard/page.tsx` dù logic chạy FSRS.
   - Thiếu `global-error.tsx` & Error Boundary riêng cho các stage 3D WebGL; `next.config.ts` đặt `images: { unoptimized: true }`.
   - Các API Admin `listUsers`, `listOrders`, `listLessons` chưa phân trang; `LessonsService.getLessonBySlug` tải cả vocab/grammar trước khi cắt preview cho tài khoản Free.
   - Danh sách model Gemini vẫn phân tán tại nhiều file service (`ai.service.ts`, `voice-tutor.service.ts`, `search.service.ts`, `placement-test.service.ts`, `audio.service.ts`).
6. **File cục bộ & Khoảng trống E2E:**
   - `AUDIT_REPORT.md` và `backups/` vẫn giữ cục bộ (untracked/ignored).
   - `e2e/` (`16` tests) chưa bao phủ tự động `/ai-tutor` voice flow, `/flashcard` FSRS + offline replay, `/dashboard`/`/progress`/`/settings` xóa tài khoản, `/jlpt/[level]`, `/quiz/adaptive/[level]`, Google OAuth và Admin CRUD sau khi đăng nhập Admin.

