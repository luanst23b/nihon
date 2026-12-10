import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Flashcard FSRS, Luyện nghe & Đối thoại Voice AI",
  description:
    "Ôn tập thẻ nhớ thông minh FSRS, luyện nghe hội thoại phản xạ theo 80 bài, sinh bài nghe 100% tiếng Nhật và luyện nói nhập vai cùng Haru AI Sensei.",
  path: "/flashcard",
});

export default function FlashcardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

