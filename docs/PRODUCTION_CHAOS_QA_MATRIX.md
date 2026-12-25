# Ma Trận Kiểm Thử Thực Chiến Production (62 Kịch Bản Destructive & Chaos QA) — Haru Japanese

> Tài liệu chuẩn hóa **62 kịch bản kiểm thử phá hoại có chủ đích** cho kiến trúc Haru Japanese (`Expo/React Native`, `Skia`, `FSRS-5`, `RevenueCat IAP`, `Voice AI`, `NestJS + PostgreSQL + Redis + Cloudflare Tunnel`) kèm **trạng thái kiểm chứng thực tế trên mã nguồn**.

## Quy ước mức độ ưu tiên
- **P0 (Chặn phát hành):** Lỗi gây mất tiền, văng app, kẹt màn hình, bị Google Play / App Store từ chối hoặc lỗ hổng bảo mật.
- **P1 (Quan trọng):** Ảnh hưởng trực tiếp trải nghiệm học, mất dữ liệu bài làm, lệch giao diện hoặc tốn chi phí server.
- **P2 (Tối ưu):** Lỗi cạnh biên hiếm gặp nhưng dễ gây đánh giá 2–3 sao.

---

## 1. Thanh toán Pro (IAP), Webhook & Rủi ro Store (10 kịch bản)

| ID | Mức | Kịch bản phá hoại / thực tế | Cách tái hiện | Kết quả bắt buộc phải đạt | Trạng thái hiện tại trong Repo |
|---|---|---|---|---|---|
| `IAP-01` | **P0** | Rớt mạng ngay giây Store trừ tiền xong | Thanh toán Sandbox thành công → bật Chế độ máy bay trước khi popup Store đóng | Có mạng lại/mở lại app tự đồng bộ quyền Pro qua RevenueCat/Backend | Cần test trên bản build Store Sandbox thật (backend webhook + `/billing/entitlement` đã sẵn sàng) |
| `IAP-02` | **P0** | Webhook đến trễ hoặc đến lặp 3 lần | Gửi lại cùng `transactionId` webhook RevenueCat 3 lần trong 1s | Prisma bắt `P2002` trong `$transaction`, chỉ kích hoạt 1 lần | **PASS tự động** (`billing.service.spec.ts` kiểm thử 3 webhook song song) |
| `IAP-03` | **P0** | Spam chạm liên tiếp nút Mua Pro | Chuyển 3G chậm, chạm 5 lần liên tiếp vào gói Năm | Nút khóa ngay sau lần chạm 1 (`purchasing` state), không mở chồng nhiều sheet | **Đã vá code** (`pricing.tsx` khóa nút & hiện trạng thái `Đang kết nối cửa hàng...`) |
| `IAP-04` | **P0** | Hủy ngang / kill app khi đang mở popup Store | Mở sheet Store → bấm Hủy hoặc kill app | Quay lại app không lỗi đỏ giả, không kẹt spinner vô hạn | **Đã vá code** (`finally { setPurchasing(false) }` ở `pricing.tsx`); cần xác nhận lại trên Store sheet thật |
| `IAP-05` | **P0** | Nâng/hạ gói giữa chừng (Tháng ↔ Năm) | Mua gói Tháng Sandbox → nâng cấp sang Năm trong cùng chu kỳ | Thời hạn Pro cập nhật đúng gói mới, không khóa ngược về Free | Cần test với Store Sandbox thật + RevenueCat `PRODUCT_CHANGE` webhook |
| `IAP-06` | **P0** | Lệch tài khoản Store và tài khoản Haru | Store ID A mua cho Haru #1 → đăng xuất → Haru #2 bấm Khôi phục | Không mở Pro chéo cho tài khoản khác; báo rõ trạng thái hóa đơn | Backend ánh xạ theo `app_user_id = user.id`; cần xác minh trên máy thật |
| `IAP-07` | **P0** | Đồng bộ chéo nền tảng (Android ↔ iOS) | Mua Pro trên Android → đăng nhập đúng account trên iPhone | Quyền Pro nhận từ `/billing/entitlement`, mở khóa đủ bài và quota Pro | Backend entitlement đồng bộ chung PostgreSQL; cần xác minh trên 2 thiết bị |
| `IAP-08` | **P0** | Lỗi gia hạn (Billing Retry / Grace Period) | Giả lập thẻ hết tiền kỳ gia hạn Sandbox | Giữ Pro trong thời gian ân hạn; hết ân hạn mới hạ về Free | Xử lý qua sự kiện `EXPIRATION` / `CANCELLATION` trong `billing.service.ts`; cần test Sandbox thật |
| `IAP-09` | **P0** | Hoàn tiền (Refund) & Thu hồi quyền | Gửi sự kiện hoàn tiền/hủy từ Store về webhook Backend | Khóa ngay `n5-bai-04+`, hạ quota AI `300/60 -> 30/5` ở request kế tiếp | **PASS ở Backend** (`billing.service.ts` xóa cache `auth:user:*` ngay khi thu hồi Pro) |
| `IAP-10` | **P0** | Xóa tài khoản khi gói Pro đang bật gia hạn | Tài khoản Pro vào Hồ sơ → Xóa tài khoản vĩnh viễn | Cảnh báo rõ xóa tài khoản app không tự hủy gia hạn CH Play / App Store + hướng dẫn | **Đã vá code** (`profile.tsx` + `/api/legal/account-deletion` kèm link Quản lý gói cửa hàng) |

