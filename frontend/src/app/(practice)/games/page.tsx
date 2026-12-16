import { buildPublicMetadata } from "@/lib/site-config";
import { fetchPublicApiEnvelope } from "@/lib/server-api";
import type { Grammar, Vocabulary } from "@/types";
import { GamesArcadeClient } from "./GamesArcadeClient";

export const metadata = buildPublicMetadata({
  title: "Đấu trường Game Học Tiếng Nhật — Matsuri Arcade",
  description:
    "Luyện phản xạ tiếng Nhật JLPT N5 đến N1 qua 5 minigame tương tác: Săn chữ tốc độ, Nghe & Bắt chữ, Ghép câu trợ từ, Lật thẻ 3D và Dojo Hiragana/Katakana.",
  path: "/games",
});

export const revalidate = 3600;

export default async function GamesPage() {
  const [initialVocabulary, initialGrammar] = await Promise.all([
    fetchPublicApiEnvelope<Vocabulary[]>(
      "/vocabulary?level=N5&lessonOrder=1&page=1&limit=40",
      3600,
      5000,
    ),
    fetchPublicApiEnvelope<Grammar[]>(
      "/grammar?level=N5&page=1&limit=24",
      3600,
      5000,
    ),
  ]);

  return (
    <GamesArcadeClient
      initialVocabulary={initialVocabulary}
      initialGrammar={initialGrammar}
    />
  );
}

