# Lộ trình triển khai 8 giai đoạn — Nihon Learning Platform

| Giai đoạn | Thời lượng | Đầu ra kiểm chứng được |
| --- | --- | --- |
| 1. Chuẩn bị và thiết kế | 1–2 tuần | Wireframe 8 màn hình mobile-first, ERD 12 bảng, 20 user story MVP |
| 2. Dựng khung dự án | 3–5 ngày | `frontend/` (Next.js) + `backend/` (NestJS) chạy local, kết nối PostgreSQL qua Prisma |
| 3. Auth và phân quyền | 1 tuần | Đăng ký/đăng nhập + Google OAuth (NextAuth), JWT guard & bảo vệ route `/admin` |
| 4. Module nội dung | 2–3 tuần | CRUD bài học/từ vựng/kanji/ngữ pháp, trang học hiển thị Furigana & thứ tự nét |
| 5. Luyện tập và chấm điểm | 2 tuần | Flashcard SM-2 SRS chạy được, Quiz đếm ngược & backend chấm điểm tự động |
| 6. Tiến độ và dashboard | 1 tuần | Biểu đồ streak, số từ đã học, tỉ lệ đúng 7 ngày gần nhất |
| 7. Kiểm thử và tối ưu | 1–2 tuần | Unit test SRS & Quiz pass, Lighthouse mobile > 85, kiểm tra Safari iOS |
| 8. Triển khai và seed dữ liệu | 1 tuần | Vercel (FE) + Railway/Render (BE) + Neon (DB), seed đầy đủ dữ liệu N5 |