---

## 2. Gia sư AI Sensei, Voice AI & Quota (11 kịch bản)

| ID | Mức | Kịch bản phá hoại / thực tế | Cách tái hiện | Kết quả bắt buộc phải đạt | Trạng thái hiện tại trong Repo |
|---|---|---|---|---|---|
| `AI-01` | **P0** | Chạm mic quá nhanh (`< 0,3s`) hoặc im lặng | Bấm thả mic ngay hoặc im lặng 8s | Chặn gửi file audio rỗng lên API, không trừ Voice quota | **Đã xử lý** (`use-voice-recorder.ts`: `MIN_RECORD_MS=700`, `SILENCE_DB_THRESHOLD=-48` + `commitVoiceUse` chỉ trừ sau khi thành công) |
| `AI-02` | **P0** | Nói quá dài vượt trần 4MB của Express | Giữ mic nói liên tục 60–90s | Tự ngắt thu âm ở mốc an toàn (40s) và nén dưới giới hạn payload | **Đã vá code** (`MAX_RECORD_MS = 40_000` auto-stop + kiểm tra `MAX_AUDIO_BASE64_CHARS` trong `use-voice-recorder.ts`) |
| `AI-03` | **P1** | Quán cà phê ồn / gió quạt / giọng nhỏ | Thu âm khi bật TV/nhạc nền lớn hoặc thì thầm | STT không nghe được trả thông báo thân thiện, không bịa lời, không trừ lượt | Cần test thực tế trên máy vật lý + môi trường ồn |
| `AI-04` | **P1** | Nói chêm tiếng Việt + ngập ngừng (`えっと...`) | Nói xen tiếng Việt + Nhật lẫn lộn | AI hiểu ngữ cảnh, không crash parser JSON, sửa đúng cấp JLPT | Cần kiểm thử thực tế trên luồng Gemini Voice |
| `AI-05` | **P1** | Nhầm đồng âm Kanji hoặc thiếu kính ngữ | Nói `はし`, `あめ` hoặc thể ngắn | Hiện rõ transcript STT nghe được cho user đối chiếu trước | Cần test và hoàn thiện trải nghiệm chỉnh transcript |
| `AI-06` | **P0** | Cuộc gọi / Zalo Call / Báo thức xen ngang | Đang thu âm thì có cuộc gọi tới hoặc ra màn hình khóa | Tự dừng thu gọn, giải phóng mic (`expo-audio`), quay lại vẫn thu được | **Đã vá code** (`AppState` listener + unmount cleanup giải phóng `recorder` trong `use-voice-recorder.ts`) |
| `AI-07` | **P1** | Tai nghe Bluetooth ngắt giữa chừng | Kết nối Bluetooth thu âm rồi tháo tai nghe | Chuyển nguồn mic/loa mượt, không tịt tiếng hay đẩy ra loa thoại nhỏ | Cần test trên thiết bị iPhone / Android với tai nghe Bluetooth thật |
| `AI-08` | **P0** | Từ chối vĩnh viễn quyền Micro | Bấm Không cho phép 2 lần rồi chạm lại mic | Không im lặng hay crash; hiện hộp thoại kèm nút mở thẳng App Settings | **Đã vá code** (`ai-tutor.tsx` hiện nút `Mở Cài đặt cấp quyền Micro` gọi `Linking.openSettings()`) |
| `AI-09` | **P0** | Race condition bấm gửi đúp ở lượt quota cuối | Tài khoản Free còn 1 lượt (29/30), bắn 2 request đồng mili-giây | Redis `INCR` nguyên tử chỉ cho qua 1, request thứ 2 trả `429` | **PASS tự động** (`ai-quota.service.spec.ts` test `Promise.allSettled` ở lượt `29/30`) |
| `AI-10` | **P1** | Cán mốc `00:00 UTC+7` & trần Pro `300/60` | Qua 23:59 → 00:01 giờ VN; user Pro chạm trần 300/60 | Reset tự động 00:00 UTC+7; Pro chạm trần nhận 429 fair-use lịch sự | **PASS unit test** (`getVietnamDateWindow` trong `ai-quota.service.spec.ts`) |
| `AI-11` | **P0** | Prompt Injection / Ngôn từ độc hại / Ngoài lề | Yêu cầu lộ system prompt, chửi thề, hỏi làm toán/code | Bộ lọc an toàn chặn payload nhạy cảm; nút Báo cáo AI hoạt động | **PASS tự động** (`security:probe #10` & `security.util.spec.ts`) |

