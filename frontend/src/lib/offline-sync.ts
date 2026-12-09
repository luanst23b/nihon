"use client";

import { apiPost } from "./api-client";
import type { SrsCard } from "@/types";

export interface QueuedSrsReview {
  vocabId: string;
  quality: 0 | 3 | 4 | 5;
  reviewedAt: string;
}

const OFFLINE_QUEUE_KEY = "haru_srs_offline_queue_v1";
const OFFLINE_SRS_SNAPSHOT_KEY = "haru_srs_due_snapshot_v1";

function emitQueueChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("haru-offline-queue-change"));
  }
}

export function getQueuedSrsReviews(): QueuedSrsReview[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(OFFLINE_QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function enqueueSrsReview(vocabId: string, quality: 0 | 3 | 4 | 5): QueuedSrsReview[] {
  const current = getQueuedSrsReviews();
  const next: QueuedSrsReview[] = [
    ...current,
    { vocabId, quality, reviewedAt: new Date().toISOString() },
  ];
  try {
    window.localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(next));
    emitQueueChange();
  } catch {
    // ignore storage quota errors
  }
  return next;
}

export function saveSrsCardsSnapshot(cards: SrsCard[]): void {
  if (typeof window === "undefined" || !Array.isArray(cards)) return;
  try {
    window.localStorage.setItem(
      OFFLINE_SRS_SNAPSHOT_KEY,
      JSON.stringify({ savedAt: new Date().toISOString(), cards }),
    );
  } catch {
    // ignore
  }
}

export function loadSrsCardsSnapshot(): { savedAt: string; cards: SrsCard[] } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(OFFLINE_SRS_SNAPSHOT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt?: string; cards?: SrsCard[] };
    if (!Array.isArray(parsed.cards)) return null;
    return {
      savedAt: parsed.savedAt || "",
      cards: parsed.cards,
    };
  } catch {
    return null;
  }
}

export async function flushOfflineSrsQueue(
  accessToken: string | undefined,
): Promise<{ synced: number; remaining: number }> {
  if (!accessToken || typeof window === "undefined") {
    return { synced: 0, remaining: getQueuedSrsReviews().length };
  }
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    return { synced: 0, remaining: getQueuedSrsReviews().length };
  }

  const queue = getQueuedSrsReviews();
  if (queue.length === 0) return { synced: 0, remaining: 0 };

  const failed: QueuedSrsReview[] = [];
  let synced = 0;

  for (const item of queue) {
    try {
      await apiPost("/srs/review", { vocabId: item.vocabId, quality: item.quality }, accessToken);
      synced += 1;
    } catch {
      failed.push(item);
    }
  }

  try {
    window.localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(failed));
    emitQueueChange();
  } catch {
    // ignore
  }

  return { synced, remaining: failed.length };
}

