# Hướng Dẫn QA, E2E & Kiểm Thử Bảo Mật (Local & CI)

> **Cảnh báo an toàn:** Chỉ chạy các công cụ bắn tải (`k6`) và quét lỗ hổng (`nuclei`, `OWASP ZAP`) trên môi trường **local (`127.0.0.1`)**. Tuyệt đối **không** nhắm vào domain Production (`nihon-ebon.vercel.app`, `nihon-l6tz.onrender.com`) hay database Neon Production.

---

## 1. Pipeline CI/CD trên GitHub Actions

File cấu hình: `.github/workflows/ci-security.yml` — tự động kích hoạt mỗi khi `push` lên `main` hoặc mở `pull_request`:

| Job | Công cụ | Vai trò |
|---|---|---|
| `secret-scan` | `gitleaks/gitleaks-action@v2` (`fetch-depth: 0`) | Quét toàn bộ lịch sử Git ngăn lộ `.env`, API key, `JWT_SECRET`, `DATABASE_URL` |
| `vuln-scan` | `aquasecurity/trivy-action` (`scan-type: fs`) | Quét CVE mức `HIGH,CRITICAL` trong `package-lock.json` và Docker (`exit-code: 0` để báo cáo cảnh báo) |
| `backend-check` | Node 22 + Prisma + Jest | Chạy `npm ci`, `npx prisma generate`, `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build` |
| `frontend-check` | Node 22 + Next.js | Chạy `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm run build` |

---

## 2. Chạy Playwright E2E trên Local

Bộ test nằm trong `e2e/haru-core.spec.ts` (6 kịch bản cốt lõi) cùng `e2e/global-teardown.ts` tự động xóa toàn bộ tài khoản có tiền tố `e2e-test-*` khỏi PostgreSQL local sau khi chạy xong.

### Chuẩn bị & chạy lần đầu (Windows PowerShell)

1. Khởi động Backend (`:3001`) và Frontend (`:3000`) ở máy local.
2. Tại thư mục gốc `E:\web2244\nihon`, chạy:

```powershell
Set-Location E:\web2244\nihon
npm install
npx playwright install chromium
npm run test:e2e
```

### Các lệnh hữu ích khác

```powershell
npm run test:e2e:headed   # Mở trình duyệt nhìn trực tiếp quá trình test
npm run test:e2e:ui       # Mở Playwright UI để debug từng bước
npx playwright show-report
```

---

## 3. Đo chịu tải bằng k6 trên Windows Local

Kịch bản tăng tải `scripts/load-test.k6.js` chạy `10 → 30 → 50 VU` trong 30 giây vào `/api/health`, `/api/vocabulary`, `/api/kanji`, `/api/search` (ngưỡng đạt: lỗi `< 1%`, `p(95) < 300ms`). Script tích hợp khóa an toàn **từ chối chạy nếu `BASE_URL` chứa `onrender.com` hoặc `vercel.app`**.

### Cài đặt `k6` trên Windows

```powershell
winget install GrafanaLabs.k6 --source winget
```

### Chạy k6 vào Backend local (`:3001`)

```powershell
Set-Location E:\web2244\nihon
k6 run scripts/load-test.k6.js
# Hoặc chỉ định rõ URL local:
$env:BASE_URL = "http://127.0.0.1:3001"; k6 run scripts/load-test.k6.js
```

---

## 4. Quét DAST an toàn trên Local (`nuclei` / `OWASP ZAP`)

> Chỉ chạy khi Backend/Frontend đang dựng tại `127.0.0.1` và không dùng database Production.

### Dùng Nuclei

```powershell
nuclei -u http://127.0.0.1:3001/api/health -tags misconfig,exposure,headers -severity medium,high,critical
nuclei -u http://127.0.0.1:3000 -tags misconfig,headers -severity medium,high,critical
```

### Dùng OWASP ZAP Baseline (Docker)

```powershell
docker run --rm -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://host.docker.internal:3000
docker run --rm -t ghcr.io/zaproxy/zaproxy:stable zap-api-scan.py -t http://host.docker.internal:3001/api/courses -f openapi
```