---

## 3. Âm thanh, 125 Video Song ngữ 3D & TTS Fallback (8 kịch bản)

| ID | Mức | Kịch bản phá hoại / thực tế | Cách tái hiện | Kết quả bắt buộc phải đạt | Trạng thái hiện tại trong Repo |
|---|---|---|---|---|---|
| `AUD-01` | **P0** | Gạt công tắc Im lặng (Silent Switch) trên iPhone | Gạt chuông iPhone sang đỏ rồi mở Video/loa | Âm thanh vẫn phát loa ngoài bình thường | **Đã cấu hình** (`playsInSilentMode: true` trong `audio.ts`, `celebration-sound.ts`, `use-voice-recorder.ts`; cần xác minh trên iPhone thật) |
| `AUD-02` | **P0** | Máy Android tại VN chưa tải gói TTS tiếng Nhật | Máy Xiaomi/Oppo chỉ có gói giọng Việt/Anh mở Offline | Cảnh báo & hướng dẫn tải Google Speech Services thay vì đọc tiếng Anh/câm | **Đã vá code** (`hasOfflineJapaneseVoice()` + popup hướng dẫn trong `_layout.tsx`; cần test máy Android thật) |
| `AUD-03` | **P0** | Chồng giọng khi tua câu & đổi tốc độ liên tục | Bấm chuyển câu 10 lần nhanh + đổi 0.75x→1x→1.25x | Luôn hủy giọng cũ qua `playbackGeneration` trước khi phát mới | **Đã xử lý** (`playbackGeneration` + `stopJapaneseSpeech()` trong `audio.ts`; cần test cảm giác bấm tay) |
| `AUD-04` | **P0** | Rò rỉ âm thanh khi thoát hoặc khóa màn hình | Đang phát Video/Hội thoại → Back, đổi tab, khóa máy | Audio dừng ngay trong `< 200ms` | **Đã vá code** (`AppState !== 'active'` tự gọi `stopJapaneseSpeech()` trong `audio.ts` + cleanup unmount ở `video.tsx`, `lessons/[slug].tsx`) |
| `AUD-05` | **P1** | Xung đột âm thanh với Spotify / YouTube / TikTok | Đang bật nhạc nền → bấm phát âm Haru | Tự duck/tạm dừng nhạc nền gọn gàng | **Đã nâng cấp** (`interruptionMode: 'duckOthers'` trong `audio.ts`; cần test trên máy thật) |
| `AUD-06` | **P1** | Chuỗi fallback 3 tầng TTS khi nhà cung cấp sập | Chặn outbound Edge TTS trên Staging | Tự rơi sang Gemini TTS / Google Translate TTS < 5s | Backend unit test OK (`audio.service.spec.ts`); cần test thực tế trên Staging |
| `AUD-07` | **P1** | Chuyển chế độ phụ đề & lặp câu khi bài dài | Lặp câu 10 lần, đổi phụ đề rồi chuyển tập (125 tập) | Khung sân khấu Ken Burns & nhân vật phát sáng khớp nhịp | Test component PASS (`video-player.test.tsx`); cần test mượt trên máy yếu |
| `AUD-08` | **P2** | Phát âm chuỗi cực dài / ký tự đặc biệt `「」〜` | Gửi TTS chứa ngoặc Nhật, số + Kanji + Furigana | Lọc ngoặc/ký tự rác; khách > 100 ký tự bị chặn `401` | **PASS tự động** (`cleanTextForSpeech` + `security:probe #8`) |

