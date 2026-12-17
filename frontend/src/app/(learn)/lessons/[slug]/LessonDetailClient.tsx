"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";
import { useCallback, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Check,
  CheckCircle2,
  Circle,
  Crown,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck2,
  Gamepad2,
  Layers,
  Lock,
  MessageSquare,
  Sparkles,
  XCircle,
} from "lucide-react";
import { apiGet, apiPost } from "@/lib/api-client";
import { celebrateBambooSakura } from "@/lib/celebrate-motion";
import { JLPT_LEVEL_INFO } from "@/lib/curriculum-meta";
import { getGrammarTierMeta } from "@/lib/grammar-tier";
import { ScholarHeroScroll } from "@/components/japanese/BambooMotifs";
import {
  GrammarDeepBreakdown,
  GrammarExamplesRuledList,
  GrammarFormulaRibbon,
} from "@/components/japanese/GrammarDeepBreakdown";
import { LessonNotebook } from "@/components/japanese/LessonNotebook";
import { HankoSeal } from "@/components/japanese/HaruCraftMotifs";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { ProPaywallCard } from "@/components/pro-paywall";

const LessonAudioStudio = dynamic(
  () =>
    import("@/components/japanese/LessonAudioStudio").then(
      (m) => m.LessonAudioStudio,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[300px] animate-pulse rounded-3xl border border-[#dfd2b5] bg-[#faf4e4]/70" />
    ),
  },
);

const KanjiWritingStudio = dynamic(
  () =>
    import("@/components/japanese/KanjiWritingStudio").then(
      (m) => m.KanjiWritingStudio,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-[380px] animate-pulse rounded-3xl border border-[#e4dfd1] bg-[#fbfaf7]" />
    ),
  },
);
import { PitchAccentBadge } from "@/components/japanese/PitchAccentBadge";
import { SpeakButton } from "@/components/japanese/SpeakButton";

const VocabFlashcards = dynamic(
  () =>
    import("@/components/vocabulary/VocabFlashcards").then(
      (m) => m.VocabFlashcards,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] animate-pulse rounded-3xl border border-[#dfd2b5] bg-[#faf4e4]/70" />
    ),
  },
);

const VocabGames = dynamic(
  () =>
    import("@/components/vocabulary/VocabGames").then((m) => m.VocabGames),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] animate-pulse rounded-3xl border border-[#dfd2b5] bg-[#faf4e4]/70" />
    ),
  },
);
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { ApiEnvelope, GrammarExercise, Kanji, LessonDetail } from "@/types";
import { cn } from "@/lib/utils";

const OPTION_LETTERS = ["A", "B", "C", "D"];

