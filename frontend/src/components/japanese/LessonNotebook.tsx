"use client";

import Link from "next/link";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Gamepad2,
  Layers,
  List,
  Lock,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";
import { getGrammarTierMeta } from "@/lib/grammar-tier";
import { playPaperTurnSound } from "@/lib/paper-sound";
import {
  GrammarExamplesRuledList,
  GrammarFormulaRibbon,
  GrammarSectionRenderer,
  splitGrammarTheoryAndPractice,
} from "@/components/japanese/GrammarDeepBreakdown";
import { LessonAudioStudio } from "@/components/japanese/LessonAudioStudio";
import { PitchAccentBadge } from "@/components/japanese/PitchAccentBadge";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { BambooCordPins, CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import { HankoSeal } from "@/components/japanese/HaruCraftMotifs";
import { ProPaywallCard } from "@/components/pro-paywall";
import { VocabFlashcards } from "@/components/vocabulary/VocabFlashcards";
import { VocabGames } from "@/components/vocabulary/VocabGames";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Grammar, GrammarExercise, Kanji, LessonDetail, Vocabulary } from "@/types";
import { cn } from "@/lib/utils";

export type LessonTabKey = "vocab" | "grammar" | "exercise" | "kanji";

interface LessonNotebookProps {
  lesson: LessonDetail;
  lessonKanji: Kanji[];
  allExercises: GrammarExercise[];
  totalVocab: number;
  totalGrammar: number;
  totalExercises: number;
  activeTab: LessonTabKey;
  vocabMode: "table" | "flashcard" | "games";
  setVocabMode: (mode: "table" | "flashcard" | "games") => void;
  visitedTabs: Set<string>;
  hasToken: boolean;
  isCompleted: boolean;
  enrollSrsPending: boolean;
  onEnrollSrs: () => void;
  selectedAnswers: Record<string, string>;
  exerciseResults: Record<
    string,
    { isCorrect: boolean; correctAnswer: string; explanation: string }
  >;
  checkAllPending: boolean;
  completePending: boolean;
  onAnswerExercise: (exerciseId: string, option: string) => void;
  onCheckAll: () => void;
  onCompleteLesson: () => void;
  onSyncTab: (tab: LessonTabKey) => void;
  onOpenScrollMode: () => void;
  kanjiStudio: React.ReactNode;
}

interface SpreadRenderCtx {
  isSnapshot: boolean;
  goSpread: (idx: number, dir?: "next" | "prev") => void;
  goTab: (tab: LessonTabKey) => void;
  goSpreadById: (id: string, dir?: "next" | "prev") => void;
}

interface NotebookSpread {
  id: string;
  tab: LessonTabKey;
  chapterLabel: string;
  leftTitle: string;
  rightTitle: string;
  renderLeft: (ctx: SpreadRenderCtx) => React.ReactNode;
  renderRight: (ctx: SpreadRenderCtx) => React.ReactNode;
}

interface FlipSession {
  fromIdx: number;
  toIdx: number;
  dir: "next" | "prev";
  phase: "drag" | "animate";
  startProgress: number;
  targetProgress: 0 | 1;
  durationMs: number;
  seq: number;
}

const OPTION_LETTERS = ["A", "B", "C", "D"];
const CLICK_FLIP_MS = 640;

function easePaperArc(t: number): number {
  // Smooth organic page lift & soft deceleration into flat contact
  return 1 - Math.pow(1 - t, 3.1);
}

function subscribeDesktopQuery(cb: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getDesktopSnapshot(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 1024px)").matches
  );
}

function getDesktopServerSnapshot(): boolean {
  return true;
}

function chunkArray<T>(items: T[], size: number): T[][] {
  const res: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    res.push(items.slice(i, i + size));
  }
  return res;
}

function VocabNotebookRow({
  v,
  index,
  onOpenKanjiTab,
}: {
  v: Vocabulary;
  index: number;
  onOpenKanjiTab: () => void;
}) {
  return (
    <div className="group flex items-start justify-between gap-3 rounded-xl border border-[#dfd2b5]/80 bg-[#fffdf7]/90 px-3.5 py-2.5 shadow-[0_1px_0_rgba(140,101,52,0.08)] transition hover:border-[#b99b63] hover:bg-white">
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-[11px] font-bold text-[#8c6534]">
            {String(index + 1).padStart(2, "0")}.
          </span>
          <span className="text-base font-extrabold text-[#1a0f08]">
            {v.word}
          </span>
          <span className="text-xs font-bold text-[#26563e]">{v.reading}</span>
          <PitchAccentBadge
            reading={v.reading}
            pitchPattern={v.pitchPattern}
            compact
          />
          {v.sinoVi && (
            <span className="rounded bg-[#f6ebd0] px-1.5 py-0.5 text-[10px] font-extrabold text-[#8c6534]">
              {v.sinoVi}
            </span>
          )}
        </div>
        <div className="text-sm font-bold text-[#18211a]">{v.meaningVi}</div>
        {v.exampleJp && (
          <div className="text-xs leading-relaxed text-[#5c5340]">
            {v.exampleJp}
          </div>
        )}
        {v.kanji && v.kanji.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-0.5">
            {v.kanji.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={onOpenKanjiTab}
                title={`Luyện viết ${k.char} (${k.sinoVi})`}
                className="rounded border border-[#d6c297] bg-[#fbf5e3] px-1.5 py-0.5 text-[10px] font-bold text-[#2b5d44] hover:border-[#2b5d44] hover:bg-[#e9f0e7] cursor-pointer"
              >
                {k.char}
              </button>
            ))}
          </div>
        )}
      </div>
      <SpeakButton
        text={v.reading || v.word}
        className="mt-0.5 h-8 w-8 shrink-0 border border-[#e3d6b8] bg-[#faf4e4] text-[#7a6434] hover:bg-[#efe2c2] hover:text-[#1c241e]"
      />
    </div>
  );
}

function GrammarSpreadTheoryPage({
  g,
  orderFallback,
  levelLabel,
}: {
  g: Grammar;
  orderFallback: number;
  levelLabel: string;
}) {
  const tierMeta = getGrammarTierMeta(g.difficulty);
  const stepNumber = String(g.orderIndex ?? orderFallback).padStart(2, "0");
  const { theory, plainFallback } = splitGrammarTheoryAndPractice(g.explanation);

  return (
    <div className="space-y-4">
      {/* Editorial Grammar Stamp + Large Readable Pattern Header */}
      <div className="space-y-2 border-b border-[#dfd0ab] pb-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md bg-[#b33022] px-1.5 text-[11px] font-extrabold text-[#fff9eb] shadow-2xs">
            {stepNumber}
          </span>
          <span
            className={cn(
              "inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-[11px] font-extrabold",
              tierMeta.badgeClassName,
            )}
          >
            {tierMeta.label}
          </span>
          <span className="rounded border border-[#d6c297] bg-[#f8efd9] px-1.5 py-0.5 text-[10px] font-extrabold text-[#7e541c]">
            {g.level || levelLabel}
          </span>
        </div>

        <h3 className="font-jp text-xl font-extrabold leading-snug tracking-tight text-[#1a0f08] sm:text-[22px]">
          {g.pattern}
        </h3>

        <div className="text-sm font-bold text-[#2a543d]">
          <span className="font-semibold text-[#6b4f39]">Ý nghĩa: </span>
          {g.meaningVi}
        </div>

        {g.structure && <GrammarFormulaRibbon structure={g.structure} />}
      </div>

      {/* Left Page Body: Essence + Formation Steps */}
      {plainFallback !== null ? (
        <div className="border-l-[3px] border-[#c7a563] pl-3.5 text-sm leading-relaxed text-[#2b1d14]">
          <div className="mb-1 text-[11px] font-extrabold tracking-wider text-[#7e541c] uppercase">
            Giải thích &amp; Cách dùng
          </div>
          <p>{plainFallback}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {theory.map((section) => (
            <GrammarSectionRenderer key={section.title} section={section} />
          ))}
        </div>
      )}
    </div>
  );
}

function GrammarSpreadPracticePage({
  g,
  showExerciseCta,
  onGoExercise,
}: {
  g: Grammar;
  showExerciseCta: boolean;
  onGoExercise: () => void;
}) {
  const { practice } = splitGrammarTheoryAndPractice(g.explanation);
  const hasExamples = Array.isArray(g.examples) && g.examples.length > 0;

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-4">
        {practice.map((section) => (
          <GrammarSectionRenderer key={section.title} section={section} />
        ))}

        {hasExamples && (
          <GrammarExamplesRuledList examples={g.examples} compact />
        )}

        {practice.length === 0 && !hasExamples && (
          <div className="rounded-xl border border-dashed border-[#cbb78c] bg-[#faf4e4]/70 p-5 text-xs leading-relaxed text-[#6b4f39]">
            Lật sang tờ tiếp theo để học các mẫu ngữ pháp tiếp theo hoặc luyện tập ở chương 03 Bài tập.
          </div>
        )}
      </div>

      {showExerciseCta && (
        <div className="flex justify-end pt-1">
          <Button size="sm" onClick={onGoExercise}>
            Sang phần 03 Bài tập →
          </Button>
        </div>
      )}
    </div>
  );
}

/**
 * Interactive 2-Page Physical Lesson Notebook ("Cuốn vở bài học lật thật"):
 * - Click buttons, keyboard arrows (← / →), or GRAB & DRAG the curled page corners
 *   to scrub the real-time 3D paper turn angle (0°..180°) with dynamic spine lighting,
 *   paper curl lift, cast shadows onto underlying sheets, and subtle paper rustle sound.
 */
