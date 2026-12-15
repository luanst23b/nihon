import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://nihon-ebon.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "Haru Japanese";

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "support@harujapanese.vn";

export const DEFAULT_DESCRIPTION =
  "Không gian tự học tiếng Nhật bài bản từ JLPT N5 đến N1 với 80 bài học, 8.660+ từ vựng, 956 mẫu ngữ pháp, 2.161 Kanji chuẩn KanjiVG, 50 bài Đọc hiểu Trường văn và 350 câu Luyện dịch Việt → Nhật cùng Haru AI.";

export function getBackendApiBaseUrl(): string {
  const raw =
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://127.0.0.1:3001/api";
  const trimmed = raw.replace(/\/+$/, "");
  return trimmed.endsWith("/api") ? trimmed : `${trimmed}/api`;
}

export function buildPublicMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonicalPath,
      images: [
        {
          url: "/images/og-cover.png",
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ["/images/og-cover.png"],
    },
  };
}

