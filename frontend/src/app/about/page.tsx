import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  Headphones,
  Layers3,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HARU_STATS } from "@/lib/curriculum-meta";
import { buildPublicMetadata, CONTACT_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Giới thiệu Haru Japanese",
  description:
    "Tìm hiểu về Haru Japanese — nền tảng tự học tiếng Nhật từ JLPT N5 đến N1 kết hợp phương pháp lặp lại ngắt quãng FSRS, nét Kanji KanjiVG và gia sư Haru AI.",
  path: "/about",
});

const PILLARS = [
  {
    icon: Compass,
    title: `Lộ trình ${HARU_STATS.lessons} bài bài bản (N5 → N1)`,
    description:
      "Bám sát mạch Minna no Nihongo cho 50 bài sơ-trung cấp (N5–N4) và mở rộng Soumatome lên N3–N1. 10 bài đầu ưu tiên Hiragana và Katakana giúp người mới làm quen tự nhiên trước khi tăng dần Kanji.",
  },
  {
    icon: Layers3,
    title: `${HARU_STATS.kanjiFormatted} Kanji chuẩn KanjiVG (2D & 3D)`,
    description:
      "Luyện viết đúng thứ tự nét trên bảng vẽ 2D tương tác, xoay khối Kanji 3D, tra âm Hán Việt, On/Kun và liên kết theo 58 bộ thủ gốc.",
  },
  {
    icon: Brain,
    title: "Flashcard SRS thông minh & Luyện nghe",
    description:
      "Thuật toán FSRS tự động lên lịch ôn đúng thời điểm sắp quên cho hơn 7.460 từ vựng, kết hợp nghe phản xạ theo bài học và luyện nói nhập vai thực tế.",
  },
  {
    icon: Sparkles,
    title: "Gia sư Haru AI đồng hành 1–1",
    description:
      "Giải thích sắc thái ngữ pháp bằng tiếng Việt dễ hiểu, chấm phát âm khi nhập vai tình huống tại konbini, nhà ga, phỏng vấn baito hoặc công sở Nhật Bản.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#e2ddd0] bg-white px-3 py-1.5 text-xs font-semibold text-[#26563e] shadow-2xs transition hover:bg-[#f4f1ea]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Về trang chủ Haru
        </Link>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <Link
            href="/contact"
            className="rounded-full border border-[#e2ddd0] bg-white px-3 py-1 text-[#26563e] hover:bg-[#f4f1ea]"
          >
            Liên hệ
          </Link>
          <Link
            href="/privacy"
            className="rounded-full border border-[#e2ddd0] bg-white px-3 py-1 text-[#26563e] hover:bg-[#f4f1ea]"
          >
            Bảo mật
          </Link>
          <Link
            href="/terms"
            className="rounded-full border border-[#e2ddd0] bg-white px-3 py-1 text-[#26563e] hover:bg-[#f4f1ea]"
          >
            Điều khoản
          </Link>
        </div>
      </div>

      {/* Hero Washi & Matcha Banner */}
      <div className="relative overflow-hidden rounded-[26px] border border-[#25553d]/30 bg-gradient-to-br from-[#183a29] via-[#24533c] to-[#2e6649] p-6 text-white shadow-[0_18px_40px_-20px_rgba(24,58,41,0.5)] sm:p-8">
        <div className="haru-washi-dots pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-100 uppercase">
            <BookOpen className="h-3.5 w-3.5 text-[#f4cf88]" />
            Về Haru Japanese · 春日本語
          </span>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Mỗi ngày một chút Nhật — Học nhẹ nhàng, nhớ bền lâu
          </h1>
          <p className="max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
            Haru Japanese được xây dựng cho người Việt tự học tiếng Nhật bài bản
            từ con số 0 (JLPT N5) đến trình độ đọc hiểu chuyên sâu (JLPT N1).
            Lấy cảm hứng từ giấy Washi và sắc trà Matcha tĩnh lặng, nền tảng kết
            hợp kho học liệu chuẩn hóa cùng phương pháp ghi nhớ FSRS và gia sư
            AI để việc học trở thành thói quen dễ chịu mỗi ngày.
          </p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {[
          { label: "Bài học lộ trình", value: `${HARU_STATS.lessons} bài` },
          {
            label: "Kho từ vựng",
            value: `${HARU_STATS.vocabularyFormatted}+`,
          },
          { label: "Mẫu ngữ pháp", value: HARU_STATS.grammarFormatted },
          { label: "Chữ Hán KanjiVG", value: HARU_STATS.kanjiFormatted },
          { label: "Bộ đề JLPT", value: `${HARU_STATS.tests} đề` },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-[#e6e0d2] bg-white px-4 py-3.5 shadow-2xs"
          >
            <p className="text-lg font-extrabold text-[#1f4f38] sm:text-xl">
              {metric.value}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-[#5a635b]">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      {/* 4 Core Pillars */}
      <div className="grid gap-4 sm:grid-cols-2">
        {PILLARS.map((pillar) => (
          <Card key={pillar.title} className="border-[#e6e0d2] bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e9f0e7] text-[#26563e]">
                  <pillar.icon className="h-4 w-4" />
                </span>
                {pillar.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs leading-relaxed text-[#454d46] sm:text-sm">
              {pillar.description}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Learning Philosophy & Open Sources */}
      <Card className="border-[#e6e0d2] bg-white">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Headphones className="h-4.5 w-4.5 text-[#26563e]" />
            Phương pháp &amp; Nguồn dữ liệu minh bạch
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
            <p>
              <strong>Học có ngữ cảnh, không học vẹt:</strong> Từ vựng luôn đi
              kèm Pitch Accent, ví dụ song ngữ Nhật–Việt và hội thoại tự nhiên
              gần gũi đời sống tại Nhật Bản.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
            <p>
              <strong>Tuân thủ bản quyền nguồn mở:</strong> Dữ liệu thứ tự nét
              Kanji sử dụng{" "}
              <a
                href="https://kanjivg.tagaini.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#26563e] underline"
              >
                KanjiVG
              </a>{" "}
              (CC BY-SA 3.0), từ điển tham khảo nguồn mở JMdict/EDRDG (CC BY-SA
              4.0) cùng bộ ví dụ và giải thích do Haru biên soạn dành cho người
              Việt.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#26563e]" />
            <p>
              <strong>Liên hệ &amp; góp ý:</strong> Mọi ý kiến đóng góp học liệu
              hoặc hợp tác giáo dục vui lòng gửi về{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-[#26563e] underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#26563e] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1e4632]"
            >
              Khám phá lộ trình 80 bài
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/vocabulary"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#d6e2d3] bg-[#f4f7f2] px-4 py-2 text-xs font-bold text-[#26563e] transition hover:bg-[#e9f0e7]"
            >
              Mở kho từ vựng JLPT
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

