# Store & Legal Compliance Checklist — Haru Japanese Mobile

Tài liệu đối chiếu các quy định kiểm duyệt của **Apple App Store**, **Google Play (CH Play)** và **Pháp luật Việt Nam (Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15)** dựa trên cấu hình thực tế của mã nguồn.

---

## 1. Năm nhóm quy tắc trọng yếu

### 1.1 Thanh toán nội dung số (In-App Purchase)
- Toàn bộ giao dịch nâng cấp gói **Haru Pro** (`PRO_MONTHLY`, `PRO_YEARLY`) trong mobile app ([pricing.tsx](../mobile/app/pricing.tsx), [iap-client.ts](../mobile/src/lib/iap-client.ts)) tích hợp SDK **RevenueCat (`react-native-purchases`)** chạy Google Play Billing trên Android (và StoreKit trên iOS), kết hợp webhook backend `POST /api/billing/webhooks/revenuecat` + đồng bộ chủ động `POST /api/billing/revenuecat/sync`.
- Tài khoản người dùng được bind vào RevenueCat qua `Purchases.logIn(user.id)` / `logOut()` ([auth-store.ts](../mobile/src/stores/auth-store.ts)) để tránh chia sẻ hóa đơn giữa các tài khoản Haru khác nhau.
- Tuyệt đối không gắn mã QR ngân hàng, SePay hoặc nút chuyển sang web để mua gói số bên trong app.
- Màn hình Pricing có đầy đủ nút **Khôi phục** (`restorePurchases`), thông báo tự động gia hạn (Apple Guideline 3.1.2) và link mở **Chính sách Bảo mật / Điều khoản IAP**.

### 1.2 Không phải WebView Wrapper (Guideline 4.2)
- Ứng dụng xây dựng thuần React Native (Expo Router): bảng chữ cái/bài học tương tác, tập viết tay nét chữ trên `@shopify/react-native-skia`, luyện nói thu âm micro bằng `expo-audio`, phát âm bản ngữ qua `expo-speech`, rung xúc giác `expo-haptics`, lưu phiên an toàn bằng `expo-secure-store`, và đồ họa 3D bằng `react-native-reanimated` + `react-native-svg`.

### 1.3 Xóa tài khoản & Đăng nhập (App Store + Google Play + Guideline 4.8)
- **Xóa tài khoản trong app:** Nút `Xóa tài khoản vĩnh viễn` trong tab **Hồ sơ** ([profile.tsx](../mobile/app/(tabs)/profile.tsx)) và màn hình **Pháp lý** ([legal.tsx](../mobile/app/legal.tsx)) gọi trực tiếp `DELETE /api/users/me`.
- **Link web công khai xóa tài khoản ngoài app (Google Play):** Backend phục vụ sẵn cổng HTML tại **`GET /api/legal/account-deletion`** hỗ trợ cả tài khoản Email/Mật khẩu (`POST /api/legal/account-deletion`) lẫn tài khoản Đăng nhập bằng Google (`GET /api/legal/account-deletion/google` → xác nhận `POST /api/legal/account-deletion/confirm-social`) ([legal.controller.ts](../backend/src/modules/legal/legal.controller.ts)).
- **Đăng nhập bên thứ ba (Guideline 4.8):** Đã tích hợp **Đăng nhập bằng Google** (OIDC RS256 JWKS + PKCE Relay) và **Sign in with Apple** (`usesAppleSignIn: true` + `expo-apple-authentication` + SHA-256 `nonce`), kèm hộp thoại đồng ý PDPL **91/2025/QH15** không gài sẵn cho người dùng mới.

### 1.4 Quyền riêng tư, Quyền thiết bị & An toàn nội dung (UGC / AI)
- **Privacy Policy Web URL công khai:** **`GET /api/legal/privacy-policy`** và **`GET /api/legal/terms`**.
- **Privacy Manifest iOS (`app.json` → `ios.privacyManifests`):**
  - `NSPrivacyTracking: false`, không tích hợp SDK quảng cáo / AdMob / ATT tracking.
  - `NSPrivacyCollectedDataTypes`: Email, Name, AudioData (chỉ dùng phân tích phát âm khi người dùng bấm thu âm).
  - `NSPrivacyAccessedAPITypes`: `UserDefaults` (`CA92.1`), `FileTimestamp` (`C617.1`), `SystemBootTime` (`35F9.1`), `DiskSpace` (`E174.1`).
