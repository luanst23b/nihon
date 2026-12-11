"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { Suspense, useCallback, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Crown,
  Lock,
  PenTool,
  Search,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { apiGet, apiPost } from "@/lib/api-client";
import { HARU_STATS } from "@/lib/curriculum-meta";
import { getGrammarTierMeta } from "@/lib/grammar-tier";
import {
  BambooCordPins,
  ScholarHeroScroll,
} from "@/components/japanese/BambooMotifs";
import { ColdStartNotice } from "@/components/japanese/ColdStartNotice";
import { SearchParamsSync } from "@/components/common/SearchParamsSync";
import { GrammarDeepBreakdown } from "@/components/japanese/GrammarDeepBreakdown";
import { JapaneseInput } from "@/components/japanese/JapaneseInput";
import { LessonDeck3DGrid } from "@/components/japanese/LessonSelector3D";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type {
  ApiEnvelope,
  Grammar,
  JlptLevel,
  LessonFiltersResponse,
} from "@/types";
import { cn } from "@/lib/utils";

const LEVELS: (JlptLevel | "ALL")[] = ["ALL", "N5", "N4", "N3", "N2", "N1"];

const LEVEL_FIRST_LESSON: Record<JlptLevel | "ALL", string> = {
  ALL: "1",
  N5: "1",
  N4: "26",
  N3: "51",
  N2: "61",
  N1: "71",
};

const QUICK_GRAMMAR_TOPICS = [
  { label: "Tất cả", q: "" },
  { label: "Câu danh từ です", q: "です" },
  { label: "Thể て", q: "て" },
  { label: "Thể ない", q: "ない" },
  { label: "ことになる (N3)", q: "ことになる" },
  { label: "つつある (N3)", q: "つつある" },
  { label: "ざるを得ない (N2)", q: "ざるを得ない" },
  { label: "にほかならない (N2)", q: "にほかならない" },
  { label: "や否や (N1)", q: "や否や" },
  { label: "てやまない (N1)", q: "てやまない" },
];

