# Hướng dẫn Deploy Backend HTTPS Production (Haru Japanese)

Tài liệu này cung cấp 2 phương án đưa Backend NestJS + PostgreSQL + Redis lên HTTPS thật cho Google Play (CH Play) & Apple App Store.

---

## Phương án A (Khuyên dùng): VPS Ubuntu + Docker Compose + Caddy Auto-HTTPS

Phù hợp nhất về chi phí (~150k–250k VNĐ/tháng) và tốc độ từ Việt Nam (VPS Singapore / Việt Nam), chạy trọn bộ API + PostgreSQL + Redis 512MB trong cùng mạng nội bộ không sleep.

### 1. Chuẩn bị `.env.prod`
Trên VPS Ubuntu đã cài Docker & Docker Compose v2, clone repo và tạo `.env.prod` từ [.env.prod.example](./.env.prod.example):

```bash
cp .env.prod.example .env.prod
nano .env.prod
```

Bắt buộc điền đầy đủ:
- `POSTGRES_PASSWORD` & `DATABASE_URL` khớp nhau
- `JWT_SECRET`, `OAUTH_BRIDGE_SECRET`, `REVENUECAT_WEBHOOK_AUTH` (chuỗi ngẫu nhiên >= 32 ký tự)
- `TRUST_PROXY_HOPS=1` (vì đứng sau Caddy HTTPS reverse proxy)
- `BACKEND_PUBLIC_URL=https://api.<ten-mien-cua-ban>`
- `GEMINI_API_KEY` (và/hoặc `GROQ_API_KEY`, `OPENAI_API_KEY`)
- `SEED_ADMIN_PASSWORD` & `SEED_STUDENT_PASSWORD` (để lần đầu tự seed 80 bài học & tài khoản demo `hocvien@nihon.vn`)
- (Nếu dùng Google Sign-In) `GOOGLE_WEB_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `REVENUECAT_SECRET_API_KEY` (Secret API key từ RevenueCat Dashboard)

### 2. Trỏ DNS & Khởi chạy kèm Auto-HTTPS (Let's Encrypt)
Trỏ bản ghi DNS `A` của `api.<ten-mien-cua-ban>` về IP công khai của VPS, chỉ mở cổng firewall `80` và `443`:

```bash
API_DOMAIN=api.tenmiencuaban.com ADMIN_EMAIL=support@tenmiencuaban.com \
  docker compose -f docker-compose.prod.yml -f docker-compose.https.yml --env-file .env.prod up -d --build
```

Container `backend` ([docker-entrypoint.sh](./backend/docker-entrypoint.sh)) tự động chạy `npx prisma migrate deploy` và tự seed giáo trình nếu DB rỗng.

### 3. Kiểm tra HTTPS công khai
```bash
curl -fsS https://api.tenmiencuaban.com/api/health
curl -I https://api.tenmiencuaban.com/api/legal/privacy-policy
curl -I https://api.tenmiencuaban.com/api/legal/account-deletion
```
Kết quả `/api/health` chuẩn trả `"db": "connected"` và `"redis": "connected"`.

---

## Phương án B (Không quản trị VPS): Render Blueprint (`render.yaml`)

Nếu chưa muốn thuê VPS hoặc mua tên miền riêng ngay, có thể deploy từ GitHub bằng file [render.yaml](./render.yaml) trên Render (`region: singapore`):
1. Trên Render Dashboard → **New → Blueprint** → chọn repo GitHub `luanst23b/nihon`.
2. Nhập các biến `sync: false` (`BACKEND_PUBLIC_URL` = URL `https://haru-api.onrender.com` sau khi tạo, `GEMINI_API_KEY`, `SEED_ADMIN_PASSWORD`, `SEED_STUDENT_PASSWORD`, `REVENUECAT_SECRET_API_KEY`, `GOOGLE_WEB_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`).
3. Hoặc tương tự trên **Railway** dùng trực tiếp `./backend/Dockerfile` kèm PostgreSQL + Redis plugin.

---

## Kết nối Mobile App Production (EAS Build)

Sau khi có URL HTTPS Backend thật (ví dụ `https://api.harujapanese.app/api`):
1. Vào [Expo EAS Dashboard (`@luanlian/haru-japanese`)](https://expo.dev/accounts/luanlian/projects/haru-japanese) → **Environment variables** (`production` & `preview`), thêm:
   - `EXPO_PUBLIC_API_URL` = `https://<domain-api-cua-ban>/api`
   - `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY` = `goog_...` (từ RevenueCat Android app)
   - (Tùy chọn) `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID` & `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`
2. Build file APK (test & quét MobSF) và file AAB (nộp CH Play):
   ```bash
   cd mobile
   npx eas build --platform android --profile preview
   npx eas build --platform android --profile production
   ```
