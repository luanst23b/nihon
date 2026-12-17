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
        eyebrow="HARU AI SENSEI · STREAM IS LIVE & SỬA PHÁT ÂM N5 → N1"
        title="Haru AI Live — Trò chuyện trực tiếp & Sửa phát âm 1–1"
        description="Bật chế độ Nói trực tiếp (Live) để nói chuyện rảnh tay không cần bấm giữ. Sensei tự nhận diện ngừng nghỉ sau ~1.2s, cho phép nghe lại giọng mình trong từng bong bóng, chấm điểm phát âm và lồng ghép từ vựng FSRS bạn sắp quên."
        badges={
          <>
            <Badge className="border-[#b33022]/30 bg-[#fbeae7] text-[#9b2519]">
              <Mic className="mr-1 h-3 w-3" /> Live VAD rảnh tay &amp; Ngắt lời tức thì
            </Badge>
            <Badge className="border-[#2a543d]/30 bg-[#e6f0e9] text-[#214531]">
              <Sparkles className="mr-1 h-3 w-3" /> Song ngữ JP–VI &amp; Sửa phát âm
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
        <CardContent className="h-[min(600px,calc(100dvh-235px))] min-h-[480px] p-0 lg:h-[min(620px,calc(100dvh-215px))]">
          <DynamicAdaptiveVoiceTutor active />
        </CardContent>
      </Card>
    </div>
  );
}

