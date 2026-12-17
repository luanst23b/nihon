"use client";

import Link from "next/link";
import React from "react";
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Eraser,
  Lock,
  PenTool,
  RotateCcw,
  Sparkles,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { HankoSeal } from "@/components/japanese/HaruCraftMotifs";
import type { LessonDetail } from "@/types";
import { cn } from "@/lib/utils";

export type NotebookCoverMode = "front" | "open" | "back";
export type NotebookChapterId = "overview" | "vocab" | "grammar" | "exercise" | "kanji";

export const EDGE_INDEX_TABS: {
  id: NotebookChapterId;
  kanji: string;
  label: string;
  bgClass: string;
  activeRing: string;
}[] = [
  {
    id: "overview",
    kanji: "序",
    label: "Mục lục",
    bgClass: "bg-[#7c5840] border-[#5f412e] text-[#fff9eb]",
    activeRing: "ring-2 ring-[#f3d8a0]",
  },
  {
    id: "vocab",
    kanji: "字",
    label: "Từ vựng",
    bgClass: "bg-[#b33022] border-[#821e14] text-[#fff9eb]",
    activeRing: "ring-2 ring-[#ffd6cf]",
  },
  {
    id: "grammar",
    kanji: "文",
    label: "Ngữ pháp",
    bgClass: "bg-[#2a543d] border-[#1c3929] text-[#fff9eb]",
    activeRing: "ring-2 ring-[#bfe5c6]",
  },
  {
    id: "exercise",
    kanji: "練",
    label: "Bài tập",
    bgClass: "bg-[#c78a22] border-[#966515] text-[#fff9eb]",
    activeRing: "ring-2 ring-[#ffefc7]",
  },
  {
    id: "kanji",
    kanji: "漢",
    label: "Viết & Note",
    bgClass: "bg-[#2b3d5c] border-[#1d2a40] text-[#fff9eb]",
    activeRing: "ring-2 ring-[#cddcff]",
  },
];

interface NotebookHardcoverShellProps {
  lesson: LessonDetail;
  studentName: string;
  coverMode: NotebookCoverMode;
  onChangeCoverMode: (mode: NotebookCoverMode) => void;
  inkMode: boolean;
  onToggleInkMode: (active: boolean) => void;
  penColor: string;
  onChangePenColor: (color: string) => void;
  onUndoInk: () => void;
  onClearInk: () => void;
  paperSoundOn: boolean;
  onTogglePaperSound: () => void;
  activeChapter: NotebookChapterId;
  onSelectChapter: (chapter: NotebookChapterId) => void;
  isCompleted: boolean;
  partsDone: number;
  hasToken: boolean;
  completePending: boolean;
  onCompleteLesson: () => void;
  showEdgeTabs: boolean;
  children: React.ReactNode;
}

/**
 * Desk stage housing the dark studio bar, front/back 3D cloth hardcovers,
 * red spine bookmark ribbon, and vertical die-cut chapter index tabs.
 */
