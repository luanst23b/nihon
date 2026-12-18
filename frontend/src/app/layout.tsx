import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Noto_Sans_JP } from "next/font/google";
import { Providers } from "@/components/providers";
import {
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-config";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Mỗi ngày một chút Nhật (JLPT N5 → N1)`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "học tiếng Nhật",
    "JLPT N5 N4 N3 N2 N1",
    "từ vựng tiếng Nhật",
    "ngữ pháp tiếng Nhật",
    "luyện viết Kanji KanjiVG",
    "flashcard FSRS",
    "Haru Japanese",
    "gia sư tiếng Nhật AI",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Mỗi ngày một chút Nhật (JLPT N5 → N1)`,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Tự học tiếng Nhật JLPT N5 đến N1`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Mỗi ngày một chút Nhật (JLPT N5 → N1)`,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/og-cover.png"],
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Haru Nhật Ngữ",
  },
  icons: {
    icon: [
      { url: "/images/haru-logo.png", sizes: "512x512", type: "image/png" },
      { url: "/icons/haru-icon.svg", type: "image/svg+xml" },
    ],
    apple: "/images/haru-logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2b5d44",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${notoSansJp.variable} min-h-full antialiased`}
    >
      <body className="min-h-full bg-[#f9f8f4] text-[#1c241e]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
