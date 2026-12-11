import { getBackendApiBaseUrl } from "@/lib/site-config";
import type { ApiEnvelope } from "@/types";

/**
 * Fetch public catalog or detail endpoint on the server (ISR-compatible)
 * with bounded timeout so builds/cold-starts gracefully degrade to client fetch.
 */
export async function fetchPublicApiEnvelope<T>(
  path: string,
  revalidate = 3600,
  timeoutMs = 5000,
): Promise<ApiEnvelope<T> | null> {
  try {
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    const res = await fetch(`${getBackendApiBaseUrl()}${cleanPath}`, {
      next: { revalidate },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return null;

    const json = (await res.json()) as
      | ApiEnvelope<T>
      | (T extends object ? T : never);
    if (
      json &&
      typeof json === "object" &&
      "data" in json &&
      json.data !== undefined
    ) {
      return {
        data: json.data,
        meta: "meta" in json ? json.meta : undefined,
      };
    }

    if (json !== null && json !== undefined) {
      return { data: json as T };
    }
    return null;
  } catch {
    return null;
  }
}

