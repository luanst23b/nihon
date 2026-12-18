"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Compass,
  Gamepad2,
  Headphones,
  Sparkles,
} from "lucide-react";
import { GsapMagneticCta } from "@/components/japanese/MotionEngine";
import { HARU_STATS, JLPT_LEVEL_INFO } from "@/lib/curriculum-meta";
import type { JlptLevel } from "@/types";

interface ChapterMeta {
  id: number;
  progressAt: number;
  altitude: string;
  tag: string;
  headlineTop: string;
  headlineBottom: string;
  subcopy: string;
}

const CHAPTERS: ChapterMeta[] = [
  {
    id: 0,
    progressAt: 0.0,
    altitude: "PHÚ SĨ · HỒ KAWAGUCHI",
    tag: "BÌNH MINH NHẬT BẢN · LỘ TRÌNH JLPT",
    headlineTop: "Hành trình Nhật Bản.",
    headlineBottom: "Vượt mọi giới hạn.",
    subcopy:
      "Cuộn nhẹ để đi qua Hồ Kawaguchi, Chùa Ngũ Trùng và Cổng Torii Phú Sĩ giữa mưa hoa Anh đào — khám phá 80 bài học N5 → N1.",
  },
  {
    id: 1,
    progressAt: 0.34,
    altitude: "CỔNG TORII · MÙA HOA ANH ĐÀO",
    tag: "SENBON TORII · BỨT PHÁ N5 → N1",
    headlineTop: "Xuyên cổng đền đỏ,",
    headlineBottom: "đánh thức phản xạ.",
    subcopy:
      "8.666 từ vựng phát âm chuẩn Tokyo, 956 cấu trúc ngữ pháp phân tầng Dễ → Khó và thuật toán ôn tập FSRS thông minh.",
  },
  {
    id: 2,
    progressAt: 0.67,
    altitude: "CỐ ĐÔ KYOTO · RỪNG TRÚC",
    tag: "PHỐ CỔ MACHIYA & ARASHIYAMA",
    headlineTop: "Dạo bước Kyoto.",
    headlineBottom: "Chinh phục thực chiến.",
    subcopy:
      "Luyện viết 2.161 KanjiVG theo nét, 50 bài Đọc hiểu trường văn, 350 câu dịch Việt → Nhật và 4 đấu trường Game 3D.",
  },
  {
    id: 3,
    progressAt: 0.96,
    altitude: "THƯ PHÒNG SHOJI · HARU",
    tag: "KHÔNG GIAN TĨNH TÂM",
    headlineTop: "Thư phòng Nhật ngữ.",
    headlineBottom: "Sẵn sàng khai bút.",
    subcopy:
      "Cuộn xuống ngay để mở Lộ trình 80 bài học vở 3D lật trang, Phòng chia thể và Gia sư AI Haru Sensei.",
  },
];

/**
 * Borderless transparent editorial overlay synchronized directly with the
 * 3D Japan Scenery Backdrop (`HaruFullWeb3DBackdrop`).
 */
