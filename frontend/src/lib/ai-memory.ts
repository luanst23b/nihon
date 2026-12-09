export interface AiUserMemory {
  name?: string;
  age?: number;
  location?: string;
  hometown?: string;
  note?: string;
}

const STORAGE_KEY = "haru-ai-user-memory";
export const AI_MEMORY_EVENT = "haru-ai-memory-updated";

export function sanitizeMemoryPayload(
  raw?: AiUserMemory | null,
): AiUserMemory | undefined {
  if (!raw) return undefined;
  const out: AiUserMemory = {};
  if (typeof raw.name === "string" && raw.name.trim()) {
    out.name = raw.name.trim().slice(0, 80);
  }
  if (
    typeof raw.age === "number" &&
    Number.isFinite(raw.age) &&
    raw.age >= 5 &&
    raw.age <= 120
  ) {
    out.age = Math.round(raw.age);
  }
  if (typeof raw.location === "string" && raw.location.trim()) {
    out.location = raw.location.trim().slice(0, 120);
  }
  if (typeof raw.hometown === "string" && raw.hometown.trim()) {
    out.hometown = raw.hometown.trim().slice(0, 120);
  }
  if (typeof raw.note === "string" && raw.note.trim()) {
    out.note = raw.note.trim().slice(0, 400);
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

export function loadLocalAiMemory(): AiUserMemory {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as AiUserMemory;
    return sanitizeMemoryPayload(parsed) ?? {};
  } catch {
    return {};
  }
}

export function saveLocalAiMemory(mem: AiUserMemory): AiUserMemory {
  const clean = sanitizeMemoryPayload(mem) ?? {};
  if (typeof window !== "undefined") {
    try {
      if (Object.keys(clean).length === 0) {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
      }
      window.dispatchEvent(new CustomEvent(AI_MEMORY_EVENT, { detail: clean }));
    } catch {
      // Ignore storage quota / private mode issues
    }
  }
  return clean;
}

export function mergeClientAiMemory(
  base: AiUserMemory,
  patch?: AiUserMemory | null,
): AiUserMemory {
  if (!patch) return base;
  return {
    ...(base.name || patch.name ? { name: patch.name || base.name } : {}),
    ...(patch.age ?? base.age ? { age: patch.age ?? base.age } : {}),
    ...(base.location || patch.location
      ? { location: patch.location || base.location }
      : {}),
    ...(base.hometown || patch.hometown
      ? { hometown: patch.hometown || base.hometown }
      : {}),
    ...(base.note || patch.note ? { note: patch.note || base.note } : {}),
  };
}

