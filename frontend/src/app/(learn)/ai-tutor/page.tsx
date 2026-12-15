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
        eyebrow="HARU AI SENSEI · ĐỐI THOẠI THÍCH ỨNG N5 → N1"
        title="Haru AI Tutor — Luyện nói & Sửa lỗi 1–1"
        description="Nhấn giữ để nói tiếng Nhật (hoặc nhập văn bản dự phòng). Sensei sẽ tự nhận diện trình độ, sửa lỗi trợ từ – chia thể tức thì và chủ động lồng ghép từ vựng FSRS bạn sắp quên."
        badges={
          <>
            <Badge className="border-[#b33022]/30 bg-[#fbeae7] text-[#9b2519]">
              <Mic className="mr-1 h-3 w-3" /> Opus 32kbps &amp; Ngắt ồn tự động
            </Badge>
            <Badge className="border-[#2a543d]/30 bg-[#e6f0e9] text-[#214531]">
              <Sparkles className="mr-1 h-3 w-3" /> Thích ứng i+1 &amp; Nhiệm vụ 3 bước
            </Badge>
          </>
        }
        rightPanel={
          <div className="flex flex-wrap gap-2 lg:flex-col lg:items-end">
            <Link
              href="/flashcard"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#8c6534] bg-[#fdf9ee] px-3.5 py-2 text-xs font-extrabold text-[#2b1d14] shadow-2xs transition hover:bg-[#efe3c6]"
            >
              <Headphones className="h-3.5 w-3.5 text-[#2a543d]" />
              Flashcard FSRS &amp; Luyện nghe
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#cbb78c] bg-[#f7f2e5] px-3.5 py-2 text-xs font-bold text-[#5e4124] transition hover:bg-[#efe3c6]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#b33022]" />
              Chọn bài học để luyện nói theo ngữ cảnh
            </Link>
          </div>
        }
      />

      <Card className="overflow-hidden rounded-3xl border-[1.5px] border-[#b99b63] bg-gradient-to-b from-[#fdf9ee] to-[#f4ebd3] shadow-sm">
        <CardContent className="h-[min(640px,76dvh)] min-h-[480px] p-0">
          <DynamicAdaptiveVoiceTutor active />
        </CardContent>
      </Card>
    </div>
  );
}