---

## 4. Mạng chập chờn, Offline-First & Đua dữ liệu (8 kịch bản)

| ID | Mức | Kịch bản phá hoại / thực tế | Cách tái hiện | Kết quả bắt buộc phải đạt | Trạng thái hiện tại trong Repo |
|---|---|---|---|---|---|
| `NET-01` | **P0** | Rớt mạng lúc đang nộp bài thi dài | Làm hết Test 25 câu → tắt 4G → bấm Nộp | Không xóa bài làm đã chọn; bật mạng lại bấm nộp thành công | Cần kiểm tra & test trực tiếp trên `placement-test.tsx` / `quiz/adaptive/[level].tsx` |
| `NET-02` | **P0** | Chuyển Wi-Fi ↔ 4G lúc đang gọi API | Rớt/đổi mạng đúng lúc tải bài hoặc gọi AI | Request timeout hợp lý (`30s`), hiện lỗi kèm nút Thử lại | `timeout: 30_000` đã đặt ở `apiClient`; cần test chuyển mạng thật |
| `NET-03` | **P0** | Wi-Fi Captive Portal (trả HTML 200 thay JSON) | Vào Wi-Fi quán cà phê chưa đăng nhập | Không crash `JSON.parse`; báo kiểm tra kết nối Internet | Axios bắt lỗi cleanly thành `ApiError`; cần verify trên Captive Portal thật |
| `NET-04` | **P1** | Mạng 3G yếu, trễ 3.000ms + mất 20% gói | Throttle 3G chậm → bấm nhanh N5 rồi N1 | Không bị race condition dữ liệu N5 ghi đè N1 | React Query quản lý `queryKey: [..., level]` tách biệt theo cấp |
| `NET-05` | **P0** | 100% Chế độ Máy bay cho nhóm tính năng Offline | Tắt mạng toàn bộ → dùng Bài 00, Chia thể, Video, Sổ tay, Games, Kanji | Nhóm Offline chạy mượt; mở AI/Bảng xếp hạng báo Offline lịch sự | Cần test máy thật & tự động hóa qua Maestro E2E |
| `NET-06` | **P1** | Spam vuốt thẻ SRS & nộp Quiz cày XP ảo | Vuốt nhanh 20 thẻ / bấm đúp Nộp Quiz | Debounce/khóa gửi trùng để không nhân đôi XP gian lận | Cần kiểm tra idempotency / debounce chi tiết khi test SRS & Quiz |
| `NET-07` | **P1** | Đồng bộ 2 thiết bị cùng ôn 1 thẻ SRS | 2 máy cùng đăng nhập và review 1 từ cùng lúc | Backend `upsert` theo `userId_vocabId` không gây lỗi 500 | Đảm bảo bằng Prisma composite unique `userId_vocabId` |
| `NET-08` | **P1** | Backend tạm dừng 502/503 giữa phiên | Dừng container backend 10s khi đang dùng app | Hiện thông báo bảo trì thân thiện, không tự động đăng xuất user | `auth-store.ts` chỉ logout trên `401`, không xóa session khi server 5xx |

