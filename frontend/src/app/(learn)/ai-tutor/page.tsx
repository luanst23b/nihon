"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, BookOpen, Headphones, Mic, Sparkles } from "lucide-react";
import { ScholarHeroScroll } from "@/components/japanese/BambooMotifs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const DynamicAdaptiveVoiceTutor = dynamic(
  () =>
    import("@/components/japanese/AdaptiveVoiceTutor").then(
      (m) => m.AdaptiveVoiceTutor,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[520px] items-center justify-center rounded-2xl border border-[#cbb78c] bg-[#fdf9ee] text-sm font-semibold text-[#6b4f39]">
        Đang khởi tạo phòng luyện nói Haru Sensei AI...
      </div>
    ),
  },
);

export default function AiTutorPage() {
  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      <ScholarHeroScroll
        sealKanji="師"
        eyebrow="HARU AI SENSEI · KYOTO LIVE STUDIO 1–1 N5 → N1"
        title="Haru AI Live — Phòng Đàm Thoại & Sửa Phát Âm 1–1"
        description="Phòng luyện nói trực tiếp rảnh tay (Live VAD), chọn 8 tình huống nhập vai thực tế, luyện nhại từng câu (Shadowing) kèm bảng tổng kết lỗi sai và từ vựng FSRS."
        badges={
          <>
            <Badge className="border-[#b33022]/30 bg-[#fbeae7] text-[#9b2519]">
              <Mic className="mr-1 h-3 w-3" /> Live VAD · 8 Tình huống nhập vai
            </Badge>
            <Badge className="border-[#2a543d]/30 bg-[#e6f0e9] text-[#214531]">
              <Sparkles className="mr-1 h-3 w-3" /> Shadowing &amp; Tổng kết phát âm
            </Badge>
          </>
        }
        rightPanel={
          <div className="flex flex-wrap gap-2 lg:flex-col lg:items-end">
            <Link
              href="/flashcard"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#b5d8c9] bg-[#edf6f1] px-3.5 py-2 text-xs font-bold text-[#1e6b52] shadow-2xs transition hover:border-[#1e6b52] hover:bg-white"
            >
              <Headphones className="h-3.5 w-3.5 text-[#1e6b52]" />
              Flashcard FSRS &amp; Luyện nghe
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#e2dcd0] bg-white px-3.5 py-2 text-xs font-bold text-[#171c21] transition hover:border-[#c9372c]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#c9372c]" />
              Chọn bài học để luyện nói theo ngữ cảnh
            </Link>
          </div>
        }
      />

      <Card className="overflow-hidden border border-[#e2dcd0] bg-white">
        <CardContent className="h-[min(650px,calc(100dvh-210px))] min-h-[520px] p-0 lg:h-[min(660px,calc(100dvh-230px))]">
          <DynamicAdaptiveVoiceTutor active />
        </CardContent>
      </Card>
    </div>
  );
}

