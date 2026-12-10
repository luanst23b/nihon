import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Lộ trình 80 Bài học tiếng Nhật (JLPT N5 → N1)",
  description:
    "Khám phá lộ trình 80 bài học tiếng Nhật có hệ thống từ JLPT N5, N4, N3, N2 đến N1 theo chuẩn Minna no Nihongo & Soumatome kèm hội thoại, từ vựng, ngữ pháp và bài kiểm tra.",
  path: "/courses",
});

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

