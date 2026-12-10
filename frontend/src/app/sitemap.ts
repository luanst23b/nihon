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
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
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
    { path: "/kanji", changeFrequency: "weekly", priority: 0.9 },
    { path: "/flashcard", changeFrequency: "weekly", priority: 0.8 },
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

  return entries;
}

