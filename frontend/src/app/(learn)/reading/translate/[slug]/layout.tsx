import type { Metadata } from "next";
import {
  buildPublicMetadata,
  getBackendApiBaseUrl,
} from "@/lib/site-config";

type TranslationSetMetaPayload = {
  title?: string;
  level?: string;
  topic?: string;
  description?: string;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  try {
    const res = await fetch(
      `${getBackendApiBaseUrl()}/reading/translation-sets/${encodeURIComponent(slug)}`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3000),
      },
    );
    if (res.ok) {
      const json = (await res.json()) as
        | TranslationSetMetaPayload
        | { data?: TranslationSetMetaPayload };
      const detail =
        json && typeof json === "object" && "data" in json && json.data
          ? json.data
          : (json as TranslationSetMetaPayload);

      if (detail?.title) {
        return buildPublicMetadata({
          title: `Luyện dịch ${detail.level || ""}: ${detail.title}`,
          description:
            detail.description ||
            `Bộ 7 câu luyện dịch Việt → Nhật tăng dần độ khó chủ đề ${detail.topic || "Thực tế"} kèm bảng phân tích ngữ pháp và AI Sensei chấm sửa.`,
          path: `/reading/translate/${slug}`,
        });
      }
    }
  } catch {
    // Fallback metadata when backend API is unavailable
  }

  return buildPublicMetadata({
    title: "Luyện dịch Việt → Nhật chuyên sâu",
    description:
      "Thực hành dịch câu Việt → Nhật tăng tiến 7 cấp độ từ Cơ bản đến Tổng hợp kèm giải phẫu ngữ pháp và phản hồi từ Haru AI Sensei.",
    path: `/reading/translate/${slug}`,
  });
}

export default function TranslationSetDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

