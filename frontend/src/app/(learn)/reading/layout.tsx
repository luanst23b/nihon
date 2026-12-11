import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Đọc hiểu Trường văn JLPT N5–N1 & Luyện dịch Việt → Nhật",
  description:
    "Kho 50 bài Đọc hiểu Trường văn chuẩn JLPT N5–N1 có bật/tắt Furigana, dịch đối chiếu từng đoạn và 50 bộ bài 350 câu Luyện dịch Việt → Nhật giải phẫu cấu trúc câu chi tiết.",
  path: "/reading",
});

export default function ReadingHubLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

