import { fetchPublicApiEnvelope } from "@/lib/server-api";
import type { ReadingPassageDetail } from "@/types";
import { ReadingPassageClient } from "./ReadingPassageClient";

export const revalidate = 3600;

export default async function ReadingPassagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initialEnvelope = await fetchPublicApiEnvelope<ReadingPassageDetail>(
    `/reading/passages/${encodeURIComponent(slug)}`,
    3600,
    5000,
  );

  return (
    <ReadingPassageClient slug={slug} initialEnvelope={initialEnvelope} />
  );
}
