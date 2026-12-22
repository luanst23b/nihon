# Haru Japanese — Mobile Learning Platform (iOS & Android + NestJS API)

Ứng dụng di động tự học tiếng Nhật bài bản từ **JLPT N5 đến N1**, xây dựng thuần Native cho **App Store (iOS)** và **Google Play (Android)** bằng **React Native + Expo Router**, kết nối với **NestJS + Prisma (PostgreSQL) + Redis** backend.

> Phiên bản Web Next.js cũ đã được lưu trữ an toàn tại Git tag `archive-web-v1`.

---

## Tính năng cốt lõi trên Mobile

- **Lộ trình 80 bài học N5 → N1:** Sổ tay bài học tối ưu đọc dọc trên di động, chia tab **Từ vựng · Ngữ pháp · Hội thoại · Bài đọc · Flashcard**, hỗ trợ bật/tắt Furigana, phát âm tiếng Nhật (`msedge-tts` qua `expo-audio` + `expo-speech` dự phòng) và nạp hàng loạt vào SRS.
- **Ôn tập FSRS-5, Thẻ nhớ cảm ứng & Mini-game:** Thẻ lật và vuốt trái/phải 60fps cho cả Từ vựng & Ngữ pháp, bảng xếp hạng XP & chuỗi ngày, cùng 3 Mini-game luyện Kana/Kanji, Tháp từ vựng-ngữ pháp và Đấu trường trợ từ.
- **2.161 KanjiVG & Tập viết trên giấy Nhật:** Hiển thị thứ tự nét động và tô mực trực tiếp chuẩn thứ tự nét.
- **Gia sư AI Haru Sensei & Voice Tutor:** Thu âm giọng nói `.m4a` siêu nhẹ bằng `expo-audio` (có kiểm tra độ dài tối thiểu & ngưỡng im lặng), gửi Gemini Multimodal phân tích trình độ, sửa lỗi ngữ pháp và phản hồi bằng giọng đọc Nhật; kèm chat AI 24/7 và Từ điển AI vạn năng có lưu lịch sử tra cứu.
- **Đọc hiểu, Luyện dịch & Chia thể 14 dạng:** 50 bài đọc hiểu trường văn (highlight dẫn chứng), 350 câu luyện dịch chấm 2 lớp, Xưởng chia thể offline (`japanese-conjugator`) và 50 tập hội thoại song ngữ.
- **Thi thử thích ứng IRT 3PL & Test 4 kỹ năng:** Ước lượng năng lực theo thời gian thực bằng Bayesian IRT EAP + Maximum Fisher Information và tự động đồng bộ cấp độ JLPT toàn ứng dụng (7.871 từ vựng & 828 mẫu ngữ pháp chuẩn hóa).
- **Xác thực & Tuân thủ App Store / Google Play:** JWT Access Token + Refresh Token xoay vòng một lần lưu trong `expo-secure-store`, hỗ trợ xóa tài khoản vĩnh viễn (`DELETE /api/users/me`) và abstraction In-App Purchase (**RevenueCat**).

---

## Cấu trúc dự án

```text
nihon/
├── backend/                   # NestJS 11 API + Prisma (PostgreSQL) + Redis
│   ├── prisma/                # Schema 19 bảng + seed giáo trình 80 bài N5→N1
│   └── src/modules/           # auth (JWT + Refresh), users (DELETE /me), billing (IAP/RevenueCat),
│                              # lessons, vocabulary, grammar, kanji, srs (FSRS-5), tests (IRT 3PL),
│                              # reading, ai (Voice Tutor, Placement), audio (TTS)
├── mobile/                    # React Native + Expo SDK 58 + Expo Router (TypeScript)
│   ├── app/                   # 5 Tab chính (Trang chủ, Bài học, Ôn SRS, Kanji, Hồ sơ) & Stack routes
│   ├── src/
│   │   ├── api/               # Axios client tự refresh JWT + React Query hooks
│   │   ├── components/        # react-native-reusables UI + Bottom Sheet + Skia Kanji Pad
│   │   ├── data/              # 50 tập hội thoại song ngữ N5→N1
│   │   ├── lib/               # FSRS-5, Chia thể tiếng Nhật, expo-audio, haptics, SecureStore
│   │   ├── stores/            # Zustand (auth, theme Dark/Light)
│   │   └── theme/             # Bảng màu Washi / Shoji (Light & Dark mode)
│   ├── app.json               # Cấu hình Bundle ID iOS/Android, quyền Micro & Splash
│   └── eas.json               # Profiles EAS Build (development / preview / production)
├── docker-compose.yml         # PostgreSQL 16 + Redis 7 cho môi trường dev
├── docker-compose.prod.yml    # Backend API + PostgreSQL 18 + Redis 7 cho production
└── package.json               # Scripts quản trị backend & mobile
```

