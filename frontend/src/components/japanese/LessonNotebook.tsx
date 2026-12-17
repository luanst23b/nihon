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
  BookOpen,
  BrainCircuit,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Layers,
  List,
  Lock,
  PencilLine,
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
import { CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import { HankoSeal } from "@/components/japanese/HaruCraftMotifs";
import { ProPaywallCard } from "@/components/pro-paywall";
import { VocabFlashcards } from "@/components/vocabulary/VocabFlashcards";
import { VocabGames } from "@/components/vocabulary/VocabGames";
import { Button } from "@/components/ui/button";
import type { Grammar, GrammarExercise, Kanji, LessonDetail, Vocabulary } from "@/types";
import { cn } from "@/lib/utils";
import {
  NotebookHardcoverShell,
  type NotebookChapterId,
  type NotebookCoverMode,
} from "./NotebookHardcoverShell";
import { NotebookInkOverlay } from "./NotebookInkLayer";
import {
  FrontInsideCoverPage,
  GrammarDialogueNoteSide,
  GrammarOverviewListSide,
  QuizGradingSheetSide,
  TableOfContentsPage,
  VocabWashiFlashcardSide,
  WritingFreeNoteRightSide,
  WritingGenkoLeftSide,
} from "./NotebookInteriorPages";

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
  studentName?: string;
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
  onResetExercises?: () => void;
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
  goChapter: (chapter: NotebookChapterId) => void;
  goSpreadById: (id: string, dir?: "next" | "prev") => void;
}

interface NotebookSpread {
  id: string;
  chapter: NotebookChapterId;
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
const CLICK_FLIP_MS = 760;
const VOCAB_PAGE_SIZE = 7;

function easePaperArc(t: number): number {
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

function loadLearnedIds(lessonId: string): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(`haru_learned_vocab_${lessonId}`);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? new Set(parsed as string[]) : new Set();
  } catch {
    return new Set();
  }
}

function saveLearnedIds(lessonId: string, set: Set<string>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      `haru_learned_vocab_${lessonId}`,
      JSON.stringify(Array.from(set)),
    );
  } catch {
    // ignore storage quota
  }
}

