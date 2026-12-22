# Hướng Dẫn QA, Kiểm Thử UI/UX Mobile & Bảo Mật (Local + CI)

> **Cảnh báo an toàn:** Chỉ chạy các công cụ tấn công/bắn tải chủ động (`security:probe`, `k6`, `nuclei`, `OWASP ZAP`) trên môi trường **local (`127.0.0.1`)**. Tuyệt đối **không** nhắm vào domain hoặc database Production.

---

## 1. Pipeline Bảo Mật & Kiểm Thử Tự Động (GitHub Actions)

File cấu hình: [.github/workflows/ci-security.yml](file:///E:/web2244/nihon/.github/workflows/ci-security.yml):

| Job | Công cụ | Vai trò |
|---|---|---|
| `secret-scan` | **Gitleaks** (`gitleaks/gitleaks-action@v2`) | Quét toàn bộ lịch sử Git ngăn rò rỉ `.env`, API key, `JWT_SECRET`, `DATABASE_URL` |
| `semgrep-scan` | **Semgrep SAST** + [.semgrep.yml](file:///E:/web2244/nihon/.semgrep.yml) | Quét mã nguồn tĩnh cho TypeScript, NodeJS, React Native, phát hiện lộ key qua `EXPO_PUBLIC_*`, `$queryRawUnsafe`, `eval()`, log token |
| `vuln-scan` | **Trivy** (`aquasecurity/trivy-action`) | Quét lỗ hổng CVE (`HIGH`, `CRITICAL`) trong dependencies và Dockerfile |
| `backend-check` | **NestJS + Jest + ESLint + Prisma** | Chạy `tsc --noEmit`, `lint`, `25` Jest suites (`145+` tests) và `nest build` |
| `mobile-check` | **React Native Testing Library + Expo** | Chạy `tsc --noEmit`, bộ test UI/UX & Accessibility (`npm test`) và đóng gói thử Metro Android |

---

## 2. Kiểm Thử UI/UX & Accessibility Trên Mobile App (`mobile/`)

### A. React Native Testing Library + Jest (chạy không cần máy thật)
Bộ test nằm trong `mobile/__tests__/` kiểm tra render, tương tác lật/vuốt Flashcard, gợi ý ví dụ, minh họa ngữ cảnh, Accessibility (`accessibilityLabel`, `accessibilityRole`), logic FSRS-5 và kho Mini-game:

```powershell
Set-Location E:\web2244\nihon\mobile
npm test
```

### B. Maestro E2E UI/UX Flows (chạy trên Android Emulator / iOS Simulator)
Các kịch bản tự động nằm trong `mobile/.maestro/`:
- `01-home-dictionary-and-navigation.yaml`: Đổi cấp độ JLPT, mở Từ điển Vạn năng, kiểm tra trạng thái trống lần đầu + lưu lịch sử tra cứu, điều hướng 5 tab.
- `02-lesson-vocab-flashcard-audio.yaml`: Mở Bài 01, kiểm tra ảnh minh họa Từ vựng + nút phát âm, chuyển sang Flashcard, bật `Gợi ý ví dụ`, lật thẻ, đánh dấu `Đã nhớ`, đổi sang `Thẻ Ngữ pháp`.
- `03-srs-games-and-profile.yaml`: Kiểm tra 3 chế độ Mini-game (`Lồng đèn`, `Tháp câu`, `Trợ từ`), 3 tab SRS và chuyển giao diện Sáng/Tối.

Cài Maestro CLI (macOS/Linux hoặc WSL2) và chạy toàn bộ flow:

```bash
curl -Ls "https://get.maestro.mobile.dev" | bash
maestro test mobile/.maestro/
```

### C. Đo FPS, CPU, RAM thực tế với Flashlight (Android)
```powershell
npm install -g @bam.tech/flashlight
flashlight measure --bundleId com.harujapanese.app
```

---

## 3. Kiểm Thử Bảo Mật API & Mobile App (`backend/` + `mobile/`)

### A. Active OWASP API Security Probe (tích hợp sẵn trong repo)
Khi Backend đang chạy trên `127.0.0.1:3001`, chạy lệnh sau ở thư mục gốc để kiểm tra 8 lớp phòng thủ (Security Headers, CORS, JWT `401`, chữ ký JWT giả, Webhook SePay/RevenueCat, Pro Paywall Bài 04, SQLi/XSS/Path Traversal, giới hạn TTS khách):

```powershell
Set-Location E:\web2244\nihon
npm run security:probe
```

### B. Quét tĩnh & động file `.apk` / `.ipa` với MobSF (Docker)
Sau khi build `.apk` (`eas build --profile preview --platform android`), quét trực tiếp bằng **MobSF**:

```powershell
docker run -it --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest
# Mở http://localhost:8000 và kéo thả file .apk / .ipa để kiểm tra chuẩn OWASP MASVS
```

### C. Đo chịu tải Backend (`k6`) & Quét DAST (`Nuclei` / `OWASP ZAP`)

```powershell
# Load test API (10 -> 30 -> 50 VU)
k6 run scripts/load-test.k6.js

# Nuclei
nuclei -u http://127.0.0.1:3001/api/health -tags misconfig,exposure,headers -severity medium,high,critical

# OWASP ZAP Baseline
docker run --rm -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t http://host.docker.internal:3001/api/health
```
