import { fetchPublicApiEnvelope } from "@/lib/server-api";
import type { Kanji, KanjiFiltersResponse } from "@/types";
import { KanjiClient } from "./KanjiClient";

export const revalidate = 3600;

export default async function KanjiPage() {
  const initialFilters = await fetchPublicApiEnvelope<KanjiFiltersResponse>(
    "/kanji/filters",
    3600,
    5000,
  );

  const firstLessonId = initialFilters?.data?.lessons?.[0]?.id;
  const initialKanji = firstLessonId
    ? await fetchPublicApiEnvelope<Kanji[]>(
        `/kanji?lessonId=${encodeURIComponent(firstLessonId)}&page=1&limit=100`,
        3600,
        5000,
      )
    : null;

  return (
    <KanjiClient initialFilters={initialFilters} initialKanji={initialKanji} />
  );
}