- **Giải thích quyền iOS / Android (`app.json`):** Khai báo đầy đủ `NSMicrophoneUsageDescription`, `NSPhotoLibraryUsageDescription`, `RECORD_AUDIO` và plugin `expo-image-picker`.
- **An toàn nội dung AI & Cộng đồng (`Report` + `Block` + Filter):**
  - Bộ lọc từ ngữ không phù hợp kiểm tra cả đầu vào & đầu ra ở Backend ([ai.controller.ts](../backend/src/modules/ai/ai.controller.ts), [content-safety.util.ts](../backend/src/common/security/content-safety.util.ts)) lẫn Mobile ([content-safety.ts](../mobile/src/lib/content-safety.ts)).
  - **Gia sư AI ([ai-tutor.tsx](../mobile/app/ai-tutor.tsx)):** Mọi câu trả lời Voice/Chat đều có nút **Báo cáo (`Flag`)** gọi `POST /api/users/safety/report` và ẩn phản hồi bị báo cáo.
  - **Bảng xếp hạng ([ranking.tsx](../mobile/app/ranking.tsx)):** Mọi hồ sơ học viên khác đều có menu **Báo cáo tên/ảnh vi phạm** và **Chặn & Ẩn khỏi BXH** gọi `POST /api/users/safety/block` + lưu cục bộ.

### 1.5 Tài khoản Demo & Bản quyền
- **Tài khoản Demo cho App Store / Google Play Review:**
  - Seed qua `backend/prisma/seed.ts` (đặt biến môi trường `SEED_STUDENT_PASSWORD` & `SEED_ADMIN_PASSWORD` trên server staging/review):
    - Học viên mẫu: `hocvien@nihon.vn` (đã có sẵn tiến độ, SRS cards, không có CAPTCHA/OTP cản trở kiểm duyệt).
- Nhãn UI tránh sử dụng tên thương hiệu giáo trình thương mại bên thứ ba.

---

## 2. Cấu hình Bắt buộc khi Nộp Store (Platform Check)

| Nền tảng | Yêu cầu kỹ thuật | Trạng thái / Hành động khi submit |
|---|---|---|
| **Google Play** | Closed Testing **12+ tester / 14 ngày** (với tài khoản cá nhân mới) | Chuẩn bị 15–20 thiết bị Android thật thử nghiệm liên tục 14 ngày (tài khoản Doanh nghiệp được miễn). |
| **Google Play** | Hỗ trợ **16 KB memory page size** (bắt buộc từ **01/02/2027**) | EAS Build SDK 58+ / Android NDK mới tự động căn chỉnh native libs (`Reanimated`, `Skia`, `GestureHandler`) khi build `app-bundle`. |
| **Google Play** | Data Safety & Account Deletion URL | Điền URL công khai `https://<domain>/api/legal/account-deletion` và `https://<domain>/api/legal/privacy-policy`. |
| **Apple App Store** | Build trên macOS / **EAS Build** với **Xcode 26+** | Sử dụng `eas build --platform ios --profile production` ([eas.json](../mobile/eas.json)). |
| **Apple App Store** | **Privacy Manifests** & App Privacy | Đã khai báo trong [app.json](../mobile/app.json) (`NSPrivacyTracking: false`, 4 API categories). |

---

## 3. Pháp luật Việt Nam (Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15)
- **Consent tự nguyện:** Ô đồng ý tại màn hình Đăng ký ([register.tsx](../mobile/app/(auth)/register.tsx)) đặt mặc định **chưa đánh dấu (`useState(false)`)**; Backend ([auth.schemas.ts](../backend/src/modules/auth/auth.schemas.ts)) bắt buộc `acceptedPrivacy: true`.
- **Quyền rút lại đồng ý & xóa dữ liệu:** Hỗ trợ `POST /api/users/me/withdraw-consent` (xóa ghi chú AI, độ tuổi, địa phương) và `DELETE /api/users/me` tại [legal.tsx](../mobile/app/legal.tsx).
- **Quy trình 72 giờ:** Công bố rõ SLA thông báo cơ quan chức năng & người dùng trong tối đa **72 giờ** khi xảy ra sự cố rò rỉ dữ liệu.
- **Mô hình pháp lý & Thuế:** App thuộc nhóm **Giáo dục tự học** (không phải Sàn TMĐT, Game online giao dịch tài sản ảo hay Mạng xã hội mở); doanh thu phát sinh từ IAP / gói học cần kê khai & nộp thuế theo quy định đối với dịch vụ nội dung số.

