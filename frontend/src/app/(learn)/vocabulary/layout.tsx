import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Kho 7.460+ Từ vựng tiếng Nhật JLPT N5–N1",
  description:
    "Tra cứu và luyện nhớ hơn 7.460 từ vựng tiếng Nhật theo 80 bài học và kho mở rộng JLPT N5–N1 với phát âm chuẩn, Pitch Accent, thẻ lật 3D và nạp trực tiếp vào FSRS.",
  path: "/vocabulary",
});

export default function VocabularyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

