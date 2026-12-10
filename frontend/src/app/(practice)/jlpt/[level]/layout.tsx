import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

const LEVEL_NAMES: Record<string, string> = {
  N5: "Sơ cấp JLPT N5",
  N4: "Sơ trung cấp JLPT N4",
  N3: "Trung cấp JLPT N3",
  N2: "Trung cao cấp JLPT N2",
  N1: "Cao cấp JLPT N1",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string }>;
}): Promise<Metadata> {
  const { level } = await params;
  const upper = level.toUpperCase();
  const label = LEVEL_NAMES[upper] || `JLPT ${upper}`;
  return buildPublicMetadata({
    title: `Luyện thi thử & Bài kiểm tra ${label}`,
    description: `Làm bộ đề thi thử ${label} chuẩn cấu trúc (Từ vựng, Kanji, Ngữ pháp, Đọc hiểu), đề thi thích ứng Adaptive IRT và xem giải thích chi tiết từng câu bằng tiếng Việt.`,
    path: `/jlpt/${upper}`,
  });
}

export default function JlptLevelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

