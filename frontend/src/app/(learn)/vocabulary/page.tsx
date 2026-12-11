import { fetchPublicApiEnvelope } from "@/lib/server-api";
import type { LessonFiltersResponse, Vocabulary } from "@/types";
import { VocabularyClient } from "./VocabularyClient";

export const revalidate = 3600;

export default async function VocabularyPage() {
  const [initialFilters, initialVocabulary] = await Promise.all([
    fetchPublicApiEnvelope<LessonFiltersResponse>(
      "/vocabulary/filters",
      3600,
      5000,
    ),
    fetchPublicApiEnvelope<Vocabulary[]>(
      "/vocabulary?lessonOrder=1&page=1&limit=100",
      3600,
      5000,
    ),
  ]);

  return (
    <VocabularyClient
      initialFilters={initialFilters}
      initialVocabulary={initialVocabulary}
    />
  );
}