---

## Hướng dẫn chạy cục bộ (Backend + Mobile)

### 1. Khởi chạy PostgreSQL & Redis + Chuẩn bị Backend

```powershell
# 1. Bật PostgreSQL & Redis bằng Docker
Set-Location E:\web2244\nihon
docker compose up -d

# 2. Cấu hình biến môi trường Backend
Set-Location E:\web2244\nihon\backend
Copy-Item .env.example .env
# Mở backend/.env để điền DATABASE_URL, JWT_SECRET (>=32 ký tự), GEMINI_API_KEY, REVENUECAT_WEBHOOK_AUTH...

# 3. Cài thư viện, đẩy schema Prisma & seed dữ liệu mẫu
npm ci
npx prisma generate
npx prisma db push
npx prisma db execute --file prisma/pg_trgm.sql --schema prisma/schema.prisma
npx prisma db seed

# 4. Chạy Backend API (http://localhost:3001/api)
npm run start:dev
```

### 2. Chạy Mobile App trên Expo Go / Emulator / Thiết bị thật

```powershell
Set-Location E:\web2244\nihon\mobile
Copy-Item .env.example .env
# Đặt EXPO_PUBLIC_API_URL phù hợp:
# - Android Emulator: http://10.0.2.2:3001/api
# - iOS Simulator:    http://localhost:3001/api
# - Điện thoại thật:  http://<IP_LAN_CUA_BAN>:3001/api

npm ci
npx expo start
```

- Nhấn **`a`** để mở trên Android Emulator, **`i`** để mở trên iOS Simulator (macOS), hoặc quét mã QR trên **Development Build** / **Expo Go**.
- Lưu ý: các module native như `@shopify/react-native-skia` và In-App Purchase hoạt động tối ưu nhất trên **EAS Development Build**.

---

## Build & Phát hành lên App Store và Google Play (`EAS Build`)

### 1. Cài EAS CLI & Đăng nhập Expo

```powershell
npm install -g eas-cli
eas login
Set-Location E:\web2244\nihon\mobile
eas init
```

### 2. Tạo Development Build (cài trực tiếp lên máy test tính năng Native/Skia/Audio)

```powershell
eas build --profile development --platform android
eas build --profile development --platform ios
```

### 3. Build thử nghiệm nội bộ (`preview` — ra file `.apk` Android)

```powershell
eas build --profile preview --platform android
```

### 4. Build Production & Nộp Store (`App Store` + `CH Play`)

```powershell
# Tạo file Android App Bundle (.aab) và iOS Archive (.ipa)
eas build --profile production --platform android
eas build --profile production --platform ios

# Đẩy bản build lên Google Play Console & App Store Connect
eas submit --platform android --profile production
eas submit --platform ios --profile production
```

---

## Kiểm thử dự án

```powershell
# Backend: typecheck, lint, 145 unit tests & build
Set-Location E:\web2244\nihon\backend
npx tsc --noEmit
npm run lint
npm test
npm run build

# Mobile: typecheck & đóng gói thử Metro Android / iOS
Set-Location E:\web2244\nihon\mobile
npx tsc --noEmit
npx expo export --platform android --output-dir .expo-verify-android
npx expo export --platform ios --output-dir .expo-verify-ios
```
