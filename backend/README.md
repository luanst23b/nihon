# Haru Japanese — Backend API (`NestJS 11 + Prisma + Redis`)

Dịch vụ REST & SSE API phục vụ nền tảng học tiếng Nhật **Haru Japanese** (`prefix: /api`, cổng mặc định `3001`).

## Kiến trúc chính

- **Framework:** NestJS `^11.0.1` (Express adapter) với `GlobalExceptionFilter`, `ResponseInterceptor` (`{ data, meta? }`), `ZodValidationPipe`.
- **Database ORM:** Prisma `^6.19.3` trên PostgreSQL (`backend/prisma/schema.prisma`, `16` models, `7` enums).
- **Cache & Rate Limit:** `RedisService` (`ioredis`) kết hợp fallback RAM tự động khi không kết nối Redis (`CacheService`, brute-force lockout, quota AI/TTS, phiên Voice Tutor).
- **Bảo mật:** JWT Bearer + `RolesGuard`, `x-oauth-bridge-secret` (tách biệt qua `OAUTH_BRIDGE_SECRET` hoặc `JWT_SECRET`), `timingSafeCompare`, xác thực `Authorization: Apikey` cho Webhook SePay, rate-limit theo IP và đường dẫn.

## Biến môi trường

Tham khảo đầy đủ danh sách biến trong [`.env.example`](.env.example). Các nhóm chính:
- `DATABASE_URL`, `REDIS_URL`
- `JWT_SECRET`, `OAUTH_BRIDGE_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_URL`
- `GEMINI_API_KEY`, `GEMINI_MODEL`, `AI_DAILY_LIMIT_*`, `VOICE_DAILY_LIMIT_*`
- `ENABLE_PRO_BILLING`, `SEPAY_WEBHOOK_SECRET`, `SEPAY_BANK_CODE`, `BANK_NAME`, `SEPAY_ACCOUNT_NUMBER`, `SEPAY_ACCOUNT_NAME`

## Lệnh phát triển & kiểm tra

```powershell
# Khởi tạo Prisma Client & kiểm tra schema
npx prisma generate
npx prisma db push

# Chạy server phát triển / production
npm run start:dev
npm run start:prod

# Kiểm tra TypeScript, Lint, Unit Test và Build
npx tsc --noEmit
npm run lint
npm test
npm run build
```

## Đồng bộ giáo trình không làm mất dữ liệu người dùng

- Sử dụng `npm run seed:sync-curriculum` (thay cho `prisma db seed` phá hủy) để đồng bộ giáo trình 80 bài, từ vựng (`orderIndex`), ngữ pháp (`difficulty`, `orderIndex`) mà vẫn giữ nguyên ID bảng và thẻ SRS FSRS của học viên.