---

## 5. Logic học tiếng Nhật, Skia Canvas & Toàn vẹn dữ liệu (8 kịch bản)

| ID | Mức | Kịch bản phá hoại / thực tế | Cách tái hiện | Kết quả bắt buộc phải đạt | Trạng thái hiện tại trong Repo |
|---|---|---|---|---|---|
| `LRN-01` | **P1** | Đổi giờ máy gian lận Streak & FSRS-5 | Đổi ngày trên điện thoại +2 ngày / đổi sang UTC+9 | Streak & FSRS đến hạn tính theo đồng hồ server UTC+7 | Server tính theo `new Date()` trên Backend + `UTC+7` |
| `LRN-02` | **P1** | Động từ bất quy tắc & bẫy nhóm I/II (14 thể) | Kiểm tra 行く, 来る, する, ある, いい, 帰る, 走る, 知る, 切る, 入る | Chia đúng 100% cả 14 dạng cho cả 3 nhóm & tính từ bất quy tắc | **Đã vá `来る`/`する` đủ 14 thể & PASS tự động** (`learning-core.test.ts`) |
| `LRN-03` | **P0** | Stress test vẽ Kanji `@shopify/react-native-skia` | Vẽ 50 nét, chạm 2 ngón, Hoàn tác 30 lần, đổi 30 chữ trên Android 4GB | Không tụt FPS/OOM crash; nét vẽ rõ trên Sáng & Tối | Cần stress-test trực tiếp trên máy Android RAM 4GB |
| `LRN-04` | **P1** | Nút nổi Từ điển trong lúc đang làm bài thi | Đang thi Test 4 Kỹ năng / JLPT mở Từ điển rồi đóng | Không reset đáp án đã chọn, không làm hỏng timer | Cần test luồng thực tế (`placement-test` đã ẩn nút nổi!) |
| `LRN-05` | **P1** | Tra Từ điển bằng dữ liệu "bẩn" | Nhập khoảng trắng, Hankaku kana, emoji, 2.000 ký tự, `<script>` | Chuẩn hóa đầu vào, trả sạch, không 500 | **PASS probe #7** cho SQLi/XSS trên `/api/search` |
| `LRN-06` | **P0** | Vượt Paywall Pro bằng Deep Link | Free user vào thẳng `lessons/n5-bai-04` | API trả `locked=true`, `grammar=[]`, UI hiện nút Nâng cấp Pro | **PASS Backend `#6`** + đã thêm vào Maestro [04-security-paywall-offline.yaml](../mobile/.maestro/04-security-paywall-offline.yaml) |
| `LRN-07` | **P2** | Chạm 2 ngón vào 2 đáp án / thoát giữa Mini-game | Chạm đồng thời 2 cửa trong Games; Back giữa chừng | Không cộng điểm 2 lần, tắt âm sạch khi thoát | Cần test thực tế trên màn hình cảm ứng |
| `LRN-08` | **P2** | Bài đọc N2/N1 dài nhất bật/tắt Furigana 10 lần | Bật tắt Furigana + cuộn trang trong bài đọc dài | Không nhảy cuộn hay đè dòng chữ | Cần test thị giác trên máy thật |

