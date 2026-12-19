# Haru Japanese (`nihon`)

Nền tảng tự học tiếng Nhật toàn diện từ **JLPT N5 đến N1**, kết hợp giáo trình chuẩn hóa theo sách giáo khoa, **Vở học 3D lật trang**, thuật toán ghi nhớ ngắt quãng **FSRS**, **Gia sư Giọng nói AI Thích ứng**, không gian **WebGL 3D**, và cổng thanh toán tự động **SePay + VietQR**.

---

## Tổng quan tính năng chính

- **Lộ trình 80 bài học JLPT N5 → N1:**
  - `80` bài học (`N5`: Bài 01–25, `N4`: Bài 26–50, `N3`: Bài 51–60, `N2`: Bài 61–70, `N1`: Bài 71–80), giữ nguyên tắc thuần Hiragana/Katakana ở Bài 01–10 và mở dần Kanji theo số nét từ Bài 11.
  - **`8.666` từ vựng** kèm phát âm Neural TTS & Pitch Accent, **`956` mẫu ngữ pháp** (giải thích 4 tầng Dễ → Khó) + **`2.630` bài tập**, **`2.161` chữ Kanji** (`KanjiVG` luyện viết nét SVG + `58` bộ thủ), **`95` bộ đề thi** + bài thi thích ứng **IRT CAT**.
- **Đọc hiểu Trường văn & Luyện dịch Việt → Nhật (`/reading`):** `50` bài đọc hiểu (bật/tắt Furigana, dịch song song từng đoạn, tô sáng dẫn chứng) và `50` bộ / `350` câu luyện dịch chấm 2 lớp (deterministic + AI Sensei).
- **Xưởng Chia thể 14 dạng (`/conjugation`) & Rạp Video Song ngữ (`/video`):** Engine chia thể tự động, sổ tay trợ từ/số đếm/kính ngữ và `50` tập hội thoại song ngữ (`10` tập/cấp N5–N1).
- **Từ điển Tra cứu Hợp nhất (`/search`) & Ôn tập FSRS Offline PWA (`/flashcard`):** Tách thể động từ/tính từ, tra cứu phổ quát AI, lưu lịch sử, Service Worker (`/sw.js`) & đồng bộ thẻ ôn tập khi ngoại tuyến.
- **Hệ sinh thái AI Haru Sensei (`/ai-tutor`, `/placement-test`):** Test đầu vào 4 kỹ năng tự động đồng bộ cấp độ JLPT, Gia sư giọng nói thích ứng (`MediaRecorder` + phiên Redis 10 lượt + quota ngày UTC+7), chat SSE và phân tích điểm yếu.
- **Đấu trường Game 3D Matsuri (`/games`):** `4` đấu trường WebGL 3D (`three`, `cannon-es`) và `4` mini-game phản xạ từ vựng/trợ từ/Kana.
- **Thương mại hóa & Quản trị (`/pricing`, `/admin/*`):** Gói `Pro 1 Tháng` / `Pro 1 Năm` tích hợp QR VietQR và Webhook đối soát tự động SePay (idempotent `$transaction`), RBAC `GUEST` / `STUDENT` (`FREE`/`PRO`) / `ADMIN`.

---

## Kiến trúc & Công nghệ

| Tầng | Công nghệ sử dụng |
| --- | --- |
| **Frontend (`frontend/`)** | Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `^5`, Tailwind CSS `4.3.3`, NextAuth `^4.24.15` (`jwt`), TanStack Query `^5.108.4`, Zustand `^5.1.0`, Three.js / `cannon-es` / `ogl` / `cobe`, GSAP, Framer Motion, Lenis |
| **Backend (`backend/`)** | NestJS `^11.0.1` (`Express`), TypeScript `^5.7.3`, Prisma ORM `^6.19.3`, Passport JWT, `bcryptjs`, `zod` `^4.6.7`, `wanakana`, `msedge-tts` |
| **Cơ sở dữ liệu & Cache** | PostgreSQL (`16-alpine` dev / `18-alpine` prod), Redis (`7-alpine` qua `ioredis`, tự động fallback RAM cục bộ nếu ngắt Redis) |
| **Hạ tầng & Kiểm thử** | Docker Compose, Nginx Reverse Proxy (`nginx/default.conf`), GitHub Actions CI (`gitleaks`, `trivy`), Playwright E2E (`16` kịch bản), Jest, k6 |

