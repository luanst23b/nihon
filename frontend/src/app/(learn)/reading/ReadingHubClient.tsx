"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  BookText,
  CheckCircle2,
  Clock,
  Crown,
  FileText,
  Languages,
  Lock,
  Sparkles,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import {
  BambooCordPins,
  ScholarHeroScroll,
} from "@/components/japanese/BambooMotifs";
import { ColdStartNotice } from "@/components/japanese/ColdStartNotice";
import { RubyText } from "@/components/japanese/RubyText";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type {
  ApiEnvelope,
  JlptLevel,
  ReadingLevelProgress,
  ReadingPassageSummary,
  TranslationSetSummary,
} from "@/types";
import { cn } from "@/lib/utils";

const LEVELS: (JlptLevel | "ALL")[] = ["ALL", "N5", "N4", "N3", "N2", "N1"];

const LEVEL_LABELS: Record<JlptLevel | "ALL", string> = {
  ALL: "Tất cả",
  N5: "N5",
  N4: "N4",
  N3: "N3",
  N2: "N2",
  N1: "N1",
};

const DIFFICULTY_META: Record<
  number,
  { label: string; badgeClass: string }
> = {
  1: {
    label: "Cơ bản",
    badgeClass: "border-[#2a543d]/35 bg-[#e6f0e9] text-[#214531]",
  },
  2: {
    label: "Ứng dụng",
    badgeClass: "border-[#9d773e]/45 bg-[#fdf3d7] text-[#6b481b]",
  },
  3: {
    label: "Nâng cao",
    badgeClass: "border-[#b33022]/35 bg-[#fbeae7] text-[#9b2519]",
  },
};

