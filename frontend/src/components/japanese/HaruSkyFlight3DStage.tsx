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
      className="relative h-[135vh] sm:h-[160vh]"
    >
      {/* Pure transparent sticky stage floating directly above sunlit 3D Japan backdrop */}
      <div className="sticky top-[60px] flex min-h-[380px] w-full flex-col justify-start gap-6 py-2 text-[#141923] sm:top-[66px] sm:h-[calc(100dvh-130px)] sm:min-h-0 sm:max-h-[660px] sm:gap-10">
        {/* Top Floating Location Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex min-w-0 items-center gap-2 rounded-full border border-[#171c21]/14 bg-[#fffcf6]/84 px-3.5 py-1.5 text-[11px] shadow-xs backdrop-blur-md">
            <Compass className="h-3.5 w-3.5 shrink-0 text-[#b8291f]" />
            <span className="truncate font-bold tracking-[0.12em] text-[#141923] uppercase">
              {currentChapter.altitude}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden rounded-full border border-[#d8be89]/65 bg-[#fcf5e3]/88 px-3 py-1 text-[10px] font-bold tracking-wider text-[#874e10] shadow-xs backdrop-blur-md sm:inline-flex">
              日本 · NHẬT BẢN 3D
            </span>
            {onSkipToCurriculum && (
              <button
                type="button"
                onClick={onSkipToCurriculum}
                className="inline-flex min-h-8 items-center gap-1 rounded-full border border-[#171c21]/14 bg-[#fffcf6]/84 px-3 py-1 text-[11px] font-semibold text-[#141923] shadow-xs backdrop-blur-md transition hover:bg-white cursor-pointer"
              >
                Xuống bài học
                <ArrowDown className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* Left Floating Editorial Copy & CTAs directly over sunlit 3D Fuji / Sakura horizon */}
        <div className="max-w-xl space-y-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-[4px] border border-[#ab261c]/40 bg-[#c9372c] px-2 text-xs font-bold text-white shadow-xs">
              {activeLevel}
            </span>
            <span className="rounded-[4px] border border-[#d8be89]/65 bg-[#fcf5e3]/90 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#874e10] uppercase shadow-xs backdrop-blur-md">
              {JLPT_LEVEL_INFO[activeLevel].lessonRange}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#171c21]/14 bg-[#fffcf6]/86 px-2.5 py-0.5 text-xs font-semibold text-[#141923] shadow-xs backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#b8291f]" />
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
              <h2 className="text-3xl leading-[1.12] font-bold tracking-tight text-[#141923] drop-shadow-[0_1px_14px_rgba(255,252,246,0.92)] sm:text-[42px]">
                {currentChapter.headlineTop}
                <br />
                <span className="text-[#b8291f] underline decoration-[#165a44]/60 decoration-2 underline-offset-8">
                  {currentChapter.headlineBottom}
                </span>
              </h2>
              <p className="max-w-lg text-xs leading-relaxed font-medium text-[#222b36] drop-shadow-[0_1px_12px_rgba(255,252,246,0.92)] sm:text-[15px]">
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
                className="haru-shimmer-cta inline-flex min-h-10 items-center gap-2 rounded-md border border-[#ab261c]/40 bg-gradient-to-b from-[#d94136] to-[#be3025] px-5 py-2.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_10px_24px_-6px_rgba(184,41,31,0.45)] transition-colors hover:from-[#e04b3f] hover:to-[#c9372c] sm:text-sm"
              >
                Bắt đầu học ngay <ArrowRight className="h-4 w-4" />
              </Link>
            </GsapMagneticCta>
            <Link
              href="/flashcard"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#171c21]/14 bg-[#fffcf6]/86 px-4 py-2.5 text-xs font-semibold text-[#141923] shadow-xs backdrop-blur-md transition hover:bg-white sm:text-sm"
            >
              <Headphones className="h-4 w-4 text-[#165a44]" />
              Luyện nghe &amp; SRS
            </Link>
            <Link
              href={`/games?level=${activeLevel}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#d8be89]/70 bg-[#fcf5e3]/90 px-4 py-2.5 text-xs font-semibold text-[#874e10] shadow-xs backdrop-blur-md transition hover:bg-[#fcf5e3] sm:text-sm"
            >
              <Gamepad2 className="h-4 w-4 text-[#b8291f]" />
              Chơi Game học
            </Link>
          </div>

          {/* Curriculum Stat Badges */}
          <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-semibold text-[#222b36] sm:gap-2 sm:text-xs">
            <span className="rounded-md border border-[#171c21]/12 bg-[#fffcf6]/84 px-2.5 py-1 shadow-xs backdrop-blur-md">
              {HARU_STATS.lessons} bài N5 → N1
            </span>
            <span className="rounded-md border border-[#171c21]/12 bg-[#fffcf6]/84 px-2.5 py-1 shadow-xs backdrop-blur-md">
              {HARU_STATS.vocabularyFormatted} từ vựng + phát âm
            </span>
            <span className="rounded-md border border-[#171c21]/12 bg-[#fffcf6]/84 px-2.5 py-1 shadow-xs backdrop-blur-md">
              {HARU_STATS.grammarFormatted} ngữ pháp · {HARU_STATS.kanjiFormatted} KanjiVG
            </span>
            <span className="rounded-md border border-[#171c21]/12 bg-[#fffcf6]/84 px-2.5 py-1 shadow-xs backdrop-blur-md">
              {HARU_STATS.readingPassages} đọc hiểu · {HARU_STATS.translationItems} câu dịch
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
