import type { MetadataRoute } from "next";
import { ALL_JLPT_LEVELS } from "@/lib/curriculum-meta";
import { getBackendApiBaseUrl, SITE_URL } from "@/lib/site-config";

export const dynamic = "force-dynamic";

interface CourseSitemapEntry {
  lessons?: Array<{ slug?: string }>;
}

async function fetchPublicLessonSlugs(): Promise<string[]> {
  try {
    const res = await fetch(`${getBackendApiBaseUrl()}/courses`, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const payload = (await res.json()) as
      | CourseSitemapEntry[]
      | { data?: CourseSitemapEntry[] };
    const courses = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.data)
        ? payload.data
        : [];
    const slugs: string[] = [];
    for (const course of courses) {
      for (const lesson of course.lessons ?? []) {
        if (lesson.slug && typeof lesson.slug === "string") {
          slugs.push(lesson.slug);
        }
      }
    }
    return slugs;
  } catch {
    return [];
  }
}

async function fetchPublicReadingSlugs(): Promise<{
  passageSlugs: string[];
  setSlugs: string[];
}> {
  try {
    const base = getBackendApiBaseUrl();
    const [passagesRes, setsRes] = await Promise.all([
      fetch(`${base}/reading/passages?limit=60`, {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(8000),
      }),
      fetch(`${base}/reading/translation-sets`, {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(8000),
      }),
    ]);

    const extractItems = async (res: Response): Promise<{ slug?: string }[]> => {
      if (!res.ok) return [];
      const payload = (await res.json()) as
        | { items?: { slug?: string }[] }
        | { data?: { items?: { slug?: string }[] } };
      if (payload && typeof payload === "object") {
        if ("data" in payload && Array.isArray(payload.data?.items)) {
          return payload.data.items;
        }
        if ("items" in payload && Array.isArray(payload.items)) {
          return payload.items;
        }
      }
      return [];
    };

    const [pItems, sItems] = await Promise.all([
      extractItems(passagesRes),
      extractItems(setsRes),
    ]);

    return {
      passageSlugs: pItems.map((x) => x.slug).filter((x): x is string => Boolean(x)),
      setSlugs: sItems.map((x) => x.slug).filter((x): x is string => Boolean(x)),
    };
  } catch {
    return { passageSlugs: [], setSlugs: [] };
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "daily", priority: 1.0 },
    { path: "/courses", changeFrequency: "weekly", priority: 0.9 },
    { path: "/vocabulary", changeFrequency: "weekly", priority: 0.9 },
    { path: "/grammar", changeFrequency: "weekly", priority: 0.9 },
    { path: "/grammar/practice", changeFrequency: "weekly", priority: 0.8 },
    { path: "/conjugation", changeFrequency: "weekly", priority: 0.85 },
    { path: "/video", changeFrequency: "weekly", priority: 0.85 },
    { path: "/kanji", changeFrequency: "weekly", priority: 0.9 },
    { path: "/reading", changeFrequency: "weekly", priority: 0.9 },
    { path: "/ai-tutor", changeFrequency: "weekly", priority: 0.85 },
    { path: "/flashcard", changeFrequency: "weekly", priority: 0.8 },
    { path: "/games", changeFrequency: "weekly", priority: 0.85 },
    { path: "/search", changeFrequency: "weekly", priority: 0.7 },
    { path: "/pricing", changeFrequency: "weekly", priority: 0.7 },
    { path: "/about", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacy", changeFrequency: "monthly", priority: 0.5 },
    { path: "/terms", changeFrequency: "monthly", priority: 0.5 },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  for (const level of ALL_JLPT_LEVELS) {
    entries.push({
      url: `${SITE_URL}/jlpt/${level}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  const lessonSlugs = await fetchPublicLessonSlugs();
  for (const slug of lessonSlugs) {
    entries.push({
      url: `${SITE_URL}/lessons/${encodeURIComponent(slug)}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  const { passageSlugs, setSlugs } = await fetchPublicReadingSlugs();
  for (const slug of passageSlugs) {
    entries.push({
      url: `${SITE_URL}/reading/${encodeURIComponent(slug)}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }
  for (const slug of setSlugs) {
    entries.push({
      url: `${SITE_URL}/reading/translate/${encodeURIComponent(slug)}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  return entries;
}

