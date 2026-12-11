import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "876 Mẫu Ngữ pháp tiếng Nhật JLPT N5–N1",
  description:
    "Hệ thống 876 mẫu ngữ pháp tiếng Nhật phân tầng 4 lớp (cấu trúc, giải thích tiếng Việt, sắc thái dùng và ví dụ có Furigana) cho cả 80 bài học và kho JLPT N5–N1.",
  path: "/grammar",
});

export default function GrammarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

