"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eraser,
  FileCheck2,
  PenLine,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { getGrammarTierMeta } from "@/lib/grammar-tier";
import { FuriganaText } from "@/components/japanese/FuriganaText";
import { HankoSeal } from "@/components/japanese/HaruCraftMotifs";
import { GenkoYoshiPad } from "@/components/japanese/NotebookInkLayer";
import { PitchAccentBadge } from "@/components/japanese/PitchAccentBadge";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Button } from "@/components/ui/button";
import type { Grammar, GrammarExercise, Kanji, LessonDetail, Vocabulary } from "@/types";
import { cn } from "@/lib/utils";
import type { NotebookChapterId } from "./NotebookHardcoverShell";

function readLocalText(key: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeLocalText(key: string, value: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage quota
  }
}

/** Extract single Hiragana/Katakana characters from lesson vocabulary for Lesson 01-10 practice. */
export function extractLessonKanaChars(vocabulary: Vocabulary[]): string[] {
  const seen = new Set<string>();
  const chars: string[] = [];
  for (const v of vocabulary) {
    const src = v.reading || v.word || "";
    for (const ch of src) {
      const code = ch.charCodeAt(0);
      const isKana =
        (code >= 0x3041 && code <= 0x3096) ||
        (code >= 0x30a1 && code <= 0x30f6);
      if (isKana && !seen.has(ch)) {
        seen.add(ch);
        chars.push(ch);
        if (chars.length >= 8) return chars;
      }
    }
  }
  const defaults = ["あ", "い", "う", "え", "お", "わ", "た", "し"];
  for (const d of defaults) {
    if (!seen.has(d)) {
      seen.add(d);
      chars.push(d);
      if (chars.length >= 8) break;
    }
  }
  return chars;
}

/**
 * Inside front cover spread left side: student nameplate, lesson completion tracker,
 * and sticky notes matching the video notebook layout.
 */