function CompactVocabNotebookRow({
  v,
  isSelected,
  isLearned,
  onSelect,
  onToggleLearned,
}: {
  v: Vocabulary;
  isSelected: boolean;
  isLearned: boolean;
  onSelect: () => void;
  onToggleLearned: () => void;
}) {
  return (
    <div
      className={cn(
        "group flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 transition",
        isSelected
          ? "border-[#b33022] bg-[#fff5f2] shadow-2xs"
          : "border-[#dfd2b5]/80 bg-white/85 hover:border-[#b99b63] hover:bg-white",
      )}
    >
      <button
        type="button"
        onClick={onSelect}
        className="min-w-0 flex-1 text-left cursor-pointer"
      >
        <div className="flex flex-wrap items-baseline gap-1.5">
          <span className="font-jp text-sm font-extrabold text-[#1a0f08]">
            {v.word}
          </span>
          <span className="font-jp text-xs font-semibold text-[#6b4f39]">
            {v.reading}
          </span>
          <PitchAccentBadge
            reading={v.reading}
            pitchPattern={v.pitchPattern}
            compact
          />
          {v.sinoVi && (
            <span className="rounded bg-[#f6ebd0] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[#8c6534]">
              {v.sinoVi}
            </span>
          )}
        </div>
        <div className="truncate text-xs font-semibold text-[#2a543d]">
          {v.meaningVi}
        </div>
      </button>

      <div className="flex shrink-0 items-center gap-1">
        <SpeakButton
          text={v.reading || v.word}
          size="sm"
          className="h-7 w-7 border border-[#e3d6b8] bg-[#faf4e4] text-[#7a6434] hover:bg-[#efe2c2] hover:text-[#1a0f08]"
        />
        <button
          type="button"
          onClick={onToggleLearned}
          title={isLearned ? "Bỏ đánh dấu đã thuộc" : "Đánh dấu đã thuộc"}
          aria-label={isLearned ? "Bỏ đánh dấu đã thuộc" : "Đánh dấu đã thuộc"}
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-lg border transition cursor-pointer",
            isLearned
              ? "border-[#2a543d] bg-[#2a543d] text-white"
              : "border-[#e3d6b8] bg-[#fffdf7] text-[#8c6534] hover:border-[#b33022] hover:text-[#b33022]",
          )}
        >
          {isLearned ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <PencilLine className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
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
      <div className="space-y-2 border-b border-[#dfd0ab] pb-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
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
          <Link
            href={`/search?type=grammar&q=${encodeURIComponent(g.pattern)}`}
            className="rounded-md border border-[#d6c297] bg-[#fffdf7] px-2 py-0.5 text-[10.5px] font-bold text-[#1e6b52] hover:border-[#1e6b52]"
          >
            Tra ví dụ mở rộng →
          </Link>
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
 * Interactive 3D Hardcover Lesson Notebook ("Vở bài học 3D viết cả 2 bên & 2 bìa"):
 * - Desk stage with Front Cover / Open 2-Page Spread / Back Cover states.
 * - Real-time 60-120fps 3D paper turn physics & draggable corners.
 * - Washi Flashcard taped onto Vocab spread, 4-tier Grammar + Dialogue overview,
 *   red-stamp Quiz grading sheet, Genko yoshi writing square, free note page,
 *   and dual-page handwriting ink canvas overlay across any spread.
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
  studentName = "Học viên Haru",
  isCompleted,
  enrollSrsPending,
  onEnrollSrs,
  selectedAnswers,
  exerciseResults,
  checkAllPending,
  completePending,
  onAnswerExercise,
  onResetExercises,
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

  const [coverMode, setCoverMode] = useState<NotebookCoverMode>("open");
  const [inkMode, setInkMode] = useState(false);
  const [penColor, setPenColor] = useState("#1a0f08");
  const [inkUndoSignal, setInkUndoSignal] = useState(0);
  const [inkClearSignal, setInkClearSignal] = useState(0);

  const [selectedVocabIdx, setSelectedVocabIdx] = useState(0);
  const [learnedIds, setLearnedIds] = useState<Set<string>>(() =>
    loadLearnedIds(lesson.id),
  );

  const toggleLearned = useCallback(
    (vocabId: string) => {
      setLearnedIds((prev) => {
        const next = new Set(prev);
        if (next.has(vocabId)) next.delete(vocabId);
        else next.add(vocabId);
        saveLearnedIds(lesson.id, next);
        return next;
      });
    },
    [lesson.id],
  );

  const answeredCount = allExercises.filter((ex) =>
    Boolean(selectedAnswers[ex.id]),
  ).length;
  const partsDone = isCompleted ? 4 : visitedTabs.size;

  const spreads = useMemo<NotebookSpread[]>(() => {
    const pages: NotebookSpread[] = [];
    const lessonCode = `第${String(lesson.order).padStart(2, "0")}課`;

    // ---------- MỤC LỤC & MẶT TRONG BÌA TRƯỚC (KHI MỞ KHÓA) ----------
    if (!lesson.locked) {
      pages.push({
        id: "overview",
        chapter: "overview",
        tab: "vocab",
        chapterLabel: "00 · Mặt trong bìa & Mục lục",
        leftTitle: "Lưu bút · Sổ học tiếng Nhật",
        rightTitle: `${lessonCode} · Mục lục tương tác`,
        renderLeft: ({ isSnapshot, goChapter }) => (
          <FrontInsideCoverPage
            lesson={lesson}
            studentName={studentName}
            totalVocab={totalVocab}
            totalGrammar={totalGrammar}
            totalExercises={totalExercises}
            learnedCount={learnedIds.size}
            partsDone={partsDone}
            isCompleted={isCompleted}
            hasToken={hasToken}
            enrollSrsPending={enrollSrsPending}
            completePending={completePending}
            onEnrollSrs={onEnrollSrs}
            onCompleteLesson={onCompleteLesson}
            onJumpChapter={goChapter}
            readOnlySnapshot={isSnapshot}
          />
        ),
        renderRight: ({ goChapter }) => (
          <TableOfContentsPage
            lesson={lesson}
            totalVocab={totalVocab}
            totalGrammar={totalGrammar}
            totalExercises={totalExercises}
            kanjiCount={lessonKanji.length}
            onJumpChapter={goChapter}
          />
        ),
      });
    }

    // ---------- CHƯƠNG 1: TỪ VỰNG & WASHI FLASHCARD ----------
    if (lesson.locked) {
      pages.push({
        id: "vocab-locked",
        chapter: "vocab",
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
                Xem trước {lesson.vocabulary.length} / {totalVocab} từ vựng đầu bài:
              </div>
              {lesson.vocabulary.map((v, idx) => (
                <CompactVocabNotebookRow
                  key={v.id}
                  v={v}
                  isSelected={idx === 0}
                  isLearned={false}
                  onSelect={() => goTab("vocab")}
                  onToggleLearned={() => {}}
                />
              ))}
            </div>
          </div>
        ),
        renderRight: () => (
          <div className="flex h-full flex-col justify-between gap-4">
            <ProPaywallCard
              title={`Bài ${String(lesson.order).padStart(2, "0")} thuộc gói Haru Pro`}
              description={`Tài khoản miễn phí chỉ truy cập đầy đủ 3 bài N5 đầu tiên (Bài 01–03). Bạn đang xem trước ${lesson.vocabulary.length}/${totalVocab} từ — nâng cấp Haru Pro để mở trọn ${totalVocab} từ vựng, ${totalGrammar} mẫu ngữ pháp và ${totalExercises} bài tập của bài này.`}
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
        chapter: "vocab",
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
                  {enrollSrsPending ? "Đang nạp SRS..." : "Nạp SRS"}
                </Button>
              )}
            </div>

            <div className="grid max-h-[410px] gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
              {lesson.vocabulary.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[#dfd2b5] bg-white/90 px-2.5 py-1.5 text-xs"
                >
                  <div className="min-w-0 truncate">
                    <span className="font-extrabold text-[#1a0f08]">{v.word}</span>{" "}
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
      const vocabChunks = chunkArray(vocab, VOCAB_PAGE_SIZE);
      const totalVocabSpreads = Math.max(1, vocabChunks.length);

      (vocabChunks.length > 0 ? vocabChunks : [[]]).forEach((pageItems, vIdx) => {
        const sliceStart = vIdx * VOCAB_PAGE_SIZE;
        pages.push({
          id: `vocab-${vIdx}`,
          chapter: "vocab",
          tab: "vocab",
          chapterLabel: `01 · Từ vựng (${vIdx + 1}/${totalVocabSpreads})`,
          leftTitle:
            pageItems.length > 0
              ? `Từ ${sliceStart + 1}–${sliceStart + pageItems.length} / ${vocab.length}`
              : `Bài ${String(lesson.order).padStart(2, "0")} — Từ vựng`,
          rightTitle: "Washi Flashcard & Ghi chú cá nhân",
          renderLeft: () => (
            <div className="flex h-full flex-col justify-between gap-2.5">
              <div className="space-y-2.5">
                {/* Top Vocab Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-xl border border-[#d9c79c] bg-[#f8efd8]/85 px-2.5 py-2">
                  <div className="inline-flex rounded-lg border border-[#dfd2b5] bg-white/85 p-0.5">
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
                          "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-bold transition cursor-pointer",
                          vocabMode === m.id
                            ? "bg-[#2a543d] text-white shadow-2xs"
                            : "text-[#5e4124] hover:text-[#1a0f08]",
                        )}
                      >
                        <m.icon className="h-3 w-3" />
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-[#e6efe5] px-2 py-0.5 text-[10.5px] font-extrabold text-[#2a543d]">
                      Đã thuộc {learnedIds.size}/{vocab.length}
                    </span>
                    {hasToken && (
                      <button
                        type="button"
                        disabled={enrollSrsPending}
                        onClick={onEnrollSrs}
                        className="inline-flex items-center gap-1 rounded-md border border-[#2a543d]/40 bg-white px-2 py-0.5 text-[10.5px] font-bold text-[#2a543d] hover:bg-[#e6efe5] cursor-pointer"
                      >
                        <BrainCircuit className="h-3 w-3" />
                        {enrollSrsPending ? "..." : "SRS"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Compact List of Current Physical Spread's 8 Words */}
                <div className="space-y-1.5">
                  {pageItems.map((v, idx) => {
                    const globalIdx = sliceStart + idx;
                    return (
                      <CompactVocabNotebookRow
                        key={v.id}
                        v={v}
                        isSelected={globalIdx === selectedVocabIdx}
                        isLearned={learnedIds.has(v.id)}
                        onSelect={() => setSelectedVocabIdx(globalIdx)}
                        onToggleLearned={() => toggleLearned(v.id)}
                      />
                    );
                  })}
                </div>
              </div>

              {totalVocabSpreads > 1 && (
                <div className="flex items-center justify-between border-t border-[#dfd0ab] pt-2 text-[11px] font-semibold text-[#6b4f39]">
                  <span>
                    Từ {sliceStart + 1}–{sliceStart + pageItems.length} / {vocab.length}
                  </span>
                  <span className="font-bold text-[#8c6534]">
                    {vIdx < totalVocabSpreads - 1
                      ? "Kéo hoặc lật sang tờ sau để học từ tiếp →"
                      : "Hết danh sách từ vựng · Lật tiếp sang Ngữ pháp →"}
                  </span>
                </div>
              )}
            </div>
          ),
          renderRight: ({ goChapter, goSpreadById }) => (
            <VocabWashiFlashcardSide
              vocabulary={vocab}
              selectedIdx={selectedVocabIdx}
              learnedIds={learnedIds}
              onSelectIdx={(nextIdx) => {
                setSelectedVocabIdx(nextIdx);
                const targetId = `vocab-${Math.floor(nextIdx / VOCAB_PAGE_SIZE)}`;
                if (targetId !== `vocab-${vIdx}`) {
                  goSpreadById(targetId);
                }
              }}
              onToggleLearned={toggleLearned}
              onNextChapter={() => goChapter("grammar")}
            />
          ),
        });
      });
    }

    // ---------- CHƯƠNG 2: NGỮ PHÁP & HỘI THOẠI ----------
    if (lesson.locked) {
      pages.push({
        id: "grammar-locked",
        chapter: "grammar",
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

      pages.push({
        id: "grammar-overview",
        chapter: "grammar",
        tab: "grammar",
        chapterLabel: "02 · Ngữ pháp cốt lõi",
        leftTitle: `Mẫu câu trọng tâm — ${lessonCode}`,
        rightTitle: "Hội thoại thực tế & Lưu ý bút đỏ",
        renderLeft: ({ goSpreadById }) =>
          grammars.length > 0 ? (
            <GrammarOverviewListSide
              lesson={lesson}
              grammars={grammars}
              onOpenGrammarDetail={(idx) => goSpreadById(`grammar-${idx}`, "next")}
            />
          ) : (
            <p className="py-10 text-center text-sm text-[#6b4f39]">
              Bài học này chưa có mẫu ngữ pháp bổ sung.
            </p>
          ),
        renderRight: ({ isSnapshot, goSpreadById, goChapter }) => (
          <GrammarDialogueNoteSide
            lesson={lesson}
            hasDialogue={hasDialogue}
            isSnapshot={isSnapshot}
            audioStudioNode={
              hasDialogue && lesson.content.dialogue ? (
                <LessonAudioStudio
                  dialogue={lesson.content.dialogue}
                  dialogues={lesson.content.dialogues}
                  passage={lesson.content.passage}
                  mode="both"
                />
              ) : null
            }
            onOpenFirstDeepGrammar={() =>
              grammars.length > 0
                ? goSpreadById("grammar-0", "next")
                : goChapter("exercise")
            }
            onNextChapter={() => goChapter("exercise")}
          />
        ),
      });

      const totalGrammarSpreads = grammars.length;
      grammars.forEach((gItem, idx) => {
        const stepStr = String(gItem.orderIndex ?? idx + 1).padStart(2, "0");
        const isLastGrammar = idx === grammars.length - 1;

        pages.push({
          id: `grammar-${idx}`,
          chapter: "grammar",
          tab: "grammar",
          chapterLabel: `02 · Ngữ pháp chi tiết (${idx + 1}/${totalGrammarSpreads})`,
          leftTitle: `Mẫu ${stepStr} · Lý thuyết 4 tầng`,
          rightTitle: `Mẫu ${stepStr} · Phân tích & Ví dụ`,
          renderLeft: () => (
            <GrammarSpreadTheoryPage
              g={gItem}
              orderFallback={idx + 1}
              levelLabel={lesson.course.level}
            />
          ),
          renderRight: ({ goChapter }) => (
            <GrammarSpreadPracticePage
              g={gItem}
              showExerciseCta={isLastGrammar}
              onGoExercise={() => goChapter("exercise")}
            />
          ),
        });
      });
    }

    // ---------- CHƯƠNG 3: BÀI TẬP & PHIẾU CHẤM ĐIỂM ĐỎ ----------
    if (lesson.locked) {
      pages.push({
        id: "exercise-locked",
        chapter: "exercise",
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
            className="space-y-2 rounded-xl border border-[#dfd2b5] bg-white/92 p-3 shadow-2xs"
          >
            <div className="text-xs font-extrabold text-[#1a0f08]">
              Câu {globalIdx + 1}. {ex.prompt}
            </div>
            {ex.hint && (
              <div className="text-[11px] text-[#7a827b]">Gợi ý: {ex.hint}</div>
            )}
            <div className="grid gap-1.5 sm:grid-cols-2">
              {(Array.isArray(ex.options) ? ex.options : []).map((opt, optIdx) => {
                const chosen = selectedAnswers[ex.id] === opt;
                const isCorrectOpt = res && opt === res.correctAnswer;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onAnswerExercise(ex.id, opt)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition cursor-pointer",
                      isCorrectOpt
                        ? "border-[#2a543d] bg-[#e9f0e7] text-[#214531]"
                        : chosen && res && !res.isCorrect
                          ? "border-[#b33022] bg-[#fbeae7] text-[#9b2519]"
                          : chosen
                            ? "border-[#2a543d] bg-[#e9f0e7]/90 text-[#1a0f08]"
                            : "border-[#d8cbb0] bg-[#fffdf7] text-[#1a0f08] hover:border-[#b33022] hover:bg-white",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-extrabold",
                        chosen
                          ? "bg-[#2a543d] text-white"
                          : "bg-[#efe3c6] text-[#4e3622]",
                      )}
                    >
                      {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                    </span>
                    <span className="min-w-0">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      };

      const exChunks = chunkArray(allExercises, 4);
      const totalExSpreads = Math.max(1, exChunks.length);

      (exChunks.length > 0 ? exChunks : [[]]).forEach((batch, bIdx) => {
        const baseOffset = bIdx * 4;
        pages.push({
          id: `exercise-${bIdx}`,
          chapter: "exercise",
          tab: "exercise",
          chapterLabel: `03 · Bài tập thực hành (${bIdx + 1}/${totalExSpreads})`,
          leftTitle:
            batch.length > 0
              ? `Câu ${baseOffset + 1}–${baseOffset + batch.length} · Chọn đáp án`
              : "Thực hành tổng hợp",
          rightTitle: "Phiếu chấm điểm & Giải thích",
          renderLeft: () => (
            <div className="space-y-2.5">
              {batch.length > 0 ? (
                batch.map((ex, i) => renderExCard(ex, baseOffset + i))
              ) : (
                <p className="py-6 text-center text-xs text-[#6b4f39]">
                  Bài học này sử dụng bài kiểm tra tổng hợp bên trang phải.
                </p>
              )}
            </div>
          ),
          renderRight: () => (
            <QuizGradingSheetSide
              lesson={lesson}
              exercises={batch.length > 0 ? batch : allExercises}
              exerciseResults={exerciseResults}
              answeredCount={answeredCount}
              checkAllPending={checkAllPending}
              hasToken={hasToken}
              isCompleted={isCompleted}
              completePending={completePending}
              onCheckAll={onCheckAll}
              onResetExercises={onResetExercises ?? (() => {})}
              onCompleteLesson={onCompleteLesson}
            />
          ),
        });
      });
    }

    // ---------- CHƯƠNG 4: TẬP VIẾT GENKŌ YŌSHI & GHI CHÚ TỰ DO ----------
    pages.push({
      id: "kanji-0",
      chapter: "kanji",
      tab: "kanji",
      chapterLabel:
        lesson.order <= 10
          ? "04 · Tập viết & Ghi chú"
          : `04 · Viết Kanji (${lessonKanji.length} chữ)`,
      leftTitle: "Bảng ô vuông Genkō yōshi",
      rightTitle: "Trang vở ghi chú tự do",
      renderLeft: ({ isSnapshot }) =>
        lesson.locked ? (
          <ProPaywallCard
            title={`Luyện viết Kanji Bài ${String(lesson.order).padStart(2, "0")} thuộc gói Haru Pro`}
            description={`Nâng cấp Haru Pro để mở khóa bảng tập viết Genkō yōshi, thứ tự nét chuẩn KanjiVG và mô hình Kanji 3D cho Bài ${String(lesson.order).padStart(2, "0")}.`}
          />
        ) : (
          <WritingGenkoLeftSide
            lesson={lesson}
            lessonKanji={lessonKanji}
            kanjiStudio={kanjiStudio}
            isSnapshot={isSnapshot}
            onOpenInkMode={() => setInkMode(true)}
          />
        ),
      renderRight: () => (
        <WritingFreeNoteRightSide
          lesson={lesson}
          onOpenInkMode={() => setInkMode(true)}
          onBackCover={() => setCoverMode("back")}
        />
      ),
    });

    return pages;
  }, [
    allExercises,
    answeredCount,
    checkAllPending,
    completePending,
    enrollSrsPending,
    exerciseResults,
    hasToken,
    isCompleted,
    kanjiStudio,
    learnedIds,
    lesson,
    lessonKanji,
    onAnswerExercise,
    onCheckAll,
    onCompleteLesson,
    onEnrollSrs,
    onResetExercises,
    partsDone,
    selectedAnswers,
    selectedVocabIdx,
    setVocabMode,
    studentName,
    toggleLearned,
    totalExercises,
    totalGrammar,
    totalVocab,
    vocabMode,
  ]);

  const [spreadIdx, setSpreadIdx] = useState(0);
  const [mobileHalf, setMobileHalf] = useState<"left" | "right">("left");
  const [mobileAnimDir, setMobileAnimDir] = useState<"next" | "prev" | null>(
    null,
  );
  const [paperSoundOn, setPaperSoundOn] = useState(true);
  const [flipSession, setFlipSession] = useState<FlipSession | null>(null);
  const [hoverCorner, setHoverCorner] = useState<"left" | "right" | null>(null);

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
        const zLift = arch * 22;
        leafRef.current.style.transform = `translateZ(${zLift.toFixed(1)}px) rotateY(${angle.toFixed(2)}deg) scale(${liftScale.toFixed(4)})`;
        leafRef.current.style.boxShadow = `0 ${Math.round(14 + arch * 30)}px ${Math.round(28 + arch * 54)}px -10px rgba(15, 8, 4, ${(0.18 + arch * 0.36).toFixed(2)})`;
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
      setCoverMode("open");
      const baseIdx = flipSession ? flipSession.toIdx : safeIdx;
      const clamped = Math.max(0, Math.min(spreads.length - 1, targetIdx));
      if (clamped === baseIdx && !flipSession) return;

      const targetId = spreads[clamped]?.id ?? "";
      const vocabMatch = /^vocab-(\d+)$/.exec(targetId);
      if (vocabMatch) {
        const pageIdx = Number(vocabMatch[1]);
        const targetStart = pageIdx * VOCAB_PAGE_SIZE;
        const targetEnd = targetStart + VOCAB_PAGE_SIZE - 1;
        setSelectedVocabIdx((curr) =>
          curr >= targetStart && curr <= targetEnd ? curr : targetStart,
        );
      }

      const targetTab = spreads[clamped]?.tab;
      if (targetTab) onSyncTab(targetTab);

      const dir: "next" | "prev" =
        explicitDir ?? (clamped >= baseIdx ? "next" : "prev");

      if (paperSoundOn) playPaperTurnSound(dir);

      if (!isDesktop) {
        setSpreadIdx(clamped);
        setMobileHalf("left");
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
      setMobileHalf("left");
      setMobileAnimDir(dir);
    },
    [flipSession, isDesktop, onSyncTab, paperSoundOn, safeIdx, spreads],
  );

  const goTab = useCallback(
    (tab: LessonTabKey) => {
      onSyncTab(tab);
      const firstOfTab = spreads.findIndex(
        (s) => s.chapter === tab && s.tab === tab,
      );
      if (firstOfTab >= 0) {
        startAutomatedFlip(firstOfTab);
      } else {
        const anyOfTab = spreads.findIndex((s) => s.tab === tab);
        if (anyOfTab >= 0) startAutomatedFlip(anyOfTab);
      }
    },
    [onSyncTab, spreads, startAutomatedFlip],
  );

  const goChapter = useCallback(
    (chapter: NotebookChapterId) => {
      const idx = spreads.findIndex((s) => s.chapter === chapter);
      if (idx >= 0) {
        startAutomatedFlip(idx);
      }
    },
    [spreads, startAutomatedFlip],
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
    if (safeIdx > 0) {
      startAutomatedFlip(safeIdx - 1, "prev");
      setMobileHalf("right");
    }
  }, [mobileHalf, paperSoundOn, safeIdx, startAutomatedFlip]);

  const handleMobileNext = useCallback(() => {
    if (mobileHalf === "left") {
      if (paperSoundOn) playPaperTurnSound("next");
      setMobileHalf("right");
      setMobileAnimDir("next");
      return;
    }
    if (safeIdx < spreads.length - 1) {
      startAutomatedFlip(safeIdx + 1, "next");
    }
  }, [mobileHalf, paperSoundOn, safeIdx, spreads.length, startAutomatedFlip]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (coverMode !== "open") return;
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
    coverMode,
    handleDesktopNext,
    handleDesktopPrev,
    handleMobileNext,
    handleMobilePrev,
    isDesktop,
  ]);

  const beginCornerDrag = (
    e: React.PointerEvent<HTMLElement>,
    dir: "next" | "prev",
  ) => {
    if (!isDesktop || inkMode || flipSession?.phase === "animate") return;
    const targetIdx = dir === "next" ? safeIdx + 1 : safeIdx - 1;
    if (targetIdx < 0 || targetIdx >= spreads.length) return;

    e.preventDefault();
    e.stopPropagation();

    const spreadW = spreadAreaRef.current?.getBoundingClientRect().width ?? 900;
    const halfW = Math.max(240, spreadW / 2);

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events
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
      goChapter,
      goSpreadById,
    }),
    [goChapter, goSpreadById, goTab, startAutomatedFlip],
  );

  const snapshotCtx: SpreadRenderCtx = useMemo(
    () => ({
      isSnapshot: true,
      goSpread: startAutomatedFlip,
      goTab,
      goChapter,
      goSpreadById,
    }),
    [goChapter, goSpreadById, goTab, startAutomatedFlip],
  );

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
  const displaySpread = spreads[displayIdx] ?? currentSpread;

  const leftEdgeCount = Math.min(
    5,
    Math.max(1, Math.round(((displayIdx + 1) / spreads.length) * 5)),
  );
  const rightEdgeCount = Math.min(
    5,
    Math.max(1, Math.round(((spreads.length - displayIdx) / spreads.length) * 5)),
  );

  const showHoverRightPeel =
    !inkMode && !flipSession && hoverCorner === "right" && safeIdx < spreads.length - 1;
  const showHoverLeftPeel =
    !inkMode && !flipSession && hoverCorner === "left" && safeIdx > 0;

  return (
    <div className="space-y-1.5">
      {/* Compact Whisper-Quiet Chapter Pill Strip (preserves E2E controls without boxy clutter) */}
      <div className="flex flex-col gap-1.5 px-0.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-1">
        <div className="grid w-full grid-cols-2 gap-1 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-1.5">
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
                "inline-flex min-h-8.5 min-w-0 items-center justify-center gap-1.5 rounded-full border px-2 py-1 text-[11px] font-extrabold whitespace-nowrap transition cursor-pointer active:scale-[0.98] sm:justify-start sm:px-2.5",
                activeTab === t.key
                  ? "border-[#e7c782]/60 bg-[#efe2c2] text-[#1a0f08] shadow-xs"
                  : "border-white/10 bg-white/[0.04] text-[#d5c7b4] hover:bg-white/10 hover:text-white",
              )}
            >
              <span
                className={cn(
                  "shrink-0 rounded px-1 py-0.5 text-[10px] font-extrabold",
                  activeTab === t.key
                    ? "bg-[#b33022] text-[#fff9eb]"
                    : "bg-white/10 text-[#f3dfb7]",
                )}
              >
                {t.jpNum}
              </span>
              <span className="truncate">{t.label}</span>
              {visitedTabs.has(t.key) && (
                <CheckCircle2
                  className={cn(
                    "h-3 w-3 shrink-0",
                    activeTab === t.key ? "text-[#2a543d]" : "text-[#79c996]",
                  )}
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-1.5 sm:justify-end">
          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10.5px] font-bold text-[#bde8ca]">
            {partsDone}/4 phần
          </span>
          <button
            type="button"
            onClick={onOpenScrollMode}
            title="Chuyển sang dạng cuộn dài truyền thống"
            className="inline-flex min-h-8 items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-bold text-[#ded0bd] transition hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <List className="h-3 w-3" />
            Dạng cuộn
          </button>
        </div>
      </div>

      {/* Grammar Quick-Jump Ribbon */}
      {activeTab === "grammar" && !lesson.locked && lesson.grammar.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-black/25 px-3 py-2 backdrop-blur-sm">
          <span className="mr-1 text-[10px] font-extrabold tracking-wider text-[#d9c4a3] uppercase">
            Lộ trình {totalGrammar} mẫu (Dễ → Khó):
          </span>
          <button
            type="button"
            onClick={() => goSpreadById("grammar-overview")}
            className={cn(
              "min-h-8 rounded-xl border px-2.5 py-1 text-xs font-extrabold transition cursor-pointer",
              displaySpread?.id === "grammar-overview"
                ? "border-[#2a543d] bg-[#2a543d] text-white"
                : "border-white/15 bg-white/[0.06] text-[#e8dccb] hover:bg-white/15",
            )}
          >
            Tổng quan &amp; Hội thoại
          </button>
          {lesson.grammar.map((gItem, idx) => {
            const tierMeta = getGrammarTierMeta(gItem.difficulty);
            const targetId = `grammar-${idx}`;
            const isActive = displaySpread?.id === targetId;
            return (
              <button
                key={gItem.id}
                type="button"
                onClick={() => goSpreadById(targetId)}
                className={cn(
                  "inline-flex min-h-8 items-center gap-1.5 rounded-xl border px-2 py-1 text-left text-xs font-bold transition cursor-pointer",
                  isActive
                    ? "border-[#e7c782] bg-[#efe2c2] text-[#1a0f08] shadow-xs"
                    : "border-white/15 bg-white/[0.06] text-[#f3eadc] hover:bg-white/15",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] font-extrabold",
                    isActive ? "text-[#b33022]" : "text-[#e7c782]",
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
                <span className="max-w-[140px] truncate font-jp">
                  {gItem.pattern}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* DESK HARDCOVER NOTEBOOK STUDIO */}
      <NotebookHardcoverShell
        lesson={lesson}
        studentName={studentName}
        coverMode={coverMode}
        onChangeCoverMode={(mode) => {
          if (paperSoundOn) playPaperTurnSound(mode === "back" ? "next" : "prev");
          setCoverMode(mode);
        }}
        inkMode={inkMode}
        onToggleInkMode={setInkMode}
        penColor={penColor}
        onChangePenColor={setPenColor}
        onUndoInk={() => setInkUndoSignal((s) => s + 1)}
        onClearInk={() => setInkClearSignal((s) => s + 1)}
        paperSoundOn={paperSoundOn}
        onTogglePaperSound={() => setPaperSoundOn((v) => !v)}
        activeChapter={displaySpread?.chapter ?? "vocab"}
        onSelectChapter={goChapter}
        isCompleted={isCompleted}
        partsDone={partsDone}
        hasToken={hasToken}
        completePending={completePending}
        onCompleteLesson={onCompleteLesson}
        showEdgeTabs={!lesson.locked}
      >
        {isDesktop ? (
          /* DESKTOP & LAPTOP 2-PAGE PHYSICAL SPREAD + INK OVERLAY + 3D PAGE TURN */
          <div className="relative" style={{ perspective: "2400px" }}>
            {/* Stacked Paper Edge Layers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-2 left-0 flex items-stretch gap-0.5"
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
              className="pointer-events-none absolute inset-y-2 right-0 flex items-stretch gap-0.5"
            >
              {Array.from({ length: rightEdgeCount }).map((_, idx) => (
                <span
                  key={idx}
                  className="w-0.5 rounded-r bg-gradient-to-b from-[#f5ebd0] via-[#eadab2] to-[#dfd0a2] shadow-[-1px_0_0_rgba(110,75,32,0.35)]"
                />
              ))}
            </div>

            <div
              ref={spreadAreaRef}
              className="relative flex w-full items-stretch select-text lg:h-[min(560px,calc(100dvh-132px))] lg:min-h-[450px]"
            >
              {/* LEFT PAGE */}
              <section
                aria-label="Trang trái cuốn vở bài học"
                className="haru-page-curve-left relative flex w-1/2 flex-col justify-between overflow-hidden rounded-l-xl border border-r-0 border-[#b99b63] p-3.5 text-[#1a0f08] sm:p-4"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-8 w-px bg-[#b33022]/15"
                />
                <div
                  ref={underLeftShadowRef}
                  aria-hidden="true"
                  style={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-l from-[#1a0f08]/45 via-[#1a0f08]/16 to-transparent"
                />

                <NotebookInkOverlay
                  storageKey={`haru_ink_${lesson.id}_${activeLeftSpread.id}_left`}
                  active={inkMode}
                  penColor={penColor}
                  undoSignal={inkUndoSignal}
                  clearSignal={inkClearSignal}
                />

                <div className="relative z-10 flex items-center justify-between border-b border-[#d9c79c]/90 pb-1.5 pl-4">
                  <span className="text-[10px] font-extrabold tracking-[0.14em] text-[#b33022] uppercase">
                    {activeLeftSpread.chapterLabel}
                  </span>
                  <span className="text-[11px] font-extrabold text-[#5e4124]">
                    {activeLeftSpread.leftTitle}
                  </span>
                </div>

                <div className="relative z-10 my-2.5 min-h-0 flex-1 overflow-y-auto pr-1 pl-4">
                  {activeLeftSpread.renderLeft(liveCtx)}
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-[#d9c79c]/80 pt-1.5 pl-8 text-[11px] font-bold text-[#7a5b35]">
                  <button
                    type="button"
                    disabled={displayIdx === 0}
                    onClick={handleDesktopPrev}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 transition hover:bg-[#efe2c4] hover:text-[#1a0f08] disabled:opacity-35 cursor-pointer disabled:cursor-default"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Trang trước
                  </button>
                  <span>
                    Trang {String(activeLeftIdx * 2 + 1).padStart(2, "0")}
                  </span>
                </div>

                {safeIdx > 0 && !inkMode && (
                  <>
                    {/* Full-height outer left edge grab handle for effortless mouse flip */}
                    <div
                      aria-hidden="true"
                      title="Kéo hoặc bấm mép giấy để lật về trang trước"
                      onPointerDown={(e) => beginCornerDrag(e, "prev")}
                      onPointerMove={moveCornerDrag}
                      onPointerUp={(e) => endCornerDrag(e, false)}
                      onPointerCancel={(e) => endCornerDrag(e, true)}
                      className={cn(
                        "group/edgeL absolute inset-y-0 left-0 z-29 w-7 touch-none cursor-grab active:cursor-grabbing",
                        flipSession && "pointer-events-none opacity-0",
                      )}
                    >
                      <span className="pointer-events-none absolute top-1/2 left-1 flex h-8 w-5 -translate-y-1/2 items-center justify-center rounded-r-full bg-[#1a0f08]/0 text-[#6b4f39]/0 transition group-hover/edgeL:bg-[#1a0f08]/10 group-hover/edgeL:text-[#1a0f08]">
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    {/* Enlarged Interactive Draggable Bottom-Left Paper Curl */}
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label="Kéo hoặc bấm góc để lật về trang trước"
                      title="Cầm và kéo sang phải bằng chuột (hoặc bấm) để lật trang"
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
                        "absolute bottom-0 left-0 z-30 h-24 w-24 touch-none cursor-grab active:cursor-grabbing transition-opacity duration-150",
                        flipSession && "opacity-0",
                      )}
                    >
                      <span
                        className={cn(
                          "pointer-events-none absolute bottom-0 left-0 h-full w-full rounded-bl-xl transition-all duration-200",
                          showHoverLeftPeel
                            ? "scale-125 bg-gradient-to-tr from-[#d9c597] via-[#f6ebd0]/90 to-transparent shadow-[6px_-6px_14px_rgba(26,15,8,0.3)]"
                            : "scale-100 bg-gradient-to-tr from-[#e6d6ae] via-[#f7eed4]/80 to-transparent shadow-[2px_-2px_6px_rgba(26,15,8,0.16)]",
                        )}
                        style={{
                          clipPath: "polygon(0 38%, 62% 100%, 0 100%)",
                        }}
                      />
                      <span
                        className={cn(
                          "pointer-events-none absolute bottom-0 left-0 h-full w-full transition-all duration-200",
                          showHoverLeftPeel ? "scale-125" : "scale-100",
                        )}
                        style={{
                          clipPath: "polygon(0 38%, 62% 38%, 62% 100%)",
                          background:
                            "linear-gradient(225deg, #fffdf7 0%, #f1e3bf 62%, #d4ba81 100%)",
                          filter: "drop-shadow(3px -3px 5px rgba(43,29,20,0.28))",
                        }}
                      />
                    </div>
                  </>
                )}
              </section>

              {/* STITCHED CENTER SPINE GUTTER */}
              <div className="pointer-events-none relative z-25 flex w-0 shrink-0 items-stretch justify-center overflow-visible">
                <div className="relative flex h-full w-7 shrink-0 items-stretch">
                  <div className="w-2.5 bg-gradient-to-l from-[#1a0f08]/32 via-[#6b4f39]/12 to-transparent" />
                  <div className="flex w-2 flex-col items-center justify-between border-x border-[#6b4f39]/60 bg-gradient-to-r from-[#9d773e] via-[#e2d4a8] to-[#8c6534] py-8 shadow-[inset_0_0_8px_rgba(26,15,8,0.4)]">
                    {[0, 1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className="h-2 w-2 rounded-full border border-[#5d3d1b] bg-[#b33022]/90 shadow-2xs"
                      />
                    ))}
                  </div>
                  <div className="w-2.5 bg-gradient-to-r from-[#1a0f08]/32 via-[#6b4f39]/12 to-transparent" />
                </div>
              </div>

              {/* RIGHT PAGE */}
              <section
                aria-label="Trang phải cuốn vở bài học"
                className="haru-page-curve-right relative flex w-1/2 flex-col justify-between overflow-hidden rounded-r-xl border border-l-0 border-[#b99b63] p-3.5 text-[#1a0f08] sm:p-4"
              >
                <div
                  ref={underRightShadowRef}
                  aria-hidden="true"
                  style={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-[#1a0f08]/45 via-[#1a0f08]/16 to-transparent"
                />

                <NotebookInkOverlay
                  storageKey={`haru_ink_${lesson.id}_${activeRightSpread.id}_right`}
                  active={inkMode}
                  penColor={penColor}
                  undoSignal={inkUndoSignal}
                  clearSignal={inkClearSignal}
                />

                <div className="relative z-10 flex items-center justify-between border-b border-[#d9c79c]/90 pb-1.5">
                  <span className="text-[11px] font-extrabold text-[#5e4124]">
                    {activeRightSpread.rightTitle}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-[#8c6534]">
                    <CarvedSealStamp kanji="学" tone="vermilion" size="xs" />
                    Tờ {displayIdx + 1}/{spreads.length}
                  </span>
                </div>

                <div className="relative z-10 my-2.5 min-h-0 flex-1 overflow-y-auto pr-1">
                  {activeRightSpread.renderRight(liveCtx)}
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-[#d9c79c]/80 pt-1.5 pr-8 text-[11px] font-bold text-[#7a5b35]">
                  <span>
                    Trang {String(activeRightIdx * 2 + 2).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={
                      displayIdx >= spreads.length - 1
                        ? () => setCoverMode("back")
                        : handleDesktopNext
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#2a543d] px-3 py-1 text-white shadow-2xs transition hover:bg-[#1f412f] cursor-pointer"
                  >
                    {displayIdx >= spreads.length - 1
                      ? "Lật xem Bìa sau"
                      : "Lật trang sau"}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {safeIdx < spreads.length - 1 && !inkMode && (
                  <>
                    {/* Full-height outer right edge grab handle for natural mouse flip */}
                    <div
                      aria-hidden="true"
                      title="Kéo hoặc bấm mép giấy để lật sang trang sau"
                      onPointerDown={(e) => beginCornerDrag(e, "next")}
                      onPointerMove={moveCornerDrag}
                      onPointerUp={(e) => endCornerDrag(e, false)}
                      onPointerCancel={(e) => endCornerDrag(e, true)}
                      className={cn(
                        "group/edgeR absolute inset-y-0 right-0 z-29 w-7 touch-none cursor-grab active:cursor-grabbing",
                        flipSession && "pointer-events-none opacity-0",
                      )}
                    >
                      <span className="pointer-events-none absolute top-1/2 right-1 flex h-8 w-5 -translate-y-1/2 items-center justify-center rounded-l-full bg-[#1a0f08]/0 text-[#6b4f39]/0 transition group-hover/edgeR:bg-[#1a0f08]/10 group-hover/edgeR:text-[#1a0f08]">
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    {/* Enlarged Interactive Draggable Bottom-Right Paper Curl */}
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label="Kéo hoặc bấm góc để lật sang trang sau"
                      title="Cầm và kéo sang trái bằng chuột (hoặc bấm) để lật trang"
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
                        "absolute right-0 bottom-0 z-30 h-24 w-24 touch-none cursor-grab active:cursor-grabbing transition-opacity duration-150",
                        flipSession && "opacity-0",
                      )}
                    >
                      <span
                        className={cn(
                          "pointer-events-none absolute right-0 bottom-0 h-full w-full rounded-br-xl transition-all duration-200",
                          showHoverRightPeel
                            ? "scale-125 bg-gradient-to-tl from-[#d5bf8f] via-[#f6ebd0]/90 to-transparent shadow-[-6px_-6px_14px_rgba(26,15,8,0.3)]"
                            : "scale-100 bg-gradient-to-tl from-[#e6d6ae] via-[#f7eed4]/80 to-transparent shadow-[-2px_-2px_6px_rgba(26,15,8,0.16)]",
                        )}
                        style={{
                          clipPath: "polygon(100% 38%, 38% 100%, 100% 100%)",
                        }}
                      />
                      <span
                        className={cn(
                          "pointer-events-none absolute right-0 bottom-0 h-full w-full transition-all duration-200",
                          showHoverRightPeel ? "scale-125" : "scale-100",
                        )}
                        style={{
                          clipPath: "polygon(100% 38%, 38% 38%, 38% 100%)",
                          background:
                            "linear-gradient(135deg, #fffdf7 0%, #f1e3bf 62%, #d4ba81 100%)",
                          filter:
                            "drop-shadow(-3px -3px 5px rgba(43,29,20,0.3))",
                        }}
                      />
                    </div>
                  </>
                )}
              </section>

              {/* REAL-TIME 3D TURNING LEAF */}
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
                    <div
                      style={{ backfaceVisibility: "hidden" }}
                      className={cn(
                        "absolute inset-0 flex flex-col justify-between overflow-hidden border border-[#b99b63] p-3.5 text-[#1a0f08] shadow-[0_26px_55px_-14px_rgba(26,15,8,0.42)] sm:p-4",
                        flipSession.dir === "next"
                          ? "haru-page-curve-right rounded-r-xl border-l-0"
                          : "haru-page-curve-left rounded-l-xl border-r-0",
                      )}
                    >
                      <div
                        ref={frontShadeRef}
                        style={{ opacity: 0 }}
                        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-l from-[#1a0f08]/30 via-white/25 to-[#1a0f08]/14"
                      />
                      <div className="relative z-10 flex items-center justify-between border-b border-[#d9c79c]/90 pb-2">
                        <span className="text-[11px] font-extrabold text-[#b33022] uppercase">
                          {flipSession.dir === "next"
                            ? spreads[flipSession.fromIdx]?.rightTitle
                            : spreads[flipSession.fromIdx]?.chapterLabel}
                        </span>
                        <span className="text-xs font-extrabold text-[#5e4124]">
                          Tờ {flipSession.fromIdx + 1}/{spreads.length}
                        </span>
                      </div>
                      <div className="relative z-10 my-3.5 flex-1">
                        {flipSession.dir === "next"
                          ? spreads[flipSession.fromIdx]?.renderRight(snapshotCtx)
                          : spreads[flipSession.fromIdx]?.renderLeft(snapshotCtx)}
                      </div>
                    </div>

                    <div
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg) translateZ(1px)",
                      }}
                      className={cn(
                        "absolute inset-0 flex flex-col justify-between overflow-hidden border border-[#b99b63] p-3.5 text-[#1a0f08] shadow-[0_26px_55px_-14px_rgba(26,15,8,0.42)] sm:p-4",
                        flipSession.dir === "next"
                          ? "haru-page-curve-left rounded-l-xl border-r-0"
                          : "haru-page-curve-right rounded-r-xl border-l-0",
                      )}
                    >
                      <div
                        ref={backShadeRef}
                        style={{ opacity: 0 }}
                        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-[#1a0f08]/25 via-white/22 to-[#1a0f08]/14"
                      />
                      <div className="relative z-10 flex items-center justify-between border-b border-[#d9c79c]/90 pb-2">
                        <span className="text-[11px] font-extrabold text-[#b33022] uppercase">
                          {flipSession.dir === "next"
                            ? spreads[flipSession.toIdx]?.chapterLabel
                            : spreads[flipSession.toIdx]?.rightTitle}
                        </span>
                        <span className="text-xs font-extrabold text-[#5e4124]">
                          Tờ {flipSession.toIdx + 1}/{spreads.length}
                        </span>
                      </div>
                      <div className="relative z-10 my-3.5 flex-1">
                        {flipSession.dir === "next"
                          ? spreads[flipSession.toIdx]?.renderLeft(snapshotCtx)
                          : spreads[flipSession.toIdx]?.renderRight(snapshotCtx)}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* MOBILE SINGLE-PAGE SWIPE + INK NOTEBOOK (< 1024px) */
          <div
            className="space-y-2.5"
            onTouchStart={(e) => {
              if (inkMode) return;
              touchSwipeRef.current = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY,
              };
            }}
            onTouchEnd={(e) => {
              if (inkMode) return;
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
                "haru-page-curve-right relative overflow-hidden rounded-2xl border border-[#b99b63] p-4 text-[#1a0f08] shadow-md sm:p-5",
                mobileAnimDir === "next" && "animate-notebook-sheet-next",
                mobileAnimDir === "prev" && "animate-notebook-sheet-prev",
              )}
            >
              <NotebookInkOverlay
                storageKey={`haru_ink_${lesson.id}_${currentSpread.id}_${mobileHalf}`}
                active={inkMode}
                penColor={penColor}
                undoSignal={inkUndoSignal}
                clearSignal={inkClearSignal}
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#d9c79c] pb-2">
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

              <div className="relative z-10 py-3">
                {mobileHalf === "left"
                  ? currentSpread.renderLeft(liveCtx)
                  : currentSpread.renderRight(liveCtx)}
              </div>

              <div className="relative z-10 flex items-center justify-between gap-2 border-t border-[#d9c79c] pt-2.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={safeIdx === 0 && mobileHalf === "left"}
                  onClick={handleMobilePrev}
                  className="min-h-9"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Trang trước
                </Button>
                <Button
                  type="button"
                  size="sm"
                  disabled={safeIdx >= spreads.length - 1 && mobileHalf === "right"}
                  onClick={handleMobileNext}
                  className="min-h-9"
                >
                  Lật trang sau
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </NotebookHardcoverShell>
    </div>
  );
}