export function LessonNotebook({
  lesson,
  lessonKanji,
  allExercises,
  totalVocab,
  totalGrammar,
  totalExercises,
  activeTab,
  vocabMode,
  setVocabMode,
  visitedTabs,
  hasToken,
  isCompleted,
  enrollSrsPending,
  onEnrollSrs,
  selectedAnswers,
  exerciseResults,
  checkAllPending,
  completePending,
  onAnswerExercise,
  onCheckAll,
  onCompleteLesson,
  onSyncTab,
  onOpenScrollMode,
  kanjiStudio,
}: LessonNotebookProps) {
  const isDesktop = useSyncExternalStore(
    subscribeDesktopQuery,
    getDesktopSnapshot,
    getDesktopServerSnapshot,
  );

  const answeredCount = allExercises.filter((ex) =>
    Boolean(selectedAnswers[ex.id]),
  ).length;
  const checkedCount = Object.keys(exerciseResults).length;
  const correctExerciseCount = Object.values(exerciseResults).filter(
    (r) => r.isCorrect,
  ).length;
  const partsDone = isCompleted ? 4 : visitedTabs.size;

  const spreads = useMemo<NotebookSpread[]>(() => {
    const pages: NotebookSpread[] = [];
    const lessonCode = `第${String(lesson.order).padStart(2, "0")}課`;

    // ---------- CHƯƠNG 1: TỪ VỰNG ----------
    if (lesson.locked) {
      pages.push({
        id: "vocab-locked",
        tab: "vocab",
        chapterLabel: "01 · Từ vựng (Xem trước)",
        leftTitle: `${lessonCode} · Tổng quan & Xem trước từ vựng`,
        rightTitle: "Mở khóa trọn bộ bài học",
        renderLeft: ({ goTab }) => (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#d9c393] bg-gradient-to-br from-[#faf1da] to-[#f4e4bd] p-4 shadow-2xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold tracking-widest text-[#b33022] uppercase">
                  Bìa vở bài học · {lesson.course.level}
                </span>
                <HankoSeal kanji={lessonCode} tone="vermilion" size="sm" />
              </div>
              <h2 className="mt-1 text-lg font-extrabold text-[#1a0f08]">
                {lesson.title}
              </h2>
              {lesson.summary && (
                <p className="mt-1 text-xs leading-relaxed text-[#5e4124]">
                  {lesson.summary}
                </p>
              )}
            </div>
            <div className="space-y-2.5">
              <div className="text-xs font-extrabold text-[#6b4f39]">
                Xem trước 2 / {totalVocab} từ vựng đầu bài:
              </div>
              {lesson.vocabulary.map((v, i) => (
                <VocabNotebookRow
                  key={v.id}
                  v={v}
                  index={i}
                  onOpenKanjiTab={() => goTab("kanji")}
                />
              ))}
            </div>
          </div>
        ),
        renderRight: () => (
          <div className="flex h-full flex-col justify-between gap-4">
            <ProPaywallCard
              title={`Bài ${String(lesson.order).padStart(2, "0")} thuộc gói Haru Pro`}
              description={`Tài khoản miễn phí chỉ truy cập đầy đủ 3 bài N5 đầu tiên (Bài 01–03). Bạn đang xem trước 2/${totalVocab} từ — nâng cấp Haru Pro để mở trọn ${totalVocab} từ vựng, ${totalGrammar} mẫu ngữ pháp và ${totalExercises} bài tập của bài này.`}
            />
            {lesson.content?.objectives &&
              lesson.content.objectives.length > 0 && (
                <div className="rounded-2xl border border-[#dfd2b5] bg-[#fffdf7]/90 p-4">
                  <div className="text-[11px] font-extrabold tracking-wider text-[#8c6534] uppercase">
                    Mục tiêu bài học
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs font-semibold text-[#2b1d14]">
                    {lesson.content.objectives.map((o, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-0.5 text-[#2a543d]">●</span>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        ),
      });
    } else if (vocabMode !== "table") {
      pages.push({
        id: `vocab-${vocabMode}`,
        tab: "vocab",
        chapterLabel:
          vocabMode === "flashcard"
            ? "01 · Thẻ lật Flashcard"
            : "01 · Trò chơi ghi nhớ",
        leftTitle: `${lessonCode} · Chế độ luyện tập từ vựng`,
        rightTitle:
          vocabMode === "flashcard"
            ? "Luyện Flashcard 3D"
            : "Minigame phản xạ từ mới",
        renderLeft: () => (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#cbb78c] bg-[#f6ebd0]/75 p-3">
              <div className="inline-flex rounded-xl border border-[#dfd2b5] bg-[#f1efe8] p-1">
                {(
                  [
                    { id: "table", label: "Sổ ghi", icon: BookOpen },
                    { id: "flashcard", label: "Flashcard", icon: Layers },
                    { id: "games", label: "Trò chơi", icon: Gamepad2 },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setVocabMode(m.id)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition cursor-pointer",
                      vocabMode === m.id
                        ? "bg-white text-[#1c241e] shadow-xs"
                        : "text-[#666e67] hover:text-[#1c241e]",
                    )}
                  >
                    <m.icon className="h-3.5 w-3.5" />
                    {m.label}
                  </button>
                ))}
              </div>
              {hasToken && (
                <Button
                  size="sm"
                  variant="outline"
                  disabled={enrollSrsPending}
                  onClick={onEnrollSrs}
                  className="border-[#cfe0cb] text-xs font-bold text-[#2b5d44] hover:bg-[#e9f0e7]"
                >
                  <BrainCircuit className="h-3.5 w-3.5" />
                  {enrollSrsPending ? "Đang nạp SRS..." : "Nạp toàn bộ vào SRS"}
                </Button>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-extrabold tracking-wide text-[#8c6534] uppercase">
                Mục từ nhanh ({lesson.vocabulary.length} từ)
              </div>
              <div className="grid max-h-[380px] gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
                {lesson.vocabulary.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#dfd2b5] bg-white/90 px-2.5 py-1.5 text-xs"
                  >
                    <div className="min-w-0 truncate">
                      <span className="font-extrabold text-[#1a0f08]">
                        {v.word}
                      </span>{" "}
                      <span className="text-[#6b4f39]">· {v.meaningVi}</span>
                    </div>
                    <SpeakButton
                      text={v.reading || v.word}
                      className="h-6 w-6 shrink-0"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ),
        renderRight: ({ isSnapshot }) =>
          isSnapshot ? (
            <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-[#cbb78c] bg-[#faf4e4]/70 text-xs font-bold text-[#8c6534]">
              {vocabMode === "flashcard"
                ? "Thẻ ghi nhớ Flashcard 3D..."
                : "Trò chơi ôn từ vựng..."}
            </div>
          ) : vocabMode === "flashcard" ? (
            <VocabFlashcards items={lesson.vocabulary} />
          ) : (
            <VocabGames items={lesson.vocabulary} />
          ),
      });
    } else {
      const vocab = lesson.vocabulary;
      const firstLeft = vocab.slice(0, 4);
      const firstRight = vocab.slice(4, 10);
      const restPairs = chunkArray(vocab.slice(10), 12);
      const totalVocabSpreads = 1 + restPairs.length;

      pages.push({
        id: "vocab-0",
        tab: "vocab",
        chapterLabel: `01 · Từ vựng (Tờ 1/${totalVocabSpreads})`,
        leftTitle: `${lessonCode} · Mục tiêu & Mở đầu từ vựng`,
        rightTitle: `Từ vựng (${firstRight.length > 0 ? "tiếp theo" : "bài học"})`,
        renderLeft: ({ goTab }) => (
          <div className="space-y-3.5">
            <div className="rounded-2xl border border-[#cbb78c] bg-gradient-to-br from-[#faf1da] to-[#f4e5c0] p-3.5 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-xl border border-[#dfd2b5] bg-[#f1efe8] p-0.5">
                  {(
                    [
                      { id: "table", label: "Sổ ghi", icon: BookOpen },
                      { id: "flashcard", label: "Flashcard", icon: Layers },
                      { id: "games", label: "Trò chơi", icon: Gamepad2 },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setVocabMode(m.id)}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                        vocabMode === m.id
                          ? "bg-white text-[#1c241e] shadow-xs"
                          : "text-[#666e67] hover:text-[#1c241e]",
                      )}
                    >
                      <m.icon className="h-3 w-3" />
                      {m.label}
                    </button>
                  ))}
                </div>
                {hasToken && (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={enrollSrsPending}
                    onClick={onEnrollSrs}
                    className="h-7 border-[#cfe0cb] px-2.5 text-[11px] font-bold text-[#2b5d44] hover:bg-[#e9f0e7]"
                  >
                    <BrainCircuit className="h-3 w-3" />
                    {enrollSrsPending ? "Đang nạp..." : "Nạp vào SRS"}
                  </Button>
                )}
              </div>

              {lesson.content?.objectives &&
                lesson.content.objectives.length > 0 && (
                  <div className="mt-2.5 border-t border-[#d8c498]/70 pt-2">
                    <div className="text-[10px] font-extrabold tracking-widest text-[#b33022] uppercase">
                      Sau bài học này, bạn có thể
                    </div>
                    <ul className="mt-1 space-y-1 text-xs font-semibold text-[#2b1d14]">
                      {lesson.content.objectives.slice(0, 3).map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-[#2a543d]">✓</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>

            <div className="space-y-2">
              {firstLeft.map((v, i) => (
                <VocabNotebookRow
                  key={v.id}
                  v={v}
                  index={i}
                  onOpenKanjiTab={() => goTab("kanji")}
                />
              ))}
            </div>
          </div>
        ),
        renderRight: ({ goTab }) => (
          <div className="flex h-full flex-col justify-between gap-3">
            <div className="space-y-2">
              {firstRight.length > 0 ? (
                firstRight.map((v, i) => (
                  <VocabNotebookRow
                    key={v.id}
                    v={v}
                    index={4 + i}
                    onOpenKanjiTab={() => goTab("kanji")}
                  />
                ))
              ) : (
                <p className="py-8 text-center text-xs text-[#6b4f39]">
                  Đã hết danh sách từ vựng trong bài.
                </p>
              )}
            </div>
            {restPairs.length === 0 && (
              <div className="flex justify-end pt-1">
                <Button size="sm" onClick={() => goTab("grammar")}>
                  Sang phần 02 Ngữ pháp →
                </Button>
              </div>
            )}
          </div>
        ),
      });

      restPairs.forEach((pair, pIdx) => {
        const baseWordOffset = 10 + pIdx * 12;
        const leftBatch = pair.slice(0, 6);
        const rightBatch = pair.slice(6, 12);
        const isLastVocabSpread = pIdx === restPairs.length - 1;

        pages.push({
          id: `vocab-${pIdx + 1}`,
          tab: "vocab",
          chapterLabel: `01 · Từ vựng (Tờ ${pIdx + 2}/${totalVocabSpreads})`,
          leftTitle: `Từ vựng #${baseWordOffset + 1}–${baseWordOffset + leftBatch.length}`,
          rightTitle:
            rightBatch.length > 0
              ? `Từ vựng #${baseWordOffset + 7}–${baseWordOffset + leftBatch.length + rightBatch.length}`
              : "Ghi chú ôn tập",
          renderLeft: ({ goTab }) => (
            <div className="space-y-2">
              {leftBatch.map((v, i) => (
                <VocabNotebookRow
                  key={v.id}
                  v={v}
                  index={baseWordOffset + i}
                  onOpenKanjiTab={() => goTab("kanji")}
                />
              ))}
            </div>
          ),
          renderRight: ({ goTab }) => (
            <div className="flex h-full flex-col justify-between gap-3">
              {rightBatch.length > 0 ? (
                <div className="space-y-2">
                  {rightBatch.map((v, i) => (
                    <VocabNotebookRow
                      key={v.id}
                      v={v}
                      index={baseWordOffset + 6 + i}
                      onOpenKanjiTab={() => goTab("kanji")}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#cbb78c] bg-[#faf4e4]/75 p-6 text-center">
                  <Sparkles className="h-6 w-6 text-[#b33022]" />
                  <div className="mt-2 text-sm font-extrabold text-[#1a0f08]">
                    Hoàn thành đọc {totalVocab} từ vựng Bài{" "}
                    {String(lesson.order).padStart(2, "0")}!
                  </div>
                  <p className="mt-1 text-xs text-[#6b4f39]">
                    Lật sang chương 02 để xem ngữ pháp và hội thoại thực tế.
                  </p>
                </div>
              )}

              {isLastVocabSpread && (
                <div className="flex justify-end pt-1">
                  <Button size="sm" onClick={() => goTab("grammar")}>
                    Tiếp tục: 02 Ngữ pháp →
                  </Button>
                </div>
              )}
            </div>
          ),
        });
      });
    }

    // ---------- CHƯƠNG 2: NGỮ PHÁP & HỘI THOẠI ----------
    if (lesson.locked) {
      pages.push({
        id: "grammar-locked",
        tab: "grammar",
        chapterLabel: "02 · Ngữ pháp (Pro)",
        leftTitle: "Ngữ pháp chi tiết 4 tầng",
        rightTitle: "Mở khóa Haru Pro",
        renderLeft: () => (
          <div className="space-y-4 rounded-2xl border border-[#e2dac8] bg-[#f4efe2]/80 p-5">
            <span className="inline-block rounded-md bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#9b7022]">
              HARU PRO
            </span>
            <h3 className="text-xl font-bold text-[#1c241e]">
              Bạn đã sẵn sàng học sâu hơn?
            </h3>
            <p className="text-sm text-[#586059]">
              Mở khóa toàn bộ {totalGrammar} mẫu ngữ pháp giải thích chi tiết và{" "}
              {totalExercises} bài tập của bài này cùng Haru Pro.
            </p>
            <ul className="space-y-2 text-sm text-[#39423a]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#2b5d44]" />
                {totalGrammar} mẫu ngữ pháp kèm cấu trúc &amp; lưu ý dễ nhầm
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#2b5d44]" />
                {totalExercises} bài tập tự luyện + 10 câu kiểm tra cuối bài
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#2b5d44]" />
                Toàn bộ {totalVocab} từ vựng, flashcard và trò chơi
              </li>
            </ul>
            <Link href="/pricing" className="block pt-1">
              <Button size="lg" className="w-full">
                Nâng cấp Haru Pro →
              </Button>
            </Link>
          </div>
        ),
        renderRight: () => (
          <ProPaywallCard
            title={`Ngữ pháp & Hội thoại Bài ${String(lesson.order).padStart(2, "0")}`}
            description="Bao gồm phân tích 4 tầng dễ hiểu, ví dụ kèm giọng đọc bản xứ và hội thoại Kaiwa thực tế."
          />
        ),
      });
    } else {
      const grammars = lesson.grammar;
      const hasDialogue =
        Array.isArray(lesson.content?.dialogue) &&
        lesson.content.dialogue.length > 0;

      if (grammars.length === 0) {
        pages.push({
          id: "grammar-empty",
          tab: "grammar",
          chapterLabel: "02 · Ngữ pháp",
          leftTitle: "Ngữ pháp bài học",
          rightTitle: "Hội thoại mẫu",
          renderLeft: () => (
            <p className="py-10 text-center text-sm text-[#6b4f39]">
              Bài học này chưa có mẫu ngữ pháp bổ sung.
            </p>
          ),
          renderRight: ({ isSnapshot }) =>
            hasDialogue && lesson.content.dialogue && !isSnapshot ? (
              <LessonAudioStudio
                dialogue={lesson.content.dialogue}
                dialogues={lesson.content.dialogues}
                passage={lesson.content.passage}
                mode="both"
              />
            ) : (
              <div />
            ),
        });
      } else {
        const totalGrammarSpreads = grammars.length + (hasDialogue ? 1 : 0);

        grammars.forEach((gItem, idx) => {
          const stepStr = String(gItem.orderIndex ?? idx + 1).padStart(2, "0");
          const isLastGrammarNoDialogue =
            idx === grammars.length - 1 && !hasDialogue;

          pages.push({
            id: `grammar-${idx}`,
            tab: "grammar",
            chapterLabel: `02 · Ngữ pháp (Tờ ${idx + 1}/${totalGrammarSpreads})`,
            leftTitle: `Mẫu ${stepStr} · Lý thuyết & Cấu trúc`,
            rightTitle: `Mẫu ${stepStr} · Phân tích & Ví dụ`,
            renderLeft: () => (
              <GrammarSpreadTheoryPage
                g={gItem}
                orderFallback={idx + 1}
                levelLabel={lesson.course.level}
              />
            ),
            renderRight: ({ goTab }) => (
              <GrammarSpreadPracticePage
                g={gItem}
                showExerciseCta={isLastGrammarNoDialogue}
                onGoExercise={() => goTab("exercise")}
              />
            ),
          });
        });

        if (hasDialogue && lesson.content.dialogue) {
          pages.push({
            id: "grammar-dialogue",
            tab: "grammar",
            chapterLabel: `02 · Hội thoại Kaiwa (Tờ ${totalGrammarSpreads}/${totalGrammarSpreads})`,
            leftTitle: "Hội thoại mẫu theo bài (会話)",
            rightTitle: "Góc văn hóa & Bước tiếp theo",
            renderLeft: ({ isSnapshot }) =>
              isSnapshot ? (
                <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-[#cbb78c] bg-[#faf4e4]/70 text-xs font-bold text-[#8c6534]">
                  Trình phát Hội thoại Kaiwa...
                </div>
              ) : (
                <LessonAudioStudio
                  dialogue={lesson.content.dialogue!}
                  dialogues={lesson.content.dialogues}
                  passage={lesson.content.passage}
                  mode="both"
                />
              ),
            renderRight: ({ goTab }) => (
              <div className="flex h-full flex-col justify-between gap-4">
                {lesson.content?.cultureTip ? (
                  <div className="rounded-2xl border border-[#cbb78c] bg-[#f7ecd0]/80 p-5 text-sm leading-relaxed text-[#4f3d26]">
                    <div className="mb-2 text-xs font-extrabold tracking-widest text-[#b33022] uppercase">
                      Góc văn hóa Nhật Bản
                    </div>
                    {lesson.content.cultureTip}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[#d6e2d3] bg-[#edf5ec]/80 p-5 text-sm text-[#2b5d44]">
                    Hãy bấm nghe từng câu hội thoại bên trang trái và nhẩm đọc theo
                    tốc độ tự nhiên để ghi nhớ phản xạ mẫu câu nhé.
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#dfd2b5] bg-white/90 p-4">
                  <div className="text-xs font-bold text-[#5e4124]">
                    Đã nắm ngữ pháp? Chuyển sang làm {totalExercises} bài tập!
                  </div>
                  <Button size="sm" onClick={() => goTab("exercise")}>
                    Làm 03 Bài tập →
                  </Button>
                </div>
              </div>
            ),
          });
        }
      }
    }

    // ---------- CHƯƠNG 3: BÀI TẬP & KIỂM TRA ----------
    if (lesson.locked) {
      pages.push({
        id: "exercise-locked",
        tab: "exercise",
        chapterLabel: "03 · Bài tập (Pro)",
        leftTitle: `${totalExercises} bài tập tự luyện`,
        rightTitle: "Nâng cấp Haru Pro",
        renderLeft: () => (
          <div className="space-y-3 rounded-2xl border border-[#cbb78c] bg-[#fffdf7]/90 p-5">
            <div className="inline-flex items-center gap-1 rounded-md bg-[#f5efe0] px-2.5 py-0.5 text-[10px] font-bold text-[#9b7022]">
              <Lock className="h-3 w-3" /> NỘI DUNG PRO
            </div>
            <h3 className="text-base font-bold text-[#1c241e]">
              {totalExercises} bài tập ngữ pháp &amp; bài kiểm tra cuối bài
            </h3>
            <p className="text-xs text-[#666e67]">
              Nâng cấp Haru Pro để luyện toàn bộ bài tập chi tiết và xem giải thích
              từng câu.
            </p>
            <Link href="/pricing" className="inline-block pt-1">
              <Button>Nâng cấp Haru Pro →</Button>
            </Link>
          </div>
        ),
        renderRight: () => (
          <ProPaywallCard
            title={`Bài tập & Kiểm tra Bài ${String(lesson.order).padStart(2, "0")}`}
            description="Bao gồm bài tập chọn đáp án cho từng mẫu ngữ pháp kèm giải thích chi tiết bằng tiếng Việt."
          />
        ),
      });
    } else {
      const renderExCard = (ex: GrammarExercise, globalIdx: number) => {
        const res = exerciseResults[ex.id];
        return (
          <div
            key={ex.id}
            className="space-y-2.5 rounded-2xl border border-[#dfd2b5] bg-white/95 p-3.5 shadow-2xs"
          >
            <div className="text-[10px] font-bold tracking-wider text-[#7a827b] uppercase">
              CÂU {String(globalIdx + 1).padStart(2, "0")} · CHỌN ĐÁP ÁN
            </div>
            <div className="text-sm font-bold text-[#1c241e]">{ex.prompt}</div>
            {ex.hint && (
              <div className="text-xs text-[#7a827b]">Gợi ý: {ex.hint}</div>
            )}
            <div className="grid gap-2 sm:grid-cols-2">
              {(Array.isArray(ex.options) ? ex.options : []).map((opt, optIdx) => {
                const chosen = selectedAnswers[ex.id] === opt;
                const isCorrectOpt = res && opt === res.correctAnswer;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onAnswerExercise(ex.id, opt)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer",
                      isCorrectOpt
                        ? "border-[#2b5d44] bg-[#e9f0e7] text-[#2b5d44]"
                        : chosen && res && !res.isCorrect
                          ? "border-red-400 bg-red-50 text-red-700"
                          : chosen
                            ? "border-[#2b5d44] bg-[#e9f0e7]/60 text-[#1c241e]"
                            : "border-[#e6e4db] bg-[#fdf9ee]/70 hover:bg-white",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold",
                        chosen
                          ? "bg-[#2b5d44] text-white"
                          : "bg-[#efe5c9] text-[#6b4f39]",
                      )}
                    >
                      {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                    </span>
                    <span className="min-w-0">{opt}</span>
                  </button>
                );
              })}
            </div>
            {res && (
              <div
                className={cn(
                  "rounded-xl p-2.5 text-xs",
                  res.isCorrect
                    ? "bg-[#e9f0e7] text-[#2b5d44]"
                    : "bg-red-50 text-red-800",
                )}
              >
                <div className="flex items-center gap-1.5 font-bold">
                  {res.isCorrect ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Chính xác!
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3.5 w-3.5" /> Đáp án đúng:{" "}
                      {res.correctAnswer}
                    </>
                  )}
                </div>
                <p className="mt-1">{res.explanation}</p>
              </div>
            )}
          </div>
        );
      };

      const exChunks = chunkArray(allExercises, 6);
      const totalExSpreads = Math.max(1, exChunks.length);

      (exChunks.length > 0 ? exChunks : [[]]).forEach((batch, bIdx) => {
        const leftEx = batch.slice(0, 3);
        const rightEx = batch.slice(3, 6);
        const baseOffset = bIdx * 6;
        const isLastEx = bIdx === totalExSpreads - 1;

        pages.push({
          id: `exercise-${bIdx}`,
          tab: "exercise",
          chapterLabel: `03 · Bài tập (Tờ ${bIdx + 1}/${totalExSpreads})`,
          leftTitle:
            leftEx.length > 0
              ? `Câu ${baseOffset + 1}–${baseOffset + leftEx.length}`
              : "Thực hành tổng hợp",
          rightTitle: isLastEx
            ? "Tổng kết & Kiểm tra cuối bài"
            : `Câu ${baseOffset + 4}–${baseOffset + batch.length}`,
          renderLeft: () => (
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-[#d6e2d3] bg-[#edf5ec]/80 px-3 py-2 text-xs font-bold text-[#2b5d44]">
                <span>Điểm luyện tập bài học</span>
                <span>
                  Đúng {correctExerciseCount} / {checkedCount} đã chấm (
                  {allExercises.length} câu)
                </span>
              </div>
              {leftEx.length > 0 ? (
                leftEx.map((ex, i) => renderExCard(ex, baseOffset + i))
              ) : (
                <p className="py-6 text-center text-xs text-[#6b4f39]">
                  Bài học này dùng bài kiểm tra cuối bài bên trang phải.
                </p>
              )}
            </div>
          ),
          renderRight: () => (
            <div className="flex h-full flex-col justify-between gap-3">
              {rightEx.length > 0 && (
                <div className="space-y-3">
                  {rightEx.map((ex, i) => renderExCard(ex, baseOffset + 3 + i))}
                </div>
              )}

              {isLastEx && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {hasToken && !isCompleted && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={onCompleteLesson}
                        disabled={completePending}
                      >
                        Đánh dấu hoàn thành bài
                      </Button>
                    )}
                    {answeredCount > 0 && (
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={checkAllPending}
                        onClick={onCheckAll}
                      >
                        Chấm lại tất cả ({answeredCount} câu)
                      </Button>
                    )}
                  </div>

                  {lesson.lessonTest && (
                    <div className="rounded-2xl border-2 border-[#b99b63] bg-gradient-to-br from-[#fdf9ee] to-[#f4e8cd] p-4 shadow-2xs">
                      <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#b33022]">
                        <FileCheck2 className="h-4 w-4" />
                        BÀI KIỂM TRA CUỐI BÀI
                      </div>
                      <div className="mt-1 text-base font-extrabold text-[#1a0f08]">
                        {lesson.lessonTest.title}
                      </div>
                      <p className="mt-1 text-xs text-[#6b4f39]">
                        Gồm {lesson.lessonTest._count.questions} câu hỏi tổng hợp
                        từ vựng &amp; ngữ pháp của Bài{" "}
                        {String(lesson.order).padStart(2, "0")}.
                      </p>
                      <div className="mt-3">
                        <Link href={`/quiz/${lesson.lessonTest.id}`}>
                          <Button size="sm" variant="vermilion">
                            Làm bài kiểm tra ngay →
                          </Button>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ),
        });
      });
    }

    // ---------- CHƯƠNG 4: CHỮ HÁN / VIẾT KANJI ----------
    pages.push({
      id: "kanji-0",
      tab: "kanji",
      chapterLabel:
        lesson.order <= 10
          ? "04 · Lộ trình Chữ Hán"
          : `04 · Viết Kanji (${lessonKanji.length} chữ)`,
      leftTitle:
        lesson.order <= 10
          ? "Giai đoạn nhập môn · Bài 01–10"
          : `Bảng Kanji Bài ${String(lesson.order).padStart(2, "0")}`,
      rightTitle:
        lesson.order <= 10
          ? "Mở khóa dần từ Bài 11"
          : "Bảng tập viết KanjiVG & 3D",
      renderLeft: () =>
        lesson.order <= 10 ? (
          <div className="space-y-4 rounded-2xl border-2 border-[#ebd8ae] bg-gradient-to-br from-[#fffdf7] to-[#fdf3dc] p-5 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning" className="rounded-lg">
                Giai đoạn nhập môn · Bài 01–10
              </Badge>
              <span className="text-xs font-semibold text-[#7b5d24]">
                Thuần Hiragana &amp; Katakana
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-[#1a231c]">
              10 bài đầu tập trung đọc thông thạo Hiragana &amp; Katakana
            </h3>
            <p className="text-sm leading-relaxed text-[#4b564d]">
              Để bạn đọc trôi chảy mặt chữ và ghép câu nhanh mà không bị choáng
              ngợp ngay tuần đầu, toàn bộ từ vựng, hội thoại và bài kiểm tra của
              Bài 01–10 đều viết thuần Hiragana &amp; Katakana.
            </p>
          </div>
        ) : lesson.locked ? (
          <ProPaywallCard
            title={`Luyện viết Kanji Bài ${String(lesson.order).padStart(2, "0")} thuộc gói Haru Pro`}
            description={`Nâng cấp Haru Pro để mở khóa bảng tập viết từng nét chuẩn KanjiVG và mô hình Kanji 3D cho Bài ${String(lesson.order).padStart(2, "0")}.`}
          />
        ) : (
          <div className="space-y-3">
            <div className="text-xs font-extrabold tracking-wider text-[#8c6534] uppercase">
              {lessonKanji.length} chữ Hán trong Bài{" "}
              {String(lesson.order).padStart(2, "0")}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {lessonKanji.map((k) => (
                <div
                  key={k.id}
                  className="rounded-xl border border-[#cbb78c] bg-[#fffdf7]/95 p-3 text-center shadow-2xs"
                >
                  <div className="text-3xl font-black text-[#1a0f08]">
                    {k.char}
                  </div>
                  <div className="mt-1 text-xs font-extrabold text-[#b33022]">
                    {k.sinoVi}
                  </div>
                  <div className="text-[11px] font-semibold text-[#5e4124]">
                    {k.meaningVi}
                  </div>
                </div>
              ))}
            </div>
            <Link
              href={`/kanji?mode=lesson&lessonId=${lesson.id}`}
              className="inline-block text-xs font-bold text-[#2b5d44] hover:underline"
            >
              Mở ở Phòng Luyện Viết Kanji &amp; Bộ thủ →
            </Link>
          </div>
        ),
      renderRight: ({ isSnapshot, goSpread }) =>
        lesson.order <= 10 ? (
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#d6c297] bg-[#faf4e4]/80 p-5">
            <div className="space-y-3">
              <div className="text-xs font-extrabold tracking-widest text-[#2a543d] uppercase">
                Từ Bài 11 trở đi
              </div>
              <p className="text-sm leading-relaxed text-[#2b1d14]">
                Haru sẽ mở khóa dần chữ Hán đơn giản (1–4 nét như{" "}
                <strong>一 二 三 人 日 月 山 川</strong>...) kèm trình tự vẽ nét
                KanjiVG chuẩn và mô hình khối 3D giúp bạn nhớ sâu mặt chữ.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-4">
              <Button
                type="button"
                size="sm"
                onClick={() => goSpread(0, "prev")}
                className="bg-[#26563e] text-white hover:bg-[#1e4632]"
              >
                Quay lại luyện Từ vựng thuần Kana →
              </Button>
              <Link href="/kanji?mode=lesson">
                <Button size="sm" variant="outline">
                  Xem lộ trình Kanji
                </Button>
              </Link>
            </div>
          </div>
        ) : lesson.locked ? (
          <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-[#cbb78c] bg-[#faf4e4]/70 p-6 text-center text-xs font-bold text-[#8c6534]">
            Mở khóa gói Haru Pro để luyện viết từng nét Kanji bằng chuột hoặc cảm
            ứng.
          </div>
        ) : isSnapshot ? (
          <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-[#cbb78c] bg-[#faf4e4]/70 text-xs font-bold text-[#8c6534]">
            Bảng tập viết KanjiVG 3D...
          </div>
        ) : (
          kanjiStudio
        ),
    });

    return pages;
  }, [
    allExercises,
    answeredCount,
    checkAllPending,
    checkedCount,
    completePending,
    correctExerciseCount,
    enrollSrsPending,
    exerciseResults,
    hasToken,
    isCompleted,
    kanjiStudio,
    lesson,
    lessonKanji,
    onAnswerExercise,
    onCheckAll,
    onCompleteLesson,
    onEnrollSrs,
    selectedAnswers,
    setVocabMode,
    totalExercises,
    totalGrammar,
    totalVocab,
    vocabMode,
  ]);

  const [spreadIdx, setSpreadIdx] = useState(() => {
    const idx = spreads.findIndex((s) => s.tab === activeTab);
    return idx >= 0 ? idx : 0;
  });
  const [mobileHalf, setMobileHalf] = useState<"left" | "right">("left");
  const [mobileAnimDir, setMobileAnimDir] = useState<"next" | "prev" | null>(
    null,
  );
  const [paperSoundOn, setPaperSoundOn] = useState(true);
  const [flipSession, setFlipSession] = useState<FlipSession | null>(null);
  const [hoverCorner, setHoverCorner] = useState<"left" | "right" | null>(null);

  // Refs touched only inside effects / event handlers (never read during render!)
  const spreadAreaRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<HTMLDivElement>(null);
  const frontShadeRef = useRef<HTMLDivElement>(null);
  const backShadeRef = useRef<HTMLDivElement>(null);
  const underLeftShadowRef = useRef<HTMLDivElement>(null);
  const underRightShadowRef = useRef<HTMLDivElement>(null);
  const liveProgressRef = useRef(0);
  const dragStateRef = useRef<{
    dir: "next" | "prev";
    startX: number;
    pageWidth: number;
    pointerId: number;
    moved: boolean;
    playedSound: boolean;
    targetIdx: number;
  } | null>(null);
  const touchSwipeRef = useRef<{ x: number; y: number } | null>(null);

  const safeIdx = Math.min(spreadIdx, Math.max(0, spreads.length - 1));
  const currentSpread = spreads[safeIdx];

  const applyPhysicsToDom = useCallback(
    (progress: number, dir: "next" | "prev") => {
      const p = Math.max(0, Math.min(1, progress));
      liveProgressRef.current = p;

      const angle = dir === "next" ? -p * 180 : p * 180;
      const arch = Math.sin(p * Math.PI);
      const liftScale = 1 - arch * 0.055;

      if (leafRef.current) {
        leafRef.current.style.transform = `rotateY(${angle.toFixed(2)}deg) scale(${liftScale.toFixed(4)})`;
      }
      if (frontShadeRef.current) {
        frontShadeRef.current.style.opacity = String(
          Number((arch * 0.42).toFixed(3)),
        );
      }
      if (backShadeRef.current) {
        backShadeRef.current.style.opacity = String(
          Number((arch * 0.36).toFixed(3)),
        );
      }

      if (dir === "next") {
        if (underRightShadowRef.current) {
          underRightShadowRef.current.style.opacity = String(
            Number(((1 - p) * 0.65).toFixed(3)),
          );
        }
        if (underLeftShadowRef.current) {
          underLeftShadowRef.current.style.opacity = String(
            Number((p > 0.5 ? (1 - p) * 0.7 : 0).toFixed(3)),
          );
        }
      } else {
        if (underLeftShadowRef.current) {
          underLeftShadowRef.current.style.opacity = String(
            Number(((1 - p) * 0.65).toFixed(3)),
          );
        }
        if (underRightShadowRef.current) {
          underRightShadowRef.current.style.opacity = String(
            Number((p > 0.5 ? (1 - p) * 0.7 : 0).toFixed(3)),
          );
        }
      }
    },
    [],
  );

  // Clean 60-120fps requestAnimationFrame curve driver during automated / release flip
  useEffect(() => {
    if (!flipSession || flipSession.phase !== "animate") return;

    const { fromIdx, toIdx, dir, startProgress, targetProgress, durationMs } =
      flipSession;
    const startTs = performance.now();
    let rafId = 0;

    applyPhysicsToDom(startProgress, dir);

    const step = (now: number) => {
      const elapsed = now - startTs;
      const rawT = Math.min(1, elapsed / Math.max(120, durationMs));
      const eased = easePaperArc(rawT);
      const currentProgress =
        startProgress + (targetProgress - startProgress) * eased;

      applyPhysicsToDom(currentProgress, dir);

      if (rawT < 1) {
        rafId = requestAnimationFrame(step);
        return;
      }

      if (targetProgress === 1) {
        setSpreadIdx(toIdx);
        const destTab = spreads[toIdx]?.tab;
        if (destTab) onSyncTab(destTab);
      } else {
        setSpreadIdx(fromIdx);
      }
      setFlipSession(null);
      liveProgressRef.current = 0;
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [applyPhysicsToDom, flipSession, onSyncTab, spreads]);

  useEffect(() => {
    if (!mobileAnimDir) return;
    const t = setTimeout(() => setMobileAnimDir(null), 320);
    return () => clearTimeout(t);
  }, [mobileAnimDir]);

  const startAutomatedFlip = useCallback(
    (targetIdx: number, explicitDir?: "next" | "prev") => {
      const baseIdx = flipSession ? flipSession.toIdx : safeIdx;
      const clamped = Math.max(0, Math.min(spreads.length - 1, targetIdx));
      if (clamped === baseIdx && !flipSession) return;

      const targetTab = spreads[clamped]?.tab;
      if (targetTab) onSyncTab(targetTab);

      const dir: "next" | "prev" =
        explicitDir ?? (clamped >= baseIdx ? "next" : "prev");

      if (paperSoundOn) playPaperTurnSound(dir);

      if (!isDesktop) {
        setSpreadIdx(clamped);
        setMobileHalf(dir === "prev" ? "right" : "left");
        setMobileAnimDir(dir);
        return;
      }

      setHoverCorner(null);
      setFlipSession((prev) => ({
        fromIdx: prev ? prev.toIdx : safeIdx,
        toIdx: clamped,
        dir,
        phase: "animate",
        startProgress: 0.02,
        targetProgress: 1,
        durationMs: CLICK_FLIP_MS,
        seq: (prev?.seq ?? 0) + 1,
      }));
      setMobileHalf(dir === "prev" ? "right" : "left");
      setMobileAnimDir(dir);
    },
    [flipSession, isDesktop, onSyncTab, paperSoundOn, safeIdx, spreads],
  );

  const goTab = useCallback(
    (tab: LessonTabKey) => {
      onSyncTab(tab);
      const firstOfTab = spreads.findIndex((s) => s.tab === tab);
      if (firstOfTab >= 0) {
        startAutomatedFlip(firstOfTab);
      }
    },
    [onSyncTab, spreads, startAutomatedFlip],
  );

  const goSpreadById = useCallback(
    (id: string, dir?: "next" | "prev") => {
      const foundIdx = spreads.findIndex((s) => s.id === id);
      if (foundIdx >= 0) {
        startAutomatedFlip(foundIdx, dir);
      }
    },
    [spreads, startAutomatedFlip],
  );

  const handleDesktopPrev = useCallback(() => {
    const activeBase = flipSession ? flipSession.toIdx : safeIdx;
    if (activeBase > 0) startAutomatedFlip(activeBase - 1, "prev");
  }, [flipSession, safeIdx, startAutomatedFlip]);

  const handleDesktopNext = useCallback(() => {
    const activeBase = flipSession ? flipSession.toIdx : safeIdx;
    if (activeBase < spreads.length - 1) {
      startAutomatedFlip(activeBase + 1, "next");
    }
  }, [flipSession, safeIdx, spreads.length, startAutomatedFlip]);

  const handleMobilePrev = useCallback(() => {
    if (mobileHalf === "right") {
      if (paperSoundOn) playPaperTurnSound("prev");
      setMobileHalf("left");
      setMobileAnimDir("prev");
      return;
    }
    if (safeIdx > 0) startAutomatedFlip(safeIdx - 1, "prev");
  }, [mobileHalf, paperSoundOn, safeIdx, startAutomatedFlip]);

  const handleMobileNext = useCallback(() => {
    if (mobileHalf === "left") {
      if (paperSoundOn) playPaperTurnSound("next");
      setMobileHalf("right");
      setMobileAnimDir("next");
      return;
    }
    if (safeIdx < spreads.length - 1) startAutomatedFlip(safeIdx + 1, "next");
  }, [mobileHalf, paperSoundOn, safeIdx, spreads.length, startAutomatedFlip]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        if (isDesktop) handleDesktopNext();
        else handleMobileNext();
      } else if (e.key === "ArrowLeft") {
        if (isDesktop) handleDesktopPrev();
        else handleMobilePrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    handleDesktopNext,
    handleDesktopPrev,
    handleMobileNext,
    handleMobilePrev,
    isDesktop,
  ]);

  // Interactive Corner Peel & Horizontal Page-Drag scrubbing (1:1 paper curl under finger/cursor)
  const beginCornerDrag = (
    e: React.PointerEvent<HTMLElement>,
    dir: "next" | "prev",
  ) => {
    if (!isDesktop || flipSession?.phase === "animate") return;
    const targetIdx = dir === "next" ? safeIdx + 1 : safeIdx - 1;
    if (targetIdx < 0 || targetIdx >= spreads.length) return;

    e.preventDefault();
    e.stopPropagation();

    const spreadW = spreadAreaRef.current?.getBoundingClientRect().width ?? 900;
    const halfW = Math.max(240, spreadW / 2);

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if synthetic event
    }

    dragStateRef.current = {
      dir,
      startX: e.clientX,
      pageWidth: halfW,
      pointerId: e.pointerId,
      moved: false,
      playedSound: false,
      targetIdx,
    };

    setHoverCorner(null);
    setFlipSession((prev) => ({
      fromIdx: safeIdx,
      toIdx: targetIdx,
      dir,
      phase: "drag",
      startProgress: 0.04,
      targetProgress: 1,
      durationMs: CLICK_FLIP_MS,
      seq: (prev?.seq ?? 0) + 1,
    }));
    requestAnimationFrame(() => applyPhysicsToDom(0.04, dir));
  };

  const moveCornerDrag = (e: React.PointerEvent<HTMLElement>) => {
    const drag = dragStateRef.current;
    if (!drag || e.pointerId !== drag.pointerId) return;

    const deltaX =
      drag.dir === "next" ? drag.startX - e.clientX : e.clientX - drag.startX;
    if (Math.abs(deltaX) > 6) {
      drag.moved = true;
    }

    const progress = Math.max(
      0.02,
      Math.min(0.98, deltaX / (drag.pageWidth * 1.15)),
    );
    if (!drag.playedSound && progress > 0.14) {
      drag.playedSound = true;
      if (paperSoundOn) playPaperTurnSound(drag.dir);
    }
    applyPhysicsToDom(progress, drag.dir);
  };

  const endCornerDrag = (
    e: React.PointerEvent<HTMLElement>,
    cancelled = false,
  ) => {
    const drag = dragStateRef.current;
    if (!drag || e.pointerId !== drag.pointerId) return;
    dragStateRef.current = null;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    // Simple click/tap on the curled corner (< 6px drag) completes a full turn
    if (!drag.moved && !cancelled) {
      if (paperSoundOn) playPaperTurnSound(drag.dir);
      setFlipSession((prev) =>
        prev
          ? {
              ...prev,
              phase: "animate",
              startProgress: Math.max(0.05, liveProgressRef.current),
              targetProgress: 1,
              durationMs: CLICK_FLIP_MS,
            }
          : null,
      );
      return;
    }

    const currentP = liveProgressRef.current;
    const shouldCommit = !cancelled && currentP >= 0.28;
    const targetProgress: 0 | 1 = shouldCommit ? 1 : 0;
    const distance = shouldCommit ? 1 - currentP : currentP;

    if (shouldCommit && !drag.playedSound && paperSoundOn) {
      playPaperTurnSound(drag.dir);
    }

    setFlipSession((prev) =>
      prev
        ? {
            ...prev,
            phase: "animate",
            startProgress: currentP,
            targetProgress,
            durationMs: Math.max(240, Math.round(distance * CLICK_FLIP_MS)),
          }
        : null,
    );
  };

  const liveCtx: SpreadRenderCtx = useMemo(
    () => ({
      isSnapshot: false,
      goSpread: startAutomatedFlip,
      goTab,
      goSpreadById,
    }),
    [goSpreadById, goTab, startAutomatedFlip],
  );

  const snapshotCtx: SpreadRenderCtx = useMemo(
    () => ({
      isSnapshot: true,
      goSpread: startAutomatedFlip,
      goTab,
      goSpreadById,
    }),
    [goSpreadById, goTab, startAutomatedFlip],
  );

  // Underlying pages exposed during a physical turn (kept flat on z-0 layer)
  const activeLeftIdx =
    flipSession?.dir === "prev" ? flipSession.toIdx : safeIdx;
  const activeRightIdx =
    flipSession?.dir === "next" ? flipSession.toIdx : safeIdx;
  const activeLeftSpread = spreads[activeLeftIdx] ?? currentSpread;
  const activeRightSpread = spreads[activeRightIdx] ?? currentSpread;

  const displayIdx =
    flipSession?.phase === "animate" && flipSession.targetProgress === 1
      ? flipSession.toIdx
      : safeIdx;

  const leftEdgeCount = Math.min(
    5,
    Math.max(1, Math.round(((displayIdx + 1) / spreads.length) * 5)),
  );
  const rightEdgeCount = Math.min(
    5,
    Math.max(1, Math.round(((spreads.length - displayIdx) / spreads.length) * 5)),
  );

  const showHoverRightPeel =
    !flipSession && hoverCorner === "right" && safeIdx < spreads.length - 1;
  const showHoverLeftPeel =
    !flipSession && hoverCorner === "left" && safeIdx > 0;

  return (
    <div className="space-y-4">
      {/* Top 4-Part Bamboo Slip Notebook Index Switcher + View Mode & Sound Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#cbb78c] bg-[#efe3c6]/95 p-1.5 shadow-2xs sm:px-2.5">
        <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto sm:flex-wrap">
          {(
            [
              { key: "vocab", jpNum: "〇一", label: `Từ vựng (${totalVocab})` },
              { key: "grammar", jpNum: "〇二", label: `Ngữ pháp (${totalGrammar})` },
              { key: "exercise", jpNum: "〇三", label: `Bài tập (${totalExercises})` },
              {
                key: "kanji",
                jpNum: "〇四",
                label:
                  lesson.order <= 10
                    ? "Chữ Hán (Từ Bài 11)"
                    : `Viết Kanji (${lessonKanji.length})`,
              },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => goTab(t.key)}
              className={cn(
                "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold whitespace-nowrap transition cursor-pointer active:scale-[0.98] sm:gap-2 sm:px-3.5 sm:text-sm",
                activeTab === t.key
                  ? "bamboo-slat-active text-[#1a0f08]"
                  : "text-[#6b4f39] hover:bg-[#fdf9ee]/80 hover:text-[#1a0f08]",
              )}
            >
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 text-[11px] font-extrabold",
                  activeTab === t.key
                    ? "bg-[#b33022] text-[#fff9eb]"
                    : "bg-[#e3d2ab] text-[#6b4f39]",
                )}
              >
                {t.jpNum}
              </span>
              {t.label}
              {visitedTabs.has(t.key) && (
                <CheckCircle2 className="h-3.5 w-3.5 text-[#2a543d]" />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 pr-1">
          <span className="hidden rounded-lg border border-[#d9c79c] bg-[#fdf9ee] px-2.5 py-1 text-[11px] font-extrabold text-[#2a543d] sm:inline-flex">
            Khám phá {partsDone}/4 phần
          </span>
          <button
            type="button"
            onClick={() => setPaperSoundOn((v) => !v)}
            title={paperSoundOn ? "Tắt tiếng sột soạt khi lật trang" : "Bật tiếng lật giấy"}
            aria-label={paperSoundOn ? "Tắt tiếng lật giấy" : "Bật tiếng lật giấy"}
            className={cn(
              "inline-flex min-h-9 items-center gap-1 rounded-xl border px-2 py-1 text-xs font-bold transition cursor-pointer",
              paperSoundOn
                ? "border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]"
                : "border-[#d9c79c] bg-[#fdf9ee] text-[#8c6534]",
            )}
          >
            {paperSoundOn ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenScrollMode}
            title="Chuyển sang dạng cuộn dài truyền thống"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#b99b63] bg-[#fdf9ee] px-2.5 py-1 text-xs font-extrabold text-[#5e4124] shadow-2xs transition hover:bg-white hover:text-[#1a0f08] cursor-pointer"
          >
            <List className="h-3.5 w-3.5" />
            Dạng cuộn
          </button>
        </div>
      </div>

      {/* Grammar Quick-Jump Index Ribbon (visible in chapter 02 -> keeps book pages balanced & crisp) */}
      {activeTab === "grammar" && !lesson.locked && lesson.grammar.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#cbb78c] bg-[#faf3e0]/95 px-3 py-2 shadow-2xs">
          <span className="mr-1 text-[10px] font-extrabold tracking-wider text-[#8c6534] uppercase">
            Lộ trình {totalGrammar} mẫu (Dễ → Khó):
          </span>
          {lesson.grammar.map((gItem, idx) => {
            const tierMeta = getGrammarTierMeta(gItem.difficulty);
            const targetId = `grammar-${idx}`;
            const isActive = spreads[displayIdx]?.id === targetId;
            return (
              <button
                key={gItem.id}
                type="button"
                onClick={() => goSpreadById(targetId)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border px-2 py-1 text-left text-xs font-bold transition cursor-pointer",
                  isActive
                    ? "border-[#b33022] bg-[#fae8d6] text-[#1a0f08] shadow-2xs"
                    : "border-[#d6c297] bg-white/90 text-[#4b3828] hover:border-[#2a543d] hover:bg-[#edf5ec]",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] font-extrabold",
                    isActive ? "text-[#b33022]" : "text-[#8c6534]",
                  )}
                >
                  {String(gItem.orderIndex ?? idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "rounded border px-1.5 py-0.5 text-[10px] font-extrabold",
                    tierMeta.badgeClassName,
                  )}
                >
                  {tierMeta.label}
                </span>
                <span className="max-w-[165px] truncate font-jp">
                  {gItem.pattern}
                </span>
              </button>
            );
          })}
          {Array.isArray(lesson.content?.dialogue) &&
            lesson.content.dialogue.length > 0 && (
              <button
                type="button"
                onClick={() => goSpreadById("grammar-dialogue")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-xs font-bold transition cursor-pointer",
                  spreads[displayIdx]?.id === "grammar-dialogue"
                    ? "border-[#2a543d] bg-[#e5efe4] text-[#1d462e] shadow-2xs"
                    : "border-[#d6c297] bg-[#f8efd9] text-[#5e4124] hover:border-[#2a543d] hover:bg-[#e5efe4]",
                )}
              >
                会話 Hội thoại mẫu
              </button>
            )}
        </div>
      )}

      {isDesktop ? (
        /* DESKTOP & LAPTOP REALISTIC 2-PAGE PHYSICAL BOOK (>= 1024px) */
        <div className="animate-notebook-open relative">
          <div
            style={{ perspective: "2400px" }}
            className="bamboo-column-mat relative rounded-[28px] border-2 border-[#8c6534] p-3 shadow-[0_28px_64px_-18px_rgba(43,29,20,0.42)]"
          >
            <BambooCordPins variant="corners" />

            {/* Multi-sheet physical stacked paper block thickness on left & right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-4 left-1.5 flex items-stretch gap-0.5"
            >
              {Array.from({ length: leftEdgeCount }).map((_, idx) => (
                <span
                  key={idx}
                  className="w-0.5 rounded-l bg-gradient-to-b from-[#f5ebd0] via-[#eadab2] to-[#dfd0a2] shadow-[1px_0_0_rgba(110,75,32,0.35)]"
                />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-4 right-1.5 flex items-stretch gap-0.5"
            >
              {Array.from({ length: rightEdgeCount }).map((_, idx) => (
                <span
                  key={idx}
                  className="w-0.5 rounded-r bg-gradient-to-b from-[#f5ebd0] via-[#eadab2] to-[#dfd0a2] shadow-[-1px_0_0_rgba(110,75,32,0.35)]"
                />
              ))}
            </div>

            {/* Open 2-Page Spread Surface (base spreads in flat z-0 stacking context so leaf NEVER Z-intersects) */}
            <div
              ref={spreadAreaRef}
              className="relative flex min-h-[650px] w-full items-stretch select-text"
            >
              {/* LEFT FOLIO BASE */}
              <section
                aria-label="Trang trái cuốn vở bài học"
                className="haru-page-curve-left relative flex w-1/2 flex-col justify-between overflow-hidden rounded-l-2xl border border-r-0 border-[#b99b63] p-6"
              >
                {/* Vertical Japanese notebook margin rule */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-9 w-px bg-[#b33022]/15"
                />

                {/* Real-time sweeping cast shadow on Left page during turn */}
                <div
                  ref={underLeftShadowRef}
                  aria-hidden="true"
                  style={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-l from-[#1a0f08]/45 via-[#1a0f08]/16 to-transparent"
                />

                <div className="relative z-10 flex items-center justify-between border-b border-[#d9c79c]/90 pb-2.5 pl-4">
                  <span className="text-[11px] font-extrabold tracking-[0.14em] text-[#b33022] uppercase">
                    {activeLeftSpread.chapterLabel}
                  </span>
                  <span className="text-xs font-extrabold text-[#5e4124]">
                    {activeLeftSpread.leftTitle}
                  </span>
                </div>

                <div className="relative z-10 my-4 flex-1 pl-4">
                  {activeLeftSpread.renderLeft(liveCtx)}
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-[#d9c79c]/80 pt-2.5 pl-10 text-xs font-bold text-[#7a5b35]">
                  <button
                    type="button"
                    disabled={displayIdx === 0}
                    onClick={handleDesktopPrev}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 transition hover:bg-[#efe2c4] hover:text-[#1a0f08] disabled:opacity-35 cursor-pointer disabled:cursor-default"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Trang trước
                  </button>
                  <span>
                    Trang {String(activeLeftIdx * 2 + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Interactive Draggable Left Paper Corner Curl */}
                {safeIdx > 0 && (
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label="Kéo hoặc bấm góc để lật về trang trước"
                    title="Kéo sang phải để lật về trang trước (hoặc bấm / phím ←)"
                    onMouseEnter={() => setHoverCorner("left")}
                    onMouseLeave={() =>
                      setHoverCorner((c) => (c === "left" ? null : c))
                    }
                    onPointerDown={(e) => beginCornerDrag(e, "prev")}
                    onPointerMove={moveCornerDrag}
                    onPointerUp={(e) => endCornerDrag(e, false)}
                    onPointerCancel={(e) => endCornerDrag(e, true)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleDesktopPrev();
                      }
                    }}
                    className={cn(
                      "absolute bottom-0 left-0 z-30 h-16 w-16 touch-none cursor-grab active:cursor-grabbing transition-opacity duration-150",
                      flipSession && "opacity-0",
                    )}
                  >
                    {/* Under-corner shadow revealing underlying page */}
                    <span
                      className={cn(
                        "pointer-events-none absolute bottom-0 left-0 h-full w-full rounded-bl-2xl transition-all duration-200",
                        showHoverLeftPeel
                          ? "scale-125 bg-gradient-to-tr from-[#d9c597] via-[#f6ebd0]/90 to-transparent shadow-[4px_-4px_10px_rgba(26,15,8,0.28)]"
                          : "scale-100 bg-gradient-to-tr from-[#e6d6ae] via-[#f7eed4]/80 to-transparent shadow-[2px_-2px_5px_rgba(26,15,8,0.16)]",
                      )}
                      style={{
                        clipPath: "polygon(0 28%, 72% 100%, 0 100%)",
                      }}
                    />
                    {/* Folded paper triangle flap */}
                    <span
                      className={cn(
                        "pointer-events-none absolute bottom-0 left-0 h-full w-full transition-all duration-200",
                        showHoverLeftPeel ? "scale-125" : "scale-100",
                      )}
                      style={{
                        clipPath: "polygon(0 28%, 72% 28%, 72% 100%)",
                        background:
                          "linear-gradient(225deg, #fffdf7 0%, #f1e3bf 62%, #d4ba81 100%)",
                        filter: "drop-shadow(2px -2px 4px rgba(43,29,20,0.24))",
                      }}
                    />
                  </div>
                )}
              </section>

              {/* CENTER STITCHED SPINE GUTTER (0px flex seam) */}
              <div className="pointer-events-none relative z-25 flex w-0 shrink-0 items-stretch justify-center overflow-visible">
                <div className="relative flex h-full w-8 shrink-0 items-stretch">
                  <div className="w-3 bg-gradient-to-l from-[#1a0f08]/32 via-[#6b4f39]/12 to-transparent" />
                  <div className="flex w-2 flex-col items-center justify-between border-x border-[#6b4f39]/60 bg-gradient-to-r from-[#9d773e] via-[#e2d4a8] to-[#8c6534] py-8 shadow-[inset_0_0_8px_rgba(26,15,8,0.4)]">
                    {[0, 1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className="h-2 w-2.5 rounded-full border border-[#5d3d1b] bg-[#b33022]/90 shadow-2xs"
                      />
                    ))}
                  </div>
                  <div className="w-3 bg-gradient-to-r from-[#1a0f08]/32 via-[#6b4f39]/12 to-transparent" />
                </div>
              </div>

              {/* RIGHT FOLIO BASE */}
              <section
                aria-label="Trang phải cuốn vở bài học"
                className="haru-page-curve-right relative flex w-1/2 flex-col justify-between overflow-hidden rounded-r-2xl border border-l-0 border-[#b99b63] p-6"
              >
                {/* Real-time sweeping cast shadow on Right page as upper leaf lifts */}
                <div
                  ref={underRightShadowRef}
                  aria-hidden="true"
                  style={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-[#1a0f08]/45 via-[#1a0f08]/16 to-transparent"
                />

                <div className="relative z-10 flex items-center justify-between border-b border-[#d9c79c]/90 pb-2.5">
                  <span className="text-xs font-extrabold text-[#5e4124]">
                    {activeRightSpread.rightTitle}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#8c6534]">
                    <CarvedSealStamp kanji="学" tone="vermilion" size="xs" />
                    Tờ {displayIdx + 1}/{spreads.length}
                  </span>
                </div>

                <div className="relative z-10 my-4 flex-1">
                  {activeRightSpread.renderRight(liveCtx)}
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-[#d9c79c]/80 pt-2.5 pr-12 text-xs font-bold text-[#7a5b35]">
                  <span>
                    Trang {String(activeRightIdx * 2 + 2).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    disabled={displayIdx >= spreads.length - 1}
                    onClick={handleDesktopNext}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#2a543d] px-3 py-1 text-white shadow-2xs transition hover:bg-[#1f412f] disabled:bg-[#d8cbb0] disabled:text-[#7a6434] cursor-pointer disabled:cursor-default"
                  >
                    Lật trang sau
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Interactive Draggable Right Paper Corner Curl */}
                {safeIdx < spreads.length - 1 && (
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label="Kéo hoặc bấm góc để lật sang trang sau"
                    title="Kéo sang trái để lật sang trang sau (hoặc bấm / phím →)"
                    onMouseEnter={() => setHoverCorner("right")}
                    onMouseLeave={() =>
                      setHoverCorner((c) => (c === "right" ? null : c))
                    }
                    onPointerDown={(e) => beginCornerDrag(e, "next")}
                    onPointerMove={moveCornerDrag}
                    onPointerUp={(e) => endCornerDrag(e, false)}
                    onPointerCancel={(e) => endCornerDrag(e, true)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleDesktopNext();
                      }
                    }}
                    className={cn(
                      "absolute right-0 bottom-0 z-30 h-16 w-16 touch-none cursor-grab active:cursor-grabbing transition-opacity duration-150",
                      flipSession && "opacity-0",
                    )}
                  >
                    {/* Peeking crease shadow */}
                    <span
                      className={cn(
                        "pointer-events-none absolute right-0 bottom-0 h-full w-full rounded-br-2xl transition-all duration-200",
                        showHoverRightPeel
                          ? "scale-125 bg-gradient-to-tl from-[#d5bf8f] via-[#f6ebd0]/90 to-transparent shadow-[-4px_-4px_10px_rgba(26,15,8,0.28)]"
                          : "scale-100 bg-gradient-to-tl from-[#e6d6ae] via-[#f7eed4]/80 to-transparent shadow-[-2px_-2px_5px_rgba(26,15,8,0.16)]",
                      )}
                      style={{
                        clipPath: "polygon(100% 28%, 28% 100%, 100% 100%)",
                      }}
                    />
                    {/* Folded curled paper triangle */}
                    <span
                      className={cn(
                        "pointer-events-none absolute right-0 bottom-0 h-full w-full transition-all duration-200",
                        showHoverRightPeel ? "scale-125" : "scale-100",
                      )}
                      style={{
                        clipPath: "polygon(100% 28%, 28% 28%, 28% 100%)",
                        background:
                          "linear-gradient(135deg, #fffdf7 0%, #f1e3bf 62%, #d4ba81 100%)",
                        filter:
                          "drop-shadow(-2px -2px 4px rgba(43,29,20,0.26))",
                      }}
                    />
                  </div>
                )}
              </section>

              {/* REAL-TIME 3D PHYSICAL TURNING LEAF (isolated z-35 stacking context -> zero Z-clipping!) */}
              {flipSession && (
                <div
                  aria-hidden="true"
                  style={{ perspective: "2800px" }}
                  className="pointer-events-none absolute inset-0 z-35"
                >
                  <div
                    key={flipSession.seq}
                    ref={leafRef}
                    style={{
                      left: flipSession.dir === "next" ? "50%" : "0%",
                      width: "50%",
                      top: 0,
                      bottom: 0,
                      transformOrigin:
                        flipSession.dir === "next"
                          ? "left center"
                          : "right center",
                      transformStyle: "preserve-3d",
                      willChange: "transform",
                    }}
                    className="absolute"
                  >
                    {/* Front side of turning sheet */}
                    <div
                      style={{ backfaceVisibility: "hidden" }}
                      className={cn(
                        "absolute inset-0 flex flex-col justify-between overflow-hidden border border-[#b99b63] p-6 shadow-[0_22px_50px_-14px_rgba(26,15,8,0.38)]",
                        flipSession.dir === "next"
                          ? "haru-page-curve-right rounded-r-2xl border-l-0"
                          : "haru-page-curve-left rounded-l-2xl border-r-0",
                      )}
                    >
                      {flipSession.dir === "prev" && (
                        <div className="pointer-events-none absolute inset-y-0 left-9 w-px bg-[#b33022]/15" />
                      )}
                      {/* Dynamic bend lighting overlay across page */}
                      <div
                        ref={frontShadeRef}
                        style={{ opacity: 0 }}
                        className={cn(
                          "pointer-events-none absolute inset-0 z-20",
                          flipSession.dir === "next"
                            ? "bg-gradient-to-l from-[#1a0f08]/32 via-white/28 to-[#1a0f08]/16"
                            : "bg-gradient-to-r from-[#1a0f08]/32 via-white/28 to-[#1a0f08]/16",
                        )}
                      />
                      <div
                        className={cn(
                          "relative z-10 flex items-center justify-between border-b border-[#d9c79c]/90 pb-2.5",
                          flipSession.dir === "prev" && "pl-4",
                        )}
                      >
                        {flipSession.dir === "next" ? (
                          <>
                            <span className="text-xs font-extrabold text-[#5e4124]">
                              {spreads[flipSession.fromIdx]?.rightTitle}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#8c6534]">
                              <CarvedSealStamp kanji="学" tone="vermilion" size="xs" />
                              Tờ {flipSession.fromIdx + 1}/{spreads.length}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="text-[11px] font-extrabold tracking-[0.14em] text-[#b33022] uppercase">
                              {spreads[flipSession.fromIdx]?.chapterLabel}
                            </span>
                            <span className="text-xs font-extrabold text-[#5e4124]">
                              {spreads[flipSession.fromIdx]?.leftTitle}
                            </span>
                          </>
                        )}
                      </div>
                      <div
                        className={cn(
                          "relative z-10 my-4 flex-1",
                          flipSession.dir === "prev" && "pl-4",
                        )}
                      >
                        {flipSession.dir === "next"
                          ? spreads[flipSession.fromIdx]?.renderRight(snapshotCtx)
                          : spreads[flipSession.fromIdx]?.renderLeft(snapshotCtx)}
                      </div>
                      <div
                        className={cn(
                          "relative z-10 flex items-center justify-between border-t border-[#d9c79c]/80 pt-2.5 text-xs font-bold text-[#7a5b35]",
                          flipSession.dir === "next" ? "pr-12" : "pl-10",
                        )}
                      >
                        {flipSession.dir === "next" ? (
                          <>
                            <span>
                              Trang{" "}
                              {String(flipSession.fromIdx * 2 + 2).padStart(
                                2,
                                "0",
                              )}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-lg bg-[#2a543d] px-3 py-1 text-white opacity-90">
                              Lật trang sau
                              <ChevronRight className="h-4 w-4" />
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 opacity-75">
                              <ChevronLeft className="h-4 w-4" />
                              Trang trước
                            </span>
                            <span>
                              Trang{" "}
                              {String(flipSession.fromIdx * 2 + 1).padStart(
                                2,
                                "0",
                              )}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Back side of turning sheet (revealed smoothly past 90deg) */}
                    <div
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg) translateZ(1px)",
                      }}
                      className={cn(
                        "absolute inset-0 flex flex-col justify-between overflow-hidden border border-[#b99b63] p-6 shadow-[0_22px_50px_-14px_rgba(26,15,8,0.38)]",
                        flipSession.dir === "next"
                          ? "haru-page-curve-left rounded-l-2xl border-r-0"
                          : "haru-page-curve-right rounded-r-2xl border-l-0",
                      )}
                    >
                      {flipSession.dir === "next" && (
                        <div className="pointer-events-none absolute inset-y-0 left-9 w-px bg-[#b33022]/15" />
                      )}
                      <div
                        ref={backShadeRef}
                        style={{ opacity: 0 }}
                        className={cn(
                          "pointer-events-none absolute inset-0 z-20",
                          flipSession.dir === "next"
                            ? "bg-gradient-to-r from-[#1a0f08]/28 via-white/22 to-[#1a0f08]/14"
                            : "bg-gradient-to-l from-[#1a0f08]/28 via-white/22 to-[#1a0f08]/14",
                        )}
                      />
                      <div
                        className={cn(
                          "relative z-10 flex items-center justify-between border-b border-[#d9c79c]/90 pb-2.5",
                          flipSession.dir === "next" && "pl-4",
                        )}
                      >
                        {flipSession.dir === "next" ? (
                          <>
                            <span className="text-[11px] font-extrabold tracking-[0.14em] text-[#b33022] uppercase">
                              {spreads[flipSession.toIdx]?.chapterLabel}
                            </span>
                            <span className="text-xs font-extrabold text-[#5e4124]">
                              {spreads[flipSession.toIdx]?.leftTitle}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="text-xs font-extrabold text-[#5e4124]">
                              {spreads[flipSession.toIdx]?.rightTitle}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#8c6534]">
                              <CarvedSealStamp kanji="学" tone="vermilion" size="xs" />
                              Tờ {flipSession.toIdx + 1}/{spreads.length}
                            </span>
                          </>
                        )}
                      </div>
                      <div
                        className={cn(
                          "relative z-10 my-4 flex-1",
                          flipSession.dir === "next" && "pl-4",
                        )}
                      >
                        {flipSession.dir === "next"
                          ? spreads[flipSession.toIdx]?.renderLeft(snapshotCtx)
                          : spreads[flipSession.toIdx]?.renderRight(snapshotCtx)}
                      </div>
                      <div
                        className={cn(
                          "relative z-10 flex items-center justify-between border-t border-[#d9c79c]/80 pt-2.5 text-xs font-bold text-[#7a5b35]",
                          flipSession.dir === "next" ? "pl-10" : "pr-12",
                        )}
                      >
                        {flipSession.dir === "next" ? (
                          <>
                            <span className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 opacity-75">
                              <ChevronLeft className="h-4 w-4" />
                              Trang trước
                            </span>
                            <span>
                              Trang{" "}
                              {String(flipSession.toIdx * 2 + 1).padStart(
                                2,
                                "0",
                              )}
                            </span>
                          </>
                        ) : (
                          <>
                            <span>
                              Trang{" "}
                              {String(flipSession.toIdx * 2 + 2).padStart(
                                2,
                                "0",
                              )}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-lg bg-[#2a543d] px-3 py-1 text-white opacity-90">
                              Lật trang sau
                              <ChevronRight className="h-4 w-4" />
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-[11px] font-semibold text-[#7a5b35]">
              Mẹo: Cầm góc dưới trang kéo sang để lật như vở thật, hoặc bấm{" "}
              <kbd className="rounded border border-[#cbb78c] bg-[#fdf9ee] px-1">
                ←
              </kbd>{" "}
              <kbd className="rounded border border-[#cbb78c] bg-[#fdf9ee] px-1">
                →
              </kbd>
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {spreads.map((sp, idx) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => startAutomatedFlip(idx)}
                  title={sp.chapterLabel}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-extrabold transition cursor-pointer",
                    idx === displayIdx
                      ? "bg-[#2a543d] text-[#fff9eb] shadow-xs"
                      : "border border-[#cbb78c] bg-[#fdf9ee] text-[#6b4f39] hover:bg-[#f2e5c6]",
                  )}
                >
                  Tờ {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* MOBILE / TABLET SINGLE-PAGE SWIPE & FLIP NOTEBOOK (< 1024px) */
        <div
          className="space-y-3"
          onTouchStart={(e) => {
            touchSwipeRef.current = {
              x: e.touches[0].clientX,
              y: e.touches[0].clientY,
            };
          }}
          onTouchEnd={(e) => {
            const start = touchSwipeRef.current;
            touchSwipeRef.current = null;
            if (!start || !e.changedTouches[0]) return;
            const dx = e.changedTouches[0].clientX - start.x;
            const dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
              if (dx < 0) handleMobileNext();
              else handleMobilePrev();
            }
          }}
        >
          <div
            key={`${currentSpread.id}-${mobileHalf}`}
            className={cn(
              "haru-page-curve-right overflow-hidden rounded-3xl border-2 border-[#a88548] p-4 shadow-[0_14px_32px_-16px_rgba(43,29,20,0.3)] sm:p-5",
              mobileAnimDir === "next" && "animate-notebook-sheet-next",
              mobileAnimDir === "prev" && "animate-notebook-sheet-prev",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d9c79c] pb-2.5">
              <div>
                <div className="text-[10px] font-extrabold tracking-widest text-[#b33022] uppercase">
                  {currentSpread.chapterLabel}
                </div>
                <div className="text-sm font-extrabold text-[#1a0f08]">
                  {mobileHalf === "left"
                    ? currentSpread.leftTitle
                    : currentSpread.rightTitle}
                </div>
              </div>
              <span className="rounded-lg bg-[#f6ebd0] px-2 py-0.5 text-[11px] font-extrabold text-[#7e541c]">
                Trang {safeIdx * 2 + (mobileHalf === "left" ? 1 : 2)} /{" "}
                {spreads.length * 2}
              </span>
            </div>

            <div className="py-3.5">
              {mobileHalf === "left"
                ? currentSpread.renderLeft(liveCtx)
                : currentSpread.renderRight(liveCtx)}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[#d9c79c] pt-3">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={safeIdx === 0 && mobileHalf === "left"}
                onClick={handleMobilePrev}
                className="min-h-10"
              >
                <ArrowLeft className="h-4 w-4" />
                Trang trước
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={safeIdx >= spreads.length - 1 && mobileHalf === "right"}
                onClick={handleMobileNext}
                className="min-h-10"
              >
                Lật trang sau
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