export function GrammarClient({
  initialFilters,
  initialGrammar,
}: {
  initialFilters: ApiEnvelope<LessonFiltersResponse> | null;
  initialGrammar: ApiEnvelope<Grammar[]> | null;
}) {
  const { data: session } = useSession();

  const [level, setLevel] = useState<JlptLevel | "ALL">("ALL");
  const [lessonOrder, setLessonOrder] = useState<string>("1");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const syncFromParams = useCallback((sp: URLSearchParams) => {
    const uLevel = sp.get("level") as JlptLevel | null;
    const uOrder = sp.get("lessonOrder");
    const uQ = sp.get("q") ?? "";

    let nextLevel: JlptLevel | "ALL" = "ALL";
    if (uLevel && ["N5", "N4", "N3", "N2", "N1"].includes(uLevel)) {
      nextLevel = uLevel;
    } else if (uOrder && uOrder !== "ALL") {
      const num = Number(uOrder);
      if (!Number.isNaN(num)) {
        if (num >= 71) nextLevel = "N1";
        else if (num >= 61) nextLevel = "N2";
        else if (num >= 51) nextLevel = "N3";
        else if (num >= 26) nextLevel = "N4";
        else if (num >= 1) nextLevel = "N5";
      }
    }

    setLevel(nextLevel);
    if (uOrder) {
      setLessonOrder(uOrder);
    } else if (uQ.trim()) {
      setLessonOrder("ALL");
    } else if (uLevel && LEVEL_FIRST_LESSON[uLevel]) {
      setLessonOrder(LEVEL_FIRST_LESSON[uLevel]);
    }
    if (uQ) setQ(uQ);
    setPage(1);
  }, []);

  const [openDrillIds, setOpenDrillIds] = useState<Set<string>>(new Set());
  const [collapsedBodyIds, setCollapsedBodyIds] = useState<Set<string>>(
    new Set(),
  );
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string>
  >({});
  const [checkResults, setCheckResults] = useState<
    Record<
      string,
      { isCorrect: boolean; correctAnswer: string; explanation: string }
    >
  >({});

  // Fetch all 50 lessons metadata with grammar counts
  const filtersQueryStr = new URLSearchParams(
    level !== "ALL" ? { level } : {},
  ).toString();
  const isDefaultFilters = level === "ALL";
  const { data: filtersRes } = useQuery({
    queryKey: ["grammar-filters", level, session?.accessToken],
    queryFn: () =>
      apiGet<LessonFiltersResponse>(
        `/grammar/filters${filtersQueryStr ? `?${filtersQueryStr}` : ""}`,
        session?.accessToken,
      ),
    initialData:
      !session?.accessToken && isDefaultFilters
        ? (initialFilters ?? undefined)
        : undefined,
    placeholderData: (prev) =>
      prev ?? (isDefaultFilters ? initialFilters ?? undefined : undefined),
  });

  const lessons =
    filtersRes?.data?.lessons ??
    (isDefaultFilters ? initialFilters?.data?.lessons ?? [] : []);
  const activeLessonMeta =
    lessonOrder !== "ALL"
      ? lessons.find((l) => String(l.order) === lessonOrder) ?? null
      : null;
  const activeLessonIdx = activeLessonMeta
    ? lessons.findIndex((l) => l.id === activeLessonMeta.id)
    : -1;

  const queryStr = new URLSearchParams({
    ...(level !== "ALL" ? { level } : {}),
    ...(lessonOrder !== "ALL" ? { lessonOrder } : {}),
    ...(q.trim() ? { q: q.trim() } : {}),
    page: String(page),
    limit:
      lessonOrder === "ALL" || lessonOrder === "STANDALONE" ? "20" : "50",
  }).toString();

  const isDefaultGrammarQuery =
    level === "ALL" && lessonOrder === "1" && q.trim() === "" && page === 1;

  const { data, isLoading } = useQuery({
    queryKey: [
      "grammar-all",
      level,
      lessonOrder,
      q,
      page,
      session?.accessToken,
    ],
    queryFn: () =>
      apiGet<Grammar[]>(`/grammar?${queryStr}`, session?.accessToken),
    initialData:
      !session?.accessToken && isDefaultGrammarQuery
        ? (initialGrammar ?? undefined)
        : undefined,
    placeholderData: (prev) =>
      prev ?? (isDefaultGrammarQuery ? initialGrammar ?? undefined : undefined),
  });

  const checkMutation = useMutation({
    mutationFn: (payload: { exerciseId: string; answer: string }) =>
      apiPost<{
        exerciseId: string;
        isCorrect: boolean;
        correctAnswer: string;
        explanation: string;
      }>("/grammar/exercises/check", payload, session?.accessToken),
    onSuccess: (res) => {
      setCheckResults((prev) => ({
        ...prev,
        [res.data.exerciseId]: res.data,
      }));
    },
  });

  const items =
    data?.data ?? (isDefaultGrammarQuery ? initialGrammar?.data ?? [] : []);
  const meta =
    data?.meta ?? (isDefaultGrammarQuery ? initialGrammar?.meta : undefined);
  const showLoading = isLoading && items.length === 0;

  const selectLesson = (orderStr: string) => {
    setLessonOrder(orderStr);
    setPage(1);
  };

  const toggleDrill = (grammarId: string) => {
    setOpenDrillIds((prev) => {
      const next = new Set(prev);
      if (next.has(grammarId)) next.delete(grammarId);
      else next.add(grammarId);
      return next;
    });
  };

  const toggleBodyCollapse = (grammarId: string) => {
    setCollapsedBodyIds((prev) => {
      const next = new Set(prev);
      if (next.has(grammarId)) next.delete(grammarId);
      else next.add(grammarId);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <SearchParamsSync onSync={syncFromParams} />
      </Suspense>
      {/* Bamboo Scholar Grammar Hero */}
      <ScholarHeroScroll
        sealKanji="文"
        eyebrow={`${HARU_STATS.grammarFormatted} MẪU NGỮ PHÁP · 80 BÀI N5–N1`}
        title="Ngữ pháp theo Bài & Phân tích 4 tầng"
        description={`${HARU_STATS.grammarFormatted} mẫu ngữ pháp trọng tâm JLPT N5 → N1 chia rõ theo ${HARU_STATS.lessons} bài, giải thích bản chất – cách ghép – ví dụ phát âm và ${HARU_STATS.exercisesFormatted} bài tập chấm ngay tại chỗ.`}
        rightPanel={
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div className="grid w-full grid-cols-3 gap-2">
              {[
                { val: HARU_STATS.grammarFormatted, label: "Mẫu ngữ pháp" },
                { val: HARU_STATS.exercisesFormatted, label: "Bài tập chấm" },
                { val: "4 tầng", label: "Công thức · Ví dụ" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bamboo-slat rounded-xl px-2.5 py-2 text-center"
                >
                  <div className="text-sm font-extrabold text-[#1a0f08] sm:text-base">
                    {stat.val}
                  </div>
                  <div className="text-[10.5px] font-semibold text-[#6b4f39]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/grammar/practice"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#1d3a29] bg-gradient-to-b from-[#3d6e50] to-[#2a543d] px-3.5 py-1.5 text-xs font-extrabold text-[#fff9eb] shadow-2xs transition hover:-translate-y-0.5"
              >
                <CheckSquare className="h-3.5 w-3.5" />
                Luyện bài tập tổng hợp
              </Link>

              <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#cbb78c] bg-[#efe3c6] p-1">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setLevel(lvl);
                      if (lessonOrder !== "STANDALONE" && lessonOrder !== "ALL") {
                        setLessonOrder(LEVEL_FIRST_LESSON[lvl]);
                      }
                      setPage(1);
                    }}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-xs font-extrabold transition cursor-pointer",
                      level === lvl
                        ? "bamboo-slat-active text-[#1a0f08]"
                        : "text-[#6b4f39] hover:text-[#1a0f08]",
                    )}
                  >
                    {lvl === "ALL" ? "Tất cả" : lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        }
      />

      {/* 3D Keycap Lesson Selector Grid (Theo bài 01–80 & Kho mở rộng JLPT) */}
      <LessonDeck3DGrid
        pigment="indigo"
        icon={<BookOpen className="h-4.5 w-4.5" />}
        title={`Chọn bài học hoặc kho mở rộng JLPT (${lessons.length || HARU_STATS.lessons} bài)`}
        subtitle="Bấm thẻ phím nổi 3D để xem bài 01–80, hoặc mở Kho mở rộng JLPT tổng hợp mẫu chuyên sâu N5–N1."
        rightBadge={
          <button
            type="button"
            onClick={() => selectLesson("STANDALONE")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl border border-b-[3px] px-3.5 py-1.5 text-xs font-extrabold transition-all active:translate-y-[1px] active:border-b-[2px] cursor-pointer",
              lessonOrder === "STANDALONE"
                ? "border-[#7b1f15] bg-gradient-to-b from-[#c93d2d] to-[#b33022] text-[#fff9eb] shadow-sm"
                : "border-[#cbb78c] bg-[#fdf9ee] text-[#b33022] hover:border-[#b33022] hover:bg-[#fae8e3]",
            )}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Kho mở rộng JLPT
          </button>
        }
        allButton={{
          label: `Tất cả ${HARU_STATS.grammarFormatted} mẫu`,
          active: lessonOrder === "ALL",
          onClick: () => selectLesson("ALL"),
        }}
        items={lessons.map((l) => ({
          key: l.id,
          order: l.order,
          title: l.title,
          countText: `${l.grammarCount ?? 5} mẫu`,
          selected: lessonOrder === String(l.order),
          onClick: () => selectLesson(String(l.order)),
        }))}
      />

      {/* Active Lesson Context Bar + Sibling Links */}
      {activeLessonMeta && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-[#cbb78c] bg-[#f8f1de] px-4 py-3.5 sm:px-5">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary">
                Bài {String(activeLessonMeta.order).padStart(2, "0")} ·{" "}
                {activeLessonMeta.level}
              </Badge>
              <span className="text-xs font-bold text-[#2a543d]">
                {items.length} mẫu ngữ pháp trọng tâm
              </span>
            </div>
            <div className="truncate text-sm font-extrabold text-[#1a0f08] sm:text-base">
              {activeLessonMeta.title}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={activeLessonIdx <= 0}
              onClick={() => {
                if (activeLessonIdx > 0) {
                  selectLesson(String(lessons[activeLessonIdx - 1].order));
                }
              }}
              className="rounded-xl"
            >
              <ChevronLeft className="h-4 w-4" /> Bài trước
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={
                activeLessonIdx < 0 || activeLessonIdx >= lessons.length - 1
              }
              onClick={() => {
                if (
                  activeLessonIdx >= 0 &&
                  activeLessonIdx < lessons.length - 1
                ) {
                  selectLesson(String(lessons[activeLessonIdx + 1].order));
                }
              }}
              className="rounded-xl"
            >
              Bài tiếp <ChevronRight className="h-4 w-4" />
            </Button>
            <Link
              href={`/vocabulary?lessonOrder=${activeLessonMeta.order}`}
              className="bamboo-slat inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold text-[#2b1d14]"
            >
              Từ vựng Bài {String(activeLessonMeta.order).padStart(2, "0")}
              <ArrowRight className="h-3.5 w-3.5 text-[#2a543d]" />
            </Link>
            <Link
              href={`/kanji?mode=lesson&lessonId=${activeLessonMeta.id}`}
              className="bamboo-slat inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold text-[#2b1d14]"
            >
              <PenTool className="h-3.5 w-3.5 text-[#b33022]" />
              Viết Kanji
            </Link>
            <Link
              href={`/lessons/${activeLessonMeta.slug}`}
              className="inline-flex items-center gap-1 rounded-xl border border-[#1d3a29] bg-gradient-to-b from-[#3d6e50] to-[#2a543d] px-3.5 py-1.5 text-xs font-extrabold text-[#fff9eb]"
            >
              Vào bài học
            </Link>
          </div>
        </div>
      )}

      {/* Search & Quick Topic Chips */}
      <div className="space-y-3 rounded-2xl border-[1.5px] border-[#cbb78c] bg-[#fdf9ee] p-3.5 shadow-2xs sm:p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8c6534]" />
          <input
            value={q}
            onChange={(e) => {
              const val = e.target.value;
              setQ(val);
              if (val.trim()) setLessonOrder("ALL");
              setPage(1);
            }}
            placeholder="Tìm nhanh mẫu ngữ pháp toàn bộ 80 bài (vd: です, て, ことにする, ざるを得ない, 極まりない...)"
            className="h-10 w-full rounded-xl border border-[#cbb78c] bg-[#fffdf7] pr-8 pl-9 text-base text-[#2b1d14] placeholder:text-xs placeholder:text-[#8d745a] focus:border-[#2a543d] focus:outline-none sm:text-sm sm:placeholder:text-sm"
          />
          {q && (
            <button
              type="button"
              onClick={() => {
                setQ("");
                setPage(1);
              }}
              aria-label="Xóa tìm kiếm"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-[#6b4f39] hover:bg-[#efe3c6] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto border-t border-[#dfd2b5] pt-2.5">
          <span className="shrink-0 text-[10px] font-bold tracking-wider text-[#6b4f39] uppercase">
            Tra chủ điểm:
          </span>
          {QUICK_GRAMMAR_TOPICS.map((topic) => (
            <button
              key={topic.label}
              type="button"
              onClick={() => {
                setQ(topic.q);
                setLessonOrder("ALL");
                setPage(1);
              }}
              className={cn(
                "shrink-0 rounded-xl border border-b-[3px] px-2.5 py-1 text-[11px] font-extrabold whitespace-nowrap transition cursor-pointer",
                q === topic.q && lessonOrder === "ALL"
                  ? "bamboo-slat-active text-[#1a0f08]"
                  : "border-[#cbb78c] border-b-[#9d773e] bg-[#fdf9ee] text-[#2b1d14] hover:border-[#8c6534]",
              )}
            >
              {topic.label}
            </button>
          ))}
        </div>
      </div>

      {showLoading ? (
        <div className="min-h-[560px] rounded-2xl border border-[#cbb78c] bg-[#fdf9ee] p-8 text-center text-sm text-[#6b4f39]">
          <div>Đang tải ngữ pháp...</div>
          <ColdStartNotice active={showLoading} />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-[#cbb78c] bg-[#fdf9ee] p-8 text-center text-sm text-[#6b4f39]">
          Không tìm thấy mẫu ngữ pháp phù hợp.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((g, gIdx) => {
            const exercises = g.exercises ?? [];
            const isOpen = openDrillIds.has(g.id);
            const isCollapsed = collapsedBodyIds.has(g.id);
            const isN4 = g.level === "N4";
            const tierMeta = getGrammarTierMeta(g.difficulty);
            const perPage =
              lessonOrder === "ALL" || lessonOrder === "STANDALONE" ? 20 : 50;
            const displayOrder = g.orderIndex ?? (page - 1) * perPage + gIdx + 1;
            const solvedCount = exercises.filter(
              (ex) => checkResults[ex.id]?.isCorrect,
            ).length;

            return (
              <Card
                key={g.id}
                className="bamboo-plaque relative overflow-hidden rounded-3xl border-2 border-b-[5px] transition hover:border-[#8c6534]"
              >
                <BambooCordPins variant="corners" />
                <div
                  className={cn(
                    "border-b border-[#c9b282] px-4 py-4 sm:px-6 sm:py-4.5",
                    isN4
                      ? "bg-gradient-to-r from-[#f3e3bd] via-[#faf0d6] to-[#fdf8ea]"
                      : "bg-gradient-to-r from-[#eddcb5] via-[#f7ebd0] to-[#fdf8ea]",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          className={
                            isN4
                              ? "border-[#e2b3aa] bg-[#fae8e3] text-[#b33022]"
                              : "border-[#a8c0a8] bg-[#e6efe5] text-[#234832]"
                          }
                        >
                          {g.level}
                        </Badge>
                        <span className="rounded-md border border-[#cbb78c] bg-[#fdf9ee] px-2.5 py-0.5 text-[11px] font-extrabold text-[#7e541c]">
                          {lessonOrder === "ALL"
                            ? `#${String(displayOrder).padStart(2, "0")}`
                            : `Mẫu ${String(displayOrder).padStart(2, "0")}`}
                        </span>
                        <span
                          className={cn(
                            "rounded-md border px-2 py-0.5 text-[11px] font-extrabold",
                            tierMeta.badgeClassName,
                          )}
                        >
                          {tierMeta.label}
                        </span>
                        {g.lesson?.order ? (
                          <Link
                            href={`/lessons/${g.lesson.slug}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#cbb78c] bg-[#fdf9ee] px-2.5 py-0.5 text-[11px] font-bold text-[#2a543d] hover:bg-[#e6efe5]"
                          >
                            <BookOpen className="h-3 w-3" />
                            Bài {String(g.lesson.order).padStart(2, "0")}
                          </Link>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-[#d1b479] bg-[#f6ebd0] px-2.5 py-0.5 text-[11px] font-extrabold text-[#7e541c]">
                            <Sparkles className="h-3 w-3 text-[#b33022]" />
                            Kho mở rộng JLPT
                          </span>
                        )}
                        {g.locked && (
                          <Badge variant="warning" className="gap-1">
                            <Crown className="h-3 w-3" />
                            PRO
                          </Badge>
                        )}
                      </div>

                      <h3 className="text-lg font-extrabold text-[#1a0f08] sm:text-xl">
                        {g.pattern}
                      </h3>
                      <div className="text-sm font-bold text-[#2b1d14]">
                        Ý nghĩa: {g.meaningVi}
                      </div>
                    </div>

                    {!g.locked && (
                      <button
                        type="button"
                        onClick={() => toggleBodyCollapse(g.id)}
                        aria-label={isCollapsed ? "Mở chi tiết" : "Thu gọn"}
                        className="shrink-0 rounded-lg border border-[#cbb78c] bg-[#fdf9ee] p-1.5 text-[#6b4f39] hover:bg-[#efe3c6] cursor-pointer"
                      >
                        {isCollapsed ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronUp className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <CardContent className="space-y-3 p-4 sm:p-6">
                  {g.locked ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cbb78c] bg-[#f4e8cd]/65 p-4 text-xs">
                      <div className="flex items-center gap-2 text-[#6b4f39]">
                        <Lock className="h-4 w-4 shrink-0 text-[#b33022]" />
                        <span>
                          Giải thích cấu trúc 4 tầng, ví dụ phát âm và{" "}
                          {g._count?.exercises ?? 4} bài tập thực hành dành
                          riêng cho Haru Pro.
                        </span>
                      </div>
                      <Link href="/pricing">
                        <Button size="sm">Mở khóa Haru Pro →</Button>
                      </Link>
                    </div>
                  ) : (
                    !isCollapsed && (
                      <>
                        {g.structure && (
                          <div className="rounded-xl border border-[#cbb78c] bg-gradient-to-r from-[#f3e6c6] to-[#faf2dd] px-4 py-2.5 text-xs font-extrabold text-[#2b1d14] sm:text-sm">
                            Cấu trúc ghép: {g.structure}
                          </div>
                        )}

                        <GrammarDeepBreakdown explanation={g.explanation} />

                        {Array.isArray(g.examples) && g.examples.length > 0 && (
                          <div className="space-y-2 rounded-2xl border border-[#d6c297] bg-[#f6ebd0]/55 p-3.5">
                            <div className="text-[10px] font-bold tracking-wider text-[#6b4f39] uppercase">
                              Ví dụ minh họa &amp; Phát âm
                            </div>
                            {g.examples.map((ex, i) => (
                              <div
                                key={i}
                                className="flex items-center justify-between gap-3 rounded-xl border border-[#decb9f] bg-[#fdf9ee] p-2.5 text-sm shadow-2xs"
                              >
                                <div className="min-w-0 flex-1 space-y-0.5">
                                  <div className="font-bold text-[#1a0f08]">
                                    {ex.jp}
                                  </div>
                                  {ex.furigana && (
                                    <div className="text-[11px] font-medium text-[#2a543d]">
                                      {ex.furigana}
                                    </div>
                                  )}
                                  <div className="text-xs text-[#6b4f39]">
                                    {ex.vi}
                                  </div>
                                </div>
                                <SpeakButton text={ex.jp} />
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )
                  )}

                  {exercises.length > 0 && (
                    <div className="border-t border-[#d8c7a0] pt-3">
                      <button
                        type="button"
                        onClick={() => toggleDrill(g.id)}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#a8c0a8] border-b-[3px] border-b-[#2a543d] bg-[#e6efe5] px-4 py-2 text-xs font-extrabold text-[#234832] transition hover:bg-[#dcead9] active:translate-y-[1px] cursor-pointer"
                      >
                        <CheckSquare className="h-3.5 w-3.5" />
                        <span>
                          Bài tập thực hành ({exercises.length} câu)
                        </span>
                        {solvedCount > 0 && (
                          <span className="rounded-full bg-[#2a543d] px-2 py-0.5 text-[10px] text-[#fff9eb]">
                            ✓ {solvedCount}/{exercises.length}
                          </span>
                        )}
                        {isOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="mt-3 space-y-3">
                          {exercises.map((ex, idx) => {
                            const res = checkResults[ex.id];
                            return (
                              <div
                                key={ex.id}
                                className="space-y-2.5 rounded-2xl border border-[#cbb78c] bg-[#f8f0db] p-4"
                              >
                                <div className="text-xs font-bold text-[#1a0f08] sm:text-sm">
                                  Câu {idx + 1}: {ex.prompt}
                                </div>
                                {ex.hint && (
                                  <div className="text-[11px] text-[#6b4f39]">
                                    💡 Gợi ý: {ex.hint}
                                  </div>
                                )}
                                {ex.type === "FILL_BLANK" ? (
                                  <div className="space-y-2">
                                    <JapaneseInput
                                      value={selectedAnswers[ex.id] ?? ""}
                                      onChange={(val) =>
                                        setSelectedAnswers((prev) => ({
                                          ...prev,
                                          [ex.id]: val,
                                        }))
                                      }
                                      placeholder="Gõ đáp án bằng Romaji hoặc Hiragana..."
                                    />
                                    <Button
                                      size="sm"
                                      disabled={
                                        !(selectedAnswers[ex.id] ?? "").trim() ||
                                        checkMutation.isPending
                                      }
                                      onClick={() =>
                                        checkMutation.mutate({
                                          exerciseId: ex.id,
                                          answer: selectedAnswers[ex.id] ?? "",
                                        })
                                      }
                                    >
                                      Kiểm tra đáp án
                                    </Button>
                                  </div>
                                ) : (
                                  <div className="grid gap-2 sm:grid-cols-2">
                                    {(Array.isArray(ex.options)
                                      ? ex.options
                                      : []
                                    ).map((opt) => (
                                      <button
                                        key={opt}
                                        type="button"
                                        onClick={() => {
                                          setSelectedAnswers((prev) => ({
                                            ...prev,
                                            [ex.id]: opt,
                                          }));
                                          checkMutation.mutate({
                                            exerciseId: ex.id,
                                            answer: opt,
                                          });
                                        }}
                                        className={cn(
                                          "rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition cursor-pointer",
                                          res && opt === res.correctAnswer
                                            ? "border-[#2a543d] bg-[#e6efe5] font-bold text-[#234832]"
                                            : selectedAnswers[ex.id] === opt &&
                                                res &&
                                                !res.isCorrect
                                              ? "border-[#b33022] bg-[#fae8e3] text-[#8f2115]"
                                              : "border-[#cbb78c] bg-[#fdf9ee] text-[#2b1d14] hover:border-[#2a543d]",
                                        )}
                                      >
                                        {opt}
                                      </button>
                                    ))}
                                  </div>
                                )}

                                {res && (
                                  <div
                                    className={cn(
                                      "rounded-xl border p-3 text-xs",
                                      res.isCorrect
                                        ? "border-[#a8c0a8] bg-[#e6efe5] text-[#234832]"
                                        : "border-[#e2b8b0] bg-[#fae8e3] text-[#8f2115]",
                                    )}
                                  >
                                    <div className="flex items-center gap-1.5 font-bold">
                                      {res.isCorrect ? (
                                        <>
                                          <CheckCircle2 className="h-3.5 w-3.5" />
                                          Chính xác!
                                        </>
                                      ) : (
                                        <>
                                          <XCircle className="h-3.5 w-3.5" />
                                          Đáp án đúng: {res.correctAnswer}
                                        </>
                                      )}
                                    </div>
                                    <p className="mt-1 leading-relaxed">
                                      {res.explanation}
                                    </p>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {meta && (meta.totalPages ?? 1) > 1 && (
        <div className="flex items-center justify-between rounded-2xl border border-[#cbb78c] bg-[#fdf9ee] px-4 py-3 text-xs">
          <span className="text-[#6b4f39]">
            Trang {meta.page} / {meta.totalPages} ({meta.total} mẫu ngữ pháp)
          </span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Trước
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={page >= (meta.totalPages ?? 1)}
              onClick={() => setPage((p) => p + 1)}
            >
              Sau
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
