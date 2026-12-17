"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Gamepad2,
  Gift,
  Headphones,
  Sparkles,
  Sun,
  Trophy,
  Volume2,
  Zap,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import { ALL_JLPT_LEVELS, HARU_STATS, JLPT_LEVEL_INFO } from "@/lib/curriculum-meta";

const KanjiCube3D = dynamic(
  () =>
    import("@/components/japanese/Interactive3D").then((m) => m.KanjiCube3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-[132px] w-[132px] animate-pulse rounded-lg bg-[#f1eee6]" />
    ),
  },
);
import { DailyStudyPlanCard } from "@/components/japanese/DailyStudyPlanCard";
import {
  EditorialSectionHeader,
  HankoSeal,
} from "@/components/japanese/HaruCraftMotifs";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import {
  CountUpMetric,
  MotionReveal,
} from "@/components/japanese/ReactBitsMotion";

const JapanJourneyGlobe3D = dynamic(
  () =>
    import("@/components/japanese/JapanJourneyGlobe3D").then(
      (m) => m.JapanJourneyGlobe3D,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[285px] animate-pulse rounded-lg border border-[#e2dcd0] bg-white" />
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
  const [manualLevel, setManualLevel] = useState<JlptLevel | null>(null);
  const activeLevel: JlptLevel = manualLevel ?? session?.user?.jlptLevel ?? "N5";
  const setActiveLevel = (lvl: JlptLevel) => setManualLevel(lvl);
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
    queryKey: ["courses", "ALL"],
    queryFn: () => apiGet<Course[]>("/courses"),
  });

  const { data: progressRes } = useQuery({
    queryKey: ["progress-summary", session?.accessToken],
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
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1e6b52]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c9372c]" />
            <span>
              {greeting.jp} · {greeting.vi}, {displayName}
            </span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#171c21] sm:text-[26px]">
            Haru Japanese — Nền tảng tự học tiếng Nhật bài bản JLPT N5 → N1
            <Sun className="ml-1.5 inline-block h-5 w-5 align-text-bottom text-[#c9372c]" />
          </h1>
          <p className="text-xs text-[#5c636a] sm:text-sm">
            80 bài học, 8.660+ từ vựng, 956 ngữ pháp, 50 bài Đọc hiểu Trường văn &amp; 350 câu Luyện dịch Việt → Nhật.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-lg border border-[#e2dcd0] bg-[#f4f1e8] p-1">
          {ALL_JLPT_LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setActiveLevel(lvl)}
              className={cn(
                "min-h-9 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                activeLevel === lvl
                  ? "border border-[#e2dcd0] bg-white text-[#171c21] shadow-2xs"
                  : "text-[#5c636a] hover:text-[#171c21]",
              )}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Flagship Kyoto Forest Lacquer & Mt. Fuji Hero Showcase */}
      <div className="haru-lacquer-forest haru-seigaiha relative overflow-hidden rounded-lg px-5 py-6 text-white sm:px-8 sm:py-8">
        {/* Scenic Japanese Morning Mt. Fuji & Cherry Blossoms Illustration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full bg-cover bg-right opacity-75 sm:w-2/3"
          style={{ backgroundImage: "url('/images/japan-hero-fuji.webp')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#12261d] via-[#12261d]/90 to-[#12261d]/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#ecc87c]/12 blur-3xl"
        />

        <div className="relative z-10 grid items-center gap-6 md:grid-cols-12">
          <div className="space-y-4 md:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-[4px] border border-[#f27a71]/40 bg-[#c9372c] px-2 text-xs font-bold text-white shadow-xs">
                {activeLevel}
              </span>
              <span className="rounded-[4px] border border-[#ecc87c]/30 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#f3d89c] uppercase backdrop-blur-xs">
                {JLPT_LEVEL_INFO[activeLevel].lessonRange}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/15 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-[#f5f2ea] backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#ecc87c]" />
                Không gian học tiếng Nhật Haru
              </span>
            </div>

            <h2 className="text-2xl leading-[1.15] font-bold tracking-tight text-[#fdfbf6] sm:text-[34px]">
              Một chút kiên trì.
              <br />
              <span className="text-[#f3d89c] underline decoration-[#d94136] decoration-2 underline-offset-8">
                Một bước gần Nhật Bản.
              </span>
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#d7e2db] sm:text-[15px]">
              {firstLesson
                ? `Bài tiếp theo: ${firstLesson.title} — kết hợp từ vựng, ngữ pháp, luyện nghe Neural & đối thoại Haru AI.`
                : "Bắt đầu Bài 01: Chào hỏi & giới thiệu — kết hợp từ vựng, ngữ pháp, luyện nghe & Haru AI."}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href={
                  firstLesson ? `/lessons/${firstLesson.slug}` : "/courses"
                }
                className="inline-flex items-center gap-2 rounded-md border border-[#f27a71]/40 bg-gradient-to-b from-[#d94136] to-[#be3025] px-5 py-2.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_18px_-4px_rgba(201,55,44,0.55)] transition-all hover:-translate-y-0.5 hover:from-[#e04b3f] hover:to-[#c9372c] active:scale-[0.985]"
              >
                Bắt đầu học ngay <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/flashcard"
                className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:bg-white/18"
              >
                <Headphones className="h-4 w-4 text-[#f3d89c]" />
                Luyện nghe &amp; SRS
              </Link>
              <Link
                href={`/games?level=${activeLevel}`}
                className="inline-flex items-center gap-2 rounded-md border border-[#ecc87c]/35 bg-[#ecc87c]/14 px-4 py-2.5 text-sm font-semibold text-[#f8e4b5] backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:bg-[#ecc87c]/22"
              >
                <Gamepad2 className="h-4 w-4 text-[#f3d89c]" />
                Chơi Game học
              </Link>
            </div>

            <div className="flex flex-wrap gap-2 pt-1 text-xs font-medium text-[#eef4f0]">
              <span className="rounded-md border border-white/15 bg-black/20 px-2.5 py-1 backdrop-blur-xs">
                {HARU_STATS.lessons} bài N5 → N1
              </span>
              <span className="rounded-md border border-white/15 bg-black/20 px-2.5 py-1 backdrop-blur-xs">
                {HARU_STATS.vocabularyFormatted} từ vựng + phát âm
              </span>
              <span className="rounded-md border border-white/15 bg-black/20 px-2.5 py-1 backdrop-blur-xs">
                {HARU_STATS.grammarFormatted} ngữ pháp · {HARU_STATS.kanjiFormatted} KanjiVG
              </span>
              <span className="rounded-md border border-white/15 bg-black/20 px-2.5 py-1 backdrop-blur-xs">
                {HARU_STATS.readingPassages} đọc hiểu · {HARU_STATS.translationItems} câu dịch
              </span>
            </div>
          </div>

          <div className="hidden flex-col items-end justify-center gap-2 md:col-span-4 md:flex">
            <div className="flex items-center gap-4 rounded-lg border border-[#ecc87c]/45 bg-[#fdfbf6]/96 p-4 text-[#171c21] shadow-[0_20px_48px_-14px_rgba(0,0,0,0.48)]">
              <div className="animate-float-slow">
                <KanjiCube3D
                  compact
                  size={132}
                  data={HERO_KANJI_CUBE[activeLevel]}
                />
              </div>
              <div
                className="font-jp text-xs font-bold tracking-[0.42em] text-[#5c636a] select-none"
                style={{ writingMode: "vertical-rl" }}
              >
                毎日、少しずつ
              </div>
            </div>
            <span className="rounded-[4px] border border-white/15 bg-black/35 px-2.5 py-0.5 text-[11px] font-medium text-[#f3d89c] backdrop-blur-xs">
              Chạm để xoay khối Kanji 3D {activeLevel} ↻
            </span>
          </div>
        </div>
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
                  className="inline-flex items-center gap-1 rounded-md border border-[#e2dcd0] bg-white px-3 py-1.5 text-xs font-semibold text-[#171c21] transition-colors hover:bg-[#f4f1e8]"
                >
                  Xem 80 bài <ArrowRight className="h-3.5 w-3.5 text-[#c9372c]" />
                </Link>
              }
            />

            <div className="flex items-center gap-3 rounded-lg border border-[#e2dcd0] bg-white px-4 py-3 text-sm text-[#5c636a]">
              <span className="rounded-[4px] border border-[#b5d8c9] bg-[#eef7f2] px-2.5 py-0.5 text-xs font-semibold text-[#1e6b52]">
                {JLPT_LEVEL_INFO[activeLevel].label}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-[4px] bg-[#f1eee6]">
                <div
                  className="h-full rounded-[4px] bg-[#1e6b52] transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
              <span className="text-xs font-bold text-[#171c21] sm:text-sm">
                {completedCount}/{totalLessons} bài ({completionPct}%)
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {lessons.slice(0, 3).map((lesson, idx) => {
                const kanjiBadges = ["あ", "日", "話"];
                const isFirst = idx === 0;
                return (
                  <Link
                    key={lesson.id}
                    href={`/lessons/${lesson.slug}`}
                    className={cn(
                      "group relative flex flex-col justify-between overflow-hidden rounded-lg border p-4.5 shadow-[0_1px_2px_rgba(23,28,33,0.04),0_8px_22px_-12px_rgba(24,58,41,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(24,58,41,0.16)]",
                      isFirst
                        ? "border-[#e6b8b1] border-t-[3px] border-t-[#c9372c] bg-gradient-to-b from-[#fffaf9] to-white hover:border-[#c9372c]"
                        : "border-[#e2dcd0] bg-white hover:border-[#cfa96b]",
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-md border text-base font-bold",
                            idx === 0
                              ? "border-[#b5d8c9] bg-[#eef7f2] text-[#1e6b52]"
                              : idx === 1
                                ? "border-[#e5d5b3] bg-[#faf6ea] text-[#8a5216]"
                                : "border-[#f0d0cb] bg-[#fdf3f1] text-[#c9372c]",
                          )}
                        >
                          {kanjiBadges[idx % 3]}
                        </span>
                        <span
                          className={cn(
                            "rounded-[4px] px-2 py-0.5 text-[11px] font-semibold tracking-wide",
                            isFirst
                              ? "bg-[#c9372c] text-white"
                              : "border border-[#e2dcd0] bg-[#faf8f4] text-[#5c636a]",
                          )}
                        >
                          {isFirst ? "BƯỚC KẾ · " : ""}Bài{" "}
                          {String(lesson.order).padStart(2, "0")}
                        </span>
                      </div>
                      <h4 className="mt-3 line-clamp-2 text-[15px] leading-snug font-bold text-[#171c21] group-hover:text-[#c9372c]">
                        {lesson.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#5c636a]">
                        {lesson.summary || "Từ vựng, hội thoại & mẫu câu trọng tâm"}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#ece7dc] pt-3 text-xs font-semibold">
                      {lesson.isPro ? (
                        <span className="rounded-[4px] border border-[#e5d5b3] bg-[#faf6ea] px-2 py-0.5 text-[#8a5216]">
                          PRO · Đầy đủ
                        </span>
                      ) : (
                        <span className="rounded-[4px] border border-[#b5d8c9] bg-[#eef7f2] px-2 py-0.5 text-[#1e6b52]">
                          ● Miễn phí
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[#1e6b52] transition-colors group-hover:text-[#c9372c]">
                        Mở bài
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Hôm nay, bạn muốn học gì? — 8-Module Detailed Grid */}
          <div className="space-y-4">
            <EditorialSectionHeader
              kanjiNum="〇二"
              title="Hôm nay, bạn muốn học gì?"
              subtitle="Đủ 8 trụ cột học thuật & thực hành tiếng Nhật chi tiết từ N5 đến N1"
              action={
                <Link
                  href="/search"
                  className="inline-flex items-center gap-1 rounded-md border border-[#e2dcd0] bg-white px-3 py-1.5 text-xs font-semibold text-[#171c21] transition-colors hover:bg-[#f4f1e8]"
                >
                  Khám phá thư viện <ArrowRight className="h-3.5 w-3.5 text-[#c9372c]" />
                </Link>
              }
            />

            <div className="grid gap-3.5 sm:grid-cols-2">
              {[
                {
                  badge: "探",
                  badgeCls: "bg-[#faf6ea] text-[#8a5216] border-[#e5d5b3]",
                  title: "Tra cứu Từ & Ngữ pháp",
                  desc: `Tra mọi từ vựng (kể cả đã chia thể), Kanji & ngữ pháp bất kỳ + lưu lịch sử`,
                  cta: "Mở Từ điển Tra cứu",
                  ctaCls: "text-[#8a5216]",
                  href: "/search",
                },
                {
                  badge: "文",
                  badgeCls: "bg-[#eef7f2] text-[#1e6b52] border-[#b5d8c9]",
                  title: "Ngữ pháp & Bài tập",
                  desc: `${HARU_STATS.grammarFormatted} mẫu ngữ pháp & ${HARU_STATS.exercisesFormatted} bài tập giải thích chi tiết`,
                  cta: "Luyện bài tập ngay",
                  ctaCls: "text-[#1e6b52]",
                  href: `/grammar/practice?level=${activeLevel}`,
                },
                {
                  badge: "聴",
                  badgeCls: "bg-[#eef4fa] text-[#1f3a5f] border-[#c4d5e8]",
                  title: "Luyện nghe & SRS",
                  desc: "Nghe hội thoại bản xứ, bài văn đọc hiểu 80 bài & thẻ FSRS",
                  cta: "Bắt đầu phiên nghe",
                  ctaCls: "text-[#1f3a5f]",
                  href: "/flashcard",
                },
                {
                  badge: "字",
                  badgeCls: "bg-[#fdf3f1] text-[#c9372c] border-[#f0d0cb]",
                  title: "Kanji 3D & Bộ thủ",
                  desc: `${HARU_STATS.kanjiFormatted} Kanji theo Bài & ${HARU_STATS.radicals} bộ thủ Khang Hy chuẩn KanjiVG`,
                  cta: "Luyện viết Kanji ngay",
                  ctaCls: "text-[#c9372c]",
                  href: `/kanji?level=${activeLevel}`,
                },
                {
                  badge: "読",
                  badgeCls: "bg-[#fdf2f6] text-[#a32c55] border-[#eec7d5]",
                  title: "Đọc hiểu & Luyện dịch",
                  desc: `${HARU_STATS.readingPassages} bài đọc trường văn song ngữ & ${HARU_STATS.translationItems} câu dịch Việt → Nhật`,
                  cta: "Đọc trường văn & Dịch",
                  ctaCls: "text-[#a32c55]",
                  href: `/reading?level=${activeLevel}`,
                },
                {
                  badge: "遊",
                  badgeCls: "bg-[#fef5e4] text-[#b45f12] border-[#edd09d]",
                  title: "Game học & Haru AI",
                  desc: "5 minigame Matsuri tương tác, Đấu trường tốc độ & Giao tiếp Haru AI",
                  cta: "Vào Đấu trường Game",
                  ctaCls: "text-[#c9372c]",
                  href: `/games?level=${activeLevel}`,
                },
                {
                  badge: "変",
                  badgeCls: "bg-[#f4f1fb] text-[#553894] border-[#d3c7ee]",
                  title: "Chia thể Động · Tính từ",
                  desc: "Tách gốc 14 thể Động từ I/II/III, 9 dạng Tính từ い/な, Trợ từ & Kính ngữ",
                  cta: "Mở Phòng Chia Thể",
                  ctaCls: "text-[#553894]",
                  href: "/conjugation",
                },
                {
                  badge: "映",
                  badgeCls: "bg-[#edf6fa] text-[#0f5c7a] border-[#bce0ed]",
                  title: "Xem Video Song Ngữ",
                  desc: "Video hội thoại N5–N2 một bên phát, một bên giải thích chi tiết từng câu",
                  cta: "Xem Video ngay",
                  ctaCls: "text-[#0f5c7a]",
                  href: "/video",
                },
              ].map((card, idx) => (
                <MotionReveal key={card.title} delay={idx * 0.025}>
                  <Link
                    href={card.href}
                    className="group relative flex h-full items-center gap-4 overflow-hidden rounded-lg border border-[#e2dcd0] bg-white/98 px-4.5 py-4 shadow-[0_1px_2px_rgba(23,28,33,0.04),0_8px_20px_-12px_rgba(24,58,41,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#cfa96b] hover:shadow-[0_12px_28px_-14px_rgba(24,58,41,0.16)]"
                  >
                    <span
                      aria-hidden="true"
                      className="font-jp pointer-events-none absolute right-2.5 -bottom-2 text-[58px] leading-none font-bold text-[#171c21]/[0.04] transition-all duration-300 select-none group-hover:scale-110 group-hover:text-[#c9372c]/[0.09]"
                    >
                      {card.badge}
                    </span>
                    <span
                      className={cn(
                        "relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-md border text-lg font-bold transition-transform duration-150 group-hover:scale-105",
                        card.badgeCls,
                      )}
                    >
                      {card.badge}
                    </span>
                    <div className="relative z-10 min-w-0 flex-1">
                      <div className="text-[15px] font-bold text-[#171c21] group-hover:text-[#c9372c]">
                        {card.title}
                      </div>
                      <div className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#5c636a]">
                        {card.desc}
                      </div>
                      <div
                        className={cn(
                          "mt-2 inline-flex items-center gap-1 text-[12.5px] font-semibold",
                          card.ctaCls,
                        )}
                      >
                        {card.cta}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </Link>
                </MotionReveal>
              ))}
            </div>
          </div>

          {/* Featured Haru Matsuri Japanese Night Omatsuri Game Showcase */}
          <div className="haru-lacquer-indigo relative overflow-hidden rounded-lg text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-full bg-cover bg-right opacity-65 sm:w-2/3"
              style={{ backgroundImage: "url('/images/japan-matsuri-games.webp')" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171d2e] via-[#171d2e]/90 to-[#171d2e]/30"
            />
            <div className="relative z-10 flex flex-col justify-between gap-5 p-5 sm:p-6">
              <div className="max-w-xl space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#f27a71]/40 bg-[#c9372c] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                    遊 · MỚI · MATSURI
                  </span>
                  <h4 className="text-lg font-bold text-[#fdfbf6] sm:text-xl">
                    Đấu trường Game Học Tiếng Nhật
                  </h4>
                </div>
                <p className="text-xs leading-relaxed text-[#cfd5e6] sm:text-sm">
                  Biến giờ ôn từ vựng, nghe chép &amp; ghép trợ từ thành trò chơi lễ hội Omatsuri — vừa chơi vừa tăng phản xạ nhớ nhanh gấp đôi.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  {
                    mode: "rush",
                    title: "Săn chữ 45s",
                    sub: "Combo x2 / x3",
                    icon: Zap,
                    cls: "text-[#ff9c94] bg-[#c9372c]/25 border-[#ff9c94]/30",
                  },
                  {
                    mode: "audio",
                    title: "Nghe & Bắt chữ",
                    sub: "Luyện tai chuẩn",
                    icon: Volume2,
                    cls: "text-[#8be0b7] bg-[#1e6b52]/35 border-[#8be0b7]/30",
                  },
                  {
                    mode: "sentence",
                    title: "Ghép câu trợ từ",
                    sub: "Vững ngữ pháp",
                    icon: Trophy,
                    cls: "text-[#ecc87c] bg-[#ecc87c]/20 border-[#ecc87c]/30",
                  },
                  {
                    mode: "kana",
                    title: "Dojo 46 Kana",
                    sub: "Hiragana & Katakana",
                    icon: BookOpen,
                    cls: "text-[#f7a8c4] bg-[#b83260]/30 border-[#f7a8c4]/30",
                  },
                ].map((gm) => (
                  <Link
                    key={gm.mode}
                    href={`/games?mode=${gm.mode}&level=${activeLevel}`}
                    className="group flex flex-col gap-1.5 rounded-lg border border-white/15 bg-white/10 p-3 backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#ecc87c]/50 hover:bg-white/16"
                  >
                    <div className="flex items-center justify-between">
                      <span className={cn("inline-flex h-8 w-8 items-center justify-center rounded-md border", gm.cls)}>
                        <gm.icon className="h-4 w-4" />
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-white/60 transition group-hover:translate-x-0.5 group-hover:text-[#ecc87c]" />
                    </div>
                    <div className="text-xs font-bold text-white">
                      {gm.title}
                    </div>
                    <div className="text-[11px] text-[#cfd5e6]">{gm.sub}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Comprehensive JLPT N5-N1 Detailed Matrix (Curriculum Depth Showcase) */}
          <div className="space-y-3">
            <EditorialSectionHeader
              kanjiNum="〇三"
              title="Bản đồ Chương trình Chi tiết N5 → N1"
              subtitle="Bấm chọn nhanh từng kỹ năng theo cấp độ JLPT của bạn"
            />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {(
                [
                  {
                    lvl: "N5" as JlptLevel,
                    lessons: "Bài 01–25",
                    vocab: "1.650+",
                    grammar: "160+",
                    kanji: "110+",
                    tag: "Nhập môn & Giao tiếp",
                  },
                  {
                    lvl: "N4" as JlptLevel,
                    lessons: "Bài 26–50",
                    vocab: "1.950+",
                    grammar: "210+",
                    kanji: "300+",
                    tag: "Sơ cấp hoàn thiện",
                  },
                  {
                    lvl: "N3" as JlptLevel,
                    lessons: "Bài 51–60",
                    vocab: "1.800+",
                    grammar: "200+",
                    kanji: "450+",
                    tag: "Trung cấp đời sống",
                  },
                  {
                    lvl: "N2" as JlptLevel,
                    lessons: "Bài 61–70",
                    vocab: "1.700+",
                    grammar: "195+",
                    kanji: "600+",
                    tag: "Báo chí & Công sở",
                  },
                  {
                    lvl: "N1" as JlptLevel,
                    lessons: "Bài 71–80",
                    vocab: "1.560+",
                    grammar: "190+",
                    kanji: "700+",
                    tag: "Học thuật & Thực chiến",
                  },
                ]
              ).map((item) => {
                const isSelected = activeLevel === item.lvl;
                return (
                  <div
                    key={item.lvl}
                    className={cn(
                      "flex flex-col justify-between rounded-lg border bg-white p-3.5 transition-colors",
                      isSelected
                        ? "border-[#c9372c] bg-[#fdf9f8]"
                        : "border-[#e2dcd0] hover:border-[#cfa96b]",
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={cn(
                            "shrink-0 whitespace-nowrap rounded-[4px] px-2 py-0.5 text-[11px] font-bold",
                            isSelected
                              ? "bg-[#c9372c] text-white"
                              : "bg-[#f4f1e8] text-[#171c21]",
                          )}
                        >
                          JLPT {item.lvl}
                        </span>
                        <span className="whitespace-nowrap text-[10px] font-medium text-[#5c636a]">
                          {item.lessons}
                        </span>
                      </div>
                      <div className="mt-2 text-xs font-bold text-[#171c21]">
                        {item.tag}
                      </div>
                      <ul className="mt-2 space-y-1 text-[11px] text-[#5c636a]">
                        <li>• {item.vocab} từ vựng</li>
                        <li>• {item.grammar} mẫu ngữ pháp</li>
                        <li>• {item.kanji} KanjiVG</li>
                        <li>• 10 bài Đọc &amp; 70 câu Dịch</li>
                      </ul>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-[#ece7dc] pt-2.5 text-[11px] font-semibold">
                      <Link
                        href={`/courses?level=${item.lvl}`}
                        className="rounded-md border border-[#e2dcd0] bg-white py-1 text-center text-[#1e6b52] hover:border-[#1e6b52] hover:bg-[#eef7f2]"
                      >
                        Bài học
                      </Link>
                      <Link
                        href={`/jlpt/${item.lvl}`}
                        className="rounded-md border border-[#f0d0cb] bg-[#fdf3f1] py-1 text-center text-[#c9372c] hover:border-[#c9372c]"
                      >
                        Thi {item.lvl}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ready for JLPT CTA */}
          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <HankoSeal kanji="試験" label="JLPT" tone="vermilion" size="sm" />
                  <h4 className="text-lg font-bold text-[#171c21]">
                    Sẵn sàng chinh phục JLPT?
                  </h4>
                </div>
                <p className="text-sm text-[#5c636a]">
                  Luyện đề sát cấu trúc thật, chấm điểm tự động và xem giải
                  thích chi tiết sau mỗi câu.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs font-semibold text-[#5c636a]">
                  {ALL_JLPT_LEVELS.map((lvl) => (
                    <Link
                      key={lvl}
                      href={`/jlpt/${lvl}`}
                      className={cn(
                        "rounded-md border px-3 py-1 transition-colors hover:border-[#c9372c]",
                        activeLevel === lvl
                          ? "border-[#c9372c] bg-[#fdf3f1] text-[#c9372c]"
                          : "border-[#e2dcd0] bg-white text-[#5c636a]",
                      )}
                    >
                      Đề JLPT {lvl}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href={`/jlpt/${activeLevel}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#1e6b52] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16533f]"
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
          <Card>
            <CardContent className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#171c21]">
                    Mục tiêu hôm nay
                  </h3>
                  <span className="text-xs font-medium text-[#5c636a]">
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
                        <stop offset="0%" stopColor="#1e6b52" />
                        <stop offset="100%" stopColor="#c9372c" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      fill="none"
                      stroke="#efeadd"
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
                  <span className="absolute text-sm font-bold text-[#171c21]">
                    <CountUpMetric value={goalPct} />%
                  </span>
                </div>
                <div>
                  <div className="text-lg font-bold text-[#171c21]">
                    <CountUpMetric value={todayMinutes} /> / {targetMinutes} phút
                  </div>
                  <div className="text-[13px] leading-relaxed text-[#5c636a]">
                    {goalSubtext}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 border-t border-[#ece7dc] pt-3 text-center">
                {weekDays.map((d) => (
                  <div key={d.label} className="flex flex-col items-center gap-1">
                    <span
                      className={cn(
                        "text-[11px] font-medium",
                        d.isToday ? "font-bold text-[#c9372c]" : "text-[#5c636a]",
                      )}
                    >
                      {d.label}
                    </span>
                    {d.done ? (
                      <span
                        title={`Đã hoàn thành ngày ${d.dayOfMonth || ""}`}
                        className="flex h-6.5 w-6.5 items-center justify-center rounded-md bg-[#1e6b52] text-white"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    ) : d.isToday ? (
                      <span
                        title="Hôm nay"
                        className="flex h-6.5 w-6.5 items-center justify-center rounded-md border border-[#c9372c] bg-[#fdf3f1] text-[11px] font-bold text-[#c9372c]"
                      >
                        {d.dayOfMonth || "•"}
                      </span>
                    ) : (
                      <span className="flex h-6.5 w-6.5 items-center justify-center rounded-md bg-[#f4f1e8] text-[10px] text-[#8c7b65]">
                        ·
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Word of the day — Japanese Ema & Genkou Tablet */}
          <div className="relative overflow-hidden rounded-lg border border-[#e2dcd0] bg-gradient-to-b from-white via-[#fcfbf7] to-[#f8f3e8] shadow-[0_1px_2px_rgba(23,28,33,0.04),0_10px_24px_-12px_rgba(24,58,41,0.1)]">
            <div className="h-1 w-full bg-gradient-to-r from-[#c9372c] via-[#d99b38] to-[#1e6b52]" />
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <HankoSeal kanji="日" label="Mỗi ngày một từ" tone="vermilion" size="sm" />
                <span className="rounded-[4px] border border-[#e2dcd0] bg-[#faf8f4] px-2 py-0.5 text-xs font-semibold text-[#5c636a]">
                  {activeLevel}
                </span>
              </div>

              <div className="haru-genkou-grid my-4 rounded-md border border-[#e2dcd0] bg-white/95 px-3 py-5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                <div className="text-sm font-semibold text-[#1e6b52]">
                  {wordToday.reading}
                </div>
                <div className="mt-1 text-4xl font-bold tracking-wide text-[#171c21] sm:text-5xl">
                  {wordToday.word}
                </div>
                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-[4px] border border-[#e2dcd0] bg-[#faf8f4] px-3 py-1 text-xs font-medium text-[#5c636a]">
                  {wordToday.romaji} · {wordToday.meaning}
                </div>
              </div>

              <div className="rounded-md border border-[#e2dcd0] bg-white/90 px-3.5 py-3 text-sm">
                <div className="font-bold text-[#171c21]">
                  {wordToday.exampleJp}
                </div>
                <div className="mt-1 text-[13px] text-[#5c636a]">
                  {wordToday.exampleVi}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSavedWord((s) => !s)}
                  className={cn(
                    "flex flex-1 items-center justify-center gap-1.5 rounded-md border py-2 text-xs font-semibold transition-all cursor-pointer active:scale-[0.985]",
                    savedWord
                      ? "border-[#1e6b52] bg-[#eef7f2] text-[#1e6b52]"
                      : "border-[#e2dcd0] bg-white text-[#171c21] hover:border-[#cfa96b] hover:bg-[#faf8f4]",
                  )}
                >
                  <Bookmark className="h-4 w-4" />
                  {savedWord ? "Đã lưu sổ từ" : "Lưu vào sổ từ"}
                </button>
                <SpeakButton
                  text={wordToday.reading}
                  className="h-9.5 w-9.5 rounded-md border-[#e2dcd0] bg-white text-[#171c21] hover:border-[#1e6b52] hover:bg-[#1e6b52] hover:text-white"
                />
              </div>
            </div>
          </div>

          {/* Haru Rewards & Stickers Card */}
          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-base font-bold text-[#171c21]">
                  <Gift className="h-4.5 w-4.5 text-[#c9372c]" />
                  Phần thưởng &amp; Sticker
                </div>
                <span className="rounded-[4px] border border-[#e5d5b3] bg-[#faf6ea] px-2.5 py-0.5 text-xs font-bold text-[#8a5216]">
                  <CountUpMetric value={progress?.rewards?.sakuraCoins ?? 0} /> 🌸
                </span>
              </div>
              <div className="text-[13px] leading-relaxed text-[#5c636a]">
                {progress?.rewards
                  ? `${progress.rewards.rankTitle} · ${progress.rewards.xp} XP · Mở ${progress.rewards.unlockedCount}/${progress.rewards.totalBadges} huy hiệu`
                  : "Học bài, thuộc từ SRS và làm đề để nhận XP, điểm Sakura & Sticker Nhật Bản!"}
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5">
                  <HaruSticker id="sakura" size="sm" />
                  <HaruSticker id="shiba" size="sm" />
                  <HaruSticker id="onigiri" size="sm" />
                  <HaruSticker id="fuji" size="sm" />
                </div>
                <Link
                  href={session?.user ? "/dashboard" : "/login"}
                  className="inline-flex items-center gap-1 rounded-md border border-[#e2dcd0] bg-white px-3 py-1.5 text-xs font-semibold text-[#171c21] transition-colors hover:bg-[#f4f1e8]"
                >
                  Xem tủ thưởng <ArrowRight className="h-3.5 w-3.5 text-[#c9372c]" />
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* SRS Tip Card */}
          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-[#171c21]">
                  Học ít hơn, nhớ lâu hơn
                </h4>
                <span className="rounded-[4px] border border-[#b5d8c9] bg-[#eef7f2] px-2 py-0.5 text-xs font-bold text-[#1e6b52]">
                  FSRS
                </span>
              </div>
              <p className="text-[13px] leading-relaxed text-[#5c636a]">
                Hệ thống tự nhắc ôn lại đúng thời điểm não sắp quên để tiết kiệm
                50% thời gian ghi nhớ từ vựng.
              </p>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5c636a]">
                <span className="rounded-[4px] border border-[#b5d8c9] bg-[#eef7f2] px-2.5 py-1 text-[#1e6b52]">
                  1 ngày
                </span>
                <span>→</span>
                <span className="rounded-[4px] border border-[#b5d8c9] bg-[#eef7f2] px-2.5 py-1 text-[#1e6b52]">
                  3 ngày
                </span>
                <span>→</span>
                <span className="rounded-[4px] border border-[#b5d8c9] bg-[#eef7f2] px-2.5 py-1 text-[#1e6b52]">
                  7 ngày
                </span>
              </div>
              <Link
                href="/flashcard"
                className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#1e6b52] hover:underline"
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
