"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Bookmark,
  Check,
  Gift,
  Headphones,
  Sparkles,
  Sun,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import { ALL_JLPT_LEVELS, HARU_STATS, JLPT_LEVEL_INFO } from "@/lib/curriculum-meta";
import { Tilt3DCard } from "@/components/japanese/Interactive3D";

const KanjiCube3D = dynamic(
  () =>
    import("@/components/japanese/Interactive3D").then((m) => m.KanjiCube3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-[132px] w-[132px] animate-pulse rounded-2xl bg-white/15" />
    ),
  },
);
import {
  BambooCordPins,
  BambooScrollEndCap,
  CarvedSealStamp,
} from "@/components/japanese/BambooMotifs";
import { DailyStudyPlanCard } from "@/components/japanese/DailyStudyPlanCard";
import {
  EditorialSectionHeader,
  HankoSeal,
} from "@/components/japanese/HaruCraftMotifs";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import {
  CountUpMetric,
  MagicBorderBeam,
  MotionReveal,
  SpotlightBentoCard,
} from "@/components/japanese/ReactBitsMotion";

const ScholarInkWindShader = dynamic(
  () =>
    import("@/components/japanese/ScholarShaders3D").then(
      (m) => m.ScholarInkWindShader,
    ),
  { ssr: false, loading: () => null },
);

const JapanJourneyGlobe3D = dynamic(
  () =>
    import("@/components/japanese/JapanJourneyGlobe3D").then(
      (m) => m.JapanJourneyGlobe3D,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[285px] animate-pulse rounded-3xl border-[1.5px] border-[#b59256] bg-[#f8eed4]" />
    ),
  },
);
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Card, CardContent } from "@/components/ui/card";
import type { Course, JlptLevel, ProgressSummary } from "@/types";
import { cn } from "@/lib/utils";

const WORD_OF_DAY: Record<
  JlptLevel,
  {
    reading: string;
    word: string;
    romaji: string;
    meaning: string;
    exampleJp: string;
    exampleVi: string;
  }
> = {
  N5: {
    reading: "ともだち",
    word: "友達",
    romaji: "tomodachi",
    meaning: "bạn bè",
    exampleJp: "友達と日本語を勉強します。",
    exampleVi: "Tôi học tiếng Nhật cùng bạn bè.",
  },
  N4: {
    reading: "けいけん",
    word: "経験",
    romaji: "keiken",
    meaning: "kinh nghiệm, trải nghiệm",
    exampleJp: "日本で働いた経験があります。",
    exampleVi: "Tôi từng có kinh nghiệm làm việc ở Nhật.",
  },
  N3: {
    reading: "ちょうせん",
    word: "挑戦",
    romaji: "chousen",
    meaning: "thử thách bản thân",
    exampleJp: "今年はJLPT N3に挑戦するつもりだ。",
    exampleVi: "Năm nay tôi dự định thử sức với JLPT N3.",
  },
  N2: {
    reading: "はあく",
    word: "把握",
    romaji: "haaku",
    meaning: "nắm bắt chính xác",
    exampleJp: "現状を正確に把握しないことには対策が打てない。",
    exampleVi: "Nếu chưa nắm rõ hiện trạng thì không thể đưa ra đối sách.",
  },
  N1: {
    reading: "つらぬく",
    word: "貫く",
    romaji: "tsuranuku",
    meaning: "kiên định đến cùng",
    exampleJp: '彼は徹頭徹尾自分の信念を貫き通した。'.replace(/'/g, ""),
    exampleVi: "Anh ấy kiên định giữ vững niềm tin từ đầu tới cuối.",
  },
};

const HERO_KANJI_CUBE: Record<
  JlptLevel,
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
  N5: {
    char: "学",
    reading: "まなぶ",
    sinoVi: "HỌC",
    meaningVi: "Học tập & Khám phá",
    onyomi: "ガク",
    kunyomi: "まな.ぶ",
    strokeCount: 8,
    exampleWord: "日本語の学生",
    exampleVi: "Học viên tiếng Nhật",
  },
  N4: {
    char: "経",
    reading: "けいけん",
    sinoVi: "KINH",
    meaningVi: "Kinh nghiệm & Năng lực",
    onyomi: "ケイ・キョウ",
    kunyomi: "へ.る",
    strokeCount: 11,
    exampleWord: "日本で働いた経験",
    exampleVi: "Kinh nghiệm làm việc ở Nhật",
  },
  N3: {
    char: "挑",
    reading: "いどむ",
    sinoVi: "KHIÊU",
    meaningVi: "Thử thách & Bứt phá",
    onyomi: "チョウ",
    kunyomi: "いど.む",
    strokeCount: 9,
    exampleWord: "JLPT N3に挑戦",
    exampleVi: "Thử thách JLPT N3",
  },
  N2: {
    char: "確",
    reading: "たしか",
    sinoVi: "XÁC",
    meaningVi: "Chính xác & Tin cậy",
    onyomi: "カク",
    kunyomi: "たし.か",
    strokeCount: 15,
    exampleWord: "明確な裏付け",
    exampleVi: "Chứng cứ xác thực rõ ràng",
  },
  N1: {
    char: "貫",
    reading: "つらぬく",
    sinoVi: "QUÁN",
    meaningVi: "Xuyên suốt & Kiên định",
    onyomi: "カン",
    kunyomi: "つらぬ.く",
    strokeCount: 11,
    exampleWord: "信念を貫く",
    exampleVi: "Giữ vững niềm tin",
  },
};

