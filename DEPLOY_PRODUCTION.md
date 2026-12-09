# Hướng dẫn Deploy Production (Docker Compose + Nginx + Redis)

## 1. Chuẩn bị file biến môi trường

Trên VPS Linux đã cài Docker & Docker Compose v2, clone source và tạo file `.env.prod`:

```bash
cp .env.prod.example .env.prod
nano .env.prod
```

Cập nhật các giá trị bí mật thật (`POSTGRES_PASSWORD`, `DATABASE_URL` khớp mật khẩu đó, `JWT_SECRET`, `NEXTAUTH_SECRET`, `FRONTEND_URL`, `NEXTAUTH_URL`, và API key AI).

## 2. Build và khởi chạy toàn bộ stack

```bash
docker compose -f docker-compose.prod.yml --env-file .env.prod up -d --build
```

Kiểm tra trạng thái 5 service (`nginx`, `frontend`, `backend`, `postgres`, `redis`) và Redis health:

```bash
docker compose -f docker-compose.prod.yml ps
curl -fsS http://127.0.0.1/api/health
```

Kết quả `/api/health` chuẩn cần trả `"db": "connected"` và `"redis": "connected"`.

## 3. Khởi tạo / Migrate Schema Database

- Nếu dự án đã có thư mục `backend/prisma/migrations`:

```bash
docker compose -f docker-compose.prod.yml exec backend npx prisma migrate deploy
```

- Nếu database mới khởi tạo trực tiếp từ `schema.prisma` (chưa tạo thư mục migrations):

```bash
docker compose -f docker-compose.prod.yml exec backend npx prisma db push
```

## 4. Restore file backup `.sql` từ máy Windows lên VPS

Copy file backup từ Windows (ví dụ `backups/nihon_20261209_015236.sql`) lên VPS bằng `scp`:

```bash
scp backups/nihon_20261209_015236.sql user@your-vps-ip:~/nihon/backup.sql
```

Trên VPS, nạp file `.sql` vào container `postgres` (lưu ý đổi `nihon` và `nihon_db` theo `.env.prod` nếu bạn tùy biến):

```bash
docker compose -f docker-compose.prod.yml exec -T postgres psql -U nihon -d nihon_db < ~/nihon/backup.sql
```

Nếu dump chứa toàn bộ cấu trúc + dữ liệu cũ từ database trước, đảm bảo DB trống hoặc thêm `--clean` trước khi restore, sau đó chạy lại `npx prisma db push` (hoặc `migrate deploy`) và kiểm tra lại `/api/health`.

## 5. Bật HTTPS (Port 443)

- Khuyến nghị đặt **Cloudflare Proxy (Full / Full Strict)** trỏ về IP VPS hoặc gắn chứng chỉ Let's Encrypt / Origin Certificate vào container `nginx` (`443:443`) và cập nhật `FRONTEND_URL` + `NEXTAUTH_URL` sang `https://ten-mien-cua-ban`.
- Chỉ mở cổng `80` và `443` trên firewall VPS (`postgres` và `redis` chỉ nằm trong mạng nội bộ `haru_net`).