export function LessonDetailClient({
  slug,
  initialEnvelope,
  initialKanji,
}: {
  slug: string;
  initialEnvelope: ApiEnvelope<LessonDetail> | null;
  initialKanji?: Kanji[] | null;
}) {
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  // Strict 4-part separation: ONLY show the active tab!
  const [viewMode, setViewMode] = useState<"notebook" | "scroll">("notebook");
  const [activeTab, setActiveTab] = useState<
    "vocab" | "grammar" | "exercise" | "kanji"
  >("vocab");
  const [vocabMode, setVocabMode] = useState<"table" | "flashcard" | "games">(
    "table",
  );

  const [visitedTabs, setVisitedTabs] = useState<Set<string>>(
    new Set(["vocab"]),
  );
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string>
  >({});
  const [exerciseResults, setExerciseResults] = useState<
    Record<
      string,
      { isCorrect: boolean; correctAnswer: string; explanation: string }
    >
  >({});
  const [commentText, setCommentText] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [hideVocabMeaning, setHideVocabMeaning] = useState(false);
  const [revealedVocabIds, setRevealedVocabIds] = useState<Set<string>>(
    () => new Set(),
  );

  const { data, isLoading, error } = useQuery({
    queryKey: ["lesson", slug, session?.accessToken],
    queryFn: () =>
      apiGet<LessonDetail>(`/lessons/${slug}`, session?.accessToken),
    initialData: !session?.accessToken
      ? (initialEnvelope ?? undefined)
      : undefined,
    placeholderData: (prev) => prev ?? (initialEnvelope ?? undefined),
    enabled: Boolean(slug),
  });

  const lesson = data?.data ?? initialEnvelope?.data;
  const showLoading = isLoading && !lesson;

  const { data: allocatedLessonKanji } = useQuery({
    queryKey: ["lesson-kanji", lesson?.id],
    queryFn: async () => {
      const firstPage = await apiGet<Kanji[]>(
        `/kanji?lessonId=${lesson!.id}&page=1&limit=100`,
      );
      const totalPages = firstPage.meta?.totalPages ?? 1;
      if (totalPages <= 1) {
        return firstPage.data;
      }
      const nextPage = await apiGet<Kanji[]>(
        `/kanji?lessonId=${lesson!.id}&page=2&limit=100`,
      );
      return [...firstPage.data, ...nextPage.data];
    },
    initialData: initialKanji ?? undefined,
    enabled: Boolean(lesson?.id && lesson.order >= 11),
  });

  const completeMutation = useMutation({
    mutationFn: () =>
      apiPost(
        "/progress/complete",
        { lessonId: lesson!.id, status: "COMPLETED" },
        session?.accessToken,
      ),
    onSuccess: () => {
      setFeedbackMsg(
        "Đã hoàn thành bài học! Phần thưởng của bạn: +100 XP & +50 điểm Sakura 🌸",
      );
      void celebrateBambooSakura("grand");
      queryClient.invalidateQueries({ queryKey: ["lesson", slug] });
      queryClient.invalidateQueries({ queryKey: ["progress-summary"] });
    },
  });

  const enrollSrsMutation = useMutation({
    mutationFn: () =>
      apiPost<{ enrolled: number }>(
        `/srs/enroll/${lesson!.id}`,
        {},
        session?.accessToken,
      ),
    onSuccess: (res) => {
      setFeedbackMsg(
        `Đã nạp ${res.data.enrolled} từ vựng Bài ${String(lesson!.order).padStart(2, "0")} vào lịch ôn FSRS!`,
      );
      queryClient.invalidateQueries({ queryKey: ["srs-due"] });
      queryClient.invalidateQueries({ queryKey: ["progress-summary"] });
    },
  });

  const checkSingleMutation = useMutation({
    mutationFn: (payload: { exerciseId: string; answer: string }) =>
      apiPost<{
        exerciseId: string;
        isCorrect: boolean;
        correctAnswer: string;
        explanation: string;
      }>("/grammar/exercises/check", payload, session?.accessToken),
    onSuccess: (res) => {
      setExerciseResults((prev) => ({
        ...prev,
        [res.data.exerciseId]: res.data,
      }));
    },
  });

  const checkAllMutation = useMutation({
    mutationFn: async (items: GrammarExercise[]) => {
      const checks = await Promise.all(
        items
          .filter((ex) => Boolean(selectedAnswers[ex.id]))
          .map((ex) =>
            apiPost<{
              exerciseId: string;
              isCorrect: boolean;
              correctAnswer: string;
              explanation: string;
            }>("/grammar/exercises/check", {
              exerciseId: ex.id,
              answer: selectedAnswers[ex.id],
            }, session?.accessToken),
          ),
      );
      return checks;
    },
    onSuccess: (responses) => {
      const next: Record<
        string,
        { isCorrect: boolean; correctAnswer: string; explanation: string }
      > = {};
      for (const r of responses) {
        next[r.data.exerciseId] = r.data;
      }
      setExerciseResults((prev) => ({ ...prev, ...next }));
    },
  });

  const commentMutation = useMutation({
    mutationFn: (body: string) =>
      apiPost(`/lessons/${slug}/comments`, { body }, session?.accessToken),
    onSuccess: () => {
      setCommentText("");
      queryClient.invalidateQueries({ queryKey: ["lesson", slug] });
    },
  });

  const syncTab = useCallback(
    (tab: "vocab" | "grammar" | "exercise" | "kanji") => {
      setActiveTab(tab);
      setVisitedTabs((prev) => new Set(prev).add(tab));
    },
    [],
  );

  const handleAnswerExercise = useCallback(
    (exerciseId: string, answer: string) => {
      setSelectedAnswers((prev) => ({
        ...prev,
        [exerciseId]: answer,
      }));
      checkSingleMutation.mutate({ exerciseId, answer });
    },
    [checkSingleMutation],
  );

  const handleSelectNotebookExercise = useCallback(
    (exerciseId: string, answer: string) => {
      setSelectedAnswers((prev) => ({
        ...prev,
        [exerciseId]: answer,
      }));
    },
    [],
  );

  const handleResetExercises = useCallback(() => {
    setSelectedAnswers({});
    setExerciseResults({});
  }, []);

  const switchLessonViewMode = useCallback((nextMode: "notebook" | "scroll") => {
    setViewMode(nextMode);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("haru-lesson-view-mode", {
          detail: { mode: nextMode, path: window.location.pathname },
        }),
      );
    }
  }, []);

  if (showLoading) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-4 p-6">
        <div className="rounded-2xl border border-[#cbb78c] bg-[#fdf9ee] p-6">
          <h1 className="text-xl font-extrabold text-[#1a0f08] sm:text-2xl">
            Chi tiết bài học tiếng Nhật JLPT N5 → N1
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#6b4f39] sm:text-sm">
            Bài học tích hợp đầy đủ từ vựng có cao độ Pitch Accent, ngữ pháp 4 tầng giải thích chi tiết bằng tiếng Việt, hội thoại Neural tự nhiên và bài kiểm tra củng cố kiến thức.
          </p>
        </div>
        <div className="h-[560px] animate-pulse rounded-2xl border border-[#e6e4db] bg-white p-10 text-center text-sm text-[#666e67]">
          Đang tải bài học...
        </div>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        <h1 className="text-base font-bold">Không tìm thấy bài học</h1>
        <p className="mt-1">Không tìm thấy bài học hoặc lỗi kết nối API.</p>
      </div>
    );
  }

  const allExercises: GrammarExercise[] = lesson.grammar.flatMap(
    (g) => g.exercises ?? [],
  );
  const totalVocab = lesson.totalVocabularyCount ?? lesson.vocabulary.length;
  const totalGrammar = lesson.totalGrammarCount ?? lesson.grammar.length;
  const totalExercises = lesson.totalExerciseCount ?? allExercises.length;

  const answeredCount = allExercises.filter(
    (ex) => Boolean(selectedAnswers[ex.id]),
  ).length;
  const checkedCount = Object.keys(exerciseResults).length;
  const correctExerciseCount = Object.values(exerciseResults).filter(
    (r) => r.isCorrect,
  ).length;
  const isCompleted = lesson.userProgress?.status === "COMPLETED";

  const lessonKanji: Kanji[] = (() => {
    if (allocatedLessonKanji && allocatedLessonKanji.length > 0) {
      return allocatedLessonKanji;
    }
    const map = new Map<string, Kanji>();
    for (const v of lesson.vocabulary) {
      for (const k of v.kanji ?? []) {
        const existing = map.get(k.char);
        const vocabRef = {
          id: v.id,
          word: v.word,
          reading: v.reading,
          meaningVi: v.meaningVi,
        };
        if (!existing) {
          map.set(k.char, {
            ...k,
            vocabulary: [vocabRef],
          });
        } else if (
          existing.vocabulary &&
          !existing.vocabulary.some((item) => item.id === v.id)
        ) {
          existing.vocabulary = [...existing.vocabulary, vocabRef];
        }
      }
    }
    return Array.from(map.values());
  })();

  const partsDone = isCompleted ? 4 : visitedTabs.size;

  const switchTab = (tab: "vocab" | "grammar" | "exercise" | "kanji") => {
    setActiveTab(tab);
    setVisitedTabs((prev) => new Set(prev).add(tab));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const kanjiStudioNode = (
    <KanjiWritingStudio
      items={lessonKanji}
      badgeLabel={`Bài ${String(lesson.order).padStart(2, "0")} · ${lesson.course.level}`}
      title={`Chữ Hán trong Bài ${String(lesson.order).padStart(2, "0")}`}
      subtitle="Tập viết trực tiếp từng nét và xem bộ thủ Khang Hi của từng chữ."
      emptyText="Bài học này chưa có chữ Kanji mở khóa."
      footerAction={
        <Link
          href="/kanji?mode=radical"
          className="inline-flex w-full items-center justify-center rounded-xl border border-[#e4dfd1] bg-[#fbfaf7] px-3 py-2 text-xs font-semibold text-[#26563e] transition hover:border-[#26563e] hover:bg-[#e9f0e7]"
        >
          Luyện thêm Kanji theo Bộ thủ Kangxi →
        </Link>
      }
    />
  );

  if (viewMode === "notebook") {
    return (
      <div className="flex min-h-dvh w-full flex-col items-center justify-center px-2.5 py-2 text-[#f6eedb] sm:px-5 sm:py-3">
        <div className="mx-auto w-full max-w-[960px] space-y-1.5">
          {/* Ultra-minimal floating studio header: Back + H1 + Badge + Next Lesson */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2">
              <Link
                href={`/courses?level=${lesson.course.level}`}
                className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs font-bold text-[#e6d7c4] transition hover:bg-white/15 hover:text-white sm:px-3"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Lộ trình
              </Link>
              <h1 className="min-w-0 truncate text-sm font-extrabold tracking-tight text-[#fff9eb] sm:text-base">
                {lesson.title}
              </h1>
              {lesson.locked || lesson.isPro ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#e7c782]/40 bg-[#e7c782]/15 px-2 py-0.5 text-[10px] font-extrabold text-[#f7dca0] sm:px-2.5 sm:text-[10.5px]">
                  {lesson.locked ? (
                    <Lock className="h-3 w-3" />
                  ) : (
                    <Crown className="h-3 w-3" />
                  )}
                  <span className="sm:hidden">{lesson.locked ? "PRO" : "PRO"}</span>
                  <span className="hidden sm:inline">
                    {lesson.locked ? "KHÓA PRO · XEM TRƯỚC" : "HARU PRO"}
                  </span>
                </span>
              ) : (
                <span className="shrink-0 rounded-full border border-[#6cb88a]/40 bg-[#2a543d]/60 px-2 py-0.5 text-[10px] font-extrabold text-[#d6f5df] sm:px-2.5 sm:text-[10.5px]">
                  MIỄN PHÍ
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs">
              {feedbackMsg && (
                <span className="rounded-full border border-[#6cb88a]/40 bg-[#2a543d]/70 px-3 py-0.5 text-[11px] font-bold text-[#e9f7ed]">
                  {feedbackMsg}
                </span>
              )}
              {lesson.nextLessons &&
                lesson.nextLessons.length > 0 &&
                !lesson.locked && (
                  <Link
                    href={`/lessons/${lesson.nextLessons[0].slug}`}
                    className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-bold text-[#e6d7c4] transition hover:bg-white/15 hover:text-white sm:inline-flex"
                  >
                    Bài tiếp <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
            </div>
          </div>

          <LessonNotebook
            lesson={lesson}
            lessonKanji={lessonKanji}
            allExercises={allExercises}
            totalVocab={totalVocab}
            totalGrammar={totalGrammar}
            totalExercises={totalExercises}
            activeTab={activeTab}
            vocabMode={vocabMode}
            setVocabMode={setVocabMode}
            visitedTabs={visitedTabs}
            hasToken={Boolean(session?.accessToken)}
            studentName={session?.user?.name || "Học viên Haru"}
            isCompleted={isCompleted}
            enrollSrsPending={enrollSrsMutation.isPending}
            onEnrollSrs={() => enrollSrsMutation.mutate()}
            selectedAnswers={selectedAnswers}
            exerciseResults={exerciseResults}
            checkAllPending={checkAllMutation.isPending}
            completePending={completeMutation.isPending}
            onAnswerExercise={handleSelectNotebookExercise}
            onResetExercises={handleResetExercises}
            onCheckAll={() => checkAllMutation.mutate(allExercises)}
            onCompleteLesson={() => completeMutation.mutate()}
            onSyncTab={syncTab}
            onOpenScrollMode={() => switchLessonViewMode("scroll")}
            kanjiStudio={kanjiStudioNode}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#6b4f39]">
        <Link href="/courses" className="hover:text-[#1a0f08]">
          Lộ trình học
        </Link>
        <span>/</span>
        <Link
          href={`/courses?level=${lesson.course.level}`}
          className="hover:text-[#1a0f08]"
        >
          JLPT {lesson.course.level}
        </Link>
        <span>/</span>
        <span className="font-bold text-[#1a0f08]">
          Bài {String(lesson.order).padStart(2, "0")}
        </span>
      </div>

      {/* Bamboo Scholar Lesson Banner */}
      <ScholarHeroScroll
        sealKanji={lesson.course.level}
        eyebrow={isCompleted ? "ĐÃ HOÀN THÀNH" : "GIÁO TRÌNH CHÍNH"}
        badges={
          lesson.locked || lesson.isPro ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#d1b479] bg-[#f6ebd0] px-2.5 py-0.5 text-[11px] font-extrabold text-[#7e541c]">
              {lesson.locked ? (
                <Lock className="h-3 w-3 text-[#b33022]" />
              ) : (
                <Crown className="h-3 w-3" />
              )}
              {lesson.locked ? "KHÓA PRO · XEM TRƯỚC" : "HARU PRO"}
            </span>
          ) : (
            <span className="rounded-full border border-[#a8c0a8] bg-[#e6efe5] px-2.5 py-0.5 text-[11px] font-extrabold text-[#2a543d]">
              MIỄN PHÍ
            </span>
          )
        }
        title={lesson.title}
        description={
          <div className="space-y-2.5">
            {lesson.summary && <p>{lesson.summary}</p>}
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#2b1d14]">
              <span className="rounded-lg border border-[#cbb78c] bg-[#f6ebd0] px-2.5 py-1">
                {totalVocab} từ vựng
              </span>
              <span className="rounded-lg border border-[#cbb78c] bg-[#f6ebd0] px-2.5 py-1">
                {totalGrammar} mẫu ngữ pháp
              </span>
              <span className="rounded-lg border border-[#cbb78c] bg-[#f6ebd0] px-2.5 py-1">
                {totalExercises} bài tập
              </span>
              {lessonKanji.length > 0 && (
                <span className="rounded-lg border border-[#cbb78c] bg-[#f6ebd0] px-2.5 py-1">
                  {lessonKanji.length} Kanji
                </span>
              )}
              {lesson.lessonTest && (
                <span className="rounded-lg border border-[#b33022]/35 bg-[#fae8e3] px-2.5 py-1 text-[#b33022]">
                  Kiểm tra {lesson.lessonTest._count.questions} câu
                </span>
              )}
            </div>
          </div>
        }
        rightPanel={
          <div className="hidden items-center justify-end lg:flex">
            <div className="bamboo-tube-grain flex items-center gap-4 rounded-2xl px-4 py-3 text-right">
              <div
                className="text-xs font-bold tracking-[0.35em] text-[#6b4f39] select-none"
                style={{ writingMode: "vertical-rl" }}
              >
                第{String(lesson.order).padStart(2, "0")}課
              </div>
              <HaruSticker
                id={JLPT_LEVEL_INFO[lesson.course.level]?.sticker ?? "sakura"}
                size="md"
              />
              <div>
                <div className="text-xs font-extrabold tracking-widest text-[#b33022] uppercase">
                  {lesson.course.level}
                </div>
                <div className="text-5xl leading-none font-black tracking-tight text-[#1a0f08]">
                  {String(lesson.order).padStart(2, "0")}
                </div>
              </div>
            </div>
          </div>
        }
      />

      {feedbackMsg && (
        <div className="rounded-xl border border-[#cfe0cb] bg-[#e9f0e7] px-4 py-2.5 text-xs font-semibold text-[#2b5d44]">
          {feedbackMsg}
        </div>
      )}

      {/* Bamboo Scroll Long-Form View (when switched from Notebook Studio via "Dạng cuộn") */}
          {/* 4-Part Bamboo Slip Notebook Index Switcher + Notebook Switch */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#cbb78c] bg-[#efe3c6]/90 p-1.5 shadow-2xs sm:gap-2">
            <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto sm:flex-wrap sm:gap-2">
              {(
                [
                  {
                    key: "vocab",
                    jpNum: "〇一",
                    label: `Từ vựng (${totalVocab})`,
                  },
                  {
                    key: "grammar",
                    jpNum: "〇二",
                    label: `Ngữ pháp (${totalGrammar})`,
                  },
                  {
                    key: "exercise",
                    jpNum: "〇三",
                    label: `Bài tập (${totalExercises})`,
                  },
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
                  onClick={() => switchTab(t.key)}
                  className={cn(
                    "inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold whitespace-nowrap transition cursor-pointer active:scale-[0.98] sm:gap-2 sm:px-4 sm:text-sm",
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
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => switchLessonViewMode("notebook")}
              className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-xl border border-[#2a543d] bg-[#2a543d] px-3 py-1.5 text-xs font-extrabold text-[#fff9eb] shadow-2xs transition hover:bg-[#1e3e2c] cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Mở vở 3D
            </button>
          </div>

          {/* Main 2-column Scroll Layout */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left Main Content (8 cols): ONLY renders activeTab! */}
        <div className="space-y-6 lg:col-span-8">
          {/* PART 1: TỪ VỰNG */}
          {activeTab === "vocab" && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#1c241e]">
                  <span className="mr-2 font-semibold text-[#666e67]">01</span>
                  Từ vựng bài học
                </h2>

                {!lesson.locked && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setHideVocabMeaning((v) => !v);
                        setRevealedVocabIds(new Set());
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                        hideVocabMeaning
                          ? "border-[#c9372c] bg-[#fdf3f1] text-[#c9372c]"
                          : "border-[#e2dcd0] bg-white text-[#171c21] hover:border-[#cfa96b]",
                      )}
                    >
                      {hideVocabMeaning ? (
                        <EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                      {hideVocabMeaning ? "Hiện toàn bộ nghĩa" : "Che nghĩa (Tự kiểm tra)"}
                    </button>
                    {session?.accessToken && (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={enrollSrsMutation.isPending}
                        onClick={() => enrollSrsMutation.mutate()}
                        className="border-[#cfe0cb] text-xs font-bold text-[#2b5d44] hover:bg-[#e9f0e7]"
                      >
                        <BrainCircuit className="h-3.5 w-3.5" />
                        {enrollSrsMutation.isPending
                          ? "Đang nạp SRS..."
                          : "Nạp toàn bộ vào SRS"}
                      </Button>
                    )}
                    <div className="inline-flex rounded-xl border border-[#e6e4db] bg-[#f1efe8] p-1">
                      {(
                        [
                          { id: "table", label: "Danh sách", icon: BookOpen },
                          { id: "flashcard", label: "Flashcard", icon: Layers },
                          { id: "games", label: "Trò chơi", icon: Gamepad2 },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setVocabMode(m.id)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer",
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
                  </div>
                )}
              </div>

              {vocabMode === "table" || lesson.locked ? (
                <Card>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-[#dfd8c7] bg-[#f8f5ec] text-xs font-bold tracking-wider text-[#58635a] uppercase">
                            <th className="px-5 py-3.5">Từ vựng</th>
                            <th className="px-4 py-3.5">Cách đọc</th>
                            <th className="px-4 py-3.5">Hán-Việt</th>
                            <th className="px-4 py-3.5">Nghĩa &amp; Ví dụ</th>
                            <th className="px-5 py-3.5 text-right">Nghe</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#efede6]">
                          {lesson.vocabulary.map((v) => {
                            const isMasked =
                              hideVocabMeaning && !revealedVocabIds.has(v.id);
                            const canConjugate =
                              v.word.length >= 2 &&
                              /[うくぐすつぬぶむるい]$/.test(v.reading || v.word) &&
                              !/^(これ|それ|あれ|どれ|はい|いいえ)$/.test(v.word);
                            return (
                              <tr key={v.id} className="hover:bg-[#fbfaf7]">
                                <td className="px-5 py-3.5">
                                  <div className="text-base font-bold text-[#1c241e]">
                                    {v.word}
                                  </div>
                                  {v.kanji && v.kanji.length > 0 && (
                                    <div className="mt-1 flex flex-wrap gap-1">
                                      {v.kanji.map((k) => (
                                        <button
                                          key={k.id}
                                          type="button"
                                          onClick={() => switchTab("kanji")}
                                          title={`Luyện viết ${k.char} (${k.sinoVi})`}
                                          className="rounded border border-[#e4dfd1] bg-[#fbfaf7] px-1.5 py-0.5 text-[10px] font-bold text-[#2b5d44] hover:border-[#2b5d44] hover:bg-[#e9f0e7] cursor-pointer"
                                        >
                                          {k.char}
                                        </button>
                                      ))}
                                    </div>
                                  )}
                                </td>
                                <td className="px-4 py-3.5 text-sm">
                                  <div className="font-semibold text-[#26563e]">
                                    {v.reading}
                                  </div>
                                  {v.romaji && (
                                    <div className="text-xs text-[#6e776f]">
                                      {v.romaji}
                                    </div>
                                  )}
                                  <PitchAccentBadge
                                    reading={v.reading}
                                    pitchPattern={v.pitchPattern}
                                    compact
                                    className="mt-1"
                                  />
                                </td>
                                <td className="px-4 py-3.5 text-xs font-bold text-[#966a1d] sm:text-sm">
                                  {v.sinoVi || "—"}
                                </td>
                                <td className="px-4 py-3.5 text-sm">
                                  {isMasked ? (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setRevealedVocabIds((prev) => {
                                          const next = new Set(prev);
                                          next.add(v.id);
                                          return next;
                                        })
                                      }
                                      className="inline-flex items-center gap-1 rounded-md border border-dashed border-[#cfa96b] bg-[#faf8f4] px-2.5 py-1 text-xs font-semibold text-[#8a5216] hover:bg-[#f4ede0] cursor-pointer"
                                    >
                                      <Eye className="h-3 w-3" /> Bấm để kiểm tra nghĩa
                                    </button>
                                  ) : (
                                    <>
                                      <div className="font-semibold text-[#18211a]">
                                        {v.meaningVi}
                                      </div>
                                      {v.exampleJp && (
                                        <div className="mt-0.5 text-[13.5px] text-[#58635a]">
                                          {v.exampleJp}
                                        </div>
                                      )}
                                    </>
                                  )}
                                </td>
                                <td className="px-5 py-3.5 text-right">
                                  <div className="inline-flex items-center justify-end gap-1">
                                    {canConjugate && (
                                      <Link
                                        href={`/conjugation?word=${encodeURIComponent(v.word)}`}
                                        title={`Mở phòng chia thể cho ${v.word}`}
                                        className="hidden rounded-[4px] border border-[#f0d0cb] bg-[#fdf3f1] px-2 py-1 text-[10.5px] font-semibold text-[#c9372c] hover:bg-[#fae6e2] sm:inline-block"
                                      >
                                        Chia thể
                                      </Link>
                                    )}
                                    <Link
                                      href={`/search?q=${encodeURIComponent(v.word)}`}
                                      title={`Tra cứu sâu "${v.word}"`}
                                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#5c636a] hover:bg-[#f4efe2] hover:text-[#171c21]"
                                    >
                                      <ExternalLink className="h-3.5 w-3.5" />
                                    </Link>
                                    <SpeakButton
                                      text={v.reading || v.word}
                                      className="h-8 w-8 border-0 bg-transparent text-[#7a6434] hover:bg-[#f4efe2] hover:text-[#1c241e]"
                                    />
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#efede6] px-5 py-3.5 text-xs">
                      {lesson.locked ? (
                        <>
                          <span className="text-[#7a827b]">
                            Xem trước 2 / {totalVocab} từ. Mở khóa Pro để học đủ{" "}
                            {totalVocab} từ, Flashcard & Game.
                          </span>
                          <Link
                            href="/pricing"
                            className="font-bold text-[#2b5d44] hover:underline"
                          >
                            Mở khóa {totalVocab} từ →
                          </Link>
                        </>
                      ) : (
                        <>
                          <span className="text-[#7a827b]">
                            Hoàn thành từ vựng và chuyển sang phần 02 Ngữ pháp.
                          </span>
                          <Button size="sm" onClick={() => switchTab("grammar")}>
                            Tiếp tục: 02 Ngữ pháp →
                          </Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : vocabMode === "flashcard" ? (
                <VocabFlashcards items={lesson.vocabulary} />
              ) : (
                <VocabGames items={lesson.vocabulary} />
              )}

              {lesson.locked && (
                <ProPaywallCard
                  title={`Bài ${String(lesson.order).padStart(2, "0")} thuộc gói Haru Pro`}
                  description={`Tài khoản miễn phí chỉ truy cập đầy đủ 3 bài N5 đầu tiên (Bài 01–03). Bạn đang xem trước 2/${totalVocab} từ — nâng cấp Haru Pro để mở trọn ${totalVocab} từ vựng, ${totalGrammar} mẫu ngữ pháp và ${totalExercises} bài tập của bài này.`}
                />
              )}
            </section>
          )}

          {/* PART 2: NGỮ PHÁP */}
          {activeTab === "grammar" && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#1c241e]">
                  <span className="mr-2 font-semibold text-[#666e67]">02</span>
                  Ngữ pháp chi tiết
                </h2>
                <span className="text-xs text-[#7a827b]">
                  {totalGrammar} mẫu · Cơ bản → Ứng dụng → Nâng cao
                </span>
              </div>

              {lesson.locked ? (
                <div className="rounded-2xl border border-[#e2dac8] bg-[#f4efe2]/75 p-6 sm:p-8">
                  <span className="inline-block rounded-md bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#9b7022]">
                    HARU PRO
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#1c241e]">
                    Bạn đã sẵn sàng học sâu hơn?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#586059]">
                    Mở khóa toàn bộ {totalGrammar} mẫu ngữ pháp giải thích chi
                    tiết và {totalExercises} bài tập của bài này cùng Haru Pro.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#39423a]">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#2b5d44]" />
                      {totalGrammar} mẫu ngữ pháp kèm cấu trúc & lưu ý dễ nhầm
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#2b5d44]" />
                      {totalExercises} bài tập tự luyện + 10 câu kiểm tra cuối
                      bài
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#2b5d44]" />
                      Toàn bộ {totalVocab} từ vựng, flashcard và trò chơi
                    </li>
                  </ul>
                  <Link href="/pricing" className="mt-5 block">
                    <Button size="lg" className="w-full">
                      Nâng cấp Haru Pro →
                    </Button>
                  </Link>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {lesson.grammar.map((g, idx) => {
                      const tierMeta = getGrammarTierMeta(g.difficulty);
                      const stepNumber = String(g.orderIndex ?? idx + 1).padStart(
                        2,
                        "0",
                      );
                      return (
                        <Card
                          key={g.id}
                          className="overflow-hidden border-[#cbb78c] bg-[#fdfaf0]"
                        >
                          <CardContent className="space-y-4 p-5 sm:p-6">
                            <div className="space-y-2 border-b border-[#dfd0ab] pb-3.5">
                              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-2.5">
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
                                </div>
                                <Link
                                  href={`/search?type=grammar&q=${encodeURIComponent(g.pattern)}`}
                                  className="inline-flex items-center gap-1 rounded-md border border-[#e2dcd0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1e6b52] hover:border-[#1e6b52]"
                                >
                                  Tra sâu &amp; ví dụ mở rộng <ExternalLink className="h-3 w-3" />
                                </Link>
                              </div>

                              <h3 className="font-jp text-lg font-extrabold text-[#1a0f08] sm:text-xl">
                                {g.pattern}
                              </h3>

                              <div className="text-sm font-bold text-[#2a543d]">
                                <span className="font-semibold text-[#6b4f39]">
                                  Ý nghĩa:{" "}
                                </span>
                                {g.meaningVi}
                              </div>

                              {g.structure && (
                                <GrammarFormulaRibbon structure={g.structure} />
                              )}
                            </div>

                            <GrammarDeepBreakdown
                              explanation={g.explanation}
                              layout="split"
                            />

                            {Array.isArray(g.examples) &&
                              g.examples.length > 0 && (
                                <GrammarExamplesRuledList
                                  examples={g.examples}
                                />
                              )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>

                  {/* Hội thoại mẫu theo chủ đề (会話 - Kaiwa) */}
                  {Array.isArray(lesson.content?.dialogue) &&
                    lesson.content.dialogue.length > 0 && (
                      <div className="space-y-4">
                        <LessonAudioStudio
                          dialogue={lesson.content.dialogue}
                          dialogues={lesson.content.dialogues}
                          passage={lesson.content.passage}
                          mode="both"
                        />
                        {lesson.content?.cultureTip && (
                          <div className="rounded-xl bg-[#f4efe2]/75 px-4 py-3 text-xs text-[#5c5340]">
                            <span className="font-bold">Góc văn hóa Nhật Bản: </span>
                            {lesson.content.cultureTip}
                          </div>
                        )}
                      </div>
                    )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <Button
                      variant="outline"
                      onClick={() => switchTab("vocab")}
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Quay lại 01 Từ vựng
                    </Button>
                    <Button onClick={() => switchTab("exercise")}>
                      Đã hiểu ngữ pháp → Làm 03 Bài tập ({totalExercises} câu)
                    </Button>
                  </div>
                </>
              )}
            </section>
          )}

          {/* PART 3: BÀI TẬP & KIỂM TRA CUỐI BÀI */}
          {activeTab === "exercise" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#1c241e]">
                  <span className="mr-2 font-semibold text-[#666e67]">03</span>
                  Bài tập chi tiết theo từng ngữ pháp
                </h2>
                <span className="text-xs font-semibold text-[#2b5d44]">
                  {lesson.locked
                    ? "NỘI DUNG PRO"
                    : `Đúng: ${correctExerciseCount} / ${checkedCount} đã kiểm tra (${allExercises.length} câu)`}
                </span>
              </div>

              {lesson.locked ? (
                <Card>
                  <CardContent className="flex flex-wrap items-center justify-between gap-4 p-6">
                    <div>
                      <div className="inline-flex items-center gap-1 rounded-md bg-[#f5efe0] px-2.5 py-0.5 text-[10px] font-bold text-[#9b7022]">
                        <Lock className="h-3 w-3" /> NỘI DUNG PRO
                      </div>
                      <h3 className="mt-2 text-base font-bold text-[#1c241e]">
                        {totalExercises} bài tập ngữ pháp & bài kiểm tra cuối bài
                      </h3>
                      <p className="mt-1 text-xs text-[#666e67]">
                        Nâng cấp Haru Pro để luyện toàn bộ bài tập chi tiết và
                        xem giải thích từng câu.
                      </p>
                    </div>
                    <Link href="/pricing">
                      <Button>Nâng cấp Haru Pro →</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                <>
                  {lesson.grammar.map((g, gIdx) => {
                    const gExercises = g.exercises ?? [];
                    if (gExercises.length === 0) return null;
                    return (
                      <div key={g.id} className="space-y-3">
                        <div className="rounded-xl border border-[#d6e2d3] bg-[#e9f0e7]/65 px-4 py-2.5">
                          <div className="text-xs font-bold text-[#2b5d44]">
                            Phần {gIdx + 1}: Luyện tập mẫu「{g.pattern}」
                          </div>
                          <div className="text-[11px] text-[#526053]">
                            {g.meaningVi} · {gExercises.length} câu hỏi chi tiết
                          </div>
                        </div>

                        {gExercises.map((ex, idx) => {
                          const res = exerciseResults[ex.id];
                          return (
                            <Card key={ex.id}>
                              <CardContent className="space-y-3 p-5">
                                <div className="text-[10px] font-bold tracking-wider text-[#7a827b] uppercase">
                                  CÂU {String(idx + 1).padStart(2, "0")} · CHỌN
                                  MỘT ĐÁP ÁN
                                </div>
                                <div className="text-sm font-semibold text-[#1c241e]">
                                  {ex.prompt}
                                </div>
                                {ex.hint && (
                                  <div className="text-xs text-[#7a827b]">
                                    Gợi ý: {ex.hint}
                                  </div>
                                )}
                                <div className="grid gap-2.5 sm:grid-cols-2">
                                  {(Array.isArray(ex.options)
                                    ? ex.options
                                    : []
                                  ).map((opt, optIdx) => {
                                    const chosen =
                                      selectedAnswers[ex.id] === opt;
                                    const isCorrectOpt =
                                      res && opt === res.correctAnswer;
                                    return (
                                      <button
                                        key={opt}
                                        type="button"
                                        onClick={() =>
                                          handleAnswerExercise(ex.id, opt)
                                        }
                                        className={cn(
                                          "flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition cursor-pointer",
                                          isCorrectOpt
                                            ? "border-[#2b5d44] bg-[#e9f0e7] font-semibold text-[#2b5d44]"
                                            : chosen && res && !res.isCorrect
                                              ? "border-red-400 bg-red-50 text-red-700"
                                              : chosen
                                                ? "border-[#2b5d44] bg-[#e9f0e7]/60 font-semibold text-[#1c241e]"
                                                : "border-[#e6e4db] bg-white hover:bg-[#fbfaf7]",
                                        )}
                                      >
                                        <span
                                          className={cn(
                                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold",
                                            chosen
                                              ? "bg-[#2b5d44] text-white"
                                              : "bg-[#f3f1ea] text-[#7a827b]",
                                          )}
                                        >
                                          {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                                        </span>
                                        <span>{opt}</span>
                                      </button>
                                    );
                                  })}
                                </div>

                                {res && (
                                  <div
                                    className={cn(
                                      "rounded-xl p-3 text-xs",
                                      res.isCorrect
                                        ? "bg-[#e9f0e7] text-[#2b5d44]"
                                        : "bg-red-50 text-red-800",
                                    )}
                                  >
                                    <div className="flex items-center gap-1.5 font-bold">
                                      {res.isCorrect ? (
                                        <>
                                          <CheckCircle2 className="h-4 w-4" />{" "}
                                          Chính xác!
                                        </>
                                      ) : (
                                        <>
                                          <XCircle className="h-4 w-4" /> Đáp án
                                          đúng: {res.correctAnswer}
                                        </>
                                      )}
                                    </div>
                                    <p className="mt-1">{res.explanation}</p>
                                  </div>
                                )}
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    );
                  })}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <Button
                      variant="outline"
                      onClick={() => switchTab("grammar")}
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Quay lại 02 Ngữ pháp
                    </Button>
                    <div className="flex items-center gap-2">
                      {session?.accessToken && !isCompleted && (
                        <Button
                          variant="outline"
                          onClick={() => completeMutation.mutate()}
                          disabled={completeMutation.isPending}
                        >
                          Đánh dấu hoàn thành bài
                        </Button>
                      )}
                      {answeredCount > 0 && (
                        <Button
                          variant="secondary"
                          disabled={checkAllMutation.isPending}
                          onClick={() => checkAllMutation.mutate(allExercises)}
                        >
                          Chấm lại tất cả ({answeredCount} câu)
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* End-of-lesson Quiz Card */}
                  {lesson.lessonTest && (
                    <Card className="border-2 border-[#b99b63] bg-gradient-to-br from-[#fdf9ee] to-[#f4e8cd]">
                      <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
                        <div className="space-y-1">
                          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b33022]">
                            <FileCheck2 className="h-4 w-4" />
                            BÀI KIỂM TRA CUỐI BÀI
                          </div>
                          <div className="text-base font-bold text-[#1a0f08]">
                            {lesson.lessonTest.title}
                          </div>
                          <p className="text-xs text-[#6b4f39]">
                            Gồm {lesson.lessonTest._count.questions} câu hỏi
                            tổng hợp từ vựng & ngữ pháp của Bài{" "}
                            {String(lesson.order).padStart(2, "0")}.
                          </p>
                        </div>
                        <Link href={`/quiz/${lesson.lessonTest.id}`}>
                          <Button variant="vermilion">Làm bài kiểm tra ngay →</Button>
                        </Link>
                      </CardContent>
                    </Card>
                  )}
                </>
              )}
            </section>
          )}

          {/* PART 4: LUYỆN VIẾT KANJI THEO BÀI */}
          {activeTab === "kanji" && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#1c241e]">
                  <span className="mr-2 font-semibold text-[#666e67]">04</span>
                  {lesson.order <= 10
                    ? `Chữ Hán — Mở khóa dần từ Bài 11 (Bài ${String(lesson.order).padStart(2, "0")} thuần Kana)`
                    : `Luyện viết Kanji Bài ${String(lesson.order).padStart(2, "0")}`}
                </h2>
                <Link
                  href={
                    lesson.order <= 10
                      ? "/kanji?mode=lesson"
                      : `/kanji?mode=lesson&lessonId=${lesson.id}`
                  }
                  className="text-xs font-semibold text-[#2b5d44] hover:underline"
                >
                  {lesson.order <= 10
                    ? "Xem trước lộ trình Kanji từ Bài 11 →"
                    : "Mở ở Phòng Luyện Viết Kanji & Bộ thủ →"}
                </Link>
              </div>
              {lesson.order <= 10 ? (
                <Card className="border-2 border-[#ebd8ae] bg-gradient-to-br from-[#fffdf7] via-[#fffaf0] to-[#fdf3dc] shadow-xs">
                  <CardContent className="space-y-4 p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="warning" className="rounded-lg">
                        Giai đoạn nhập môn · Bài 01–10
                      </Badge>
                      <span className="text-xs font-semibold text-[#7b5d24]">
                        Thuần Hiragana &amp; Katakana · Chưa đưa Kanji
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#1a231c]">
                      10 bài đầu tập trung đọc thông thạo Hiragana &amp; Katakana
                    </h3>
                    <p className="max-w-2xl text-sm leading-relaxed text-[#4b564d]">
                      Để bạn đọc trôi chảy mặt chữ và ghép câu nhanh mà không bị choáng ngợp ngay tuần đầu, toàn bộ từ vựng, hội thoại và bài kiểm tra của Bài 01–10 đều viết thuần Hiragana &amp; Katakana. Từ <strong>Bài 11</strong> trở đi, Haru sẽ mở khóa dần chữ Hán đơn giản (1–4 nét như 一 二 三 人 日 月 山 川...) rồi nâng số nét tăng dần qua từng bài.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Button
                        type="button"
                        onClick={() => switchTab("vocab")}
                        className="rounded-xl bg-[#26563e] text-white hover:bg-[#1e4632]"
                      >
                        Quay lại luyện Từ vựng thuần Kana →
                      </Button>
                      <Link href="/kanji?mode=lesson">
                        <Button variant="outline" className="rounded-xl">
                          Xem lộ trình Kanji từ Bài 11
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ) : lesson.locked ? (
                <ProPaywallCard
                  title={`Luyện viết Kanji Bài ${String(lesson.order).padStart(2, "0")} thuộc gói Haru Pro`}
                  description={`Nâng cấp Haru Pro để mở khóa bảng tập viết từng nét chuẩn KanjiVG và mô hình Kanji 3D cho Bài ${String(lesson.order).padStart(2, "0")}.`}
                />
              ) : (
                <KanjiWritingStudio
                  items={lessonKanji}
                  badgeLabel={`Bài ${String(lesson.order).padStart(2, "0")} · ${lesson.course.level}`}
                  title={`Chữ Hán trong Bài ${String(lesson.order).padStart(2, "0")}`}
                  subtitle="Tập viết trực tiếp từng nét và xem bộ thủ Khang Hi của từng chữ."
                  emptyText="Bài học này chưa có chữ Kanji mở khóa."
                  footerAction={
                    <Link
                      href={`/kanji?mode=radical`}
                      className="inline-flex w-full items-center justify-center rounded-xl border border-[#e4dfd1] bg-[#fbfaf7] px-3 py-2 text-xs font-semibold text-[#26563e] transition hover:border-[#26563e] hover:bg-[#e9f0e7]"
                    >
                      Luyện thêm Kanji theo Bộ thủ Kangxi →
                    </Link>
                  }
                />
              )}
            </section>
          )}

          {/* Bottom Lesson Nav */}
          <div className="flex items-center justify-between border-t border-[#e6e4db] pt-5 text-xs font-semibold">
            <Link
              href={`/courses?level=${lesson.course.level}`}
              className="inline-flex items-center gap-1.5 text-[#586059] hover:text-[#1c241e]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Quay lại lộ trình
            </Link>

            {lesson.locked ? (
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 text-[#2b5d44] hover:underline"
              >
                Xem các gói Pro <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : lesson.nextLessons && lesson.nextLessons.length > 0 ? (
              <Link
                href={`/lessons/${lesson.nextLessons[0].slug}`}
                className="inline-flex items-center gap-1.5 text-[#2b5d44] hover:underline"
              >
                Bài tiếp theo <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <Link
                href={`/jlpt/${lesson.course.level}`}
                className="inline-flex items-center gap-1.5 text-[#2b5d44] hover:underline"
              >
                Làm đề JLPT {lesson.course.level}{" "}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {/* Comments */}
          <Card>
            <CardContent className="space-y-4 p-5">
              <div className="flex items-center gap-2 text-sm font-bold">
                <MessageSquare className="h-4 w-4 text-[#2b5d44]" />
                Thảo luận bài học ({lesson.comments.length})
              </div>
              {session?.accessToken ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!commentText.trim()) return;
                    commentMutation.mutate(commentText.trim());
                  }}
                  className="flex gap-2"
                >
                  <Input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Đặt câu hỏi về bài học..."
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={commentMutation.isPending || !commentText.trim()}
                  >
                    Gửi
                  </Button>
                </form>
              ) : (
                <p className="text-xs text-[#666e67]">
                  <Link href="/login" className="font-semibold text-[#2b5d44]">
                    Đăng nhập
                  </Link>{" "}
                  để đặt câu hỏi hoặc lưu tiến độ.
                </p>
              )}

              {lesson.comments.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl border border-[#e6e0d2] bg-[#fbf9f2] p-3.5 text-sm"
                >
                  <div className="flex justify-between text-xs text-[#6e776f]">
                    <span className="font-bold text-[#18211a]">
                      {c.user.name || "Học viên"}
                    </span>
                    <span>
                      {new Date(c.createdAt).toLocaleDateString("vi-VN")}
                    </span>
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#384239]">{c.body}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Sticky Sidebar (4 cols) — Signature Stationery Desk */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
          {/* 1. Trong bài học này */}
          <Card className="haru-genkou-grid border-[#d5ceb9] bg-[#fffdf7]">
            <CardContent className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold tracking-tight text-[#18211a]">
                  Trong bài học này
                </h3>
                <HankoSeal kanji="進捗" tone="matcha" size="sm" />
              </div>
              <div className="space-y-2 rounded-xl border border-[#e3dccb] bg-white/90 px-3.5 py-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#4a554c]">
                  <span>Tiến độ khám phá</span>
                  <span className="text-[#26563e]">
                    {partsDone} / 4 phần ({Math.round((partsDone / 4) * 100)}%)
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#e9e4d6]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#26563e] to-[#4c9a71] transition-all duration-300"
                    style={{ width: `${Math.round((partsDone / 4) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2 text-sm">
                {[
                  {
                    num: "1",
                    label: `Từ vựng · ${totalVocab} từ`,
                    tab: "vocab" as const,
                  },
                  {
                    num: "2",
                    label: `Ngữ pháp · ${totalGrammar} mẫu câu`,
                    tab: "grammar" as const,
                  },
                  {
                    num: "3",
                    label: `Bài tập · ${totalExercises} câu hỏi`,
                    tab: "exercise" as const,
                  },
                  {
                    num: "4",
                    label:
                      lesson.order <= 10
                        ? "Chữ Hán · Từ Bài 11"
                        : `Viết Kanji · ${lessonKanji.length} chữ`,
                    tab: "kanji" as const,
                  },
                ].map((item) => (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => switchTab(item.tab)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left font-bold transition cursor-pointer active:scale-[0.98]",
                      activeTab === item.tab
                        ? "border-[#26563e] bg-[#26563e] text-white shadow-[0_8px_18px_-10px_rgba(38,86,62,0.65)]"
                        : "border-[#e5dfd0] bg-white/95 text-[#2d382f] hover:border-[#b7cbbd] hover:bg-[#eef5ec]",
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "flex h-6 w-6 items-center justify-center rounded-lg text-xs font-extrabold",
                          activeTab === item.tab
                            ? "bg-white/20 text-[#fde6b7]"
                            : "bg-[#edf3ec] text-[#26563e]",
                        )}
                      >
                        {item.num}
                      </span>
                      {item.label}
                    </span>
                    {visitedTabs.has(item.tab) ? (
                      <CheckCircle2
                        className={cn(
                          "h-4 w-4 shrink-0",
                          activeTab === item.tab
                            ? "text-[#fde6b7]"
                            : "text-[#26563e]",
                        )}
                      />
                    ) : (
                      <Circle
                        className={cn(
                          "h-4 w-4 shrink-0",
                          activeTab === item.tab
                            ? "text-white/50"
                            : "text-[#c4cbc4]",
                        )}
                      />
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 2. Sau bài học này, bạn có thể — High-Contrast Kinpaku Washi Scroll */}
          {lesson.content?.objectives && lesson.content.objectives.length > 0 && (
            <div className="relative overflow-hidden rounded-3xl border-2 border-[#d9c393] bg-gradient-to-br from-[#fdf9ee] via-[#f9f1de] to-[#f3e5c6] shadow-[0_18px_38px_-18px_rgba(155,112,34,0.38)]">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#c5422d] via-[#b58939] to-[#26563e]" />
              <div className="haru-seigaiha-ink space-y-4 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-extrabold tracking-widest text-[#966a1d] uppercase">
                      Trọng tâm đầu ra
                    </span>
                    <h3 className="mt-0.5 text-[17px] leading-snug font-extrabold text-[#18211a]">
                      Sau bài học này, bạn có thể
                    </h3>
                  </div>
                  <HankoSeal kanji="達成" tone="vermilion" size="sm" />
                </div>

                <ul className="space-y-2.5">
                  {lesson.content.objectives.map((obj, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl border border-[#e6d5ab] bg-white/92 px-3.5 py-3 shadow-2xs"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#2b5d44] to-[#1c4430] text-xs font-extrabold text-white shadow-2xs">
                        {idx + 1}
                      </span>
                      <span className="text-[14.5px] leading-relaxed font-semibold text-[#1c261e]">
                        {obj}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* 3. Tiếp tục hành trình — Actionable Station Pass Cards */}
          {lesson.nextLessons && lesson.nextLessons.length > 0 && (
            <div className="rounded-3xl border-2 border-[#c6d8c3] bg-gradient-to-b from-[#eff6ee] via-[#f8fbf7] to-[#fffdf8] p-5 shadow-[0_16px_34px_-18px_rgba(38,86,62,0.24)] sm:p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-extrabold tracking-widest text-[#26563e] uppercase">
                    Chặng kế tiếp
                  </span>
                  <h3 className="mt-0.5 text-[17px] font-extrabold text-[#18211a]">
                    Tiếp tục hành trình
                  </h3>
                </div>
                <HankoSeal kanji="次の課" tone="matcha" size="sm" />
              </div>

              <div className="mt-4 space-y-3">
                {lesson.nextLessons.slice(0, 2).map((nl) => (
                  <Link
                    key={nl.id}
                    href={`/lessons/${nl.slug}`}
                    className="group block rounded-2xl border border-[#d6e0d3] bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#26563e] hover:bg-[#f6fbf5] hover:shadow-[0_12px_24px_-14px_rgba(24,58,41,0.3)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      {nl.isPro ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#e3c478] bg-[#fcf1d4] px-2.5 py-0.5 text-xs font-extrabold text-[#87580d]">
                          <Crown className="h-3.5 w-3.5" />
                          PRO
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#bfe0c3] bg-[#e9f5eb] px-2.5 py-0.5 text-xs font-extrabold text-[#1f5d38]">
                          <Sparkles className="h-3.5 w-3.5" />
                          MIỄN PHÍ
                        </span>
                      )}
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eef4ed] text-[#26563e] transition-all group-hover:translate-x-0.5 group-hover:bg-[#26563e] group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="mt-2.5 text-[15px] leading-snug font-extrabold text-[#18211a] group-hover:text-[#26563e]">
                      {nl.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 4. Bottom Sidebar Status Box — Deep Matcha Lacquer & Gold Card */}
          {session?.user?.plan === "PRO" && !lesson.locked ? (
            <div className="relative overflow-hidden rounded-3xl border border-[#b58939]/55 bg-gradient-to-br from-[#143324] via-[#1f4d36] to-[#2c6548] p-5 text-white shadow-[0_18px_38px_-18px_rgba(20,51,36,0.58)] sm:p-6">
              <div className="haru-seigaiha pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <HankoSeal kanji="済" label="HARU PRO" tone="ivory" size="sm" />
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#fde6b7]">
                    <Crown className="h-3.5 w-3.5" /> Đã mở khóa
                  </span>
                </div>
                <div className="text-[17px] font-extrabold tracking-tight text-white">
                  Bài học đã được mở khóa
                </div>
                <p className="text-sm leading-relaxed text-[#dff0e5]">
                  Tài khoản Pro của bạn mở trọn vẹn {totalVocab} từ vựng,{" "}
                  {totalGrammar} ngữ pháp và {totalExercises} bài tập trong bài
                  này.
                </p>
                <div className="pt-1">
                  {lesson.lessonTest ? (
                    <Link
                      href={`/quiz/${lesson.lessonTest.id}`}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#f5ebd2] py-2.5 text-sm font-extrabold text-[#18211a] shadow-sm transition hover:bg-white"
                    >
                      Làm bài kiểm tra cuối bài <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => switchTab("exercise")}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#f5ebd2] py-2.5 text-sm font-extrabold text-[#18211a] shadow-sm transition hover:bg-white cursor-pointer"
                    >
                      Luyện bài tập ngay <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-3xl border border-[#2c6548]/40 bg-gradient-to-br from-[#163827] via-[#22523a] to-[#2e694b] p-5 text-white shadow-[0_18px_38px_-18px_rgba(20,51,36,0.58)] sm:p-6">
              <div className="haru-seigaiha pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative z-10">
                <HankoSeal kanji="秘" label="HARU PRO" tone="ivory" size="sm" />
                <div className="mt-3 text-[17px] font-extrabold">
                  3 bài miễn phí là khởi đầu.
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#dff0e5]">
                  Nâng cấp Haru Pro để học trọn bộ 80 bài N5 → N1, luyện viết Kanji
                  và đối thoại AI thực chiến.
                </p>
                <Link
                  href="/pricing"
                  className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#f5ebd2] py-2.5 text-sm font-extrabold text-[#18211a] shadow-sm transition hover:bg-white"
                >
                  Khám phá Haru Pro <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
