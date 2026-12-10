import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Tra cứu Từ vựng, Kanji & Ngữ pháp tiếng Nhật",
  description:
    "Tìm kiếm nhanh từ vựng, chữ Hán Kanji theo âm Hán Việt/Romaji và mẫu ngữ pháp JLPT N5–N1 trên Haru Japanese.",
  path: "/search",
});

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

