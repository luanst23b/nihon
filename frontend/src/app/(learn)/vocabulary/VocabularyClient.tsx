"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crown,
  Database,
  Eye,
  EyeOff,
  Gamepad2,
  LayoutGrid,
  Layers,
  List,
  Loader2,
  Lock,
  PenTool,
  Play,
  Sparkles,
  Square,
  Volume2,
} from "lucide-react";
import { apiGet, apiPost } from "@/lib/api-client";
import { HARU_STATS } from "@/lib/curriculum-meta";
import {
  prefetchJapaneseSpeech,
  speakJapanese,
  stopJapaneseAudio,
  unlockAudioPlayback,
} from "@/lib/japanese";
import {
  BambooCordPins,
  ScholarHeroScroll,
} from "@/components/japanese/BambooMotifs";
import { ColdStartNotice } from "@/components/japanese/ColdStartNotice";
import { SearchParamsSync } from "@/components/common/SearchParamsSync";
import { JapaneseInput } from "@/components/japanese/JapaneseInput";
import { LessonDeck3DGrid } from "@/components/japanese/LessonSelector3D";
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
      <div className="min-h-[380px] animate-pulse rounded-3xl border border-[#dfd2b5] bg-[#faf4e4]/70" />
    ),
  },
);

const VocabGames = dynamic(
  () =>
    import("@/components/vocabulary/VocabGames").then((m) => m.VocabGames),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[380px] animate-pulse rounded-3xl border border-[#dfd2b5] bg-[#faf4e4]/70" />
    ),
  },
);
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type {
  ApiEnvelope,
  JlptLevel,
  LessonFiltersResponse,
  Vocabulary,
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

export function VocabularyClient({
  initialFilters,
  initialVocabulary,
}: {
  initialFilters: ApiEnvelope<LessonFiltersResponse> | null;
  initialVocabulary: ApiEnvelope<Vocabulary[]> | null;
}) {
  const { data: session } = useSession();

  const [tab, setTab] = useState<"list" | "flashcard" | "games">("list");
  const [level, setLevel] = useState<JlptLevel | "ALL">("ALL");
  const [lessonOrder, setLessonOrder] = useState<string>("1");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const syncFromParams = useCallback((sp: URLSearchParams) => {
    const uTab = sp.get("tab") as "list" | "flashcard" | "games" | null;
    const uLevel = sp.get("level") as JlptLevel | null;
    const uOrder = sp.get("lessonOrder");

    if (uTab && ["list", "flashcard", "games"].includes(uTab)) {
      setTab(uTab);
    }

    let nextLevel: JlptLevel | "ALL" = "ALL";
    if (uLevel && ["N5", "N4", "N3", "N2", "N1"].includes(uLevel)) {
      nextLevel = uLevel;
    } else if (uOrder && uOrder !== "ALL" && uOrder !== "STANDALONE") {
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
    } else if (uLevel && LEVEL_FIRST_LESSON[uLevel]) {
      setLessonOrder(LEVEL_FIRST_LESSON[uLevel]);
    }
    setPage(1);
  }, []);
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [hideMeanings, setHideMeanings] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [playingList, setPlayingList] = useState(false);
  const [activeSpeakId, setActiveSpeakId] = useState<string | null>(null);
  const [enrollNotice, setEnrollNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const queryClient = useQueryClient();
  const enrollTargetLevel: JlptLevel = level === "ALL" ? "N5" : level;
  const enrollLevelMutation = useMutation({
    mutationFn: () =>
      apiPost<{ enrolled: number; level: JlptLevel; remaining: number }>(
        `/srs/enroll-level/${enrollTargetLevel}?limit=25`,
        {},
        session?.accessToken,
      ),
    onSuccess: (res) => {
      const payload = res.data;
      if (!payload || payload.enrolled === 0) {
        setEnrollNotice({
          type: "success",
          text: `Bạn đã nạp toàn bộ kho mở rộng ${enrollTargetLevel} vào FSRS rồi!`,
        });
      } else {
        setEnrollNotice({
          type: "success",
          text: `Đã nạp +${payload.enrolled} từ ${payload.level} vào FSRS (còn ${payload.remaining.toLocaleString("vi-VN")} từ mở rộng).`,
        });
      }
      void queryClient.invalidateQueries({ queryKey: ["srs-due"] });
      void queryClient.invalidateQueries({ queryKey: ["progress-summary"] });
    },
    onError: (err: unknown) => {
      const message =
        err instanceof Error
          ? err.message
          : "Không thể nạp từ vựng vào FSRS lúc này.";
      setEnrollNotice({ type: "error", text: message });
    },
  });

  const playListRef = useRef(false);
  const playGenRef = useRef(0);

  const stopAutoPlay = () => {
    playGenRef.current += 1;
    playListRef.current = false;
    setPlayingList(false);
    setActiveSpeakId(null);
    stopJapaneseAudio();
  };

  useEffect(() => {
    return () => {
      playGenRef.current += 1;
      playListRef.current = false;
      stopJapaneseAudio();
    };
  }, []);

  // Load 50 lessons metadata with real titles & vocab counts
  const filtersQueryStr = new URLSearchParams(
    level !== "ALL" ? { level } : {},
  ).toString();
  const isDefaultFilters = level === "ALL";
  const { data: filtersRes } = useQuery({
    queryKey: ["vocab-filters", level, session?.accessToken],
    queryFn: () =>
      apiGet<LessonFiltersResponse>(
        `/vocabulary/filters${filtersQueryStr ? `?${filtersQueryStr}` : ""}`,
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

  const isGameOrCard = tab !== "list";
  const effectiveLessonOrder = lessonOrder;
  const queryStr = new URLSearchParams({
    ...(level !== "ALL" ? { level } : {}),
    ...(effectiveLessonOrder !== "ALL"
      ? { lessonOrder: effectiveLessonOrder }
      : {}),
    ...(q.trim() ? { q: q.trim() } : {}),
    page: isGameOrCard ? "1" : String(page),
    limit:
      isGameOrCard ||
      (effectiveLessonOrder !== "ALL" && effectiveLessonOrder !== "STANDALONE")
        ? "100"
        : "24",
  }).toString();

  const isDefaultVocabQuery =
    level === "ALL" &&
    effectiveLessonOrder === "1" &&
    q.trim() === "" &&
    page === 1 &&
    tab === "list";

  const { data, isLoading } = useQuery({
    queryKey: ["vocabulary-studio", queryStr, session?.accessToken],
    queryFn: () =>
      apiGet<Vocabulary[]>(`/vocabulary?${queryStr}`, session?.accessToken),
    initialData:
      !session?.accessToken && isDefaultVocabQuery
        ? (initialVocabulary ?? undefined)
        : undefined,
    placeholderData: (prev) =>
      prev ?? (isDefaultVocabQuery ? initialVocabulary ?? undefined : undefined),
  });

  const items =
    data?.data ?? (isDefaultVocabQuery ? initialVocabulary?.data ?? [] : []);
  const meta =
    data?.meta ?? (isDefaultVocabQuery ? initialVocabulary?.meta : undefined);
  const showLoading = isLoading && items.length === 0;
  const isLessonLocked = Boolean(meta?.locked);

  const handlePlayAllPage = async () => {
    if (playingList) {
      stopAutoPlay();
      return;
    }
    if (items.length === 0) return;
    unlockAudioPlayback();
    const myGen = ++playGenRef.current;
    playListRef.current = true;
    setPlayingList(true);

    for (let i = 0; i < items.length; i++) {
      if (!playListRef.current || playGenRef.current !== myGen) break;
      const word = items[i];
      setActiveSpeakId(word.id);
      const next = items[i + 1];
      if (next) {
        void prefetchJapaneseSpeech(next.reading || next.word);
      }
      await speakJapanese(word.reading || word.word, 0.96);
      if (!playListRef.current || playGenRef.current !== myGen) break;
      await new Promise<void>((r) => setTimeout(r, 450));
    }

    if (playGenRef.current === myGen) {
      stopAutoPlay();
    }
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectLesson = (orderStr: string) => {
    stopAutoPlay();
    setLessonOrder(orderStr);
    setPage(1);
    setRevealedIds(new Set());
    setEnrollNotice(null);
  };

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <SearchParamsSync onSync={syncFromParams} />
      </Suspense>
      {/* Bamboo Scholar Vocabulary Hero */}
      <ScholarHeroScroll
        sealKanji="単"
        eyebrow={`KHO TỪ VỰNG · ${HARU_STATS.vocabularyFormatted} TỪ`}
        title="Từ vựng theo Bài, Flashcard 3D & Trò chơi ghi nhớ"
        description={`${HARU_STATS.vocabularyFormatted} từ vựng chuẩn JLPT N5 → N1 (80 bài học & 5.000 từ kho mở rộng JLPT) kèm âm Hán Việt, ví dụ phát âm bản xứ, nối thẳng sang Ngữ pháp và Luyện viết Kanji cùng bài.`}
        rightPanel={
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div className="grid w-full grid-cols-3 gap-2">
              {[
                { val: HARU_STATS.vocabularyFormatted, label: "Từ vựng chuẩn" },
                { val: `${HARU_STATS.lessons} bài`, label: "Giáo trình N5–N1" },
                { val: "3 chế độ", label: "Thẻ · Game · Nghe" },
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

            <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#cbb78c] bg-[#efe3c6] p-1">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    stopAutoPlay();
                    setLevel(lvl);
                    if (
                      lessonOrder !== "STANDALONE" &&
                      lessonOrder !== "ALL"
                    ) {
                      setLessonOrder(LEVEL_FIRST_LESSON[lvl]);
                    }
                    setPage(1);
                    setEnrollNotice(null);
                  }}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-xs font-extrabold whitespace-nowrap transition cursor-pointer",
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
        }
      />

      {/* 3D Keycap Lesson Selector Grid (Theo bài 01–80 & Kho mở rộng JLPT) */}
      <LessonDeck3DGrid
        pigment="amber"
        icon={<BookOpen className="h-4.5 w-4.5" />}
        title={`Chọn bài học hoặc kho mở rộng JLPT (${lessons.length || HARU_STATS.lessons} bài)`}
        subtitle='Bấm thẻ phím nổi 3D để chọn bài 01–80, hoặc mở Kho mở rộng JLPT (5.000 từ N5–N1).'
        rightBadge={
          <button
            type="button"
            onClick={() => selectLesson("STANDALONE")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl border border-b-[3px] px-3.5 py-1.5 text-xs font-extrabold transition-all active:translate-y-[1px] active:border-b-[2px] cursor-pointer",
              lessonOrder === "STANDALONE"
                ? "border-[#1d3a29] bg-gradient-to-b from-[#3d6e50] to-[#2a543d] text-[#fff9eb] shadow-sm"
                : "border-[#a8c0a8] bg-[#fdf9ee] text-[#2a543d] hover:border-[#2a543d] hover:bg-[#e6efe5]",
            )}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Kho mở rộng JLPT
          </button>
        }
        allButton={{
          label: `Tất cả ${HARU_STATS.vocabularyFormatted} từ`,
          active: lessonOrder === "ALL",
          onClick: () => selectLesson("ALL"),
        }}
        items={lessons.map((l) => ({
          key: l.id,
          order: l.order,
          title: l.title,
          countText: `${l.vocabCount ?? 30} từ`,
          selected: lessonOrder === String(l.order),
          onClick: () => selectLesson(String(l.order)),
        }))}
      />

      {/* Active Standalone JLPT Context Bar */}
      {lessonOrder === "STANDALONE" && (
        <div className="space-y-2.5 rounded-2xl border-[1.5px] border-[#a8c0a8] bg-[#eef5ec] px-4 py-3.5 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="success" className="font-extrabold">
                  Kho mở rộng JLPT {level !== "ALL" ? `· ${level}` : "· N5–N1"}
                </Badge>
                <span className="text-xs font-bold text-[#2a543d]">
                  {(meta?.total ?? 5000).toLocaleString("vi-VN")} từ vựng chuẩn
                  JLPT
                </span>
              </div>
              <div className="text-xs text-[#6b4f39] sm:text-sm">
                Mở miễn phí toàn bộ từ mở rộng N5–N4 · Kho N3–N1 dành cho gói Haru
                Pro. Dùng bộ lọc N5–N1 phía trên để chuyển cấp độ hoặc nạp vào
                FSRS.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {session?.accessToken ? (
                <Button
                  size="sm"
                  onClick={() => enrollLevelMutation.mutate()}
                  disabled={enrollLevelMutation.isPending || isLessonLocked}
                  className="rounded-xl"
                >
                  {enrollLevelMutation.isPending ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Database className="h-3.5 w-3.5" />
                  )}
                  Nạp 25 từ {enrollTargetLevel} vào FSRS
                </Button>
              ) : (
                <Link
                  href="/login"
                  className="bamboo-slat inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold text-[#2b1d14]"
                >
                  <Database className="h-3.5 w-3.5 text-[#2a543d]" />
                  Đăng nhập để nạp vào FSRS
                </Link>
              )}
              <Link
                href="/flashcard"
                className="bamboo-slat inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold text-[#2b1d14]"
              >
                Ôn tập FSRS
                <ArrowRight className="h-3.5 w-3.5 text-[#b33022]" />
              </Link>
            </div>
          </div>

          {enrollNotice && (
            <div
              className={cn(
                "flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold",
                enrollNotice.type === "success"
                  ? "border border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]"
                  : "border border-[#e2b3aa] bg-[#fae8e3] text-[#b33022]",
              )}
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>{enrollNotice.text}</span>
            </div>
          )}
        </div>
      )}

      {/* Active Lesson Context Bar + Sibling Links */}
      {activeLessonMeta && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-[#cbb78c] bg-[#f8f1de] px-4 py-3.5 sm:px-5">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning">
                Bài {String(activeLessonMeta.order).padStart(2, "0")} ·{" "}
                {activeLessonMeta.level}
              </Badge>
              <span className="text-xs font-bold text-[#8c6534]">
                {meta?.total ?? activeLessonMeta.vocabCount ?? items.length} từ
                vựng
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
              href={`/grammar?lessonOrder=${activeLessonMeta.order}`}
              className="inline-flex items-center gap-1 rounded-xl border border-[#cfe0cb] bg-white px-3 py-1.5 text-xs font-bold text-[#26563e] transition hover:bg-[#e9f0e7]"
            >
              Ngữ pháp Bài {String(activeLessonMeta.order).padStart(2, "0")}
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
              className="inline-flex items-center gap-1 rounded-xl border border-[#7b1f15] bg-gradient-to-b from-[#cc4030] to-[#9c2519] px-3.5 py-1.5 text-xs font-extrabold text-[#fff9eb] shadow-xs transition hover:brightness-105"
            >
              Vào bài học
            </Link>
          </div>
        </div>
      )}

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cbb78c] bg-[#fdf9ee] p-3 shadow-2xs">
        <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-0.5 sm:pb-0">
          {[
            { id: "list", label: "Kho từ vựng", icon: BookOpen },
            { id: "flashcard", label: "Flashcard 3D", icon: Layers },
            { id: "games", label: "Trò chơi 3D", icon: Gamepad2 },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                stopAutoPlay();
                setTab(m.id as typeof tab);
              }}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold whitespace-nowrap transition cursor-pointer",
                tab === m.id
                  ? "bamboo-slat-active text-[#1a0f08] shadow-xs"
                  : "border border-[#cbb78c] bg-[#f7eed7] text-[#6b4f39] hover:border-[#8c6534]",
              )}
            >
              <m.icon className="h-4 w-4" />
              {m.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-medium text-[#6b4f39]">
          Đang hiển thị <strong>{items.length}</strong> từ
          {activeLessonMeta
            ? ` (Bài ${String(activeLessonMeta.order).padStart(2, "0")})`
            : lessonOrder === "STANDALONE"
              ? ` (Kho mở rộng JLPT${level !== "ALL" ? ` · ${level}` : ""})`
              : ""}
        </span>
      </div>

      {tab === "list" && (
        <>
          {/* Search + Study Toolbar */}
          <Card className="border-[#cbb78c] bg-[#fdf9ee]">
            <CardContent className="space-y-3 p-4">
              <JapaneseInput
                value={q}
                onChange={(val) => {
                  setQ(val);
                  setPage(1);
                }}
                placeholder={
                  lessonOrder === "ALL"
                    ? `Tìm trong ${HARU_STATS.vocabularyFormatted} từ theo Romaji, Kana, Kanji hoặc nghĩa tiếng Việt...`
                    : lessonOrder === "STANDALONE"
                      ? "Tìm trong Kho mở rộng JLPT (5.000 từ) theo Romaji, Kana, Kanji hoặc tiếng Việt..."
                      : `Tìm trong Bài ${lessonOrder.padStart(2, "0")} theo Romaji, Kana hoặc tiếng Việt...`
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e4d5b1] pt-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant={playingList ? "outline" : "default"}
                    disabled={items.length === 0}
                    onClick={() => void handlePlayAllPage()}
                  >
                    {playingList ? (
                      <>
                        <Square className="h-3.5 w-3.5 fill-current" /> Dừng
                        phát danh sách
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" /> Nghe lần lượt (
                        {items.length} từ)
                      </>
                    )}
                  </Button>

                  <Button
                    size="sm"
                    variant={hideMeanings ? "secondary" : "outline"}
                    onClick={() => {
                      setHideMeanings((p) => !p);
                      setRevealedIds(new Set());
                    }}
                  >
                    {hideMeanings ? (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Hiện tất cả nghĩa
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Ẩn nghĩa (Tự kiểm tra)
                      </>
                    )}
                  </Button>
                </div>

                <div className="inline-flex rounded-xl border border-[#cbb78c] bg-[#efe3c6] p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode("cards")}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition cursor-pointer",
                      viewMode === "cards"
                        ? "bg-[#fdf9ee] text-[#1a0f08] shadow-2xs"
                        : "text-[#6b4f39]",
                    )}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    Dạng thẻ
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("table")}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition cursor-pointer",
                      viewMode === "table"
                        ? "bg-[#fdf9ee] text-[#1a0f08] shadow-2xs"
                        : "text-[#6b4f39]",
                    )}
                  >
                    <List className="h-3.5 w-3.5" />
                    Dạng bảng
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          {showLoading ? (
            <Card className="min-h-[560px]">
              <CardContent className="p-10 text-center text-sm text-[#666e67]">
                <div>Đang tải từ vựng...</div>
                <ColdStartNotice active={showLoading} />
              </CardContent>
            </Card>
          ) : items.length === 0 ? (
            <Card>
              <CardContent className="space-y-2 p-10 text-center text-sm text-[#666e67]">
                <p>Không tìm thấy từ vựng phù hợp trong bài này.</p>
                {lessonOrder !== "ALL" && q.trim() && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => selectLesson("ALL")}
                  >
                    Tìm trong tất cả {HARU_STATS.lessons} bài
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : viewMode === "cards" ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((v) => {
                const isMeaningHidden = hideMeanings && !revealedIds.has(v.id);
                const isSpeakingNow = activeSpeakId === v.id;
                return (
                  <Card
                    key={v.id}
                    className={cn(
                      "relative flex flex-col justify-between overflow-hidden rounded-2xl border-b-[5px] transition-all duration-200",
                      "hover:-translate-y-1 hover:[transform:perspective(820px)_rotateX(3deg)_rotateY(-2deg)]",
                      isSpeakingNow
                        ? "bamboo-plaque-active ring-2 ring-[#b33022]/30"
                        : "bamboo-plaque hover:border-[#8c6534]",
                    )}
                  >
                    <BambooCordPins variant="corners" active={isSpeakingNow} />
                    <CardContent className="flex flex-1 flex-col justify-between space-y-3 p-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {v.lesson?.order ? (
                              <Badge
                                variant="warning"
                                className="border-[#d1b479] bg-[#f3e6c6] text-[#7e541c]"
                              >
                                Bài {String(v.lesson.order).padStart(2, "0")}
                              </Badge>
                            ) : (
                              <Badge
                                variant="primary"
                                className="border-[#a8c0a8] bg-[#e6efe5] font-extrabold text-[#234832]"
                              >
                                JLPT {v.level} · Mở rộng
                              </Badge>
                            )}
                            {v.sinoVi && (
                              <span className="rounded-md border border-[#e2b3aa] bg-[#fae8e3] px-2 py-0.5 text-[10px] font-extrabold text-[#b33022]">
                                {v.sinoVi}
                              </span>
                            )}
                            {v.locked && (
                              <Badge
                                variant="warning"
                                className="gap-0.5 text-[9px]"
                              >
                                <Crown className="h-2.5 w-2.5" /> PRO
                              </Badge>
                            )}
                            {isSpeakingNow && (
                              <Volume2 className="h-3.5 w-3.5 animate-pulse text-[#b33022]" />
                            )}
                          </div>
                          <SpeakButton text={v.reading || v.word} />
                        </div>

                        <div className="mt-2.5 text-xl font-black text-[#1a0f08]">
                          {v.word}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="font-extrabold text-[#2a543d]">
                            {v.reading}
                          </span>
                          {v.romaji && (
                            <span className="text-[#6b4f39]">· {v.romaji}</span>
                          )}
                          <PitchAccentBadge
                            reading={v.reading}
                            pitchPattern={v.pitchPattern}
                            compact
                          />
                        </div>
                      </div>

                      <div className="space-y-2 pt-2.5">
                        <div className="bamboo-joint-divider mb-2" />
                        {isMeaningHidden ? (
                          <button
                            type="button"
                            onClick={() => toggleReveal(v.id)}
                            className="w-full rounded-xl border border-dashed border-[#a8c0a8] bg-[#e6efe5]/70 px-3 py-2 text-left text-xs font-semibold text-[#234832] hover:bg-[#dcead9] cursor-pointer"
                          >
                            👆 Chạm để hiện nghĩa tiếng Việt
                          </button>
                        ) : (
                          <div
                            onClick={
                              hideMeanings
                                ? () => toggleReveal(v.id)
                                : undefined
                            }
                            className={cn(
                              "text-sm font-bold text-[#1a0f08]",
                              hideMeanings && "cursor-pointer",
                            )}
                          >
                            {v.meaningVi}
                          </div>
                        )}

                        {v.kanji && v.kanji.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1 pt-0.5">
                            {v.kanji.map((k) => (
                              <Link
                                key={k.id}
                                href={
                                  v.lesson?.id
                                    ? `/kanji?mode=lesson&lessonId=${v.lesson.id}`
                                    : `/kanji?mode=browse`
                                }
                                title={`Tập viết ${k.char} (${k.sinoVi})`}
                                className="inline-flex items-center gap-1 rounded-md border border-[#cbb78c] bg-[#fdf9ee] px-1.5 py-0.5 text-[11px] font-bold text-[#2a543d] hover:border-[#2a543d] hover:bg-[#e6efe5]"
                              >
                                <span>{k.char}</span>
                                <span className="text-[9px] font-medium text-[#6b4f39]">
                                  {k.sinoVi}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}

                        {v.exampleJp && (
                          <div className="flex items-start justify-between gap-2 rounded-xl border border-[#decb9f]/80 bg-[#fbf4e1] p-2.5 text-xs">
                            <div className="min-w-0 flex-1 space-y-0.5">
                              <div className="font-semibold text-[#2a543d]">
                                {v.exampleJp}
                              </div>
                              {!isMeaningHidden && v.exampleVi && (
                                <div className="text-[11px] text-[#6b4f39]">
                                  {v.exampleVi}
                                </div>
                              )}
                            </div>
                            <SpeakButton text={v.exampleJp} />
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="overflow-x-auto p-4 sm:p-5">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#e6e4db] text-[10px] font-bold tracking-wider text-[#7a827b] uppercase">
                      <th className="py-2 pr-3">Bài</th>
                      <th className="py-2 pr-3">Từ vựng</th>
                      <th className="py-2 pr-3">Cách đọc</th>
                      <th className="py-2 pr-3">Âm Hán</th>
                      <th className="py-2 pr-3">Nghĩa &amp; Ví dụ</th>
                      <th className="py-2 text-right">Nghe</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#efede6]">
                    {items.map((v) => {
                      const isMeaningHidden =
                        hideMeanings && !revealedIds.has(v.id);
                      const isSpeakingNow = activeSpeakId === v.id;
                      return (
                        <tr
                          key={v.id}
                          className={cn(
                            "hover:bg-[#fbfaf7]",
                            isSpeakingNow && "bg-[#eef5ef]/75",
                          )}
                        >
                          <td className="py-3 pr-3">
                            {v.lesson?.order ? (
                              <Badge variant="primary">
                                Bài {String(v.lesson.order).padStart(2, "0")}
                              </Badge>
                            ) : (
                              <Badge
                                variant="success"
                                className="border-[#a7d7bc] bg-[#ecf8f1] font-bold text-[#166534]"
                              >
                                JLPT {v.level} · Mở rộng
                              </Badge>
                            )}
                          </td>
                          <td className="py-3 pr-3 text-base font-bold text-[#1c241e]">
                            {v.word}
                          </td>
                          <td className="py-3 pr-3">
                            <div className="font-medium text-[#2b5d44]">
                              {v.reading}
                            </div>
                            {v.romaji && (
                              <div className="text-xs text-[#666e67]">
                                {v.romaji}
                              </div>
                            )}
                          </td>
                          <td className="py-3 pr-3 text-xs font-semibold text-[#9b7022]">
                            {v.sinoVi || "—"}
                          </td>
                          <td className="py-3 pr-3">
                            {isMeaningHidden ? (
                              <button
                                type="button"
                                onClick={() => toggleReveal(v.id)}
                                className="rounded-lg border border-dashed border-[#cfe0cb] px-2.5 py-1 text-xs font-semibold text-[#2b5d44] cursor-pointer"
                              >
                                Hiện nghĩa
                              </button>
                            ) : (
                              <>
                                <div className="flex items-center gap-1.5 font-medium text-[#1c241e]">
                                  <span>{v.meaningVi}</span>
                                  {v.locked && (
                                    <Badge
                                      variant="warning"
                                      className="gap-0.5 text-[9px]"
                                    >
                                      <Crown className="h-2.5 w-2.5" /> PRO
                                    </Badge>
                                  )}
                                </div>
                                {v.exampleJp && (
                                  <div className="text-xs text-[#666e67]">
                                    {v.exampleJp} — {v.exampleVi}
                                  </div>
                                )}
                              </>
                            )}
                          </td>
                          <td className="py-3 text-right">
                            <SpeakButton text={v.reading || v.word} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          )}

          {isLessonLocked && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e2dac8] bg-[#f4efe2]/80 px-4 py-3 text-xs">
              <div className="flex items-center gap-2 font-semibold text-[#6a562c]">
                <Lock className="h-4 w-4 text-[#9b7022]" />
                <span>
                  {lessonOrder === "STANDALONE"
                    ? `Đang xem trước ${items.length} từ thuộc Kho mở rộng JLPT ${level !== "ALL" ? level : "N3–N1"}. Kho N5–N4 được mở miễn phí, nâng cấp Haru Pro để mở trọn bộ ${HARU_STATS.vocabularyFormatted} từ!`
                    : `Đang xem trước ${items.length} từ của Bài ${lessonOrder}. Nâng cấp Haru Pro để mở đủ từ vựng, câu ví dụ, Flashcard và Trò chơi!`}
                </span>
              </div>
              <Link href="/pricing">
                <Button size="sm">Mở khóa Haru Pro →</Button>
              </Link>
            </div>
          )}

          {meta && (meta.totalPages ?? 1) > 1 && (
            <div className="flex items-center justify-between rounded-2xl border border-[#e6e4db] bg-white px-4 py-3 text-xs">
              <span className="text-[#666e67]">
                Trang {meta.page} / {meta.totalPages} ({meta.total} từ)
              </span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={page <= 1}
                  onClick={() => {
                    stopAutoPlay();
                    setPage((p) => p - 1);
                  }}
                >
                  Trước
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={page >= (meta.totalPages ?? 1)}
                  onClick={() => {
                    stopAutoPlay();
                    setPage((p) => p + 1);
                  }}
                >
                  Sau
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {tab === "flashcard" &&
        (isLessonLocked ? (
          <Card className="border-[#e2dac8] bg-[#f4efe2]/65">
            <CardContent className="space-y-3 p-8 text-center">
              <Crown className="mx-auto h-10 w-10 text-[#9b7022]" />
              <h3 className="text-lg font-bold text-[#1c241e]">
                {lessonOrder === "STANDALONE"
                  ? `Flashcard Kho mở rộng ${level !== "ALL" ? level : "N3–N1"} thuộc gói Haru Pro`
                  : `Flashcard Bài ${lessonOrder} thuộc gói Haru Pro`}
              </h3>
              <p className="text-xs text-[#586059]">
                {lessonOrder === "STANDALONE"
                  ? "Kho mở rộng N5–N4 được mở miễn phí. Nâng cấp Pro để học Flashcard trọn bộ N3–N1."
                  : `Tài khoản miễn phí mở khóa đầy đủ Bài 01–03. Nâng cấp Pro để học Flashcard toàn bộ ${HARU_STATS.lessons} bài N5 → N1.`}
              </p>
              <Link href="/pricing">
                <Button>Nâng cấp Haru Pro →</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <VocabFlashcards items={items} />
        ))}

      {tab === "games" &&
        (isLessonLocked ? (
          <Card className="border-[#e2dac8] bg-[#f4efe2]/65">
            <CardContent className="space-y-3 p-8 text-center">
              <Crown className="mx-auto h-10 w-10 text-[#9b7022]" />
              <h3 className="text-lg font-bold text-[#1c241e]">
                {lessonOrder === "STANDALONE"
                  ? `Trò chơi Kho mở rộng ${level !== "ALL" ? level : "N3–N1"} thuộc gói Haru Pro`
                  : `Trò chơi từ vựng Bài ${lessonOrder} thuộc gói Haru Pro`}
              </h3>
              <p className="text-xs text-[#586059]">
                {lessonOrder === "STANDALONE"
                  ? "Kho mở rộng N5–N4 được mở miễn phí. Nâng cấp Haru Pro để chơi minigame trọn bộ N3–N1."
                  : `Nâng cấp Haru Pro để luyện trò chơi ghi nhớ từ vựng cho cả ${HARU_STATS.lessons} bài.`}
              </p>
              <Link href="/pricing">
                <Button>Nâng cấp Haru Pro →</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <VocabGames items={items} />
        ))}
    </div>
  );
}