export interface ReadingPassagesPayload {
  items: ReadingPassageSummary[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  levelProgress: ReadingLevelProgress[];
}

export interface TranslationSetsPayload {
  items: TranslationSetSummary[];
  levelProgress: ReadingLevelProgress[];
}

function ReadingTabUrlSync({
  onSyncTab,
}: {
  onSyncTab: (tab: "reading" | "translate") => void;
}) {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  useEffect(() => {
    if (tabParam === "translate") {
      onSyncTab("translate");
    } else if (tabParam === "reading") {
      onSyncTab("reading");
    }
  }, [tabParam, onSyncTab]);

  return null;
}

export function ReadingHubClient({
  initialPassages,
  initialSets,
}: {
  initialPassages: ApiEnvelope<ReadingPassagesPayload> | null;
  initialSets: ApiEnvelope<TranslationSetsPayload> | null;
}) {
  const router = useRouter();
  const { data: session } = useSession();

  const [activeTab, setActiveTab] = useState<"reading" | "translate">("reading");
  const [levelFilter, setLevelFilter] = useState<JlptLevel | "ALL">("ALL");
  const [difficultyFilter, setDifficultyFilter] = useState<number | "ALL">(
    "ALL",
  );
  const [topicQuery, setTopicQuery] = useState("");

  const passagesQueryUrl = useMemo(() => {
    const sp = new URLSearchParams();
    if (levelFilter !== "ALL") sp.set("level", levelFilter);
    if (topicQuery.trim()) sp.set("topic", topicQuery.trim());
    sp.set("limit", "60");
    return `/reading/passages?${sp.toString()}`;
  }, [levelFilter, topicQuery]);

  const setsQueryUrl = useMemo(() => {
    const sp = new URLSearchParams();
    if (levelFilter !== "ALL") sp.set("level", levelFilter);
    if (difficultyFilter !== "ALL")
      sp.set("difficulty", String(difficultyFilter));
    return `/reading/translation-sets?${sp.toString()}`;
  }, [levelFilter, difficultyFilter]);

  const isDefaultPassageFilter =
    levelFilter === "ALL" && topicQuery.trim() === "";
  const isDefaultSetFilter =
    levelFilter === "ALL" && difficultyFilter === "ALL";

  const { data: passagesRes, isLoading: loadingPassages } = useQuery({
    queryKey: ["reading-passages", passagesQueryUrl, session?.accessToken],
    queryFn: () =>
      apiGet<ReadingPassagesPayload>(passagesQueryUrl, session?.accessToken),
    initialData:
      !session?.accessToken && isDefaultPassageFilter
        ? (initialPassages ?? undefined)
        : undefined,
    placeholderData: (prev) =>
      prev ?? (isDefaultPassageFilter ? initialPassages ?? undefined : undefined),
  });

  const { data: setsRes, isLoading: loadingSets } = useQuery({
    queryKey: ["translation-sets", setsQueryUrl, session?.accessToken],
    queryFn: () =>
      apiGet<TranslationSetsPayload>(setsQueryUrl, session?.accessToken),
    initialData:
      !session?.accessToken && isDefaultSetFilter
        ? (initialSets ?? undefined)
        : undefined,
    placeholderData: (prev) =>
      prev ?? (isDefaultSetFilter ? initialSets ?? undefined : undefined),
  });

  const passagesPayload =
    passagesRes?.data ??
    (isDefaultPassageFilter ? initialPassages?.data : undefined);
  const setsPayload =
    setsRes?.data ?? (isDefaultSetFilter ? initialSets?.data : undefined);

  const passages = passagesPayload?.items ?? [];
  const sets = setsPayload?.items ?? [];

  const showLoadingPassages = loadingPassages && !passagesPayload;
  const showLoadingSets = loadingSets && !setsPayload;

  const activeLevelProgress =
    activeTab === "reading"
      ? (passagesPayload?.levelProgress ?? [])
      : (setsPayload?.levelProgress ?? []);

  const totalCompletedAcrossLevels = activeLevelProgress.reduce(
    (sum, p) => sum + p.completed,
    0,
  );
  const totalCountAcrossLevels = activeLevelProgress.reduce(
    (sum, p) => sum + p.total,
    0,
  );

  const switchTab = (nextTab: "reading" | "translate") => {
    setActiveTab(nextTab);
    if (nextTab === "translate") {
      router.replace("/reading?tab=translate", { scroll: false });
    } else {
      router.replace("/reading", { scroll: false });
    }
  };

  return (
    <div className="w-full space-y-5">
      <Suspense fallback={null}>
        <ReadingTabUrlSync onSyncTab={setActiveTab} />
      </Suspense>

      <ScholarHeroScroll
        sealKanji="読"
        eyebrow="TRUNG TÂM ĐỌC HIỂU & LUYỆN DỊCH N5–N1"
        title="Đọc hiểu Trường văn & Luyện dịch Việt → Nhật"
        description="50 bài Trường văn theo mạch chuẩn JLPT (bật/tắt Furigana, đối chiếu dịch từng đoạn, tô sáng dẫn chứng đáp án) kết hợp 50 bộ bài với 350 câu dịch Việt → Nhật phân tầng từ Cơ bản đến Tổng hợp."
        badges={
          <>
            <Badge className="border-[#b33022]/30 bg-[#fbeae7] text-[#9b2519]">
              <BookText className="mr-1 h-3 w-3" /> 50 Bài đọc dài (N5–N1)
            </Badge>
            <Badge className="border-[#2a543d]/30 bg-[#e6f0e9] text-[#214531]">
              <Languages className="mr-1 h-3 w-3" /> 50 Bộ · 350 Câu dịch
            </Badge>
            <Badge className="border-[#9d773e]/40 bg-[#fdf3d7] text-[#6b481b]">
              <Sparkles className="mr-1 h-3 w-3" /> Chấm 2 lớp (Miễn phí + AI)
            </Badge>
          </>
        }
      />

      {/* Primary Section Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Phân khu Đọc hiểu và Luyện dịch"
          className="inline-flex w-full flex-wrap gap-1.5 rounded-2xl border-[1.5px] border-[#b99b63] bg-[#efe3c6]/70 p-1.5 shadow-xs sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "reading"}
            onClick={() => switchTab("reading")}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition cursor-pointer sm:flex-none sm:text-sm",
              activeTab === "reading"
                ? "border border-[#7b1f15] bg-[#b33022] text-[#fff9eb] shadow-xs"
                : "text-[#4e3622] hover:bg-[#fdf9ee]/80",
            )}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>Đọc hiểu Trường văn (50 bài)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "translate"}
            onClick={() => switchTab("translate")}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition cursor-pointer sm:flex-none sm:text-sm",
              activeTab === "translate"
                ? "border border-[#1c3d2a] bg-[#2a543d] text-[#fff9eb] shadow-xs"
                : "text-[#4e3622] hover:bg-[#fdf9ee]/80",
            )}
          >
            <Languages className="h-4 w-4 shrink-0" />
            <span>Luyện dịch Việt → Nhật (50 bộ · 350 câu)</span>
          </button>
        </div>

        <div className="rounded-xl border border-[#ccb07b] bg-[#fdf9ee] px-3 py-1.5 text-xs font-bold text-[#4e3622]">
          Tiến độ {activeTab === "reading" ? "Đọc hiểu" : "Bộ dịch"}:{" "}
          <span className="text-[#b33022]">
            {totalCompletedAcrossLevels} / {totalCountAcrossLevels || 50}
          </span>
        </div>
      </div>

      {/* JLPT Level Filter + Per-level Progress Strip */}
      <Card className="relative overflow-hidden border-[1.5px] border-[#b99b63] bg-[#fdf9ee]/95 shadow-xs">
        <BambooCordPins />
        <CardContent className="space-y-3 p-3.5 sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {LEVELS.map((lvl) => {
                const stat =
                  lvl === "ALL"
                    ? null
                    : activeLevelProgress.find((p) => p.level === lvl);
                const selected = levelFilter === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                      selected
                        ? "border-[#7b1f15] bg-[#b33022] text-[#fff9eb] shadow-2xs"
                        : "border-[#ccb07b] bg-[#f7f2e5] text-[#2b1d14] hover:border-[#8c6534] hover:bg-[#efe3c6]",
                    )}
                  >
                    <span>{LEVEL_LABELS[lvl]}</span>
                    {stat && (
                      <span
                        className={cn(
                          "rounded px-1.5 py-0.5 text-[10px]",
                          selected
                            ? "bg-[#fff9eb]/20 text-[#fff9eb]"
                            : "bg-[#e7d8b4] text-[#5e4124]",
                        )}
                      >
                        {stat.completed}/{stat.total}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {activeTab === "reading" ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={topicQuery}
                  onChange={(e) => setTopicQuery(e.target.value)}
                  placeholder="Lọc nhanh theo chủ đề (du lịch, công việc...)"
                  aria-label="Lọc bài đọc theo chủ đề"
                  className="h-9 w-full rounded-xl border border-[#b99b63] bg-[#fffdf6] px-3 text-xs font-medium text-[#2b1d14] placeholder:text-[#8c6e4b] focus:border-[#2a543d] focus:outline-none sm:w-72"
                />
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-[#6b4f39]">
                  Độ khó bộ bài:
                </span>
                {(
                  [
                    { key: "ALL", label: "Tất cả" },
                    { key: 1, label: "Cơ bản" },
                    { key: 2, label: "Ứng dụng" },
                    { key: 3, label: "Nâng cao" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={String(opt.key)}
                    type="button"
                    onClick={() => setDifficultyFilter(opt.key)}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                      difficultyFilter === opt.key
                        ? "border-[#1c3d2a] bg-[#2a543d] text-[#fff9eb]"
                        : "border-[#ccb07b] bg-[#f7f2e5] text-[#4e3622] hover:bg-[#efe3c6]",
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid min-h-[58px] grid-cols-2 gap-2 border-t border-[#e5d5b3] pt-3 sm:grid-cols-5">
            {activeLevelProgress.length > 0
              ? activeLevelProgress.map((lvlStat) => {
                  const pct =
                    lvlStat.total > 0
                      ? Math.round((lvlStat.completed / lvlStat.total) * 100)
                      : 0;
                  return (
                    <button
                      key={lvlStat.level}
                      type="button"
                      onClick={() => setLevelFilter(lvlStat.level)}
                      className="rounded-xl border border-[#dfc89a] bg-[#fbf6e8] p-2 text-left transition hover:border-[#8c6534] cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-[11px] font-extrabold text-[#2b1d14]">
                        <span>JLPT {lvlStat.level}</span>
                        <span className="text-[#2a543d]">
                          {lvlStat.completed}/{lvlStat.total}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#e6d6b0]">
                        <div
                          className="h-full rounded-full bg-[#2a543d] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </button>
                  );
                })
              : LEVELS.slice(1).map((lvl) => (
                  <div
                    key={lvl}
                    className="h-[46px] rounded-xl border border-[#e5d5b3] bg-[#fbf6e8]"
                  />
                ))}
          </div>
        </CardContent>
      </Card>

      {/* Active Listing Grid with Reserved Height */}
      {activeTab === "reading" ? (
        <div className="min-h-[540px] space-y-4">
          <ColdStartNotice active={showLoadingPassages} />

          {showLoadingPassages ? (
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-44 animate-pulse rounded-2xl border border-[#d6c298] bg-[#f5ecd7]"
                />
              ))}
            </div>
          ) : passages.length === 0 ? (
            <Card className="border-[#b99b63] bg-[#fdf9ee]">
              <CardContent className="py-10 text-center text-sm text-[#6b4f39]">
                Không tìm thấy bài đọc hiểu phù hợp với bộ lọc hiện tại.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {passages.map((passage) => {
                const completed = Boolean(passage.userProgress?.completed);
                const isLong = passage.lengthType === "LONG";
                return (
                  <Link
                    key={passage.id}
                    href={`/reading/${passage.slug}`}
                    className="group relative flex flex-col justify-between rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] p-4 shadow-xs transition duration-150 hover:-translate-y-0.5 hover:border-[#b33022] hover:shadow-md"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-[#2b1d14] px-2 py-0.5 text-[11px] font-black text-[#fff9eb]">
                            {passage.level} · Bài{" "}
                            {String(passage.orderIndex).padStart(2, "0")}
                          </span>
                          <span
                            className={cn(
                              "rounded-md border px-2 py-0.5 text-[10px] font-bold",
                              isLong
                                ? "border-[#b33022]/35 bg-[#fbeae7] text-[#9b2519]"
                                : "border-[#2a543d]/35 bg-[#e6f0e9] text-[#214531]",
                            )}
                          >
                            {isLong ? "Trường văn" : "Trung văn"}
                          </span>
                          {passage.locked ? (
                            <span className="inline-flex items-center gap-0.5 rounded-md border border-[#d1b479] bg-[#f6ebd0] px-1.5 py-0.5 text-[10px] font-black text-[#7e541c]">
                              <Lock className="h-2.5 w-2.5 text-[#b33022]" /> PRO
                            </span>
                          ) : passage.isPro ? (
                            <span className="inline-flex items-center gap-0.5 rounded-md border border-[#d1b479] bg-[#f6ebd0] px-1.5 py-0.5 text-[10px] font-black text-[#7e541c]">
                              <Crown className="h-2.5 w-2.5" /> PRO
                            </span>
                          ) : (
                            <span className="rounded-md border border-[#a8c0a8] bg-[#e6efe5] px-1.5 py-0.5 text-[10px] font-extrabold text-[#2a543d]">
                              Miễn phí
                            </span>
                          )}
                        </div>

                        {completed && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f0e9] px-2 py-0.5 text-[11px] font-extrabold text-[#214531]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {passage.userProgress?.bestScore ?? 100}%
                          </span>
                        )}
                      </div>

                      <div>
                        <h2 className="line-clamp-2 text-sm font-extrabold text-[#1a0f08] group-hover:text-[#b33022] sm:text-base">
                          {passage.titleVi}
                        </h2>
                        <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-[#6b4f39]">
                          <RubyText
                            content={passage.title}
                            showFurigana={false}
                          />
                        </p>
                      </div>

                      <div className="inline-flex max-w-full items-center rounded-lg border border-[#e3d2ab] bg-[#f7f0dd] px-2 py-0.5 text-[11px] font-semibold text-[#5e4124]">
                        <span className="truncate">Chủ đề: {passage.topic}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#e8d9b8] pt-3 text-[11px] font-bold text-[#6b4f39]">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1">
                          <FileText className="h-3.5 w-3.5 text-[#8c6534]" />
                          ~{passage.charCount} chữ
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#8c6534]" />~
                          {passage.estimatedMinutes} phút
                        </span>
                        <span>{passage.questionCount} câu</span>
                      </div>
                      <span className="inline-flex items-center gap-1 font-extrabold text-[#b33022] group-hover:translate-x-0.5 transition-transform">
                        Đọc bài <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="min-h-[540px] space-y-4">
          <ColdStartNotice active={showLoadingSets} />

          {showLoadingSets ? (
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-48 animate-pulse rounded-2xl border border-[#d6c298] bg-[#f5ecd7]"
                />
              ))}
            </div>
          ) : sets.length === 0 ? (
            <Card className="border-[#b99b63] bg-[#fdf9ee]">
              <CardContent className="py-10 text-center text-sm text-[#6b4f39]">
                Không tìm thấy bộ bài luyện dịch phù hợp với bộ lọc hiện tại.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {sets.map((set) => {
                const diffMeta =
                  DIFFICULTY_META[set.difficulty] ?? DIFFICULTY_META[1];
                const pct =
                  set.totalItems > 0
                    ? Math.round((set.completedItems / set.totalItems) * 100)
                    : 0;

                return (
                  <Link
                    key={set.id}
                    href={`/reading/translate/${set.slug}`}
                    className="group relative flex flex-col justify-between rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] p-4 shadow-xs transition duration-150 hover:-translate-y-0.5 hover:border-[#2a543d] hover:shadow-md"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-[#2a543d] px-2 py-0.5 text-[11px] font-black text-[#fff9eb]">
                            {set.level} · Bộ{" "}
                            {String(set.orderIndex).padStart(2, "0")}
                          </span>
                          <span
                            className={cn(
                              "rounded-md border px-2 py-0.5 text-[10px] font-extrabold",
                              diffMeta.badgeClass,
                            )}
                          >
                            {diffMeta.label}
                          </span>
                          {set.locked ? (
                            <span className="inline-flex items-center gap-0.5 rounded-md border border-[#d1b479] bg-[#f6ebd0] px-1.5 py-0.5 text-[10px] font-black text-[#7e541c]">
                              <Lock className="h-2.5 w-2.5 text-[#b33022]" /> PRO
                            </span>
                          ) : set.isPro ? (
                            <span className="inline-flex items-center gap-0.5 rounded-md border border-[#d1b479] bg-[#f6ebd0] px-1.5 py-0.5 text-[10px] font-black text-[#7e541c]">
                              <Crown className="h-2.5 w-2.5" /> PRO
                            </span>
                          ) : (
                            <span className="rounded-md border border-[#a8c0a8] bg-[#e6efe5] px-1.5 py-0.5 text-[10px] font-extrabold text-[#2a543d]">
                              Miễn phí
                            </span>
                          )}
                        </div>

                        {set.setCompleted ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f0e9] px-2 py-0.5 text-[11px] font-extrabold text-[#214531]">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Hoàn thành
                          </span>
                        ) : (
                          <span className="text-[11px] font-extrabold text-[#6b4f39]">
                            {set.completedItems}/{set.totalItems} câu
                          </span>
                        )}
                      </div>

                      <div>
                        <h2 className="line-clamp-2 text-sm font-extrabold text-[#1a0f08] group-hover:text-[#2a543d] sm:text-base">
                          {set.title}
                        </h2>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5e4124]">
                          {set.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {(set.targetGrammar || [])
                          .slice(0, 3)
                          .map((g, idx) => (
                            <span
                              key={idx}
                              className="rounded-md border border-[#d6c298] bg-[#f7f2e5] px-2 py-0.5 text-[11px] font-bold text-[#2b1d14]"
                            >
                              {g.pattern}
                            </span>
                          ))}
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-[#e8d9b8] pt-3">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e6d6b0]">
                        <div
                          className="h-full rounded-full bg-[#2a543d] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#6b4f39]">
                        <span className="truncate pr-2">
                          Chủ đề: {set.topic}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-extrabold text-[#2a543d] group-hover:translate-x-0.5 transition-transform">
                          Luyện 7 câu <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