export function NotebookHardcoverShell({
  lesson,
  studentName,
  coverMode,
  onChangeCoverMode,
  inkMode,
  onToggleInkMode,
  penColor,
  onChangePenColor,
  onUndoInk,
  onClearInk,
  paperSoundOn,
  onTogglePaperSound,
  activeChapter,
  onSelectChapter,
  isCompleted,
  partsDone,
  hasToken,
  completePending,
  onCompleteLesson,
  showEdgeTabs,
  children,
}: NotebookHardcoverShellProps) {
  const lessonCode = `第${String(lesson.order).padStart(2, "0")}課`;
  const nextLesson = lesson.nextLessons?.[0];

  return (
    <div className="space-y-1.5 bg-transparent">
      {/* Whisper-quiet Floating Studio Controls */}
      <div className="flex flex-wrap items-center justify-between gap-1 rounded-2xl border border-white/10 bg-black/25 px-2 py-1.5 text-xs text-[#f6eedb] opacity-90 shadow-sm backdrop-blur-sm transition-opacity hover:opacity-100 sm:gap-1.5 sm:px-3.5 sm:py-1">
        {/* Left: Cover State Switcher */}
        <div className="flex items-center gap-0.5 rounded-full bg-white/[0.06] p-0.5 sm:gap-1 sm:p-1">
          {(
            [
              { id: "front", label: "Bìa trước", shortLabel: "Bìa trước" },
              { id: "open", label: "Đang mở vở (2 trang)", shortLabel: "Mở vở" },
              { id: "back", label: "Bìa sau", shortLabel: "Bìa sau" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              onClick={() => onChangeCoverMode(item.id)}
              className={cn(
                "min-h-8 rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer sm:px-3",
                coverMode === item.id
                  ? "bg-[#b33022] text-white shadow-xs"
                  : "text-[#d2c5b6] hover:bg-white/10 hover:text-white",
              )}
            >
              <span className="sm:hidden">{item.shortLabel}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Center: Read/Type vs Ink Pen Mode */}
        <div className="flex items-center gap-0.5 rounded-full bg-white/[0.06] p-0.5 sm:gap-1 sm:p-1">
          <button
            type="button"
            aria-label="Đọc & Gõ chữ"
            onClick={() => onToggleInkMode(false)}
            className={cn(
              "inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer sm:gap-1.5 sm:px-3",
              !inkMode
                ? "bg-[#efe2c2] text-[#1a0f08] shadow-xs"
                : "text-[#d2c5b6] hover:bg-white/10 hover:text-white",
            )}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">Đọc &amp; Gõ</span>
            <span className="hidden sm:inline">Đọc &amp; Gõ chữ</span>
          </button>
          <button
            type="button"
            aria-label="Bút mực viết tay"
            onClick={() => {
              if (coverMode !== "open") onChangeCoverMode("open");
              onToggleInkMode(true);
            }}
            className={cn(
              "inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer sm:gap-1.5 sm:px-3",
              inkMode
                ? "bg-[#b33022] text-white shadow-xs"
                : "text-[#d2c5b6] hover:bg-white/10 hover:text-white",
            )}
          >
            <PenTool className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">Bút mực</span>
            <span className="hidden sm:inline">Bút mực viết tay</span>
          </button>
        </div>

        {/* Right: Sound & Fold cover button */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onTogglePaperSound}
            title={paperSoundOn ? "Tắt tiếng lật giấy" : "Bật tiếng lật giấy"}
            aria-label={paperSoundOn ? "Tắt tiếng lật giấy" : "Bật tiếng lật giấy"}
            className={cn(
              "inline-flex min-h-8 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
              paperSoundOn
                ? "border-white/20 bg-white/10 text-[#f5e7c2]"
                : "border-white/10 bg-transparent text-[#9d9184]",
            )}
          >
            {paperSoundOn ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">Âm thanh</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onChangeCoverMode(coverMode === "open" ? "front" : "open")
            }
            className="hidden min-h-8 items-center gap-1 rounded-full bg-[#b33022] px-3 py-1 text-[11px] font-extrabold text-white shadow-xs transition hover:bg-[#99261a] cursor-pointer sm:inline-flex"
          >
            {coverMode === "open" ? (
              <>
                <X className="h-3 w-3" /> Gấp vở lại
              </>
            ) : (
              <>
                <BookOpenCheck className="h-3.5 w-3.5" /> Mở vở
              </>
            )}
          </button>
        </div>
      </div>

      {/* Floating Ink Controls Strip when handwriting mode is enabled */}
      {inkMode && coverMode === "open" && (
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#2c1f1c]/90 px-4 py-2 text-xs text-[#f6eedb] shadow-md backdrop-blur-sm">
          <span className="font-bold text-[#e6c88a]">
            Bút mực đang bật — vẽ trực tiếp lên trang trái &amp; trang phải:
          </span>
          {[
            { label: "Mực đen", hex: "#1a0f08", dot: "bg-[#1a0f08] border-white/40" },
            { label: "Mực đỏ", hex: "#b33022", dot: "bg-[#b33022] border-white/40" },
            { label: "Bút xanh", hex: "#1d4ed8", dot: "bg-[#1d4ed8] border-white/40" },
          ].map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => onChangePenColor(c.hex)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition cursor-pointer",
                penColor === c.hex
                  ? "border-[#f5d7a3] bg-white/15 text-white"
                  : "border-white/15 text-[#d2c5b6] hover:bg-white/10",
              )}
            >
              <span className={cn("h-2.5 w-2.5 rounded-full border", c.dot)} />
              {c.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onUndoInk}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-bold hover:bg-white/15 cursor-pointer"
          >
            <Undo2 className="h-3 w-3" /> Lùi 1 nét
          </button>
          <button
            type="button"
            onClick={onClearInk}
            className="inline-flex items-center gap-1 rounded-full border border-[#e2b3aa]/40 bg-[#b33022]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#ffd6cf] hover:bg-[#b33022]/50 cursor-pointer"
          >
            <Eraser className="h-3 w-3" /> Xóa mực tờ này
          </button>
        </div>
      )}

      {/* Open-Air Floating Book Stage (deep ambient floor shadow beneath) */}
      <div className="relative py-1 sm:py-1.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] -bottom-2 left-[8%] h-8 rounded-full bg-black/65 blur-2xl"
        />
        {coverMode === "front" ? (
          /* FRONT CLOSED HARDCOVER 3D */
          <div className="mx-auto flex max-w-[380px] flex-col items-center py-2">
            <button
              type="button"
              onClick={() => onChangeCoverMode("open")}
              style={{ perspective: "1400px" }}
              className="group relative w-full cursor-pointer text-left focus:outline-none"
            >
              <div className="relative overflow-hidden rounded-r-3xl rounded-l-md border-2 border-[#6e1710] bg-gradient-to-br from-[#a83127] via-[#8e231a] to-[#681610] p-5 text-[#fff9eb] shadow-[18px_24px_48px_-14px_rgba(0,0,0,0.7),inset_6px_0_16px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:[transform:rotateY(-8deg)_translateY(-4px)] sm:p-6">
                {/* Cloth spine groove */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-3 w-1 bg-black/25 shadow-[1px_0_0_rgba(255,255,255,0.12)]"
                />
                {/* Gold hairline border */}
                <div className="relative space-y-6 rounded-2xl border border-[#e7c782]/45 bg-black/10 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[#e7c782]/20 px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.2em] text-[#f7dca0] uppercase">
                      Haru Japanese · {lesson.course.level}
                    </span>
                    <HankoSeal kanji="春" tone="ivory" size="sm" />
                  </div>

                  {/* Center cream paper title label plate */}
                  <div className="rounded-xl border-2 border-[#b99b63] bg-[#fdf9ee] p-5 text-[#1a0f08] shadow-md">
                    <div className="flex items-center justify-between text-[11px] font-extrabold tracking-widest text-[#b33022] uppercase">
                      <span>Sổ Bài Học 3D</span>
                      <span className="font-jp">{lessonCode}</span>
                    </div>
                    <h2 className="mt-2 text-xl font-extrabold leading-snug">
                      {lesson.title}
                    </h2>
                    {lesson.summary && (
                      <p className="mt-1.5 line-clamp-2 text-xs text-[#6b4f39]">
                        {lesson.summary}
                      </p>
                    )}
                    <div className="mt-4 flex items-center justify-between border-t border-[#dfd0ab] pt-2.5 text-xs font-bold text-[#5e4124]">
                      <span>Học viên: {studentName}</span>
                      {lesson.locked ? (
                        <span className="inline-flex items-center gap-1 text-[#b33022]">
                          <Lock className="h-3 w-3" /> PRO
                        </span>
                      ) : (
                        <span className="text-[#2a543d]">Miễn phí</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-extrabold text-[#f7dca0]">
                    <span>Bấm vào bìa để mở vở 2 trang</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 transition group-hover:bg-white/25">
                      Mở vở ngay <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
              {/* Stacked white page edges peeking from right */}
              <div
                aria-hidden="true"
                className="pointer-events-none mx-auto -mt-1 h-2 w-[92%] rounded-b-lg bg-gradient-to-r from-[#d8c498] via-[#fdf9ee] to-[#cbb279] opacity-85"
              />
            </button>
          </div>
        ) : coverMode === "back" ? (
          /* BACK CLOSED HARDCOVER 3D */
          <div className="mx-auto flex max-w-[380px] flex-col items-center py-2">
            <div className="relative w-full overflow-hidden rounded-l-3xl rounded-r-md border-2 border-[#6e1710] bg-gradient-to-bl from-[#a83127] via-[#8e231a] to-[#681610] p-5 text-[#fff9eb] shadow-[-18px_24px_48px_-14px_rgba(0,0,0,0.7),inset_-6px_0_16px_rgba(0,0,0,0.35)] sm:p-6">
              <div className="space-y-5 rounded-2xl border border-[#e7c782]/45 bg-black/15 p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold tracking-[0.18em] text-[#f7dca0] uppercase">
                    Bìa sau · Tổng kết {lessonCode}
                  </span>
                  <HankoSeal kanji="春風" tone="ivory" size="sm" />
                </div>

                <div className="rounded-xl border border-[#e7c782]/35 bg-white/10 p-4 text-xs leading-relaxed">
                  <div className="flex items-center justify-between font-extrabold text-[#fff9eb]">
                    <span>Mức độ khám phá bài học</span>
                    <span>{partsDone}/4 chương</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/30">
                    <div
                      className="h-full rounded-full bg-[#e7c782] transition-all"
                      style={{ width: `${Math.max(10, Math.round((partsDone / 4) * 100))}%` }}
                    />
                  </div>
                  <p className="mt-3 text-[#f3dfcc]">
                    {isCompleted
                      ? "Tuyệt vời! Bạn đã đóng dấu hoàn thành bài học này (+100 XP)."
                      : "Đừng quên làm đủ bài tập & luyện viết trước khi chuyển sang bài mới nhé."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onChangeCoverMode("open")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#fdf9ee] px-3.5 py-2 text-xs font-extrabold text-[#1a0f08] shadow-xs hover:bg-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Mở lại bên trong vở
                  </button>
                  {hasToken && !isCompleted && !lesson.locked && (
                    <button
                      type="button"
                      disabled={completePending}
                      onClick={onCompleteLesson}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#2a543d] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#1f422f] cursor-pointer disabled:opacity-60"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {completePending ? "Đang lưu..." : "Hoàn thành bài"}
                    </button>
                  )}
                  {nextLesson && (
                    <Link
                      href={`/lessons/${nextLesson.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#f7dca0]/50 bg-[#e7c782]/20 px-3.5 py-2 text-xs font-extrabold text-[#fff9eb] hover:bg-[#e7c782]/30"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Sang {nextLesson.title.split(":")[0]} →
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* OPEN 2-PAGE NOTEBOOK WITH RED CLOTH HARDCOVER BORDER & PROTRUDING RIGHT INDEX TABS */
          <div className="relative flex items-stretch">
            {/* Crimson Cloth Hardcover Frame floating above desk */}
            <div className="relative min-w-0 flex-1 rounded-2xl border-[4px] border-[#8f241b] bg-gradient-to-b from-[#a83127] via-[#8f241b] to-[#6f1912] p-1.5 shadow-[0_40px_90px_-16px_rgba(0,0,0,0.88)] sm:border-[6px] sm:p-2">
              {/* Top red cloth edge stitch accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 left-1/2 z-10 h-5 w-3 -translate-x-1/2 rounded-b-sm bg-gradient-to-b from-[#b33022] to-[#871f15] shadow-md"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)",
                }}
              />
              {children}
            </div>

            {/* 5 Protruding Die-Cut Vertical Chapter Index Tabs on Desktop */}
            {showEdgeTabs && (
              <div
                aria-label="Mục lục thẻ gắn mép vở"
                className="hidden shrink-0 flex-col gap-1.5 pt-5 lg:flex"
              >
                {EDGE_INDEX_TABS.map((tab) => {
                  const isActive = activeChapter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onSelectChapter(tab.id)}
                      className={cn(
                        "-ml-1 flex w-[46px] flex-col items-center justify-center rounded-r-xl border border-l-0 py-2 text-center shadow-md transition-all cursor-pointer",
                        tab.bgClass,
                        isActive
                          ? cn("translate-x-1 w-[52px] shadow-lg", tab.activeRing)
                          : "opacity-85 hover:translate-x-0.5 hover:opacity-100",
                      )}
                    >
                      <span className="font-jp text-sm leading-none font-black">
                        {tab.kanji}
                      </span>
                      <span className="mt-1 px-0.5 text-[9.5px] leading-tight font-bold">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

