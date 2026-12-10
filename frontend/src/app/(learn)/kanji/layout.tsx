import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Học 2.161 Kanji chuẩn KanjiVG (2D & Khối 3D)",
  description:
    "Tập viết từng nét 2.161 chữ Hán JLPT N5–N1 theo chuẩn thứ tự nét KanjiVG, xoay khối Kanji 3D, tra âm Hán Việt, On/Kun và học theo 58 bộ thủ cơ bản.",
  path: "/kanji",
});

export default function KanjiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

