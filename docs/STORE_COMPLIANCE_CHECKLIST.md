# Store & Legal Compliance Checklist — Haru Japanese Mobile

Tài liệu đối chiếu các quy định kiểm duyệt của **Apple App Store**, **Google Play (CH Play)** và **Pháp luật Việt Nam (Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15)** dựa trên cấu hình thực tế của mã nguồn.

---

## 1. Năm nhóm quy tắc trọng yếu

### 1.1 Thanh toán nội dung số (In-App Purchase)
- Toàn bộ giao dịch nâng cấp gói **Haru Pro** (`PRO_MONTHLY`, `PRO_YEARLY`) trong mobile app ([pricing.tsx](../mobile/app/pricing.tsx), [iap-client.ts](../mobile/src/lib/iap-client.ts)) chỉ đi qua API store (`RevenueCat` / StoreKit / Google Play Billing) và webhook backend `POST /api/billing/webhooks/revenuecat`.
- Tuyệt đối không gắn mã QR ngân hàng, SePay hoặc nút chuyển sang web để mua gói số bên trong app.
- Màn hình Pricing có đầy đủ nút **Khôi phục**, thông báo tự động gia hạn (Apple Guideline 3.1.2) và link mở **Chính sách Bảo mật / Điều khoản IAP**.

### 1.2 Không phải WebView Wrapper (Guideline 4.2)
- Ứng dụng xây dựng thuần React Native (Expo Router): bảng chữ cái/bài học tương tác, tập viết tay nét chữ trên `@shopify/react-native-skia`, luyện nói thu âm micro bằng `expo-audio`, phát âm bản ngữ qua `expo-speech`, rung xúc giác `expo-haptics`, lưu phiên an toàn bằng `expo-secure-store`, và đồ họa 3D bằng `react-native-reanimated` + `react-native-svg`.

### 1.3 Xóa tài khoản & Đăng nhập (App Store + Google Play + Guideline 4.8)
- **Xóa tài khoản trong app:** Nút `Xóa tài khoản vĩnh viễn` trong tab **Hồ sơ** ([profile.tsx](../mobile/app/(tabs)/profile.tsx)) và màn hình **Pháp lý** ([legal.tsx](../mobile/app/legal.tsx)) gọi trực tiếp `DELETE /api/users/me`.
- **Link web công khai xóa tài khoản ngoài app (Google Play):** Backend phục vụ sẵn cổng HTML xác thực Email + Mật khẩu tại **`GET /api/legal/account-deletion`** và xử lý xóa DB tại **`POST /api/legal/account-deletion`** ([legal.controller.ts](../backend/src/modules/legal/legal.controller.ts)).
- **Đăng nhập bên thứ ba (Guideline 4.8):** Hiện sử dụng Email & Mật khẩu (`usesAppleSignIn: false` trong `app.json`). Nếu sau này bật nút **Đăng nhập bằng Google**, bắt buộc tích hợp thêm **Sign in with Apple** song song.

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

## 4. Quy trình & Lệnh đóng gói đưa lên Google Play (CH Play)

1. **Chạy cổng kiểm tra tự động trước khi build AAB:**
   ```bash
   npm run playstore:check
   npm --prefix backend test && npm --prefix mobile test
   ```
2. **Đặt biến môi trường Production HTTPS cho EAS Build:**
   - Tạo biến `EXPO_PUBLIC_API_URL=https://<domain-api-cua-ban>/api` trên Expo EAS Secrets / Environment (`production`).
   - File [app.json](../mobile/app.json) đã khóa `usesCleartextTraffic: false`, `allowBackup: false`, bật R8 obfuscation (`enableMinifyInReleaseBuilds: true`), `enableShrinkResourcesInReleaseBuilds: true` và `useLegacyPackaging: false` (chuẩn 16 KB page size).
3. **Build file Android App Bundle (`.aab`) và đẩy lên Internal / Closed Testing Track:**
   ```bash
   cd mobile
   npx eas login
   npx eas build --platform android --profile production
   npx eas submit --platform android --profile production
   ```
4. **Khai báo trên Google Play Console:**
   - **Privacy Policy URL:** `https://<domain-api-cua-ban>/api/legal/privacy-policy`
   - **Account Deletion URL (Data Safety):** `https://<domain-api-cua-ban>/api/legal/account-deletion`
   - **Data Safety:** Khai báo thu thập Email, Tên, Dữ liệu âm thanh (khi học viên bấm thu âm), mã hóa khi truyền tải (HTTPS), hỗ trợ xóa tài khoản trong app lẫn qua web, và không chia sẻ dữ liệu với bên thứ ba cho mục đích quảng cáo.
   - **Quét kiểm chứng APK/AAB bằng MobSF (tùy chọn trước khi lên Production):**
     ```bash
     docker run -it --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest
     ```
     Tải file `.aab`/`.apk` từ EAS lên `http://127.0.0.1:8000` để xác nhận điểm bảo mật OWASP MASVS.