---

## 4. Quy trình & Lệnh triển khai thực tế lên Google Play (CH Play)

### Bước 1 — Triển khai Backend Production có HTTPS
- Dùng [docker-compose.prod.yml](../docker-compose.prod.yml) + `.env.prod` trên VPS (khuyến nghị đặt sau Nginx hoặc Cloudflare Tunnel, đặt `TRUST_PROXY_HOPS` khớp số lớp proxy). Container Backend ([docker-entrypoint.sh](../backend/docker-entrypoint.sh)) tự động chạy `npx prisma migrate deploy` và tự seed giáo trình nếu DB rỗng (khi `SEED_ADMIN_PASSWORD` và `SEED_STUDENT_PASSWORD` đã đặt).
- Kiểm tra 4 URL HTTPS công khai hoạt động:
  - `https://<domain-api>/api/health`
  - `https://<domain-api>/api/legal/privacy-policy`
  - `https://<domain-api>/api/legal/terms`
  - `https://<domain-api>/api/legal/account-deletion`

### Bước 2 — Cấu hình Google Play Console & RevenueCat (IAP)
1. Trên **Google Play Console** → tạo app (`com.harujapanese.app`) → vào **Monetize → Subscriptions**, tạo đúng 2 gói trùng với Backend:
   - `haru_pro_monthly` (Chu kỳ 1 tháng)
   - `haru_pro_yearly` (Chu kỳ 1 năm)
2. Trên **RevenueCat** → tạo Project → kết nối Google Play (Service Account JSON) → tạo Entitlement `pro` gắn cả 2 gói trên → lấy:
   - Public Android SDK Key (`goog_...`) → gắn vào EAS Env `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY`.
   - Webhook URL trỏ về `https://<domain-api>/api/billing/webhooks/revenuecat` kèm Authorization header trùng `REVENUECAT_WEBHOOK_AUTH` trong `.env.prod`.
   - (Khuyến nghị) Điền Secret API Key (`sk_...`) vào `REVENUECAT_SECRET_API_KEY` trong `.env.prod` để app đồng bộ quyền Pro tức thì ngay sau thanh toán.

### Bước 3 — Khai báo OAuth Google (nếu bật Đăng nhập Google trên CH Play)
- Trên **Google Cloud Console**: giữ Web OAuth Client (`GOOGLE_WEB_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `BACKEND_PUBLIC_URL=https://<domain-api>`). Có thể gắn thêm `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID` (ứng với SHA-1 của Google Play App Signing) hoặc dùng nguyên Backend OAuth Relay.

### Bước 4 — Kiểm tra Pre-Flight & Build `.aab` nộp CH Play
```bash
npm run playstore:check
npm --prefix backend test && npm --prefix mobile test

cd mobile
npx eas init
# Thiết lập biến production trên EAS Dashboard (Environment: production):
#   EXPO_PUBLIC_API_URL=https://<domain-api>/api
#   EXPO_PUBLIC_REVENUECAT_ANDROID_KEY=goog_...
npx eas build --platform android --profile preview       # (.apk để cài test trực tiếp & quét MobSF)
npx eas build --platform android --profile production    # (.aab để đẩy lên Google Play Console)
npx eas submit --platform android --profile production
```

### Bước 5 — Khai báo Play Console & Vượt ải 12 Tester / 14 Ngày
- **Privacy Policy URL:** `https://<domain-api>/api/legal/privacy-policy`
- **Account Deletion URL (Data Safety):** `https://<domain-api>/api/legal/account-deletion`
- **Data Safety:** Khai báo thu thập Email, Tên, Dữ liệu âm thanh (khi học viên bấm thu âm), mã hóa khi truyền tải (HTTPS), hỗ trợ xóa tài khoản trong app lẫn qua web, và không chia sẻ dữ liệu với bên thứ ba cho mục đích quảng cáo.
- **Tài khoản kiểm duyệt (App Access):** Cung cấp tài khoản demo `hocvien@nihon.vn` đã tạo từ `seed.ts`.
- **Closed Testing (tài khoản cá nhân mới):** Tuyển **15–20 người dùng Android thật** cài đặt và mở tương tác tối thiểu **14 ngày liên tục** trước khi xin quyền **Production**, sau đó tiếp tục build bản iOS bằng `npx eas build --platform ios --profile production`.


