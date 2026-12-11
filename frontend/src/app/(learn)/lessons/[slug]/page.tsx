import { fetchPublicApiEnvelope } from "@/lib/server-api";
import type { Kanji, LessonDetail } from "@/types";
import { LessonDetailClient } from "./LessonDetailClient";

export const revalidate = 3600;

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initialEnvelope = await fetchPublicApiEnvelope<LessonDetail>(
    `/lessons/${encodeURIComponent(slug)}`,
    3600,
    5000,
  );

  let initialKanji: Kanji[] | null = null;
  if (initialEnvelope?.data?.id && initialEnvelope.data.order >= 11) {
    const kRes = await fetchPublicApiEnvelope<Kanji[]>(
      `/kanji?lessonId=${encodeURIComponent(initialEnvelope.data.id)}&page=1&limit=100`,
      3600,
      4000,
    );
    if (kRes?.data) {
      initialKanji = kRes.data;
    }
  }

  return (
    <LessonDetailClient
      slug={slug}
      initialEnvelope={initialEnvelope}
      initialKanji={initialKanji}
    />
  );
}
