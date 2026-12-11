import type { Metadata } from "next";
import { buildPublicMetadata, getBackendApiBaseUrl } from "@/lib/site-config";

interface LessonMetaPayload {
  title?: string;
  summary?: string | null;
  order?: number;
  course?: { level?: string };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  try {
    const res = await fetch(
      `${getBackendApiBaseUrl()}/lessons/${encodeURIComponent(slug)}`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(2000),
      },
    );
    if (res.ok) {
      const json = (await res.json()) as
        | LessonMetaPayload
        | { data?: LessonMetaPayload };
      const lesson =
        "data" in json && json.data ? json.data : (json as LessonMetaPayload);
      if (lesson?.title) {
        const levelTag = lesson.course?.level ? ` (JLPT ${lesson.course.level})` : "";
        const rawSummary = lesson.summary?.trim() || "";
        const fallbackTail =
          `Học ${lesson.title}${levelTag} với từ vựng Pitch Accent, ngữ pháp giải thích 4 tầng, hội thoại tự nhiên và kiểm tra cuối bài trên Haru Japanese.`;
        const enrichedDescription =
          rawSummary.length >= 110
            ? rawSummary
            : rawSummary
              ? `${rawSummary.replace(/[.。]+$/, "")} — ${fallbackTail}`.slice(0, 160)
              : fallbackTail.slice(0, 160);

        return buildPublicMetadata({
          title: `${lesson.title}${levelTag}`,
          description: enrichedDescription,
          path: `/lessons/${slug}`,
        });
      }
    }
  } catch {
    // Fallback gracefully when backend is unreachable during build
  }

  return buildPublicMetadata({
    title: `Bài học tiếng Nhật ${slug}`,
    description:
      "Chi tiết bài học tiếng Nhật JLPT N5–N1 gồm từ vựng có Pitch Accent, ngữ pháp giải thích tiếng Việt, hội thoại tự nhiên và bài kiểm tra.",
    path: `/lessons/${slug}`,
  });
}

export default function LessonDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