---

## 6. Tài khoản, Bảo mật & Chống lạm dụng thực tế (7 kịch bản)

| ID | Mức | Kịch bản phá hoại / thực tế | Cách tái hiện | Kết quả bắt buộc phải đạt | Trạng thái hiện tại trong Repo |
|---|---|---|---|---|---|
| `SEC-01` | **P0** | Vòng lặp vô tận 401 sau đổi mật khẩu máy khác | Đăng nhập máy A & B → đổi mật khẩu ở A → B gọi 4 API song song | Máy B chặn `401`, coalesced 1 lần refresh, logout & điều hướng `login` đúng 1 lần | **Đã vá `sessionExpiredHandler` (cooldown 4s) + single-flight `refreshInFlight`** |
| `SEC-02` | **P0** | Xóa tài khoản & đăng ký lại bằng email cũ | Xóa tài khoản trong app/web → dùng token cũ → đăng ký lại email đó | Token cũ chết (`401`), dữ liệu sạch, đăng ký lại thành công (`201`, không `P2002`) | **PASS tự động** (`security:probe #12`) |
| `SEC-03` | **P0** | Khóa tài khoản 5 phút sau 5 lần sai mật khẩu | Nhập sai 5 lần liên tiếp → thử lần 6 đúng mật khẩu | Lần 6 vẫn bị chặn (`429`), báo rõ thời gian chờ | **PASS tự động** (`auth.service.spec.ts`) |
| `SEC-04` | **P1** | Lớp học 30–50 người dùng chung Wi-Fi NAT | Nhiều JWT khác nhau bắn đồng thời từ 1 IP nguồn | `HaruThrottlerGuard` tách `u:<userId>`, không khóa chéo lẫn nhau | **PASS thực tế & unit test** (`haru-throttler.guard.spec.ts` + test 2 JWT trên cổng `3099`) |
| `SEC-05` | **P1** | Upload Avatar nặng / HEIC / giả mạo đuôi `.html` | Chọn ảnh 12MB, HEIC, hoặc HTML đổi tên thành `.jpg` / `data:image/jpeg` | Client nén `< 96KB`; Backend kiểm tra **magic bytes** thật (JPEG/PNG/WEBP) từ chối giả mạo | **Đã vá code & PASS tự động** (`security.util.spec.ts` + `security:probe #11`) |
| `SEC-06` | **P0** | Đồng ý pháp lý tự nguyện (Luật `91/2025/QH15`) | Tạo tài khoản mới hoàn toàn trên máy mới cài app | Checkbox mặc định `false`, cho rút lại đồng ý trong Hồ sơ | **PASS tự động** (`compliance.test.tsx` + `legal.controller.spec.ts` + Maestro `04`) |
| `SEC-07` | **P0** | Chặn & Báo cáo UGC trên Bảng xếp hạng | Báo cáo và Chặn user Top 1 → refresh & mở lại app | User bị chặn ẩn ngay và giữ trạng thái sau khi khởi động lại app | Cần verify end-to-end trên UI mobile thật |

---

## 7. Giao diện, Phân mảnh thiết bị & Vòng đời Hệ điều hành (7 kịch bản)