const DEFAULT_WEEK_DAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map(
  (label) => ({
    label,
    dayOfMonth: 0,
    dateKey: label,
    done: false,
    isToday: false,
  }),
);

function getFallbackWeekDays() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun..6=Sat
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const labels = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  return labels.map((label, idx) => {
    const d = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + mondayOffset + idx,
    );
    const isToday =
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate();
    return {
      label,
      dayOfMonth: d.getDate(),
      dateKey: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`,
      done: false,
      isToday,
    };
  });
}

function getTimeGreeting(hour: number) {
  if (hour >= 5 && hour < 12)
    return { vi: "Chào buổi sáng", jp: "おはようございます" };
  if (hour >= 12 && hour < 18)
    return { vi: "Chào buổi chiều", jp: "こんにちは" };
  return { vi: "Chào buổi tối", jp: "こんばんは" };
}

export default function HomePage() {
  const { data: session } = useSession();
  const [activeLevel, setActiveLevel] = useState<JlptLevel>("N5");
  const [savedWord, setSavedWord] = useState(false);
  const [greeting, setGreeting] = useState({
    vi: "Xin chào",
    jp: "ようこそ",
  });
  const [clientWeekDays, setClientWeekDays] = useState(DEFAULT_WEEK_DAYS);

  useEffect(() => {
    const t = setTimeout(() => {
      setGreeting(getTimeGreeting(new Date().getHours()));
      setClientWeekDays(getFallbackWeekDays());
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const { data: coursesRes } = useQuery({
    queryKey: ["overview-courses"],
    queryFn: () => apiGet<Course[]>("/courses"),
  });

  const { data: progressRes } = useQuery({
    queryKey: ["overview-progress", session?.accessToken],
    queryFn: () =>
      apiGet<ProgressSummary>("/progress/summary", session?.accessToken),
    enabled: Boolean(session?.accessToken),
  });

  const courses = coursesRes?.data ?? [];
  const selectedCourse = courses.find((c) => c.level === activeLevel);
  const lessons = selectedCourse?.lessons ?? [];
  const firstLesson = lessons[0];
  const progress = progressRes?.data;

  const displayName = session?.user?.name || "bạn";
  const wordToday = WORD_OF_DAY[activeLevel];

  const completedCount = progress?.completedLessons ?? 0;
  const totalLessons =
    courses.reduce((acc, c) => acc + c.lessons.length, 0) || HARU_STATS.lessons;
  const completionPct = Math.min(
    100,
    Math.round((completedCount / Math.max(1, totalLessons)) * 100),
  );
  const targetMinutes = progress?.dailyGoal?.targetMinutes ?? 120;
  const todayMinutes = progress?.dailyGoal?.todayMinutes ?? 0;
  const goalPct = progress?.dailyGoal?.pct ?? 0;
  const weekDays = progress?.dailyGoal?.weekDays ?? clientWeekDays;
  const remainingMinutes = Math.max(0, targetMinutes - todayMinutes);
  const goalSubtext = !session?.accessToken
    ? "Đăng nhập để lưu tiến độ học mỗi ngày"
    : todayMinutes === 0
      ? "Hãy bắt đầu 1 bài học hoặc ôn SRS hôm nay!"
      : remainingMinutes > 0
        ? `Thêm ${remainingMinutes} phút nữa thôi!`
        : "Tuyệt vời! Bạn đã đạt mục tiêu hôm nay 🎉";
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (goalPct / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Hero Header + Level Toggle */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#cbb78c] bg-[#fdf9ee] px-2.5 py-0.5 text-[11px] font-bold text-[#2a543d] shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b33022]" />
            <span>
              {greeting.jp} · {greeting.vi}, {displayName}
            </span>
          </div>
          <h1 className="flex flex-wrap items-center gap-2 text-xl font-extrabold tracking-tight text-[#1a0f08] sm:text-[26px]">
            Haru Japanese — Nền tảng tự học tiếng Nhật bài bản JLPT N5 → N1
            <Sun className="h-5 w-5 text-[#b33022]" />
          </h1>
          <p className="text-xs text-[#6b4f39] sm:text-sm">
            80 bài học, 8.660+ từ vựng, 956 ngữ pháp, 50 bài Đọc hiểu Trường văn &amp; 350 câu Luyện dịch Việt → Nhật.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-[#cbb78c] bg-[#efe3c6]/90 p-1 shadow-2xs">
          {ALL_JLPT_LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setActiveLevel(lvl)}
              className={cn(
                "rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-all cursor-pointer",
                activeLevel === lvl
                  ? "bamboo-slat-active text-[#1a0f08]"
                  : "text-[#6b4f39] hover:text-[#1a0f08]",
              )}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Signature Unrolled Bamboo Scholar Hero Banner */}
      <div className="relative flex items-stretch">
        <BambooScrollEndCap side="left" />

        <div className="scholar-scroll-bg relative flex-1 overflow-hidden rounded-2xl px-5 py-6 sm:rounded-md sm:px-8 sm:py-7">
          <ScholarInkWindShader variant="washi" className="opacity-65" />
          <div className="relative z-10 grid items-center gap-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <CarvedSealStamp
                  kanji={activeLevel}
                  tone="vermilion"
                  size="sm"
                  className="px-2 font-extrabold"
                />
                <span className="rounded-md border border-[#b99b63] bg-[#f4e8cd] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-[#6b4f39] uppercase">
                  {JLPT_LEVEL_INFO[activeLevel].lessonRange}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cbb78c] bg-[#fdf9ee] px-3 py-0.5 text-xs font-bold text-[#b33022]">
                  <Sparkles className="h-3.5 w-3.5 text-[#b33022]" />
                  Thư phòng tiếng Nhật Haru
                </span>
              </div>

              <h2 className="text-2xl leading-[1.15] font-extrabold tracking-tight text-[#1a0f08] sm:text-[34px]">
                Một chút kiên trì.
                <br />
                <span className="text-[#2a543d] underline decoration-[#b33022]/55 decoration-2 underline-offset-8">
                  Một bước gần Nhật Bản.
                </span>
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-[#6b4f39] sm:text-[15px]">
                {firstLesson
                  ? `Bài tiếp theo: ${firstLesson.title} — kết hợp từ vựng, ngữ pháp, luyện nghe Neural & đối thoại Haru AI.`
                  : "Bắt đầu Bài 01: Chào hỏi & giới thiệu — kết hợp từ vựng, ngữ pháp, luyện nghe & Haru AI."}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={
                    firstLesson ? `/lessons/${firstLesson.slug}` : "/courses"
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-[#1d3a29] bg-gradient-to-b from-[#3d6e50] via-[#2a543d] to-[#1d3e2b] px-5 py-3 text-sm font-extrabold text-[#fff9eb] shadow-[0_6px_16px_-6px_rgba(42,84,61,0.5)] transition hover:-translate-y-0.5"
                >
                  Bắt đầu học ngay <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/flashcard"
                  className="bamboo-slat inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold text-[#2b1d14] transition hover:-translate-y-0.5"
                >
                  <Headphones className="h-4 w-4 text-[#b33022]" />
                  Luyện nghe &amp; SRS
                </Link>
              </div>

              <div className="flex flex-wrap gap-2 pt-1 text-xs font-extrabold text-[#2b1d14]">
                <span className="rounded-lg border border-[#cbb78c] bg-[#f6ebd0]/90 px-3 py-1">
                  {HARU_STATS.lessons} bài N5 → N1
                </span>
                <span className="rounded-lg border border-[#cbb78c] bg-[#f6ebd0]/90 px-3 py-1">
                  {HARU_STATS.vocabularyFormatted} từ vựng + phát âm
                </span>
                <span className="rounded-lg border border-[#cbb78c] bg-[#f6ebd0]/90 px-3 py-1">
                  {HARU_STATS.grammarFormatted} ngữ pháp · {HARU_STATS.kanjiFormatted} KanjiVG
                </span>
                <span className="rounded-lg border border-[#cbb78c] bg-[#f6ebd0]/90 px-3 py-1">
                  {HARU_STATS.readingPassages} đọc hiểu · {HARU_STATS.translationItems} câu dịch
                </span>
              </div>
            </div>

            <div className="hidden flex-col items-end justify-center gap-2 md:col-span-4 md:flex">
              <div className="bamboo-tube-grain flex items-center gap-4 rounded-3xl p-4">
                <div className="animate-float-slow">
                  <KanjiCube3D
                    compact
                    size={132}
                    data={HERO_KANJI_CUBE[activeLevel]}
                  />
                </div>
                <div
                  className="text-xs font-extrabold tracking-[0.42em] text-[#6b4f39] select-none"
                  style={{ writingMode: "vertical-rl" }}
                >
                  毎日、少しずつ
                </div>
              </div>
              <span className="pr-2 text-[11px] font-semibold text-[#6b4f39]">
                Chạm để xoay khối Kanji 3D {activeLevel} ↻
              </span>
            </div>
          </div>
        </div>

        <BambooScrollEndCap side="right" />
      </div>

      {/* Personalized Daily Study Plan (Yesterday Recap + Today Deep-Linked Path) */}
      <DailyStudyPlanCard />

      {/* Main 2-column Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left 8 cols */}
        <div className="space-y-6 lg:col-span-8">
          {/* Lộ trình của bạn */}
          <div className="space-y-4">
            <EditorialSectionHeader
              kanjiNum="〇一"
              title="Lộ trình của bạn"
              subtitle="Chọn chặng học theo đúng cấp độ — mỗi bài gồm Từ vựng, Ngữ pháp, Bài tập & Kanji"
              action={
                <Link
                  href={`/courses?level=${activeLevel}`}
                  className="bamboo-slat inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold text-[#2b1d14] transition hover:border-[#8c6534]"
                >
                  Xem 80 bài <ArrowRight className="h-3.5 w-3.5 text-[#b33022]" />
                </Link>
              }
            />

            <div className="flex items-center gap-3 rounded-2xl border border-[#cbb78c] bg-[#fdf9ee] px-4 py-3 text-sm text-[#6b4f39] shadow-2xs">
              <span className="rounded-lg border border-[#a8c0a8] bg-[#e6efe5] px-2.5 py-0.5 text-xs font-extrabold text-[#2a543d]">
                {JLPT_LEVEL_INFO[activeLevel].label}
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full border border-[#cbb78c] bg-[#efe3c6]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#3d6e50] to-[#2a543d] transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
              <span className="text-xs font-extrabold text-[#1a0f08] sm:text-sm">
                {completedCount}/{totalLessons} bài ({completionPct}%)
              </span>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-8 left-8 hidden h-0.5 -translate-y-1/2 border-t-2 border-dashed border-[#cbb78c] sm:block"
              />
              <div className="relative grid gap-4 sm:grid-cols-3">
                {lessons.slice(0, 3).map((lesson, idx) => {
                  const kanjiBadges = ["あ", "日", "話"];
                  const isFirst = idx === 0;
                  return (
                    <Link
                      key={lesson.id}
                      href={`/lessons/${lesson.slug}`}
                      className={cn(
                        "group relative flex flex-col justify-between overflow-hidden rounded-2xl p-4.5 transition-all duration-200 hover:-translate-y-1",
                        isFirst
                          ? "bamboo-plaque-active ring-1 ring-[#b33022]/30"
                          : "bamboo-plaque hover:border-[#8c6534]",
                      )}
                    >
                      <BambooCordPins variant="corners" active={isFirst} />
                      {isFirst && <MagicBorderBeam variant="vermilion" />}
                      {isFirst && (
                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#b33022] via-[#a88548] to-[#2a543d]" />
                      )}
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={cn(
                              "flex h-11 w-11 items-center justify-center rounded-xl border text-lg font-extrabold shadow-2xs transition-transform duration-200 group-hover:scale-105",
                              idx === 0
                                ? "border-[#8ca88d] bg-[#e6efe5] text-[#2a543d]"
                                : idx === 1
                                  ? "border-[#c9b282] bg-[#f6ebd0] text-[#7e541c]"
                                  : "border-[#e2b3aa] bg-[#fae8e3] text-[#b33022]",
                            )}
                          >
                            {kanjiBadges[idx % 3]}
                          </span>
                          <div className="flex flex-col items-end gap-1">
                            <span
                              className={cn(
                                "rounded-md px-2 py-0.5 text-[11px] font-extrabold tracking-wide",
                                isFirst
                                  ? "border border-[#7b1f15] bg-[#b33022] text-[#fff9eb]"
                                  : "border border-[#c9b282] bg-[#fdf6e2] text-[#6b4f39]",
                              )}
                            >
                              {isFirst ? "BƯỚC KẾ · " : ""}Bài{" "}
                              {String(lesson.order).padStart(2, "0")}
                            </span>
                          </div>
                        </div>
                        <div className="bamboo-joint-divider mt-3 mb-2.5" />
                        <h4 className="line-clamp-2 text-[15px] leading-snug font-extrabold text-[#1a0f08] group-hover:text-[#b33022]">
                          {lesson.title}
                        </h4>
                        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#5c4028]">
                          {lesson.summary || "Từ vựng, hội thoại & mẫu câu trọng tâm"}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-[#c9b282]/75 pt-3 text-xs font-extrabold">
                        {lesson.isPro ? (
                          <span className="rounded-md border border-[#b99b63] bg-[#fdf6e2] px-2 py-0.5 text-[#7e541c]">
                            PRO · Đầy đủ
                          </span>
                        ) : (
                          <span className="rounded-md border border-[#8ca88d] bg-[#e6efe5] px-2 py-0.5 text-[#2a543d]">
                            ● Miễn phí
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-lg border border-[#a88548]/50 bg-[#fdf9ee]/80 px-2 py-0.5 text-[#2a543d] transition group-hover:border-[#2a543d] group-hover:bg-[#2a543d] group-hover:text-[#fff9eb]">
                          Mở bài
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Hôm nay, bạn muốn học gì? */}
          <div className="space-y-4">
            <EditorialSectionHeader
              kanjiNum="〇二"
              title="Hôm nay, bạn muốn học gì?"
              action={
                <Link
                  href="/search"
                  className="bamboo-slat inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold text-[#2b1d14] transition hover:border-[#8c6534]"
                >
                  Khám phá thư viện <ArrowRight className="h-3.5 w-3.5 text-[#b33022]" />
                </Link>
              }
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  badge: "Aa",
                  badgeCls: "bg-[#f6ebd0] text-[#7e541c] border-[#d1b479]",
                  glowCls: "from-[#f6ebd0]/80",
                  title: "Từ vựng",
                  desc: `${HARU_STATS.vocabularyFormatted} từ vựng N5 → N1 đầy đủ ${HARU_STATS.lessons} bài học`,
                  cta: `Ôn ${progress?.dueVocab ?? 12} thẻ đến hạn`,
                  ctaCls: "text-[#8c6534]",
                  href: `/vocabulary?level=${activeLevel}`,
                },
                {
                  badge: "文",
                  badgeCls: "bg-[#e6efe5] text-[#2a543d] border-[#a8c0a8]",
                  glowCls: "from-[#e6efe5]/80",
                  title: "Ngữ pháp & Bài tập",
                  desc: `${HARU_STATS.grammarFormatted} mẫu ngữ pháp & ${HARU_STATS.exercisesFormatted} bài tập giải thích chi tiết`,
                  cta: "Luyện bài tập ngay",
                  ctaCls: "text-[#2a543d]",
                  href: `/grammar/practice?level=${activeLevel}`,
                },
                {
                  badge: "聴",
                  badgeCls: "bg-[#efe3c6] text-[#2b1d14] border-[#cbb78c]",
                  glowCls: "from-[#efe3c6]/80",
                  title: "Luyện nghe & SRS",
                  desc: `Nghe hội thoại, bài văn đọc hiểu 80 bài & thẻ FSRS`,
                  cta: "Bắt đầu phiên nghe",
                  ctaCls: "text-[#2a543d]",
                  href: "/flashcard",
                },
                {
                  badge: "字",
                  badgeCls: "bg-[#fae8e3] text-[#b33022] border-[#e2b3aa]",
                  glowCls: "from-[#fae8e3]/80",
                  title: "Kanji 3D & Bộ thủ",
                  desc: `${HARU_STATS.kanjiFormatted} Kanji theo Bài & ${HARU_STATS.radicals} bộ thủ Khang Hy chuẩn KanjiVG`,
                  cta: "Luyện viết Kanji ngay",
                  ctaCls: "text-[#b33022]",
                  href: `/kanji?level=${activeLevel}`,
                },
              ].map((card, idx) => (
                <MotionReveal key={card.title} delay={idx * 0.04}>
                  <Tilt3DCard maxTilt={5}>
                    <SpotlightBentoCard className="h-full rounded-2xl">
                      <Link
                        href={card.href}
                        className="bamboo-plaque group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl px-5.5 py-5 transition-all hover:-translate-y-0.5 hover:border-[#8c6534]"
                      >
                        <BambooCordPins variant="sides" />
                        <div
                          className={cn(
                            "pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br to-transparent opacity-85 blur-xl",
                            card.glowCls,
                          )}
                        />
                        <span
                          className={cn(
                            "relative flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border-2 text-xl font-extrabold shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-2",
                            card.badgeCls,
                          )}
                        >
                          {card.badge}
                        </span>
                        <div className="relative min-w-0 flex-1">
                          <div className="text-[15.5px] font-extrabold text-[#1a0f08]">
                            {card.title}
                          </div>
                          <div className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#5c4028]">
                            {card.desc}
                          </div>
                          <div
                            className={cn(
                              "mt-2 inline-flex items-center gap-1 text-[13px] font-extrabold",
                              card.ctaCls,
                            )}
                          >
                            {card.cta}
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </div>
                      </Link>
                    </SpotlightBentoCard>
                  </Tilt3DCard>
                </MotionReveal>
              ))}
            </div>
          </div>

          {/* Ready for JLPT CTA */}
          <Card className="haru-seigaiha-ink relative overflow-hidden border-[1.5px] border-[#b99b63] bg-gradient-to-r from-[#fdf9ee] via-[#faf3e1] to-[#f4e8cd]">
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <HankoSeal kanji="試験" label="JLPT" tone="vermilion" size="sm" />
                  <h4 className="text-lg font-extrabold text-[#1a0f08]">
                    Sẵn sàng chinh phục JLPT?
                  </h4>
                </div>
                <p className="text-sm text-[#6b4f39]">
                  Luyện đề sát cấu trúc thật, chấm điểm tự động và xem giải
                  thích chi tiết sau mỗi câu.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold text-[#6b4f39]">
                  {ALL_JLPT_LEVELS.map((lvl) => (
                    <Link
                      key={lvl}
                      href={`/jlpt/${lvl}`}
                      className={cn(
                        "rounded-lg border px-3 py-1 font-extrabold transition hover:border-[#8c6534]",
                        activeLevel === lvl
                          ? "bamboo-slat-active text-[#1a0f08]"
                          : "border-[#cbb78c] bg-[#fdf9ee] text-[#6b4f39]",
                      )}
                    >
                      Đề JLPT {lvl}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href={`/jlpt/${activeLevel}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#1d3a29] bg-gradient-to-b from-[#3d6e50] via-[#2a543d] to-[#1d3e2b] px-5 py-3 text-sm font-extrabold text-[#fff9eb] shadow-[0_6px_16px_-6px_rgba(42,84,61,0.5)] transition hover:-translate-y-0.5"
              >
                Luyện đề ngay <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>

          {/* Interactive 3D Japan Archipelago & Cultural Phrases Globe (Cobe WebGL) */}
          <JapanJourneyGlobe3D />
        </div>

        {/* Right 4 cols */}
        <div className="space-y-5 lg:col-span-4">
          {/* Today Goal Ring */}
          <Card className="bamboo-plaque relative overflow-hidden">
            <BambooCordPins variant="corners" />
            <CardContent className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-[#1a0f08]">
                    Mục tiêu hôm nay
                  </h3>
                  <span className="text-xs font-semibold text-[#6b4f39]">
                    {targetMinutes >= 60
                      ? `${Math.floor(targetMinutes / 60)} tiếng${targetMinutes % 60 ? ` ${targetMinutes % 60}p` : ""} (${targetMinutes} phút) / ngày`
                      : `${targetMinutes} phút / ngày`}
                  </span>
                </div>
                <HaruSticker id="daruma" size="sm" />
              </div>

              <div className="flex items-center gap-4">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                  <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                    <defs>
                      <linearGradient
                        id="haruGoalGrad"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#3d6e50" />
                        <stop offset="100%" stopColor="#b33022" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      fill="none"
                      stroke="#efe3c6"
                      strokeWidth="6.5"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      fill="none"
                      stroke="url(#haruGoalGrad)"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                  </svg>
                  <span className="absolute text-sm font-extrabold text-[#1a0f08]">
                    <CountUpMetric value={goalPct} />%
                  </span>
                </div>
                <div>
                  <div className="text-lg font-extrabold text-[#1a0f08]">
                    <CountUpMetric value={todayMinutes} /> / {targetMinutes} phút
                  </div>
                  <div className="text-[13px] leading-relaxed text-[#6b4f39]">
                    {goalSubtext}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 border-t border-[#dfd2b5] pt-3 text-center">
                {weekDays.map((d) => (
                  <div key={d.label} className="flex flex-col items-center gap-1">
                    <span
                      className={cn(
                        "text-[11px] font-semibold",
                        d.isToday ? "font-extrabold text-[#b33022]" : "text-[#6b4f39]",
                      )}
                    >
                      {d.label}
                    </span>
                    {d.done ? (
                      <span
                        title={`Đã hoàn thành ngày ${d.dayOfMonth || ""}`}
                        className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-gradient-to-br from-[#3d6e50] to-[#2a543d] text-[#fff9eb] shadow-2xs"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    ) : d.isToday ? (
                      <span
                        title="Hôm nay"
                        className="flex h-6.5 w-6.5 items-center justify-center rounded-full border-2 border-[#b33022] bg-[#fae8e3] text-[11px] font-extrabold text-[#b33022]"
                      >
                        {d.dayOfMonth || "•"}
                      </span>
                    ) : (
                      <span className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-[#efe3c6] text-[10px] text-[#8c6534]">
                        ·
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Word of the day — Japanese Ema & Genkou Bamboo Tablet */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#b99b63] bg-gradient-to-br from-[#fdf8ea] via-[#f7eed7] to-[#efe1bf] shadow-[0_12px_28px_-14px_rgba(43,29,20,0.28)]">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#b33022] via-[#a88548] to-[#2a543d]" />
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <HankoSeal kanji="日" label="Mỗi ngày một từ" tone="vermilion" size="sm" />
                <span className="rounded-full border border-[#cbb78c] bg-[#fdf9ee] px-2.5 py-0.5 text-xs font-extrabold text-[#6b4f39]">
                  {activeLevel}
                </span>
              </div>

              <div className="haru-genkou-grid my-4 rounded-2xl border border-[#cbb78c] bg-[#fffdf7]/90 px-3 py-5 text-center shadow-2xs">
                <div className="text-sm font-semibold text-[#6b4f39]">
                  {wordToday.reading}
                </div>
                <div className="mt-1 text-4xl font-black tracking-wide text-[#1a0f08] sm:text-5xl">
                  {wordToday.word}
                </div>
                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#cbb78c] bg-[#f6ebd0] px-3.5 py-1 text-xs font-bold text-[#6b4f39]">
                  {wordToday.romaji} · {wordToday.meaning}
                </div>
              </div>

              <div className="rounded-xl border border-[#d8c8a2] bg-[#fdf9ee]/85 px-3.5 py-3 text-sm">
                <div className="font-bold text-[#1a0f08]">
                  {wordToday.exampleJp}
                </div>
                <div className="mt-1 text-[13px] text-[#6b4f39]">
                  {wordToday.exampleVi}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSavedWord((s) => !s)}
                  className={cn(
                    "flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-extrabold transition cursor-pointer",
                    savedWord
                      ? "border-[#2a543d] bg-[#e6efe5] text-[#2a543d]"
                      : "bamboo-slat text-[#2b1d14]",
                  )}
                >
                  <Bookmark className="h-4 w-4" />
                  {savedWord ? "Đã lưu sổ từ" : "Lưu vào sổ từ"}
                </button>
                <SpeakButton
                  text={wordToday.reading}
                  className="h-10 w-10 rounded-xl border-[#a88548] bg-[#efe3c6] text-[#2b1d14] hover:bg-[#2a543d] hover:text-white"
                />
              </div>
            </div>
          </div>

          {/* Haru Rewards & Stickers Card */}
          <Card className="bamboo-plaque relative overflow-hidden">
            <BambooCordPins variant="corners" />
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-base font-extrabold text-[#1a0f08]">
                  <Gift className="h-4.5 w-4.5 text-[#b33022]" />
                  Phần thưởng &amp; Sticker
                </div>
                <span className="rounded-full border border-[#d1b479] bg-[#f6ebd0] px-3 py-0.5 text-xs font-extrabold text-[#7e541c] shadow-2xs">
                  <CountUpMetric value={progress?.rewards?.sakuraCoins ?? 0} /> 🌸
                </span>
              </div>
              <div className="text-[13px] leading-relaxed text-[#6b4f39]">
                {progress?.rewards
                  ? `${progress.rewards.rankTitle} · ${progress.rewards.xp} XP · Mở ${progress.rewards.unlockedCount}/${progress.rewards.totalBadges} huy hiệu`
                  : "Học bài, thuộc từ SRS và làm đề để nhận XP, điểm Sakura & Sticker Nhật Bản!"}
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex -space-x-1">
                  <HaruSticker id="sakura" size="sm" />
                  <HaruSticker id="shiba" size="sm" />
                  <HaruSticker id="onigiri" size="sm" />
                  <HaruSticker id="fuji" size="sm" />
                </div>
                <Link
                  href={session?.user ? "/dashboard" : "/login"}
                  className="bamboo-slat inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold text-[#2b1d14] transition hover:border-[#8c6534]"
                >
                  Xem tủ thưởng <ArrowRight className="h-3.5 w-3.5 text-[#b33022]" />
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* SRS Tip Card */}
          <Card className="bamboo-plaque relative overflow-hidden">
            <BambooCordPins variant="corners" />
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-extrabold text-[#1a0f08]">
                  Học ít hơn, nhớ lâu hơn
                </h4>
                <span className="rounded-md border border-[#cbb78c] bg-[#f4ebd3] px-2.5 py-0.5 text-xs font-extrabold text-[#2a543d]">
                  FSRS
                </span>
              </div>
              <p className="text-[13px] leading-relaxed text-[#6b4f39]">
                Hệ thống tự nhắc ôn lại đúng thời điểm não sắp quên để tiết kiệm
                50% thời gian ghi nhớ từ vựng.
              </p>
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#6b4f39]">
                <span className="rounded-md border border-[#a8c0a8] bg-[#e6efe5] px-2.5 py-1 text-[#2a543d]">
                  1 ngày
                </span>
                <span>→</span>
                <span className="rounded-md border border-[#a8c0a8] bg-[#e6efe5] px-2.5 py-1 text-[#2a543d]">
                  3 ngày
                </span>
                <span>→</span>
                <span className="rounded-md border border-[#a8c0a8] bg-[#e6efe5] px-2.5 py-1 text-[#2a543d]">
                  7 ngày
                </span>
              </div>
              <Link
                href="/flashcard"
                className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold text-[#2a543d] hover:underline"
              >
                Khám phá cách học <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
