import type { Metadata } from "next";
import {
  buildPublicMetadata,
  getBackendApiBaseUrl,
} from "@/lib/site-config";

type PassageMetaPayload = {
  title?: string;
  titleVi?: string;
  level?: string;
  topic?: string;
  charCount?: number;
  estimatedMinutes?: number;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  try {
    const res = await fetch(
      `${getBackendApiBaseUrl()}/reading/passages/${encodeURIComponent(slug)}`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3000),
      },
    );
    if (res.ok) {
      const json = (await res.json()) as
        | PassageMetaPayload
        | { data?: PassageMetaPayload };
      const detail =
        json && typeof json === "object" && "data" in json && json.data
          ? json.data
          : (json as PassageMetaPayload);

      if (detail?.titleVi) {
        return buildPublicMetadata({
          title: `Đọc hiểu ${detail.level || ""}: ${detail.titleVi}`,
          description: `Luyện đọc hiểu tiếng Nhật ${detail.level || ""} chủ đề ${detail.topic || "Tổng hợp"} (${detail.charCount || 0} ký tự, ~${detail.estimatedMinutes || 5} phút) kèm Furigana, sổ tay từ vựng và đáp án trích dẫn.`,
          path: `/reading/${slug}`,
        });
      }
    }
  } catch {
    // Fallback metadata when backend API is temporarily unreachable at build/request time
  }

  return buildPublicMetadata({
    title: "Bài đọc hiểu tiếng Nhật JLPT",
    description:
      "Luyện đọc hiểu trung văn và trường văn JLPT N5–N1 kèm Furigana tùy chỉnh, dịch đối chiếu từng đoạn và dẫn chứng đáp án trực quan.",
    path: `/reading/${slug}`,
  });
}

export default function ReadingPassageDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

