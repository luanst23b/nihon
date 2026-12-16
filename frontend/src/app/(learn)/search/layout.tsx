import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Tra cứu Từ vựng, Kanji & Ngữ pháp tiếng Nhật toàn năng",
  description:
    "Tra cứu bất kỳ từ vựng (hỗ trợ tự tách gốc động từ/tính từ đã chia thể), chữ Hán Kanji theo âm Hán Việt và mọi mẫu ngữ pháp JLPT N5–N1 kèm lưu lịch sử tra cứu cá nhân.",
  path: "/search",
});

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
