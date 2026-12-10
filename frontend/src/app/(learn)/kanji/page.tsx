"use client";

import dynamic from "next/dynamic";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  BookOpen,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Compass,
  Grid2x2,
  PenTool,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import { HARU_STATS } from "@/lib/curriculum-meta";
import { HankoSeal } from "@/components/japanese/HaruCraftMotifs";
import { KanjiCard } from "@/components/japanese/KanjiCard";
import { KanjiStroke } from "@/components/japanese/KanjiStroke";
import { LessonDeck3DGrid } from "@/components/japanese/LessonSelector3D";

const KanjiCube3D = dynamic(
  () =>
    import("@/components/japanese/Interactive3D").then((m) => m.KanjiCube3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-[140px] w-[140px] animate-pulse rounded-2xl bg-[#f4f1ea]" />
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
      <div className="h-[420px] animate-pulse rounded-3xl border border-[#e4dfd1] bg-[#fbfaf7]" />
    ),
  },
);
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type {
  JlptLevel,
  Kanji,
  KanjiFiltersResponse,
} from "@/types";
import { cn } from "@/lib/utils";

type StudioTab = "lesson" | "radical" | "browse" | "quiz";
const LEVELS: (JlptLevel | "ALL")[] = ["ALL", "N5", "N4", "N3", "N2", "N1"];
const PAGE_SIZE = 36;

const KANJI_HERO_CUBE: Record<
  JlptLevel | "ALL",
  {
    char: string;
    reading: string;
    sinoVi: string;
    meaningVi: string;
    onyomi: string;
    kunyomi: string;
    strokeCount: number;
    exampleWord: string;
    exampleVi: string;
  }
> = {
  ALL: {
    char: "漢",
    reading: "かんじ",
    sinoVi: "HÁN",
    meaningVi: "Chữ Hán Nhật Bản",
    onyomi: "カン",
    kunyomi: "—",
    strokeCount: 13,
    exampleWord: "漢字",
    exampleVi: "Chữ Hán",
  },
  N5: {
    char: "学",
    reading: "まなぶ",
    sinoVi: "HỌC",
    meaningVi: "Học tập & Khám phá",
    onyomi: "ガク",
    kunyomi: "まな.ぶ",
    strokeCount: 8,
    exampleWord: "学生",
    exampleVi: "Học sinh",
  },
  N4: {
    char: "旅",
    reading: "たび",
    sinoVi: "LỮ",
    meaningVi: "Du lịch & Hành trình",
    onyomi: "リョ",
    kunyomi: "たび",
    strokeCount: 10,
    exampleWord: "旅行",
    exampleVi: "Du lịch",
  },
  N3: {
    char: "挑",
    reading: "いどむ",
    sinoVi: "ĐIÊU",
    meaningVi: "Thử thách bản thân",
    onyomi: "チョウ",
    kunyomi: "いど.む",
    strokeCount: 9,
    exampleWord: "挑戦",
    exampleVi: "Thử thách",
  },
  N2: {
    char: "握",
    reading: "にぎる",
    sinoVi: "ÁC",
    meaningVi: "Nắm bắt chắc chắn",
    onyomi: "アク",
    kunyomi: "にぎ.る",
    strokeCount: 12,
    exampleWord: "把握",
    exampleVi: "Nắm bắt",
  },
  N1: {
    char: "響",
    reading: "ひびく",
    sinoVi: "HƯỞNG",
    meaningVi: "Vang vọng & Sức ảnh hưởng",
    onyomi: "キョウ",
    kunyomi: "ひび.く",
    strokeCount: 20,
    exampleWord: "影響",
    exampleVi: "Ảnh hưởng",
  },
};