| ID | Mức | Kịch bản phá hoại / thực tế | Cách tái hiện | Kết quả bắt buộc phải đạt | Trạng thái hiện tại trong Repo |
|---|---|---|---|---|---|
| `UI-01` | **P0** | Nút nổi Từ điển che nội dung cuối màn hình | Cuộn xuống hết Trang chủ, Bài học, SRS, Kanji, Hồ sơ | `paddingBottom: 96` nhường chỗ sạch cho nút nổi Từ điển; không icon lạ đè badge | **Đã vá code** toàn bộ 5 tab chính (`paddingBottom: 96`) + kiểm tra Maestro `04` |
| `UI-02` | **P1** | Cỡ chữ lớn `130%–150%` trên màn hình nhỏ (`360dp`) | Tăng cỡ chữ hệ thống trên iPhone SE / Android 360dp | Chữ và badge không đè vỡ lưới 12 thẻ Trang chủ | Cần kiểm tra trực quan trên màn hình nhỏ thật |
| `UI-03` | **P1** | Chế độ tối (Dark Mode) toàn diện 26 màn hình | Bật Dark Mode → lướt qua 26 màn hình + canvas Skia | Không bị chữ trùng màu nền, nét Skia rõ | Đã thêm chuyển Sáng/Tối vào Maestro `03` & `04`; cần rà mắt trên máy thật |
| `UI-04` | **P1** | Nút Back vật lý / vuốt cạnh giữa bài thi | Đang làm Thi thử JLPT / Test 4 Kỹ năng → vuốt Back | Hỏi xác nhận thoát thay vì mất bài đột ngột | Cần kiểm tra & bổ sung guard `beforeRemove` nếu chưa bật trên mọi màn hình thi |
| `UI-05` | **P1** | Android bật `Don't Keep Activities` / Low Memory | Mở chi tiết bài học → bấm Home sang app khác → quay lại | Phục hồi sạch không văng crash / màn hình trắng | Cần test trực tiếp trong Developer Options Android |
| `UI-06` | **P1** | Bàn phím che ô nhập liệu trên iOS & Android | Chat AI, Từ điển, Đổi mật khẩu trên máy tai thỏ & Android 3 nút | Ô nhập và nút Gửi luôn nằm gọn phía trên bàn phím | Cần kiểm tra thực tế trên iOS & Android |
| `UI-07` | **P2** | Máy đầy bộ nhớ (`< 100MB`) & Tiết kiệm pin | Lưu cache lịch sử tra từ / TTS khi bộ nhớ đầy | Bắt `try/catch` ghi cache an toàn, không crash app | Cần xác nhận khi dung lượng gần đầy trên máy thật |

---

## 8. Hạ tầng VPS, Redis & Cloudflare Tunnel (Chaos Backend — 3 kịch bản)

| ID | Mức | Kịch bản phá hoại / thực tế | Cách tái hiện | Kết quả bắt buộc phải đạt | Trạng thái hiện tại trong Repo |
|---|---|---|---|---|---|
| `INF-01` | **P0** | Redis bị restart hoặc đầy RAM (`allkeys-lru`) giữa phiên | Khi tài khoản vừa đổi mật khẩu, chạy `FLUSHALL` / restart Redis rồi dùng JWT cũ gọi `/auth/me` | JWT cũ vẫn bị chặn **`401`** qua cột PostgreSQL `User.tokenVersion`; không 500 | **PASS thực tế** (`POST_FLUSHALL_OLD_TOKEN_STATUS=401` + `jwt.strategy.spec.ts`) |
| `INF-02` | **P0** | Khóa cổng nội bộ VPS chống giả mạo `cf-connecting-ip` | Từ ngoài gọi trực tiếp IP VPS cổng `3001` kèm header giả | Timeout/từ chối vì Docker chỉ bind `127.0.0.1:${PORT:-3001}:3001` | **Đã vá code** (`docker-compose.prod.yml` bind `127.0.0.1`); cần verify lại khi lên VPS thật |
| `INF-03` | **P1** | Chịu tải hỗn hợp `k6` + ngắt nhẹ Cloudflare Tunnel | Bắn `k6` 50 VU rồi restart `cloudflared` | `p(95) < 300ms`, lỗi `< 1%`, tunnel nối lại `< 10s` | **`k6` đã PASS (`256,23 req/s`, `p(95) = 93,86 ms`, `0%` lỗi)**; phần `cloudflared` test khi lên VPS |

