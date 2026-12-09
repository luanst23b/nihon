# NihonGo — Full-Stack Japanese Learning Platform

Nền tảng học tiếng Nhật toàn diện theo lộ trình JLPT N5 → N1:
- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, TanStack Query, Zustand, React Hook Form + Zod, NextAuth, `wanakana`, `framer-motion`, `recharts`, Web Speech API (`ja-JP`).
- **Backend**: NestJS, TypeScript, Prisma ORM, PostgreSQL (`pg_trgm`), JWT Auth & Role Guards, SM-2 Spaced Repetition System, Auto-graded JLPT Quizzes.

## Cấu trúc thư mục

- `frontend/` — Ứng dụng web Next.js (cổng `3000`)
- `backend/` — REST API NestJS + Prisma (cổng `3001/api`)
- `docs/` — Tài liệu thiết kế ([api.md](docs/api.md), [erd.md](docs/erd.md), [roadmap.md](docs/roadmap.md))
- `docker-compose.yml` — PostgreSQL 16 + Redis 7 cho môi trường phát triển

## Hướng dẫn chạy local

### 1. Khởi tạo PostgreSQL
Dùng Docker:
```bash
docker compose up -d
```
Hoặc trỏ `DATABASE_URL` trong `backend/.env` tới PostgreSQL cục bộ của bạn.

### 2. Chạy Migration, `pg_trgm` và Seed dữ liệu N5 mẫu
```bash
cd backend
npx prisma db push
npx prisma db execute --file prisma/pg_trgm.sql --schema prisma/schema.prisma
npx prisma db seed
```

### 3. Chạy Backend (NestJS)
```bash
cd backend
npm run start:dev
```
API chạy tại `http://localhost:3001/api`.

### 4. Chạy Frontend (Next.js)
```bash
cd frontend
npm run dev
```
Mở `http://localhost:3000`.

### Tài khoản mẫu (sau khi chạy `prisma db seed`)
- **Học viên**: `hocvien@nihon.vn` / `CHANGE_ME_STUDENT_PASS`
- **Admin**: `admin@nihon.vn` / `CHANGE_ME_ADMIN_PASS`