> Xem chi tiết đầy đủ route, API endpoints, schema Prisma, sơ đồ luồng dữ liệu Mermaid và đánh giá rủi ro kỹ thuật tại [docs/SYSTEM_MAP.md](docs/SYSTEM_MAP.md).

---

## Cấu trúc thư mục

```text
nihon/
├── frontend/                  # Ứng dụng Next.js 16 (cổng 3000)
├── backend/                   # REST & SSE API NestJS 11 + Prisma (cổng 3001/api)
├── e2e/                       # Bộ kiểm thử Playwright E2E (16 tests)
├── docs/                      # Tài liệu hệ thống, API, ERD, QA & Security
├── nginx/                     # Cấu hình Nginx reverse proxy & gzip cho production
├── scripts/                   # Kịch bản đo tải k6
├── docker-compose.yml         # PostgreSQL 16 + Redis 7 cho môi trường phát triển
├── docker-compose.prod.yml    # Full stack production (postgres, redis, backend, frontend, nginx)
├── .env.prod.example          # Mẫu biến môi trường production
└── DEPLOY_PRODUCTION.md       # Hướng dẫn triển khai Docker + Nginx trên VPS
```

---

## Hướng dẫn cài đặt & chạy cục bộ (Local Development)

### 1. Khởi tạo PostgreSQL và Redis bằng Docker

```powershell
Set-Location E:\web2244\nihon
docker compose up -d
```

### 2. Cấu hình biến môi trường

Sao chép các file mẫu thành file cục bộ (tuyệt đối không commit file `.env` thật lên Git):
- Backend: sao chép `backend/.env.example` -> `backend/.env` và cập nhật `DATABASE_URL`, `JWT_SECRET` (ngẫu nhiên `>= 32` ký tự), `GEMINI_API_KEY`, cấu hình `SEPAY_*`.
- Frontend: sao chép `frontend/.env.example` -> `frontend/.env.local` và cập nhật `NEXTAUTH_SECRET`, `JWT_SECRET` (hoặc `OAUTH_BRIDGE_SECRET` khớp với Backend), `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (nếu dùng Google OAuth).

### 3. Khởi tạo Schema & Seed dữ liệu giáo trình

```powershell
Set-Location E:\web2244\nihon\backend
npm ci
npx prisma generate
npx prisma db push
npx prisma db execute --file prisma/pg_trgm.sql --schema prisma/schema.prisma
```

Để seed dữ liệu mẫu ở môi trường phát triển (`NODE_ENV=development`), đặt `SEED_ADMIN_PASSWORD` và `SEED_STUDENT_PASSWORD` trong `backend/.env` trước khi chạy:

```powershell
npx prisma db seed
```

### 4. Khởi chạy Backend & Frontend

```powershell
# Terminal 1 — Backend API (http://localhost:3001/api)
Set-Location E:\web2244\nihon\backend
npm run start:dev

# Terminal 2 — Frontend Web (http://localhost:3000)
Set-Location E:\web2244\nihon\frontend
npm ci
npm run dev
```

---

## Kiểm thử & Triển khai Production

- **Kiểm thử chất lượng & bảo mật:** Xem hướng dẫn chạy Jest, TypeScript, ESLint, Playwright E2E và k6 tại [docs/QA_AND_SECURITY.md](docs/QA_AND_SECURITY.md).
- **Triển khai Production:** Xem quy trình dựng container Docker Compose + Nginx + HTTPS tại [DEPLOY_PRODUCTION.md](DEPLOY_PRODUCTION.md).

---

## Quy ước Bảo mật Repository

- Không lưu khóa bí mật (`JWT_SECRET`, `OAUTH_BRIDGE_SECRET`, `NEXTAUTH_SECRET`, `GEMINI_API_KEY`, `SEPAY_WEBHOOK_SECRET`), mật khẩu tài khoản quản trị hay số tài khoản ngân hàng thật vào mã nguồn công khai hoặc file `.env.example`.
- Mọi secret triển khai đọc qua biến môi trường runtime (`.env`, `.env.local`, `.env.prod`) đã được loại trừ trong `.gitignore` và `.dockerignore`.
- Pipeline `.github/workflows/ci-security.yml` tự động chạy **Gitleaks** (quét toàn bộ lịch sử Git) và **Trivy** (quét lỗ hổng phụ thuộc) trên mọi pull request và lần đẩy lên `main`.
