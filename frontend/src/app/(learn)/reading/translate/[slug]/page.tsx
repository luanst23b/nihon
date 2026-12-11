import { fetchPublicApiEnvelope } from "@/lib/server-api";
import type { TranslationSetDetail } from "@/types";
import { TranslationSetClient } from "./TranslationSetClient";

export const revalidate = 3600;

export default async function TranslationSetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initialEnvelope = await fetchPublicApiEnvelope<TranslationSetDetail>(
    `/reading/translation-sets/${encodeURIComponent(slug)}`,
    3600,
    5000,
  );

  return (
    <TranslationSetClient slug={slug} initialEnvelope={initialEnvelope} />
  );
}
