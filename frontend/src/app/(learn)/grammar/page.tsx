import { fetchPublicApiEnvelope } from "@/lib/server-api";
import type { Grammar, LessonFiltersResponse } from "@/types";
import { GrammarClient } from "./GrammarClient";

export const revalidate = 3600;

export default async function GrammarPage() {
  const [initialFilters, initialGrammar] = await Promise.all([
    fetchPublicApiEnvelope<LessonFiltersResponse>("/grammar/filters", 3600, 5000),
    fetchPublicApiEnvelope<Grammar[]>(
      "/grammar?lessonOrder=1&page=1&limit=50",
      3600,
      5000,
    ),
  ]);

  return (
    <GrammarClient
      initialFilters={initialFilters}
      initialGrammar={initialGrammar}
    />
  );
}
