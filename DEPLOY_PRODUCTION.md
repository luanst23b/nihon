# Hướng dẫn Deploy Production (Mobile Backend: Docker Compose + PostgreSQL + Redis)

## 1. Chuẩn bị file biến môi trường

Trên VPS Linux đã cài Docker & Docker Compose v2, clone source và tạo file `.env.prod`:

```bash
cp .env.prod.example .env.prod
nano .env.prod
```

Cập nhật các giá trị bí mật thật (`POSTGRES_PASSWORD`, `DATABASE_URL` khớp mật khẩu đó, `JWT_SECRET`, `OAUTH_BRIDGE_SECRET`, `REVENUECAT_WEBHOOK_AUTH`, và API key AI).

## 2. Build và khởi chạy toàn bộ stack Backend

```bash
docker compose -f docker-compose.prod.yml --env-file .env.prod up -d --build
```

Kiểm tra trạng thái 3 service (`backend`, `postgres`, `redis`) và healthcheck API:

```bash
docker compose -f docker-compose.prod.yml ps
curl -fsS http://127.0.0.1:3001/api/health
```

Kết quả `/api/health` chuẩn cần trả `"db": "connected"` và `"redis": "connected"`.

## 3. Khởi tạo / Migrate Schema Database

- Nếu triển khai qua `prisma/migrations`:

```bash
docker compose -f docker-compose.prod.yml exec backend npx prisma migrate deploy
```

- Nếu khởi tạo trực tiếp từ `schema.prisma`:

```bash
docker compose -f docker-compose.prod.yml exec backend npx prisma db push
```

## 4. Restore file backup `.sql` từ máy Windows lên VPS

Copy file backup từ Windows lên VPS bằng `scp`:

```bash
scp backups/<backup_file>.sql user@your-vps-ip:~/nihon/backup.sql
```

Trên VPS, nạp file `.sql` vào container `postgres` (đổi `nihon` và `nihon_db` theo `.env.prod` nếu bạn tùy biến):

```bash
docker compose -f docker-compose.prod.yml exec -T postgres psql -U nihon -d nihon_db < ~/nihon/backup.sql
```

Sau khi restore, chạy lại `npx prisma db push` (hoặc `migrate deploy`) và kiểm tra `/api/health`.

## 5. Bật HTTPS & Trỏ Mobile App Production

- Đặt **Nginx / Caddy / Cloudflare Tunnel** ở VPS proxy từ `https://api.ten-mien-cua-ban` về `http://127.0.0.1:3001`.
- Chỉ mở cổng `80` và `443` trên firewall VPS (`postgres` và `redis` chỉ nằm trong mạng nội bộ `haru_net`).
- Khi build Mobile App phát hành App Store & Google Play, đặt `EXPO_PUBLIC_API_URL=https://api.ten-mien-cua-ban/api` trong cấu hình EAS secrets/env và chạy `eas build --profile production`.
