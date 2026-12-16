import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Kiểm tra Trình độ Đầu vào 4 Kỹ năng AI (N5–N1)",
  description:
    "Bài test đánh giá trình độ tiếng Nhật toàn diện 4 kỹ năng Nghe, Nói, Đọc, Viết & Cấu trúc JLPT N5–N1 do AI chấm và tự động đồng bộ toàn bộ lộ trình học trên Haru Japanese.",
  path: "/placement-test",
});

export default function PlacementTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