export function HaruSkyFlight3DStage({
  activeLevel,
  firstLessonSlug,
  firstLessonTitle,
  onSkipToCurriculum,
}: {
  activeLevel: JlptLevel;
  firstLessonSlug?: string;
  firstLessonTitle?: string;
  onSkipToCurriculum?: () => void;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState<number>(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof window === "undefined") return;

    let rafId = 0;
    let lastChapter = -1;

    const updateProgress = () => {
      const rect = track.getBoundingClientRect();
      const travel = Math.max(1, track.offsetHeight - window.innerHeight);
      const rawP = Math.min(1, Math.max(0, -rect.top / travel));

      const chap = rawP < 0.22 ? 0 : rawP < 0.54 ? 1 : rawP < 0.8 ? 2 : 3;
      if (chap !== lastChapter) {
        lastChapter = chap;
        setActiveChapter(chap);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const currentChapter = CHAPTERS[activeChapter] ?? CHAPTERS[0];

  return (
    <section
      id="haru-sky-flight-track"
      ref={trackRef}
      aria-label="Hành trình Không gian Nhật Bản 3D Haru Japanese"
      className="relative h-[165vh] sm:h-[205vh]"
    >
      {/* Pure transparent sticky stage floating directly above 3D Japan backdrop */}
      <div className="sticky top-[60px] flex min-h-[500px] w-full flex-col justify-start gap-8 py-2 text-[#faf6ee] sm:top-[66px] sm:h-[calc(100dvh-140px)] sm:max-h-[680px] sm:gap-12">
        {/* Top Floating Location Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex min-w-0 items-center gap-2 rounded-full border border-[#f5efe4]/22 bg-[#0b101d]/62 px-3.5 py-1.5 text-[11px] backdrop-blur-md">
            <Compass className="h-3.5 w-3.5 shrink-0 text-[#f4d078]" />
            <span className="truncate font-bold tracking-[0.12em] text-[#faf6ee] uppercase">
              {currentChapter.altitude}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden rounded-full border border-[#f5efe4]/20 bg-[#0b101d]/60 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#f4d078] backdrop-blur-md sm:inline-flex">
              日本 · NHẬT BẢN 3D
            </span>
            {onSkipToCurriculum && (
              <button
                type="button"
                onClick={onSkipToCurriculum}
                className="inline-flex min-h-8 items-center gap-1 rounded-full border border-[#f5efe4]/24 bg-[#0b101d]/64 px-3 py-1 text-[11px] font-semibold text-[#faf6ee] backdrop-blur-md transition hover:bg-white/20 cursor-pointer"
              >
                Xuống bài học
                <ArrowDown className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* Left Floating Editorial Copy & CTAs directly over open 3D Fuji / Sakura twilight */}
        <div className="max-w-xl space-y-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-[4px] border border-[#ffb6ad]/40 bg-[#c9372c] px-2 text-xs font-bold text-white shadow-xs">
              {activeLevel}
            </span>
            <span className="rounded-[4px] border border-[#f4d078]/35 bg-[#0b101d]/64 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#f4d078] uppercase backdrop-blur-md">
              {JLPT_LEVEL_INFO[activeLevel].lessonRange}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#f5efe4]/20 bg-[#0b101d]/64 px-2.5 py-0.5 text-xs font-medium text-[#faf6ee] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#f4d078]" />
              {currentChapter.tag}
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentChapter.id}
              initial={{ opacity: 0.55, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.4, y: -6 }}
              transition={{ duration: prefersReduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2.5"
            >
              <h2 className="text-3xl leading-[1.12] font-bold tracking-tight text-[#faf6ee] drop-shadow-[0_2px_10px_rgba(4,7,14,0.72)] sm:text-[42px]">
                {currentChapter.headlineTop}
                <br />
                <span className="text-[#f4d078] underline decoration-[#d94136] decoration-2 underline-offset-8">
                  {currentChapter.headlineBottom}
                </span>
              </h2>
              <p className="max-w-lg text-xs leading-relaxed text-[#ece5d8] drop-shadow-[0_1px_6px_rgba(4,7,14,0.75)] sm:text-[15px]">
                {currentChapter.id === 0 && firstLessonTitle
                  ? `Bài tiếp theo: ${firstLessonTitle} — ${currentChapter.subcopy}`
                  : currentChapter.subcopy}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <GsapMagneticCta>
              <Link
                href={firstLessonSlug ? `/lessons/${firstLessonSlug}` : "/courses"}
                className="haru-shimmer-cta inline-flex min-h-10 items-center gap-2 rounded-md border border-[#ffb6ad]/40 bg-gradient-to-b from-[#d94136] to-[#be3025] px-5 py-2.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_10px_28px_-4px_rgba(201,55,44,0.6)] transition-colors hover:from-[#e04b3f] hover:to-[#c9372c] sm:text-sm"
              >
                Bắt đầu học ngay <ArrowRight className="h-4 w-4" />
              </Link>
            </GsapMagneticCta>
            <Link
              href="/flashcard"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#f5efe4]/28 bg-[#0b101d]/64 px-4 py-2.5 text-xs font-semibold text-[#faf6ee] backdrop-blur-md transition hover:bg-white/18 sm:text-sm"
            >
              <Headphones className="h-4 w-4 text-[#f4d078]" />
              Luyện nghe &amp; SRS
            </Link>
            <Link
              href={`/games?level=${activeLevel}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#f4d078]/40 bg-[#0b101d]/64 px-4 py-2.5 text-xs font-semibold text-[#fdf1d2] backdrop-blur-md transition hover:bg-[#f4d078]/20 sm:text-sm"
            >
              <Gamepad2 className="h-4 w-4 text-[#f4d078]" />
              Chơi Game học
            </Link>
          </div>

          {/* Curriculum Stat Badges */}
          <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-medium text-[#f3eee4] sm:gap-2 sm:text-xs">
            <span className="rounded-md border border-[#f5efe4]/20 bg-[#0b101d]/60 px-2.5 py-1 backdrop-blur-md">
              {HARU_STATS.lessons} bài N5 → N1
            </span>
            <span className="rounded-md border border-[#f5efe4]/20 bg-[#0b101d]/60 px-2.5 py-1 backdrop-blur-md">
              {HARU_STATS.vocabularyFormatted} từ vựng + phát âm
            </span>
            <span className="rounded-md border border-[#f5efe4]/20 bg-[#0b101d]/60 px-2.5 py-1 backdrop-blur-md">
              {HARU_STATS.grammarFormatted} ngữ pháp · {HARU_STATS.kanjiFormatted} KanjiVG
            </span>
            <span className="rounded-md border border-[#f5efe4]/20 bg-[#0b101d]/60 px-2.5 py-1 backdrop-blur-md">
              {HARU_STATS.readingPassages} đọc hiểu · {HARU_STATS.translationItems} câu dịch
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
