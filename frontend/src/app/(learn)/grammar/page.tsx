"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Suspense, useState } from "react";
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
import { ColdStartNotice } from "@/components/japanese/ColdStartNotice";
import { GrammarDeepBreakdown } from "@/components/japanese/GrammarDeepBreakdown";
import { HankoSeal } from "@/components/japanese/HaruCraftMotifs";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { JapaneseInput } from "@/components/japanese/JapaneseInput";
import { LessonDeck3DGrid } from "@/components/japanese/LessonSelector3D";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Grammar, JlptLevel, LessonFiltersResponse } from "@/types";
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

function GrammarContent() {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const urlLessonOrder = searchParams.get("lessonOrder");
  const urlLevel = searchParams.get("level") as JlptLevel | null;
  const urlQuery = searchParams.get("q") ?? "";

  const [level, setLevel] = useState<JlptLevel | "ALL">(() => {
    if (urlLevel && ["N5", "N4", "N3", "N2", "N1"].includes(urlLevel)) {
      return urlLevel;
    }
    if (!urlLessonOrder || urlLessonOrder === "ALL") return "ALL";
    const num = Number(urlLessonOrder);
    if (!Number.isNaN(num)) {
      if (num >= 71) return "N1";
      if (num >= 61) return "N2";
      if (num >= 51) return "N3";
      if (num >= 26) return "N4";
      if (num >= 1) return "N5";
    }
    return "ALL";
  });

  // Default to first lesson of level unless searching globally or ?lessonOrder=ALL
  const [lessonOrder, setLessonOrder] = useState<string>(() => {
    if (urlLessonOrder) return urlLessonOrder;
    if (urlQuery.trim()) return "ALL";
    if (urlLevel && LEVEL_FIRST_LESSON[urlLevel]) {
      return LEVEL_FIRST_LESSON[urlLevel];
    }
    return "1";
  });

  const [q, setQ] = useState(urlQuery);
  const [page, setPage] = useState(1);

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
  const { data: filtersRes } = useQuery({
    queryKey: ["grammar-filters", level, session?.accessToken],
    queryFn: () =>
      apiGet<LessonFiltersResponse>(
        `/grammar/filters${filtersQueryStr ? `?${filtersQueryStr}` : ""}`,
        session?.accessToken,
      ),
  });

  const lessons = filtersRes?.data?.lessons ?? [];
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

  const items = data?.data ?? [];
  const meta = data?.meta;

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
      {/* Aizome Kyoto Indigo Grammar Studio Header */}
      <div className="relative overflow-hidden rounded-3xl border border-[#1d4ed8]/40 bg-gradient-to-br from-[#13224d] via-[#1c367a] to-[#2952ad] p-5 text-white shadow-[0_22px_50px_rgba(23,37,84,0.34)] sm:p-7">
        <div className="haru-seigaiha pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 -right-14 h-52 w-52 rounded-full bg-[#93c5fd]/22 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-8 h-44 w-44 rounded-full bg-[#60a5fa]/15 blur-2xl"
        />

        <div className="relative z-10 grid items-center gap-5 lg:grid-cols-12">
          <div className="flex items-start gap-3.5 lg:col-span-7">
            <div className="hidden shrink-0 rounded-2xl border border-white/25 bg-white/12 p-1.5 backdrop-blur-xs sm:block">
              <HaruSticker id="fuji" size="md" />
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <HankoSeal kanji="文" label="80 BÀI N5–N1" tone="ivory" size="sm" />
                <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/12 px-3 py-1 text-xs font-bold text-[#dbeafe]">
                  <Sparkles className="h-3.5 w-3.5 text-[#fde047]" />
                  {HARU_STATS.grammarFormatted} MẪU NGỮ PHÁP
                </span>
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Ngữ pháp theo Bài &amp; Phân tích 4 tầng
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#e0ecff]">
                {HARU_STATS.grammarFormatted} mẫu ngữ pháp trọng tâm JLPT N5 → N1 chia rõ theo {HARU_STATS.lessons} bài,
                giải thích bản chất – cách ghép – ví dụ phát âm và {HARU_STATS.exercisesFormatted} bài tập
                chấm ngay tại chỗ.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <div className="grid w-full grid-cols-3 gap-2">
              {[
                { val: HARU_STATS.grammarFormatted, label: "Mẫu ngữ pháp" },
                { val: HARU_STATS.exercisesFormatted, label: "Bài tập chấm" },
                { val: "4 tầng", label: "Công thức · Ví dụ" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/20 bg-white/10 px-3 py-2.5 text-center backdrop-blur-xs"
                >
                  <div className="text-sm font-extrabold text-[#dbeafe] sm:text-base">
                    {stat.val}
                  </div>
                  <div className="text-[11px] font-medium text-white/80">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/grammar/practice"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#eff6ff] px-4 py-2 text-xs font-extrabold text-[#1e3a8a] shadow-sm transition hover:bg-white"
              >
                <CheckSquare className="h-4 w-4 text-[#2563eb]" />
                Luyện bài tập tổng hợp
              </Link>

              <div className="inline-flex flex-wrap rounded-2xl border border-white/25 bg-black/15 p-1 backdrop-blur-xs">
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
                      "rounded-xl px-2.5 py-1.5 text-xs font-extrabold transition cursor-pointer",
                      level === lvl
                        ? "bg-[#eff6ff] text-[#1e3a8a] shadow-sm"
                        : "text-[#dbeafe] hover:bg-white/10 hover:text-white",
                    )}
                  >
                    {lvl === "ALL" ? "Tất cả" : lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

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
                ? "border-[#b45309] bg-gradient-to-b from-[#f59e0b] to-[#d97706] text-white shadow-sm"
                : "border-[#e6d1a4] bg-white text-[#92400e] hover:border-[#f59e0b] hover:bg-[#fffbeb]",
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
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#c9d9f6] bg-gradient-to-r from-[#eef4ff] via-[#f6f9ff] to-white px-4 py-3.5 sm:px-5">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-[#b9cff8] bg-[#e0ecff] text-[#1e40af]">
                Bài {String(activeLessonMeta.order).padStart(2, "0")} ·{" "}
                {activeLessonMeta.level}
              </Badge>
              <span className="text-xs font-bold text-[#1e40af]">
                {items.length} mẫu ngữ pháp trọng tâm
              </span>
            </div>
            <div className="truncate text-sm font-extrabold text-[#18211a] sm:text-base">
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
              className="rounded-xl bg-white"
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
              className="rounded-xl bg-white"
            >
              Bài tiếp <ChevronRight className="h-4 w-4" />
            </Button>
            <Link
              href={`/vocabulary?lessonOrder=${activeLessonMeta.order}`}
              className="inline-flex items-center gap-1 rounded-xl border border-[#cfe0cb] bg-white px-3 py-1.5 text-xs font-bold text-[#26563e] transition hover:bg-[#e9f0e7]"
            >
              Từ vựng Bài {String(activeLessonMeta.order).padStart(2, "0")}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`/kanji?mode=lesson&lessonId=${activeLessonMeta.id}`}
              className="inline-flex items-center gap-1 rounded-xl border border-[#e4d5b1] bg-[#faf4e4] px-3 py-1.5 text-xs font-bold text-[#8a651d] transition hover:bg-[#f4ead0]"
            >
              <PenTool className="h-3.5 w-3.5" />
              Viết Kanji
            </Link>
            <Link
              href={`/lessons/${activeLessonMeta.slug}`}
              className="inline-flex items-center gap-1 rounded-xl border-b-[3px] border-[#1e3a8a] bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:from-[#2563eb] hover:to-[#1e40af]"
            >
              Vào bài học
            </Link>
          </div>
        </div>
      )}

      {/* Search & Quick Topic Chips */}
      <div className="space-y-3 rounded-2xl border-2 border-[#cddaf3] bg-[#fcfdff] p-3.5 shadow-2xs sm:p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#3b82f6]" />
          <input
            value={q}
            onChange={(e) => {
              const val = e.target.value;
              setQ(val);
              if (val.trim()) setLessonOrder("ALL");
              setPage(1);
            }}
            placeholder="Tìm nhanh mẫu ngữ pháp toàn bộ 80 bài (vd: です, て, ことにする, ざるを得ない, 極まりない...)"
            className="h-10 w-full rounded-xl border border-[#cddaf3] bg-[#f4f7ff] pr-8 pl-9 text-base text-[#18211a] placeholder:text-xs placeholder:text-[#6e7e99] focus:border-[#2563eb] focus:bg-white focus:outline-none sm:text-sm sm:placeholder:text-sm"
          />
          {q && (
            <button
              type="button"
              onClick={() => {
                setQ("");
                setPage(1);
              }}
              aria-label="Xóa tìm kiếm"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-[#7a827b] hover:bg-[#efede6] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto border-t border-[#f0eee6] pt-2.5">
          <span className="shrink-0 text-[10px] font-bold tracking-wider text-[#7a827b] uppercase">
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
                  ? "border-[#1d4ed8] border-b-[#1e3a8a] bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] text-white"
                  : "border-[#d4dff5] border-b-[#b8c9eb] bg-white text-[#1e40af] hover:border-[#3b82f6]",
              )}
            >
              {topic.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-[#e6e4db] bg-white p-8 text-center text-sm text-[#666e67]">
          <div>Đang tải ngữ pháp...</div>
          <ColdStartNotice active={isLoading} />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-[#e6e4db] bg-white p-8 text-center text-sm text-[#666e67]">
          Không tìm thấy mẫu ngữ pháp phù hợp.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((g, gIdx) => {
            const exercises = g.exercises ?? [];
            const isOpen = openDrillIds.has(g.id);
            const isCollapsed = collapsedBodyIds.has(g.id);
            const isN4 = g.level === "N4";
            const solvedCount = exercises.filter(
              (ex) => checkResults[ex.id]?.isCorrect,
            ).length;

            return (
              <Card
                key={g.id}
                className="overflow-hidden rounded-3xl border-2 border-b-[5px] border-[#c3d5f8] border-b-[#92b0ea] bg-white shadow-[0_14px_30px_-18px_rgba(37,99,235,0.22)] transition hover:border-[#3b82f6]"
              >
                <div
                  className={cn(
                    "border-b border-[#dbe5f7] px-4 py-4 sm:px-6 sm:py-4.5",
                    isN4
                      ? "bg-gradient-to-r from-[#fef7e6] via-[#fffdf8] to-white"
                      : "bg-gradient-to-r from-[#eef4ff] via-[#f7faff] to-white",
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          className={
                            isN4
                              ? "border-[#e5c989] bg-[#fef3c7] text-[#92400e]"
                              : "border-[#b9cff8] bg-[#dbeafe] text-[#1e40af]"
                          }
                        >
                          {g.level}
                        </Badge>
                        {lessonOrder !== "ALL" && (
                          <span className="rounded-md bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#1e40af] ring-1 ring-[#c3d5f8]">
                            Mẫu {String(gIdx + 1).padStart(2, "0")}
                          </span>
                        )}
                        {g.lesson?.order ? (
                          <Link
                            href={`/lessons/${g.lesson.slug}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#c3d5f8] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#1d4ed8] hover:bg-[#eff6ff]"
                          >
                            <BookOpen className="h-3 w-3" />
                            Bài {String(g.lesson.order).padStart(2, "0")}
                          </Link>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-[#ebd5a7] bg-[#fffbeb] px-2.5 py-0.5 text-[11px] font-extrabold text-[#92400e]">
                            <Sparkles className="h-3 w-3 text-[#d97706]" />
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

                      <h3 className="text-lg font-extrabold text-[#1e3a8a] sm:text-xl">
                        {g.pattern}
                      </h3>
                      <div className="text-sm font-bold text-[#18211a]">
                        Ý nghĩa: {g.meaningVi}
                      </div>
                    </div>

                    {!g.locked && (
                      <button
                        type="button"
                        onClick={() => toggleBodyCollapse(g.id)}
                        aria-label={isCollapsed ? "Mở chi tiết" : "Thu gọn"}
                        className="shrink-0 rounded-lg border border-[#e2ddd1] bg-white p-1.5 text-[#586059] hover:bg-[#f3f1ea] cursor-pointer"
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
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e2dac8] bg-[#f4efe2]/65 p-4 text-xs">
                      <div className="flex items-center gap-2 text-[#6a562c]">
                        <Lock className="h-4 w-4 shrink-0 text-[#9b7022]" />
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
                          <div className="rounded-xl border border-[#b9cff8] bg-gradient-to-r from-[#eff4ff] to-[#f8faff] px-4 py-2.5 text-xs font-extrabold text-[#1e3a8a] sm:text-sm">
                            Cấu trúc ghép: {g.structure}
                          </div>
                        )}

                        <GrammarDeepBreakdown explanation={g.explanation} />

                        {Array.isArray(g.examples) && g.examples.length > 0 && (
                          <div className="space-y-2 rounded-2xl border border-[#ece6d8] bg-[#faf7ef] p-3.5">
                            <div className="text-[10px] font-bold tracking-wider text-[#7a7468] uppercase">
                              Ví dụ minh họa &amp; Phát âm
                            </div>
                            {g.examples.map((ex, i) => (
                              <div
                                key={i}
                                className="flex items-center justify-between gap-3 rounded-xl bg-white p-2.5 text-sm shadow-2xs"
                              >
                                <div className="min-w-0 flex-1 space-y-0.5">
                                  <div className="font-bold text-[#1c241e]">
                                    {ex.jp}
                                  </div>
                                  {ex.furigana && (
                                    <div className="text-[11px] font-medium text-[#3b5998]">
                                      {ex.furigana}
                                    </div>
                                  )}
                                  <div className="text-xs text-[#666e67]">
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
                    <div className="border-t border-[#e5ebf7] pt-3">
                      <button
                        type="button"
                        onClick={() => toggleDrill(g.id)}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#b9cff8] border-b-[3px] bg-[#eff4ff] px-4 py-2 text-xs font-extrabold text-[#1e40af] transition hover:bg-[#dbeafe] active:translate-y-[1px] cursor-pointer"
                      >
                        <CheckSquare className="h-3.5 w-3.5" />
                        <span>
                          Bài tập thực hành ({exercises.length} câu)
                        </span>
                        {solvedCount > 0 && (
                          <span className="rounded-full bg-[#2563eb] px-2 py-0.5 text-[10px] text-white">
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
                                className="space-y-2.5 rounded-2xl border border-[#e6e4db] bg-[#fbfaf7] p-4"
                              >
                                <div className="text-xs font-bold text-[#1c241e] sm:text-sm">
                                  Câu {idx + 1}: {ex.prompt}
                                </div>
                                {ex.hint && (
                                  <div className="text-[11px] text-[#7a827b]">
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
                                            ? "border-[#2b5d44] bg-[#e9f0e7] font-bold text-[#2b5d44]"
                                            : selectedAnswers[ex.id] === opt &&
                                                res &&
                                                !res.isCorrect
                                              ? "border-red-400 bg-red-50 text-red-700"
                                              : "border-[#e6e4db] bg-white hover:border-[#2b5d44]",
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
                                      "rounded-xl p-3 text-xs",
                                      res.isCorrect
                                        ? "bg-[#e9f0e7] text-[#2b5d44]"
                                        : "bg-red-50 text-red-800",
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
        <div className="flex items-center justify-between rounded-2xl border border-[#e6e4db] bg-white px-4 py-3 text-xs">
          <span className="text-[#666e67]">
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

export default function GrammarPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-[#666e67]">Đang tải ngữ pháp...</div>
      }
    >
      <GrammarContent />
    </Suspense>
  );
}