export function FrontInsideCoverPage({
  lesson,
  studentName,
  totalVocab,
  totalGrammar,
  totalExercises,
  learnedCount,
  partsDone,
  isCompleted,
  hasToken,
  enrollSrsPending,
  completePending,
  onEnrollSrs,
  onCompleteLesson,
  onJumpChapter,
  readOnlySnapshot,
}: {
  lesson: LessonDetail;
  studentName: string;
  totalVocab: number;
  totalGrammar: number;
  totalExercises: number;
  learnedCount: number;
  partsDone: number;
  isCompleted: boolean;
  hasToken: boolean;
  enrollSrsPending: boolean;
  completePending: boolean;
  onEnrollSrs: () => void;
  onCompleteLesson: () => void;
  onJumpChapter: (chapter: NotebookChapterId) => void;
  readOnlySnapshot?: boolean;
}) {
  const lessonCode = `第${String(lesson.order).padStart(2, "0")}課`;
  const [goalNote, setGoalNote] = useState(() =>
    readLocalText(
      `haru_cover_goal_${lesson.id}`,
      lesson.content?.objectives?.[0] ??
        `Nắm vững từ vựng & ${totalGrammar} mẫu ngữ pháp ${lesson.course.level}.`,
    ),
  );
  const [tipNote, setTipNote] = useState(() =>
    readLocalText(
      `haru_cover_tip_${lesson.id}`,
      lesson.content?.cultureTip ||
        "Đọc thành tiếng từng câu ví dụ 3 lần để nhớ tự nhiên hơn.",
    ),
  );

  const progressPct = isCompleted
    ? 100
    : Math.min(95, Math.max(0, Math.round((partsDone / 4) * 100)));

  return (
    <div className="flex h-full flex-col justify-between gap-2">
      <div className="space-y-2">
        {/* Header Stamp & Title */}
        <div className="flex items-start justify-between gap-2 border-b border-[#dfd0ab] pb-1.5">
          <div>
            <div className="text-[9.5px] font-extrabold tracking-[0.14em] text-[#b33022] uppercase">
              Lưu bút · Mặt trong bìa trước
            </div>
            <h3 className="text-sm font-extrabold text-[#1a0f08] sm:text-base">
              Sổ học tiếng Nhật của...
            </h3>
          </div>
          <span className="rounded-lg border border-[#cbb78c] bg-[#fffdf7] px-2 py-0.5 font-jp text-[11px] font-extrabold text-[#2b1d14] shadow-2xs">
            {lessonCode}
          </span>
        </div>

        {/* Lined Profile Block */}
        <div className="rounded-xl border border-[#dfd2b5] bg-white/85 px-3 py-1.5 text-[11.5px] shadow-2xs">
          <div className="grid grid-cols-[90px_1fr] items-center border-b border-[#efe3c6] py-1">
            <span className="font-semibold text-[#7a5b35]">Học viên:</span>
            <span className="font-extrabold text-[#1a0f08] truncate">{studentName}</span>
          </div>
          <div className="grid grid-cols-[90px_1fr] items-center border-b border-[#efe3c6] py-1">
            <span className="font-semibold text-[#7a5b35]">Ngày bắt đầu:</span>
            <span className="font-bold text-[#2b1d14]">
              {new Date().toLocaleDateString("vi-VN")}
            </span>
          </div>
          <div className="grid grid-cols-[90px_1fr] items-center py-1">
            <span className="font-semibold text-[#7a5b35]">Mục tiêu JLPT:</span>
            <span className="font-bold text-[#2a543d]">
              Mức JLPT {lesson.course.level} — Hội thoại thực tế
            </span>
          </div>
        </div>

        {/* Interactive Lesson Progress Tracker */}
        <div className="rounded-xl border border-[#dfd2b5] bg-white/85 p-2.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#4e3622]">Tiến độ bài học này</span>
            <span className="font-extrabold text-[#2a543d]">
              {progressPct}% hoàn thành
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#efe3c6]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#3d6e50] to-[#2a543d] transition-all duration-300"
              style={{ width: `${Math.max(4, progressPct)}%` }}
            />
          </div>
          <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center text-[10px]">
            {[
              {
                label: "Từ vựng",
                sub: `${learnedCount}/${totalVocab}`,
                chapter: "vocab" as const,
              },
              {
                label: "Ngữ pháp",
                sub: `${totalGrammar} mẫu`,
                chapter: "grammar" as const,
              },
              {
                label: "Bài tập",
                sub: `${totalExercises} câu`,
                chapter: "exercise" as const,
              },
              {
                label: "Tập viết",
                sub: lesson.order <= 10 ? "Kana" : "Kanji",
                chapter: "kanji" as const,
              },
            ].map((cell) => (
              <button
                key={cell.chapter}
                type="button"
                disabled={readOnlySnapshot}
                onClick={() => onJumpChapter(cell.chapter)}
                className="rounded-lg border border-[#e3d2ab] bg-[#fdf9ee] px-1 py-1.5 transition hover:border-[#b33022] hover:bg-white cursor-pointer"
              >
                <div className="font-extrabold text-[#1a0f08]">{cell.label}</div>
                <div className="mt-0.5 font-semibold text-[#7a5b35]">{cell.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Sticky Notes (Yellow & Sakura Pink) */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="-rotate-1 rounded-xl border border-[#e8cf73] bg-[#fef3b8] p-2.5 text-xs shadow-sm">
            <div className="flex items-center gap-1 font-extrabold text-[#855a0d]">
              <Sparkles className="h-3 w-3" /> Mục tiêu chính
            </div>
            {readOnlySnapshot ? (
              <p className="mt-1 line-clamp-2 text-[11px] font-medium text-[#543c11]">
                {goalNote}
              </p>
            ) : (
              <textarea
                rows={2}
                value={goalNote}
                onChange={(e) => {
                  setGoalNote(e.target.value);
                  writeLocalText(`haru_cover_goal_${lesson.id}`, e.target.value);
                }}
                aria-label="Mục tiêu chính trên bìa vở"
                className="mt-1 w-full resize-none bg-transparent text-[11px] leading-snug font-medium text-[#4a3510] focus:outline-none"
              />
            )}
          </div>

          <div className="rotate-1 rounded-xl border border-[#ebbfd1] bg-[#fde7ef] p-2.5 text-xs shadow-sm">
            <div className="flex items-center gap-1 font-extrabold text-[#9b2550]">
              <PenLine className="h-3 w-3" /> Mẹo nhỏ
            </div>
            {readOnlySnapshot ? (
              <p className="mt-1 line-clamp-2 text-[11px] font-medium text-[#5e243a]">
                {tipNote}
              </p>
            ) : (
              <textarea
                rows={2}
                value={tipNote}
                onChange={(e) => {
                  setTipNote(e.target.value);
                  writeLocalText(`haru_cover_tip_${lesson.id}`, e.target.value);
                }}
                aria-label="Mẹo nhỏ trên bìa vở"
                className="mt-1 w-full resize-none bg-transparent text-[11px] leading-snug font-medium text-[#5e243a] focus:outline-none"
              />
            )}
          </div>
        </div>
      </div>

      {/* Kraft Bookmark Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#c4a265] bg-gradient-to-r from-[#dfb97a] to-[#cfa45e] px-3 py-2 text-xs shadow-xs">
        <div className="font-extrabold text-[#38230c]">
          {hasToken ? "Đồng bộ FSRS & Hoàn thành" : `Lộ trình Bài ${String(lesson.order).padStart(2, "0")}`}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {hasToken && (
            <button
              type="button"
              disabled={readOnlySnapshot || enrollSrsPending}
              onClick={onEnrollSrs}
              className="rounded-lg border border-[#1d3a29] bg-[#2a543d] px-2.5 py-1 text-[11px] font-extrabold text-white hover:bg-[#1f422f] cursor-pointer disabled:opacity-60"
            >
              {enrollSrsPending ? "Đang nạp..." : "Nạp SRS"}
            </button>
          )}
          <button
            type="button"
            disabled={readOnlySnapshot || completePending || (hasToken && isCompleted)}
            onClick={hasToken ? onCompleteLesson : () => onJumpChapter("vocab")}
            className="rounded-lg bg-[#9c2519] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-2xs hover:bg-[#7b1f15] cursor-pointer disabled:opacity-70"
          >
            {hasToken
              ? isCompleted
                ? "Đã đóng dấu Đạt ✓"
                : completePending
                  ? "Đang lưu..."
                  : "+ Đóng dấu hoàn thành"
              : "Bắt đầu học →"}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Table of Contents right page matching video overview spread.
 */
export function TableOfContentsPage({
  lesson,
  totalVocab,
  totalGrammar,
  totalExercises,
  kanjiCount,
  onJumpChapter,
}: {
  lesson: LessonDetail;
  totalVocab: number;
  totalGrammar: number;
  totalExercises: number;
  kanjiCount: number;
  onJumpChapter: (chapter: NotebookChapterId) => void;
}) {
  const lessonCode = `第${String(lesson.order).padStart(2, "0")}課`;

  const tocItems = [
    {
      num: "01",
      chapter: "vocab" as const,
      title: `Từ vựng (${totalVocab} từ)`,
      sub: "Bảng từ · Phát âm · Washi Flashcard 3D",
      numClass: "bg-[#b33022] text-white",
    },
    {
      num: "02",
      chapter: "grammar" as const,
      title: `Ngữ pháp (${totalGrammar} mẫu câu)`,
      sub: "Cấu trúc Dễ → Khó · Phân tích 4 tầng · Hội thoại",
      numClass: "bg-[#2a543d] text-white",
    },
    {
      num: "03",
      chapter: "exercise" as const,
      title: `Bài tập (${totalExercises} câu)`,
      sub: "Trắc nghiệm · Chấm điểm đóng dấu đỏ",
      numClass: "bg-[#c78a22] text-white",
    },
    {
      num: "04",
      chapter: "kanji" as const,
      title: "Tập viết & Ghi chú tự do",
      sub:
        lesson.order <= 10
          ? "Ô vuông Genkō yōshi (Kana) · Trang ghi chú"
          : `Ô vuông Genkō yōshi (${kanjiCount} Kanji) · Trang ghi chú`,
      numClass: "bg-[#2b3d5c] text-white",
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2 border-b border-[#dfd0ab] pb-2">
          <div>
            <div className="text-[10px] font-extrabold tracking-[0.14em] text-[#8c6534] uppercase">
              Mục lục &amp; Tổng quan bài học
            </div>
            <h2 className="text-base font-extrabold text-[#1a0f08] sm:text-lg">
              {lesson.title}
            </h2>
            {lesson.summary && (
              <p className="mt-0.5 line-clamp-2 text-xs text-[#6b4f39]">
                {lesson.summary}
              </p>
            )}
          </div>
          <span className="shrink-0 rounded-lg border border-[#cbb78c] bg-[#fdf9ee] px-2 py-1 font-jp text-xs font-extrabold text-[#7e541c]">
            {lessonCode}
          </span>
        </div>

        <div className="space-y-2">
          <div className="text-[10px] font-extrabold tracking-widest text-[#7a5b35] uppercase">
            Mục lục tương tác (Bấm để lật trang 3D):
          </div>
          <div className="space-y-1.5">
            {tocItems.map((item) => (
              <button
                key={item.num}
                type="button"
                onClick={() => onJumpChapter(item.chapter)}
                className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-[#dfd2b5] bg-white/92 px-3 py-2 text-left transition hover:-translate-y-0.5 hover:border-[#b33022] hover:bg-white hover:shadow-xs cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={cn(
                      "flex h-6 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-black shadow-2xs",
                      item.numClass,
                    )}
                  >
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#1a0f08] group-hover:text-[#b33022]">
                      {item.title}
                    </div>
                    <div className="truncate text-[10.5px] font-medium text-[#6b4f39]">
                      {item.sub}
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9c8260] transition-transform group-hover:translate-x-0.5 group-hover:text-[#b33022]" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Output Focus Box */}
      {lesson.content?.objectives && lesson.content.objectives.length > 0 && (
        <div className="rounded-xl border border-[#cfe0cb] bg-[#f1f6ef]/85 p-3 text-xs">
          <div className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-wider text-[#2a543d] uppercase">
            <Award className="h-3.5 w-3.5 text-[#b33022]" />
            Trọng tâm đầu ra — Sau bài học này, bạn có thể:
          </div>
          <ul className="mt-1.5 space-y-1">
            {lesson.content.objectives.slice(0, 3).map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2 font-semibold text-[#1f3425]">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2a543d] text-[9px] font-black text-white">
                  {idx + 1}
                </span>
                <span className="leading-snug">{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/**
 * Right-side Washi Flashcard with diagonal corner tape, tap-to-flip 3D, example sentence,
 * and persistent per-word personal memory note.
 */
export function VocabWashiFlashcardSide({
  vocabulary,
  selectedIdx,
  learnedIds,
  onSelectIdx,
  onToggleLearned,
  onNextChapter,
}: {
  vocabulary: Vocabulary[];
  selectedIdx: number;
  learnedIds: Set<string>;
  onSelectIdx: (idx: number) => void;
  onToggleLearned: (vocabId: string) => void;
  onNextChapter: () => void;
}) {
  const safeIdx = Math.max(0, Math.min(vocabulary.length - 1, selectedIdx));
  const word = vocabulary[safeIdx];

  if (!word) {
    return (
      <div className="flex h-full items-center justify-center text-xs text-[#6b4f39]">
        Bài học chưa có từ vựng để luyện tập.
      </div>
    );
  }

  return (
    <VocabWashiFlashcardInner
      key={word.id}
      word={word}
      safeIdx={safeIdx}
      total={vocabulary.length}
      isLearned={learnedIds.has(word.id)}
      onSelectIdx={onSelectIdx}
      onToggleLearned={onToggleLearned}
      onNextChapter={onNextChapter}
    />
  );
}

function VocabWashiFlashcardInner({
  word,
  safeIdx,
  total,
  isLearned,
  onSelectIdx,
  onToggleLearned,
  onNextChapter,
}: {
  word: Vocabulary;
  safeIdx: number;
  total: number;
  isLearned: boolean;
  onSelectIdx: (idx: number) => void;
  onToggleLearned: (vocabId: string) => void;
  onNextChapter: () => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const noteKey = `haru_vocab_note_${word.id}`;
  const [personalNote, setPersonalNote] = useState(() =>
    readLocalText(noteKey, ""),
  );

  return (
    <div className="flex h-full flex-col justify-between gap-2">
      <div className="space-y-2">
        {/* Taped Washi Flashcard */}
        <div style={{ perspective: "1200px" }} className="relative pt-1">
          {/* Two striped washi tape corner accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-6 z-10 h-3 w-10 -rotate-12 border border-[#d6b8aa] opacity-90 shadow-2xs"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #f9e6e2 0 5px, #b33022 5px 10px)",
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-6 z-10 h-3 w-10 rotate-12 border border-[#d6b8aa] opacity-90 shadow-2xs"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #f9e6e2 0 5px, #b33022 5px 10px)",
            }}
          />

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="relative w-full cursor-pointer rounded-2xl focus:outline-none"
          >
            <div
              className="relative min-h-[120px] w-full transition-transform duration-500"
              style={{
                transformStyle: "preserve-3d",
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* Front Face */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="flex min-h-[120px] flex-col items-center justify-center rounded-2xl border-[1.5px] border-[#cbb78c] bg-gradient-to-b from-[#fffdf7] to-[#f8efd8] px-4 py-3 text-center shadow-[0_10px_24px_-12px_rgba(43,29,20,0.28)]"
              >
                <div className="text-[9.5px] font-extrabold tracking-widest text-[#8c6534] uppercase">
                  Flashcard {safeIdx + 1}/{total}
                </div>
                <div className="mt-1 font-jp text-2xl font-black text-[#1a0f08] sm:text-3xl">
                  {word.word}
                </div>
                <div className="mt-0.5 flex flex-wrap items-center justify-center gap-1.5 text-xs font-bold text-[#2a543d]">
                  <span>{word.reading}</span>
                  <PitchAccentBadge
                    reading={word.reading}
                    pitchPattern={word.pitchPattern}
                    compact
                  />
                </div>
                <div className="mt-1.5 text-[10.5px] font-semibold text-[#8c6534]">
                  👆 Chạm để lật mặt sau
                </div>
              </div>

              {/* Back Face */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 flex min-h-[120px] flex-col items-center justify-center rounded-2xl border-[1.5px] border-[#b33022]/45 bg-gradient-to-b from-[#fff8f4] to-[#fbeae5] px-4 py-3 text-center shadow-[0_10px_24px_-12px_rgba(179,48,34,0.28)]"
              >
                <div className="text-[10px] font-extrabold tracking-widest text-[#b33022] uppercase">
                  Nghĩa tiếng Việt
                </div>
                <div className="mt-1.5 text-xl font-extrabold text-[#1a0f08]">
                  {word.meaningVi}
                </div>
                {word.sinoVi && (
                  <div className="mt-1 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-extrabold text-[#8c6534]">
                    Hán Việt: {word.sinoVi}
                  </div>
                )}
                <div className="mt-2 text-[11px] font-semibold text-[#6b4f39]">
                  Chạm lại để xem tiếng Nhật
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Card Prev / Learned / Next Bar */}
        <div className="grid grid-cols-3 items-center gap-2">
          <button
            type="button"
            disabled={safeIdx <= 0}
            onClick={() => onSelectIdx(Math.max(0, safeIdx - 1))}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#cbb78c] bg-[#fffdf7] py-1.5 text-xs font-bold text-[#4e3622] hover:bg-[#efe3c6] disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Trước
          </button>
          <button
            type="button"
            onClick={() => onToggleLearned(word.id)}
            className={cn(
              "inline-flex items-center justify-center gap-1 rounded-xl border py-1.5 text-xs font-extrabold transition cursor-pointer",
              isLearned
                ? "border-[#2a543d] bg-[#2a543d] text-white"
                : "border-[#cbb78c] bg-[#fdf9ee] text-[#1a0f08] hover:border-[#2a543d] hover:bg-[#e6efe5]",
            )}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isLearned ? "Đã thuộc" : "Đánh dấu thuộc"}
          </button>
          <button
            type="button"
            disabled={safeIdx >= total - 1}
            onClick={() => onSelectIdx(Math.min(total - 1, safeIdx + 1))}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#cbb78c] bg-[#fffdf7] py-1.5 text-xs font-bold text-[#4e3622] hover:bg-[#efe3c6] disabled:opacity-40 cursor-pointer"
          >
            Sau <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Example Sentence Box */}
        <div className="flex items-start justify-between gap-2 rounded-xl border border-[#dfd2b5] bg-white/85 px-3 py-2.5 text-xs shadow-2xs">
          <div className="min-w-0">
            <div className="text-[10px] font-extrabold tracking-wider text-[#6b4f39] uppercase">
              Ví dụ giao tiếp
            </div>
            <div className="mt-1 font-jp text-sm font-bold text-[#1a0f08]">
              {word.exampleJp || `${word.word} (${word.reading})`}
            </div>
            {word.exampleVi && (
              <div className="mt-0.5 text-[11px] font-medium text-[#5e4124]">
                {word.exampleVi}
              </div>
            )}
          </div>
          <SpeakButton
            text={word.exampleJp || word.reading || word.word}
            size="sm"
            className="mt-1 shrink-0"
          />
        </div>

        {/* Personal Word Note */}
        <div className="rounded-xl border border-[#e3d2ab] bg-[#fdf9ee]/80 px-3 py-2">
          <label
            htmlFor={`note-${word.id}`}
            className="block text-[10px] font-extrabold tracking-wider text-[#8c6534] uppercase"
          >
            ✍️ Mẹo nhớ &amp; ghi chú cá nhân cho từ &ldquo;{word.word}&rdquo;
          </label>
          <textarea
            id={`note-${word.id}`}
            rows={2}
            value={personalNote}
            onChange={(e) => {
              setPersonalNote(e.target.value);
              writeLocalText(noteKey, e.target.value);
            }}
            placeholder="Ghi mẹo nhớ hoặc câu ví dụ của riêng bạn..."
            className="mt-1 w-full resize-none bg-transparent text-xs leading-relaxed font-medium text-[#1a0f08] placeholder:text-[#9c8260] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Link
            href={`/search?q=${encodeURIComponent(word.word)}`}
            className="rounded-lg border border-[#d6c297] bg-[#fffdf7] px-2.5 py-1 text-[11px] font-bold text-[#1e6b52] hover:border-[#1e6b52]"
          >
            Tra sâu từ này
          </Link>
          {word.word.length >= 2 &&
            /[うくぐすつぬぶむるい]$/.test(word.reading || word.word) &&
            !/^(これ|それ|あれ|どれ|はい|いいえ)$/.test(word.word) && (
              <Link
                href={`/conjugation?word=${encodeURIComponent(word.word)}`}
                className="rounded-lg border border-[#e6b3ad] bg-[#fdf3f1] px-2.5 py-1 text-[11px] font-bold text-[#b33022] hover:border-[#b33022]"
              >
                Chia thể 14 dạng
              </Link>
            )}
        </div>
        <Button size="sm" onClick={onNextChapter}>
          Sang phần 02 Ngữ pháp →
        </Button>
      </div>
    </div>
  );
}

/**
 * Left page of Grammar Overview spread: compact list of all patterns (Easy -> Hard)
 * so learners & E2E tests see all tiers ("Cơ bản", "Ứng dụng", "Nâng cao") and patterns at once.
 */
export function GrammarOverviewListSide({
  lesson,
  grammars,
  onOpenGrammarDetail,
}: {
  lesson: LessonDetail;
  grammars: Grammar[];
  onOpenGrammarDetail: (grammarIdx: number) => void;
}) {
  const lessonCode = `第${String(lesson.order).padStart(2, "0")}課`;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#dfd0ab] pb-2">
        <h3 className="text-sm font-extrabold text-[#1a0f08] sm:text-base">
          Mẫu câu trọng tâm — {lessonCode}
        </h3>
        <span className="text-[10px] font-extrabold tracking-wider text-[#2a543d] uppercase">
          Lộ trình Dễ → Khó
        </span>
      </div>

      <div className="space-y-2">
        {grammars.map((g, idx) => {
          const tierMeta = getGrammarTierMeta(g.difficulty);
          const firstExample = Array.isArray(g.examples) ? g.examples[0] : null;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => onOpenGrammarDetail(idx)}
              className="group w-full rounded-xl border border-[#dfd2b5] bg-white/92 p-2.5 text-left shadow-2xs transition hover:border-[#b33022] hover:bg-white cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#b33022] text-[10px] font-black text-white">
                    {idx + 1}
                  </span>
                  <span className="font-jp text-sm font-extrabold text-[#1a0f08]">
                    {g.pattern}
                  </span>
                  <span
                    className={cn(
                      "rounded border px-1.5 py-0.5 text-[9.5px] font-extrabold",
                      tierMeta.badgeClassName,
                    )}
                  >
                    {tierMeta.label}
                  </span>
                </div>
                <span className="shrink-0 text-[10px] font-bold text-[#b33022] opacity-80 group-hover:opacity-100">
                  4 tầng →
                </span>
              </div>
              <div className="mt-1 text-xs font-semibold text-[#4e3622]">
                {g.meaningVi}
              </div>
              {firstExample && (
                <div className="mt-1 truncate font-jp text-[11px] text-[#6b4f39]">
                  VD: {firstExample.jp}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Right page of Grammar Overview spread: practical dialogue with line-by-line audio,
 * red-pen pitfall reminder, and auto-saved self-example notebook line.
 */
export function GrammarDialogueNoteSide({
  lesson,
  hasDialogue,
  isSnapshot,
  audioStudioNode,
  onOpenFirstDeepGrammar,
  onNextChapter,
}: {
  lesson: LessonDetail;
  hasDialogue: boolean;
  isSnapshot: boolean;
  audioStudioNode: React.ReactNode;
  onOpenFirstDeepGrammar: () => void;
  onNextChapter: () => void;
}) {
  const selfNoteKey = `haru_grammar_self_${lesson.id}`;
  const [selfSentence, setSelfSentence] = useState(() =>
    readLocalText(selfNoteKey, ""),
  );
  const [showFullStudio, setShowFullStudio] = useState(false);

  const lines = lesson.content?.dialogue ?? [];

  if (showFullStudio && hasDialogue && !isSnapshot) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-[#2a543d]">
            Studio Hội thoại Kaiwa đầy đủ
          </span>
          <button
            type="button"
            onClick={() => setShowFullStudio(false)}
            className="text-xs font-bold text-[#b33022] hover:underline cursor-pointer"
          >
            ← Thu gọn
          </button>
        </div>
        {audioStudioNode}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#dfd0ab] pb-2">
          <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#1a0f08]">
            <Volume2 className="h-4 w-4 text-[#2a543d]" /> Hội thoại thực tế
          </h3>
          <span className="text-[10px] font-bold tracking-wider text-[#8c6534] uppercase">
            Nhấn loa nghe từng câu
          </span>
        </div>

        {lines.length > 0 ? (
          <div className="space-y-2">
            {lines.slice(0, 4).map((line, idx) => {
              const plainLineJp = (line.segments ?? [])
                .map((seg) => seg.text)
                .join("");
              return (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-2 rounded-xl border border-[#dfd2b5] bg-white/92 px-3 py-2 text-xs shadow-2xs"
                >
                  <div className="min-w-0">
                    <div className="font-jp font-bold text-[#1a0f08]">
                      <span className="mr-1 font-sans text-[#b33022]">
                        {line.speaker}:
                      </span>
                      <FuriganaText segments={line.segments ?? []} />
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#5e4124]">
                      {line.meaningVi}
                    </div>
                  </div>
                  <SpeakButton text={plainLineJp} size="sm" className="shrink-0" />
                </div>
              );
            })}
            {lines.length > 4 && !isSnapshot && (
              <button
                type="button"
                onClick={() => setShowFullStudio(true)}
                className="text-[11px] font-extrabold text-[#2a543d] hover:underline cursor-pointer"
              >
                Mở toàn bộ {lines.length} câu hội thoại &amp; bài đọc →
              </button>
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-[#dfd2b5] bg-white/85 p-3 text-xs text-[#6b4f39]">
            Bấm từng mẫu ngữ pháp bên trang trái để mở giải thích 4 tầng và ví dụ chi tiết.
          </div>
        )}

        {/* Dashed Red-Pen Warning Box */}
        <div className="rounded-xl border-[1.5px] border-dashed border-[#b33022]/45 bg-[#fbeae7]/75 px-3 py-2.5 text-xs">
          <div className="font-extrabold text-[#9b2519]">
            📌 Lưu ý bút đỏ (Chú ý dễ nhầm):
          </div>
          <p className="mt-1 leading-relaxed text-[#4f221b]">
            {lesson.content?.cultureTip ||
              "Luyện đọc đúng trợ từ theo ngữ cảnh câu; bấm vào từng mẫu ngữ pháp ở trang trái để xem mục Bẫy thường gặp & Phân biệt."}
          </p>
        </div>

        {/* Auto-saved Self Example Line */}
        <div className="rounded-xl border border-[#e3d2ab] bg-[#fdf9ee]/85 px-3 py-2">
          <label
            htmlFor={`grammar-self-${lesson.id}`}
            className="block text-[10px] font-extrabold tracking-wider text-[#8c6534] uppercase"
          >
            ✍️ Tự đặt 1 câu ví dụ của riêng bạn (Tự động lưu)
          </label>
          <input
            id={`grammar-self-${lesson.id}`}
            type="text"
            value={selfSentence}
            onChange={(e) => {
              setSelfSentence(e.target.value);
              writeLocalText(selfNoteKey, e.target.value);
            }}
            placeholder="VD: わたしは ベトナムの がくせいです。"
            className="mt-1 w-full bg-transparent font-jp text-xs font-bold text-[#1a0f08] placeholder:text-[#9c8260] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onOpenFirstDeepGrammar}
          className="text-xs font-extrabold text-[#b33022] hover:underline cursor-pointer"
        >
          Lật xem phân tích 4 tầng từng mẫu →
        </button>
        <Button size="sm" onClick={onNextChapter}>
          Làm 03 Bài tập →
        </Button>
      </div>
    </div>
  );
}

/**
 * Right page of Quiz spread: Red-stamp grading slip + explanations + Lesson Test card.
 */
export function QuizGradingSheetSide({
  lesson,
  exercises,
  exerciseResults,
  answeredCount,
  checkAllPending,
  hasToken,
  isCompleted,
  completePending,
  onCheckAll,
  onResetExercises,
  onCompleteLesson,
}: {
  lesson: LessonDetail;
  exercises: GrammarExercise[];
  exerciseResults: Record<
    string,
    { isCorrect: boolean; correctAnswer: string; explanation: string }
  >;
  answeredCount: number;
  checkAllPending: boolean;
  hasToken: boolean;
  isCompleted: boolean;
  completePending: boolean;
  onCheckAll: () => void;
  onResetExercises: () => void;
  onCompleteLesson: () => void;
}) {
  const checkedItems = exercises
    .map((ex, idx) => ({ ex, idx, res: exerciseResults[ex.id] }))
    .filter((x) => Boolean(x.res));

  const correctCount = checkedItems.filter((x) => x.res.isCorrect).length;
  const pct =
    checkedItems.length > 0
      ? Math.round((correctCount / checkedItems.length) * 100)
      : 0;

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2 border-b border-[#dfd0ab] pb-2">
          <div>
            <div className="text-[10px] font-extrabold tracking-widest text-[#b33022] uppercase">
              Phiếu chấm điểm &amp; Giải thích
            </div>
            <h3 className="text-sm font-extrabold text-[#1a0f08] sm:text-base">
              Kết quả bài làm của bạn
            </h3>
          </div>
          {checkedItems.length > 0 && (
            <HankoSeal
              kanji={pct >= 70 ? "合格" : "復習"}
              tone={pct >= 70 ? "vermilion" : "gold"}
              size="sm"
            />
          )}
        </div>

        {/* Grade & Reset Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={answeredCount === 0 || checkAllPending}
            onClick={onCheckAll}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#b33022] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#942217] disabled:bg-[#d8b8b3] cursor-pointer disabled:cursor-default"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {checkAllPending
              ? "Đang chấm..."
              : `Nộp bài & Chấm điểm (${answeredCount}/${exercises.length})`}
          </button>
          <button
            type="button"
            onClick={onResetExercises}
            className="inline-flex items-center gap-1 rounded-xl border border-[#cbb78c] bg-[#fffdf7] px-3 py-2 text-xs font-bold text-[#4e3622] hover:bg-[#efe3c6] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Làm lại
          </button>
        </div>

        {/* Prompt / Feedback List */}
        {checkedItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#cbb78c] bg-white/75 p-5 text-center text-xs leading-relaxed text-[#6b4f39]">
            Hãy chọn đáp án bên trang trái rồi bấm{" "}
            <strong className="text-[#1a0f08]">Nộp bài &amp; Chấm điểm</strong>{" "}
            để nhận dấu đỏ 🌸
          </div>
        ) : (
          <div className="max-h-[280px] space-y-2 overflow-y-auto pr-1">
            <div className="rounded-xl border border-[#a8c0a8] bg-[#e9f0e7] px-3 py-2 text-xs font-extrabold text-[#214531]">
              Đã chấm {checkedItems.length} câu: Đúng {correctCount}/{checkedItems.length} ({pct}%)
            </div>
            {checkedItems.map(({ ex, idx, res }) => (
              <div
                key={ex.id}
                className={cn(
                  "rounded-xl border px-3 py-2 text-xs",
                  res.isCorrect
                    ? "border-[#bfe0c3] bg-[#eef6ee] text-[#1f4d36]"
                    : "border-[#e2b3aa] bg-[#fcf2ef] text-[#872116]",
                )}
              >
                <div className="flex items-center gap-1.5 font-extrabold">
                  {res.isCorrect ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>
                    Câu {String(idx + 1).padStart(2, "0")}:{" "}
                    {res.isCorrect ? "Chính xác" : `Đáp án đúng là ${res.correctAnswer}`}
                  </span>
                </div>
                {res.explanation && (
                  <p className="mt-1 text-[11px] leading-relaxed">{res.explanation}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Complete Lesson + Final Quiz Card */}
      <div className="space-y-2.5">
        {hasToken && !isCompleted && (
          <Button
            size="sm"
            variant="outline"
            onClick={onCompleteLesson}
            disabled={completePending}
            className="w-full border-[#2a543d]/40 text-[#2a543d] hover:bg-[#e9f0e7]"
          >
            {completePending ? "Đang lưu tiến độ..." : "Đóng dấu hoàn thành bài (+100 XP)"}
          </Button>
        )}

        {lesson.lessonTest && (
          <div className="rounded-2xl border-[1.5px] border-[#b99b63] bg-gradient-to-br from-[#fdf9ee] to-[#f4e8cd] p-3.5 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#b33022] uppercase">
                  <FileCheck2 className="h-3.5 w-3.5" /> Bài kiểm tra cuối bài
                </div>
                <div className="mt-0.5 text-xs font-extrabold text-[#1a0f08]">
                  {lesson.lessonTest.title} ({lesson.lessonTest._count.questions} câu)
                </div>
              </div>
              <Link href={`/quiz/${lesson.lessonTest.id}`}>
                <Button size="sm" variant="vermilion">
                  Làm ngay →
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Chapter 04 left page: Genko yoshi writing square (Lesson 01-10 core Kana or Lesson 11+ Kanji)
 * + quick switch into full KanjiWritingStudio when Lesson >= 11.
 */
export function WritingGenkoLeftSide({
  lesson,
  lessonKanji,
  kanjiStudio,
  isSnapshot,
  onOpenInkMode,
}: {
  lesson: LessonDetail;
  lessonKanji: Kanji[];
  kanjiStudio: React.ReactNode;
  isSnapshot: boolean;
  onOpenInkMode: () => void;
}) {
  const [selectedCharIdx, setSelectedCharIdx] = useState(0);
  const [studioOpen, setStudioOpen] = useState(false);

  const practiceChars = useMemo(() => {
    if (lesson.order >= 11 && lessonKanji.length > 0) {
      return lessonKanji.map((k) => ({
        char: k.char,
        hint: `${k.sinoVi} · ${k.meaningVi}`,
      }));
    }
    return extractLessonKanaChars(lesson.vocabulary).map((ch) => ({
      char: ch,
      hint: "Chữ Kana trọng tâm trong bài",
    }));
  }, [lesson.order, lesson.vocabulary, lessonKanji]);

  const activeItem =
    practiceChars[Math.min(selectedCharIdx, practiceChars.length - 1)] ??
    practiceChars[0];

  if (studioOpen && lesson.order >= 11 && !isSnapshot) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#dfd0ab] pb-2">
          <span className="text-xs font-extrabold text-[#2a543d]">
            Bảng tập viết theo thứ tự nét KanjiVG
          </span>
          <button
            type="button"
            onClick={() => setStudioOpen(false)}
            className="text-xs font-extrabold text-[#b33022] hover:underline cursor-pointer"
          >
            ← Về bảng ô vuông Genkō yōshi
          </button>
        </div>
        {kanjiStudio}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dfd0ab] pb-2">
          <div>
            <div className="text-[10px] font-extrabold tracking-widest text-[#8c6534] uppercase">
              Mục 04 · Bảng ô vuông Genkō yōshi (練習用紙)
            </div>
            <h3 className="text-sm font-extrabold text-[#1a0f08] sm:text-base">
              {lesson.order <= 10
                ? "Luyện viết chữ Kana (Bài 01–10)"
                : "Luyện viết chữ Nhật / Kanji"}
            </h3>
          </div>
          {lesson.order >= 11 && lessonKanji.length > 0 && !isSnapshot && (
            <button
              type="button"
              onClick={() => setStudioOpen(true)}
              className="rounded-lg border border-[#2a543d]/40 bg-[#e6efe5] px-2.5 py-1 text-[11px] font-extrabold text-[#2a543d] hover:bg-[#d8e8d6] cursor-pointer"
            >
              Xem nét vẽ KanjiVG 3D →
            </button>
          )}
        </div>

        {/* Character Selector Buttons */}
        <div className="flex flex-wrap gap-1.5">
          {practiceChars.map((item, idx) => (
            <button
              key={`${item.char}-${idx}`}
              type="button"
              onClick={() => setSelectedCharIdx(idx)}
              title={item.hint}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg border font-jp text-base font-extrabold transition cursor-pointer",
                idx === selectedCharIdx
                  ? "border-[#7b1f15] bg-[#b33022] text-white shadow-xs"
                  : "border-[#cbb78c] bg-white text-[#1a0f08] hover:border-[#b33022]",
              )}
            >
              {item.char}
            </button>
          ))}
        </div>

        {activeItem && !isSnapshot ? (
          <div className="space-y-2 pt-1">
            <GenkoYoshiPad
              character={activeItem.char}
              storageKey={`haru_genko_${lesson.id}_${activeItem.char}`}
            />
            <div className="text-center text-[11px] font-semibold text-[#6b4f39]">
              {activeItem.hint}
            </div>
          </div>
        ) : (
          <div className="flex h-56 items-center justify-center rounded-xl border border-dashed border-[#cbb78c] bg-[#faf4e4]/70 text-xs font-bold text-[#8c6534]">
            Bảng tập viết Genkō yōshi...
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#dfd0ab] pt-2 text-[11px] font-semibold text-[#6b4f39]">
        <span>
          {lesson.order <= 10
            ? "Bài 01–10 thuần Kana · Từ Bài 11 mở khóa KanjiVG"
            : `${lessonKanji.length} chữ Hán trong Bài ${String(lesson.order).padStart(2, "0")}`}
        </span>
        <button
          type="button"
          onClick={onOpenInkMode}
          className="font-extrabold text-[#b33022] hover:underline cursor-pointer"
        >
          Bật Bút mực vẽ toàn trang →
        </button>
      </div>
    </div>
  );
}

/**
 * Chapter 04 right page: Full-height ruled personal study note pad auto-saved in localStorage.
 */
export function WritingFreeNoteRightSide({
  lesson,
  onOpenInkMode,
  onBackCover,
}: {
  lesson: LessonDetail;
  onOpenInkMode: () => void;
  onBackCover: () => void;
}) {
  const storageKey = `haru_free_note_${lesson.id}`;
  const defaultTemplate = `Ghi chú buổi học:\n- Ôn lại ${lesson.grammar.length} mẫu ngữ pháp trọng tâm.\n- Luyện đọc to ví dụ & tự đặt câu giao tiếp.\n`;
  const [noteText, setNoteText] = useState(() =>
    readLocalText(storageKey, defaultTemplate),
  );

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex items-center justify-between border-b border-[#dfd0ab] pb-2">
        <h3 className="text-xs font-extrabold tracking-widest text-[#1a0f08] uppercase">
          Trang vở ghi chú tự do
        </h3>
        <div className="flex items-center gap-2 text-[10.5px] font-bold text-[#2a543d]">
          <span>Tự động lưu</span>
          <button
            type="button"
            onClick={onOpenInkMode}
            className="text-[#b33022] hover:underline cursor-pointer"
          >
            · Hỗ trợ Bút mực
          </button>
        </div>
      </div>

      <div className="relative flex-1 rounded-xl border border-[#dfd2b5]/80 bg-white/45 p-3">
        <textarea
          aria-label="Trang vở ghi chú tự do"
          value={noteText}
          onChange={(e) => {
            setNoteText(e.target.value);
            writeLocalText(storageKey, e.target.value);
          }}
          placeholder="Viết ghi chú buổi học, từ cần nhớ hoặc câu tự đặt của bạn tại đây..."
          className="h-full min-h-[240px] w-full resize-none bg-transparent font-jp text-sm leading-[32px] font-medium text-[#1a0f08] focus:outline-none"
        />
        {noteText && (
          <button
            type="button"
            onClick={() => {
              setNoteText("");
              writeLocalText(storageKey, "");
            }}
            className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg border border-[#cbb78c] bg-[#fdf9ee] px-2 py-0.5 text-[10px] font-bold text-[#6b4f39] hover:bg-[#efe3c6] cursor-pointer"
          >
            <Eraser className="h-3 w-3" /> Xóa chữ
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#7a5b35]">
        <span>Mẹo: Bật &ldquo;Bút mực viết tay&rdquo; ở thanh trên để viết trực tiếp lên vở</span>
        <button
          type="button"
          onClick={onBackCover}
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-extrabold text-[#b33022] hover:underline cursor-pointer"
        >
          Lật xem Bìa sau →
        </button>
      </div>
    </div>
  );
}
