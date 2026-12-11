import { fetchPublicApiEnvelope } from "@/lib/server-api";
import {
  ReadingHubClient,
  type ReadingPassagesPayload,
  type TranslationSetsPayload,
} from "./ReadingHubClient";

export const revalidate = 3600;

export default async function ReadingHubPage() {
  const [initialPassages, initialSets] = await Promise.all([
    fetchPublicApiEnvelope<ReadingPassagesPayload>(
      "/reading/passages?limit=60",
      3600,
      5000,
    ),
    fetchPublicApiEnvelope<TranslationSetsPayload>(
      "/reading/translation-sets",
      3600,
      5000,
    ),
  ]);

  return (
    <ReadingHubClient
      initialPassages={initialPassages}
      initialSets={initialSets}
    />
  );
}
