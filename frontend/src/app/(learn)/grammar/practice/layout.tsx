import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Luyện tập chia mẫu & bài tập Ngữ pháp JLPT",
  description:
    "Thực hành 2.305+ câu hỏi trắc nghiệm và điền khuyết ngữ pháp tiếng Nhật từ JLPT N5 đến N1 kèm giải thích chi tiết bằng tiếng Việt.",
  path: "/grammar/practice",
});

export default function GrammarPracticeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

