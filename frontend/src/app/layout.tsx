import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Noto_Sans_JP } from "next/font/google";
import { Providers } from "@/components/providers";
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
  title: "Haru — Mỗi ngày một chút Nhật (JLPT N5 → N1)",
  description:
    "Không gian học tiếng Nhật nhẹ nhàng, bài bản từ JLPT N5 đến N1 với 80 bài học, 2.190 từ vựng, 400 mẫu ngữ pháp, 1.116 Kanji chuẩn KanjiVG và gia sư Haru AI.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Haru Nhật Ngữ",
  },
  icons: {
    icon: "/icons/haru-icon.svg",
    apple: "/icons/haru-icon.svg",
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
      className={`${beVietnamPro.variable} ${notoSansJp.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f9f8f4] text-[#1c241e]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
