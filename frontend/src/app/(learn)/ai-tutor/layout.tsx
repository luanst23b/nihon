import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Haru AI Tutor — Gia sư Hội thoại & Phát âm Tiếng Nhật 1–1",
  description:
    "Luyện phản xạ nói tiếng Nhật trực tiếp với Haru Sensei AI 1–1, tự đánh giá trình độ JLPT N5–N1, sửa lỗi trợ từ/chia thể tức thì và lồng ghép từ vựng FSRS đang đến hạn.",
  path: "/ai-tutor",
});

export default function AiTutorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