function KanjiPageInner() {
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode");
  const initialLessonId = searchParams.get("lessonId") ?? "";
  const initialRadical = searchParams.get("radical") ?? "";
  const urlLevel = searchParams.get("level") as JlptLevel | null;

  const [tab, setTab] = useState<StudioTab>(() => {
    if (
      initialMode === "lesson" ||
      initialMode === "radical" ||
      initialMode === "browse" ||
      initialMode === "quiz"
    ) {
      return initialMode;
    }
    if (initialRadical) return "radical";
    return "lesson";
  });

  const [level, setLevel] = useState<JlptLevel | "ALL">(
    urlLevel && ["N5", "N4", "N3", "N2", "N1"].includes(urlLevel)
      ? urlLevel
      : "ALL",
  );
  const [selectedLessonId, setSelectedLessonId] =
    useState<string>(initialLessonId);
  const [selectedRadicalId, setSelectedRadicalId] =
    useState<string>(initialRadical);
  const [radicalFilterQ, setRadicalFilterQ] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [lessonPage, setLessonPage] = useState(1);
  const [selected, setSelected] = useState<Kanji | null>(null);
  const [viewMode, setViewMode] = useState<"stroke" | "cube3d">("stroke");

  // Quick Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPick, setQuizPick] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  // Fetch lesson & radical filter metadata
  const filtersQueryStr = new URLSearchParams(
    level !== "ALL" ? { level } : {},
  ).toString();
  const { data: filtersRes } = useQuery({
    queryKey: ["kanji-filters", level],
    queryFn: () =>
      apiGet<KanjiFiltersResponse>(
        `/kanji/filters${filtersQueryStr ? `?${filtersQueryStr}` : ""}`,
      ),
  });

  const lessons = filtersRes?.data?.lessons ?? [];
  const radicals = filtersRes?.data?.radicals ?? [];

  const activeLesson =
    lessons.find((l) => l.id === selectedLessonId) ?? lessons[0] ?? null;
  const activeRadical =
    radicals.find((r) => r.id === selectedRadicalId) ?? radicals[0] ?? null;

  const isWritingStudioTab = tab === "lesson" || tab === "radical";

  const effectiveLessonId =
    tab === "lesson" ? (activeLesson?.id ?? "") : "";
  const effectiveRadicalId =
    tab === "radical" ? (activeRadical?.id ?? "") : "";

  const queryStr = new URLSearchParams({
    ...(level !== "ALL" ? { level } : {}),
    ...(effectiveLessonId ? { lessonId: effectiveLessonId } : {}),
    ...(effectiveRadicalId ? { radical: effectiveRadicalId } : {}),
    ...(!isWritingStudioTab && q.trim() ? { q: q.trim() } : {}),
    page:
      tab === "lesson"
        ? String(lessonPage)
        : tab === "radical"
          ? "1"
          : String(page),
    limit: isWritingStudioTab ? "100" : String(PAGE_SIZE),
  }).toString();

  const { data, isLoading } = useQuery({
    queryKey: [
      "kanji",
      tab,
      level,
      effectiveLessonId,
      effectiveRadicalId,
      isWritingStudioTab ? "" : q,
      tab === "lesson" ? lessonPage : tab === "radical" ? 1 : page,
    ],
    queryFn: () => apiGet<Kanji[]>(`/kanji?${queryStr}`),
    enabled:
      tab === "lesson"
        ? Boolean(effectiveLessonId || lessons.length === 0)
        : tab === "radical"
          ? Boolean(effectiveRadicalId || radicals.length === 0)
          : true,
  });

  const items = data?.data ?? [];
  const meta = data?.meta;
  const totalCount = meta?.total ?? items.length;
  const totalPages = Math.max(1, meta?.totalPages ?? 1);

  const filteredRadicals = radicals.filter((r) => {
    const term = radicalFilterQ.trim().toLowerCase();
    if (!term) return true;
    return (
      r.char.includes(term) ||
      (r.variants ?? "").includes(term) ||
      r.sinoVi.toLowerCase().includes(term) ||
      r.meaningVi.toLowerCase().includes(term)
    );
  });

  const handleLevelChange = (next: JlptLevel | "ALL") => {
    setLevel(next);
    setPage(1);
    setLessonPage(1);
    setQuizIdx(0);
    setQuizPick(null);
  };

  const handleSearchChange = (val: string) => {
    setQ(val);
    setPage(1);
    setQuizIdx(0);
    setQuizPick(null);
  };

  // Quiz helpers
  const quizItem = items.length > 0 ? items[quizIdx % items.length] : null;
  const quizOptions: Kanji[] = (() => {
    if (!quizItem || items.length < 2) return [];
    const distractors: Kanji[] = [];
    for (
      let offset = 1;
      offset < items.length && distractors.length < 3;
      offset++
    ) {
      const idx = (quizIdx + offset * 5) % items.length;
      const cand = items[idx];
      if (
        cand.id !== quizItem.id &&
        !distractors.some((d) => d.id === cand.id)
      ) {
        distractors.push(cand);
      }
    }
    const rawOpts = [quizItem, ...distractors];
    const rot = quizIdx % rawOpts.length;
    return [...rawOpts.slice(rot), ...rawOpts.slice(0, rot)];
  })();

  const handlePickOption = (pickedId: string) => {
    if (quizPick || !quizItem) return;
    setQuizPick(pickedId);
    setQuizScore((prev) => ({
      correct: prev.correct + (pickedId === quizItem.id ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNextQuiz = () => {
    setQuizIdx((prev) => (prev + 1) % Math.max(1, items.length));
    setQuizPick(null);
  };

  return (
    <div className="space-y-6">
      {/* Shu-iro Torii Vermilion Kanji Studio Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-[#991b1b]/45 bg-gradient-to-br from-[#5c120d] via-[#9e2119] to-[#c93822] p-5 text-white shadow-[0_22px_50px_rgba(127,29,29,0.34)] sm:p-7">
        <div className="haru-seigaiha pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-14 h-56 w-56 rounded-full bg-[#fca5a5]/22 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-8 h-48 w-48 rounded-full bg-[#f59e0b]/15 blur-2xl"
        />

        <div className="relative z-10 grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <HankoSeal kanji="漢" label="CHUẨN KANJIVG" tone="ivory" size="sm" />
                <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/12 px-3 py-1 text-xs font-bold text-[#ffe4df]">
                  <Sparkles className="h-3.5 w-3.5 text-[#fde047]" />
                  {HARU_STATS.kanjiFormatted} chữ N5–N1 · {HARU_STATS.radicals} bộ thủ
                </span>
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Luyện viết Kanji theo Bài &amp; Bộ thủ
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#ffe6e1]">
                Chọn chữ theo từng <strong>Bài học (01–80)</strong> hoặc{" "}
                <strong>Bộ thủ Khang Hi (Kangxi)</strong> để xem hướng bút lông,
                tập viết từng nét trực tiếp trên giấy kẻ ô vuông và xoay Khối 3D.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1 rounded-2xl border border-white/25 bg-black/15 p-1 backdrop-blur-xs">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handleLevelChange(lvl)}
                    className={cn(
                      "rounded-xl px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                      level === lvl
                        ? "bg-[#fff5f5] text-[#991b1b] shadow-sm"
                        : "text-[#ffe4df] hover:bg-white/10 hover:text-white",
                    )}
                  >
                    {lvl === "ALL" ? "Tất cả N5–N1" : lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* 4 Studio Mode Switcher */}
            <div className="flex flex-wrap items-center gap-2 border-t border-white/20 pt-3.5">
              {[
                {
                  id: "lesson" as const,
                  label: "Viết theo Bài",
                  icon: BookOpen,
                },
                {
                  id: "radical" as const,
                  label: "Viết theo Bộ thủ",
                  icon: Compass,
                },
                {
                  id: "browse" as const,
                  label: "Kho tra cứu",
                  icon: Grid2x2,
                },
                {
                  id: "quiz" as const,
                  label: "Kiểm tra nhanh",
                  icon: BrainCircuit,
                },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTab(t.id);
                    setPage(1);
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition-all duration-150 cursor-pointer",
                    tab === t.id
                      ? "bg-[#fff5f5] text-[#991b1b] shadow-md"
                      : "border border-white/25 bg-white/10 text-white hover:bg-white/20",
                  )}
                >
                  <t.icon className="h-4 w-4" />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden items-center justify-end gap-4 lg:col-span-4 lg:flex">
            <div className="flex items-center gap-4 rounded-3xl border border-[#fde6b7]/30 bg-white/10 p-4 shadow-inner backdrop-blur-xs">
              <div className="animate-float-slow">
                <KanjiCube3D
                  compact
                  size={120}
                  data={KANJI_HERO_CUBE[level]}
                />
              </div>
              <div
                className="text-xs font-bold tracking-[0.42em] text-[#fde6b7]/85 select-none"
                style={{ writingMode: "vertical-rl" }}
              >
                漢字練習
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3D LESSON SELECTOR (Mode: Viết theo Bài) */}
      {tab === "lesson" && (
        <div className="space-y-4">
          <LessonDeck3DGrid
            pigment="vermilion"
            icon={<PenTool className="h-4.5 w-4.5" />}
            title={`Chọn bài học để luyện viết (${lessons.length} bài)`}
            subtitle="10 bài đầu học thuần Hiragana & Katakana — từ Bài 11 đến Bài 80 phân bổ đúng chữ Hán chuẩn từng cấp độ N5 → N1, tăng dần theo số nét."
            colsClass="sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
            rightBadge={
              activeLesson ? (
                <Badge className="rounded-lg border-[#f5c2ba] bg-[#fef1ef] text-[#991b1b]">
                  Bài {String(activeLesson.order).padStart(2, "0")} ·{" "}
                  {activeLesson.kanjiCount} chữ Kanji
                </Badge>
              ) : undefined
            }
            items={lessons.map((l) => ({
              key: l.id,
              order: l.order,
              countText: l.level,
              title: `${l.kanjiCount} chữ Kanji`,
              selected: activeLesson?.id === l.id,
              onClick: () => {
                setSelectedLessonId(l.id);
                setLessonPage(1);
              },
            }))}
          />

          {tab === "lesson" && totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#f2c6c0] bg-[#fffaf9] px-4 py-2.5 text-xs">
              <span className="font-semibold text-[#7a3c35]">
                Bài này có {totalCount} chữ Kanji (đang xem phần {lessonPage}/
                {totalPages}):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (pNum) => (
                    <Button
                      key={pNum}
                      size="sm"
                      variant={lessonPage === pNum ? "default" : "outline"}
                      onClick={() => setLessonPage(pNum)}
                      className="h-7 rounded-lg px-3 text-xs"
                    >
                      Phần {pNum}
                    </Button>
                  ),
                )}
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="rounded-3xl border border-[#e4dfd1] bg-white p-10 text-center text-sm text-[#626b63]">
              Đang tải bảng luyện viết theo bài...
            </div>
          ) : (
            <KanjiWritingStudio
              accent="vermilion"
              items={items}
              badgeLabel={
                activeLesson
                  ? `Bài ${String(activeLesson.order).padStart(2, "0")} · ${activeLesson.level}`
                  : "Theo bài học"
              }
              title={
                activeLesson
                  ? activeLesson.title
                  : "Chọn một bài học ở phía trên"
              }
              subtitle="Bấm vào từng chữ bên dưới để đặt bút luyện viết theo thứ tự nét chuẩn."
            />
          )}
        </div>
      )}

      {/* RADICAL SELECTOR (Mode: Viết theo Bộ thủ) */}
      {tab === "radical" && (
        <div className="space-y-4">
          <div className="rounded-3xl border-2 border-[#f2c6c0] bg-gradient-to-br from-[#fffdfd] to-[#fff5f4] p-5 shadow-xs space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-base font-extrabold text-[#18211a]">
                  <Compass className="h-4.5 w-4.5 text-[#dc2626]" />
                  Chọn Bộ thủ Khang Hi ({radicals.length} bộ)
                </h2>
                <p className="text-xs font-medium text-[#6b5552] sm:text-sm">
                  Học viết Kanji theo nhóm bộ thủ giúp nhớ mặt chữ và đoán nghĩa
                  nhanh gấp nhiều lần.
                </p>
              </div>
              <div className="w-full sm:w-64">
                <Input
                  value={radicalFilterQ}
                  onChange={(e) => setRadicalFilterQ(e.target.value)}
                  placeholder="Lọc nhanh bộ thủ (vd: Thủy, 氵, Mộc)..."
                  className="h-9 text-xs"
                />
              </div>
            </div>

            <div className="grid max-h-60 grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {filteredRadicals.map((rad) => {
                const isSelected = activeRadical?.id === rad.id;
                return (
                  <button
                    key={rad.id}
                    type="button"
                    onClick={() => setSelectedRadicalId(rad.id)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-2xl border border-b-[4px] p-2.5 text-left transition-all duration-150 cursor-pointer hover:-translate-y-0.5 active:translate-y-[1px] active:border-b-[2px]",
                      isSelected
                        ? "border-[#991b1b] border-b-[#7f1d1d] bg-gradient-to-br from-[#ef4444] to-[#b91c1c] text-white shadow-sm ring-2 ring-[#fecaca]/70"
                        : "border-[#f0c7c1] border-b-[#dba39a] bg-white hover:border-[#ef4444]",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xl font-black",
                        isSelected
                          ? "border-white/30 bg-white/20 text-white"
                          : "border-[#f0c7c1] bg-[#fff5f4] text-[#991b1b]",
                      )}
                    >
                      {rad.char}
                    </div>
                    <div className="min-w-0">
                      <div
                        className={cn(
                          "truncate text-xs font-extrabold",
                          isSelected ? "text-white" : "text-[#18211a]",
                        )}
                      >
                        {rad.sinoVi}
                      </div>
                      <div
                        className={cn(
                          "truncate text-[10px]",
                          isSelected ? "text-white/85" : "text-[#6b5552]",
                        )}
                      >
                        {rad.kanjiCount} chữ · {rad.strokeCount} nét
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {isLoading ? (
            <div className="rounded-3xl border border-[#e4dfd1] bg-white p-10 text-center text-sm text-[#626b63]">
              Đang tải chữ Kanji theo bộ thủ...
            </div>
          ) : (
            <KanjiWritingStudio
              accent="vermilion"
              items={items}
              badgeLabel={
                activeRadical
                  ? `Bộ ${activeRadical.char} · ${activeRadical.sinoVi}`
                  : "Bộ thủ"
              }
              title={
                activeRadical
                  ? `Bộ ${activeRadical.char}${activeRadical.variants ? ` (${activeRadical.variants})` : ""} — ${activeRadical.sinoVi}`
                  : "Chọn bộ thủ"
              }
              subtitle={activeRadical?.meaningVi}
            />
          )}
        </div>
      )}

      {/* BROWSE & QUIZ MODES */}
      {!isWritingStudioTab && (
        <>
          <Input
            value={q}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Tìm theo mặt chữ (日), âm Hán Việt (NHẬT), nghĩa tiếng Việt hoặc âm On/Kun..."
          />

          {isLoading ? (
            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-8 text-center text-sm text-[#6b645c]">
              Đang tải dữ liệu Kanji...
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-8 text-center text-sm text-[#6b645c]">
              Không tìm thấy chữ Kanji nào khớp từ khóa.
            </div>
          ) : tab === "quiz" ? (
            <Card className="mx-auto max-w-xl border-[#d6e2d3] bg-[#fbfaf7]">
              <CardContent className="space-y-5 p-6">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Badge variant="primary">
                      Câu {(quizIdx % items.length) + 1} / {items.length} (Trang{" "}
                      {page})
                    </Badge>
                    <Badge variant="secondary">
                      Đúng: {quizScore.correct} / {quizScore.total}
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setQuizIdx(0);
                      setQuizPick(null);
                      setQuizScore({ correct: 0, total: 0 });
                    }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Làm lại
                  </Button>
                </div>

                {quizItem && (
                  <>
                    <div className="flex flex-col items-center rounded-2xl border border-[#e6e4db] bg-white py-8">
                      <div className="text-7xl font-bold text-[#2b5d44]">
                        {quizItem.char}
                      </div>
                      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#666e67]">
                        <span>{quizItem.strokeCount} nét</span>
                        {quizItem.radical && (
                          <>
                            <span>·</span>
                            <span>
                              Bộ {quizItem.radical.char} (
                              {quizItem.radical.sinoVi})
                            </span>
                          </>
                        )}
                        <span>·</span>
                        <Badge variant="primary">{quizItem.level}</Badge>
                        {quizItem.vocabulary?.[0] && (
                          <SpeakButton
                            text={
                              quizItem.vocabulary[0].reading ||
                              quizItem.vocabulary[0].word
                            }
                          />
                        )}
                      </div>
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {quizOptions.map((opt) => {
                        const isPicked = quizPick === opt.id;
                        const isRight = opt.id === quizItem.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={Boolean(quizPick)}
                            onClick={() => handlePickOption(opt.id)}
                            className={cn(
                              "flex items-center justify-between rounded-xl border p-3 text-left text-xs transition cursor-pointer",
                              !quizPick &&
                                "border-[#e6e4db] bg-white hover:border-[#2b5d44] hover:bg-[#e9f0e7]/50",
                              quizPick &&
                                isRight &&
                                "border-emerald-500 bg-emerald-50 text-emerald-900",
                              quizPick &&
                                isPicked &&
                                !isRight &&
                                "border-red-400 bg-red-50 text-red-900",
                              quizPick &&
                                !isPicked &&
                                !isRight &&
                                "border-[#e6e4db] bg-white opacity-60",
                            )}
                          >
                            <div>
                              <div className="font-bold uppercase text-[#2b5d44]">
                                {opt.sinoVi}
                              </div>
                              <div className="mt-0.5 text-[#39423a]">
                                {opt.meaningVi}
                              </div>
                            </div>
                            {quizPick && isRight && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                            )}
                            {quizPick && isPicked && !isRight && (
                              <XCircle className="h-4 w-4 shrink-0 text-red-500" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quizPick && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e2dac8] bg-[#f4efe2]/70 p-3 text-xs">
                        <div>
                          <span className="font-bold">On:</span>{" "}
                          {quizItem.onyomi || "—"} ·{" "}
                          <span className="font-bold">Kun:</span>{" "}
                          {quizItem.kunyomi || "—"}
                        </div>
                        <Button size="sm" onClick={handleNextQuiz}>
                          Chữ tiếp theo →
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((k) => (
                  <KanjiCard key={k.id} kanji={k} onSelect={setSelected} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6e4db] bg-white px-4 py-3 text-xs">
                  <div className="text-[#666e67]">
                    Trang <strong>{page}</strong> / {totalPages} · Tổng{" "}
                    <strong>{totalCount}</strong> chữ Kanji
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page <= 1}
                      onClick={() => {
                        setPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <ChevronLeft className="h-4 w-4" /> Trước
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page >= totalPages}
                      onClick={() => {
                        setPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      Sau <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}

      {/* Detail Modal for Browse Grid */}
      <Dialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={
          selected
            ? `Kanji ${selected.char} — ${selected.sinoVi} (${selected.meaningVi})`
            : undefined
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex justify-center gap-2">
              {[
                { id: "stroke", label: "Nét viết & Tập viết" },
                { id: "cube3d", label: "Khối Lập Phương 3D" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setViewMode(m.id as typeof viewMode)}
                  className={cn(
                    "rounded-xl px-3.5 py-1.5 text-xs font-bold transition cursor-pointer",
                    viewMode === m.id
                      ? "bg-[#2b5d44] text-white"
                      : "border border-[#e6e4db] bg-[#fbfaf7] text-[#586059]",
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col items-center">
              {viewMode === "cube3d" ? (
                <KanjiCube3D
                  size={164}
                  data={{
                    char: selected.char,
                    reading:
                      selected.kunyomi || selected.onyomi || selected.sinoVi,
                    sinoVi: selected.sinoVi,
                    meaningVi: selected.meaningVi,
                    onyomi: selected.onyomi || undefined,
                    kunyomi: selected.kunyomi || undefined,
                    strokeCount: selected.strokeCount,
                    exampleWord: selected.vocabulary?.[0]?.word,
                    exampleVi: selected.vocabulary?.[0]?.meaningVi,
                  }}
                />
              ) : (
                <KanjiStroke
                  char={selected.char}
                  strokes={
                    Array.isArray(selected.strokesSvg)
                      ? selected.strokesSvg
                      : []
                  }
                />
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#faf8f5] p-4 text-sm">
              <div>
                <div className="text-xs text-[#666e67]">Onyomi (âm On)</div>
                <div className="font-semibold text-[#2b5d44]">
                  {selected.onyomi || "—"}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#666e67]">Kunyomi (âm Kun)</div>
                <div className="font-semibold text-[#9b7022]">
                  {selected.kunyomi || "—"}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#6b645c]">Hán-Việt &amp; Bộ thủ</div>
                <div className="font-semibold">
                  {selected.sinoVi}
                  {selected.radical
                    ? ` · Bộ ${selected.radical.char} (${selected.radical.sinoVi})`
                    : ""}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#6b645c]">Số nét / Cấp độ</div>
                <div className="flex items-center gap-2 font-semibold">
                  <span>{selected.strokeCount} nét</span>
                  <Badge variant="primary">{selected.level}</Badge>
                </div>
              </div>
            </div>

            {selected.mnemonicVi && (
              <div className="rounded-xl border border-[#e2dac8] bg-[#fbf8ee] px-3.5 py-2.5 text-xs leading-relaxed text-[#6c5522]">
                <span className="font-bold">Ghi nhớ &amp; Bộ thủ: </span>
                {selected.mnemonicVi.replace(/\s*Từ ghép:.*$/, "")}
              </div>
            )}

            {selected.vocabulary && selected.vocabulary.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#6b645c] uppercase">
                  Từ vựng chứa chữ {selected.char}
                </div>
                <div className="space-y-1.5">
                  {selected.vocabulary.map((v) => (
                    <div
                      key={v.id}
                      className="flex items-center justify-between rounded-lg border border-[#e6dfd5] px-3 py-2 text-sm"
                    >
                      <div>
                        <span className="font-bold">{v.word}</span>{" "}
                        <span className="text-xs text-[#6b645c]">
                          ({v.reading})
                        </span>{" "}
                        — {v.meaningVi}
                      </div>
                      <SpeakButton text={v.reading || v.word} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Dialog>

      <div className="rounded-2xl border border-[#e4dfd1] bg-[#faf8f2] px-4 py-3 text-xs text-[#626b63]">
        <strong>Nguồn dữ liệu &amp; Bản quyền (CC BY-SA 3.0):</strong> Tọa độ
        nét vẽ chữ Hán trong phân hệ này sử dụng dữ liệu mã nguồn mở{" "}
        <a
          href="https://kanjivg.tagaini.net/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#26563e] underline"
        >
          KanjiVG
        </a>{" "}
        (© Ulrich Apel), được cấp phép theo{" "}
        <a
          href="https://creativecommons.org/licenses/by-sa/3.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#26563e] underline"
        >
          Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0)
        </a>
        .
      </div>
    </div>
  );
}

export default function KanjiPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#e4dfd1] bg-white p-8 text-center text-sm text-[#626b63]">
          Đang khởi tạo Phòng Luyện Viết Kanji...
        </div>
      }
    >
      <KanjiPageInner />
    </Suspense>
  );
}
