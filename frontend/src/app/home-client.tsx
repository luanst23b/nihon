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
import { DailyStudyPlanCard } from "@/components/japanese/DailyStudyPlanCard";
import {
  EditorialSectionHeader,
  HankoSeal,
  SakuraDriftLayer,
} from "@/components/japanese/HaruCraftMotifs";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import {
  CountUpMetric,
  MotionReveal,
  SpotlightBentoCard,
} from "@/components/japanese/ReactBitsMotion";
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
      {/* Greeting + Level Toggle */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e3dfd2] bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#26563e] shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38825b]" />
            {greeting.jp}
          </div>
          <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold tracking-tight text-[#1a231c] sm:text-[28px]">
            {greeting.vi}, {displayName}
            <Sun className="h-5 w-5 text-[#d4922a]" />
          </h1>
          <p className="text-xs text-[#626b63] sm:text-sm">
            Mỗi ngày một bước nhỏ, tiếng Nhật gần hơn một chút.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-2xl border border-[#e2ddd0] bg-[#edeae0]/85 p-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]">
          {ALL_JLPT_LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setActiveLevel(lvl)}
              className={cn(
                "rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer",
                activeLevel === lvl
                  ? "bg-white text-[#1e4a34] shadow-xs"
                  : "text-[#626b63] hover:text-[#1a231c]",
              )}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Signature Kyoto Atelier Hero Banner */}
      <div className="relative overflow-hidden rounded-[28px] border border-[#25553d]/40 bg-gradient-to-br from-[#122e20] via-[#1e4a34] to-[#2c6548] px-5 py-6 text-white shadow-[0_24px_54px_-22px_rgba(18,46,32,0.62)] sm:rounded-[32px] sm:px-9 sm:py-8">
        <div className="haru-seigaiha pointer-events-none absolute inset-0 opacity-65" />
        <SakuraDriftLayer />
        <div className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#e8b86d]/22 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#64b78a]/15 blur-3xl" />

        <div className="relative z-10 grid items-center gap-6 md:grid-cols-12">
          <div className="space-y-4 md:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <HankoSeal
                kanji={activeLevel}
                label={JLPT_LEVEL_INFO[activeLevel].lessonRange}
                tone="ivory"
                size="sm"
              />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-[#f8e7be] backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#f4cf88]" />
                Xưởng học tiếng Nhật Haru
              </span>
            </div>
            <h2 className="text-2xl leading-[1.15] font-extrabold tracking-tight sm:text-[36px]">
              Một chút kiên trì.
              <br />
              <span className="text-[#cde6d4] underline decoration-[#e8b86d]/65 decoration-2 underline-offset-8">
                Một bước gần Nhật Bản.
              </span>
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#e2efe6] sm:text-[15px]">
              {firstLesson
                ? `Bài tiếp theo: ${firstLesson.title} — kết hợp từ vựng, ngữ pháp, luyện nghe Neural & đối thoại Haru AI.`
                : "Bắt đầu Bài 01: Chào hỏi & giới thiệu — kết hợp từ vựng, ngữ pháp, luyện nghe & Haru AI."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={
                  firstLesson ? `/lessons/${firstLesson.slug}` : "/courses"
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#f5ebd2] px-5 py-3 text-sm font-extrabold text-[#143324] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.42)] transition hover:-translate-y-0.5 hover:bg-white"
              >
                Bắt đầu học ngay <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/flashcard"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <Headphones className="h-4 w-4 text-[#fde6b7]" />
                Luyện nghe &amp; SRS
              </Link>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 text-xs font-semibold text-white/90">
              <span className="rounded-lg border border-white/15 bg-black/20 px-3 py-1">
                {HARU_STATS.lessons} bài N5 → N1
              </span>
              <span className="rounded-lg border border-white/15 bg-black/20 px-3 py-1">
                {HARU_STATS.vocabularyFormatted} từ vựng + phát âm
              </span>
              <span className="rounded-lg border border-white/15 bg-black/20 px-3 py-1">
                {HARU_STATS.grammarFormatted} ngữ pháp · {HARU_STATS.kanjiFormatted} KanjiVG
              </span>
            </div>
          </div>

          <div className="hidden flex-col items-end justify-center gap-2 md:col-span-4 md:flex">
            <div className="flex items-center gap-4 rounded-3xl border border-[#f3d8a3]/30 bg-white/10 p-4 shadow-inner backdrop-blur-sm">
              <div className="animate-float-slow">
                <KanjiCube3D
                  compact
                  size={132}
                  data={HERO_KANJI_CUBE[activeLevel]}
                />
              </div>
              <div
                className="text-xs font-bold tracking-[0.42em] text-[#fde6b7]/80 select-none"
                style={{ writingMode: "vertical-rl" }}
              >
                毎日、少しずつ
              </div>
            </div>
            <span className="pr-2 text-[11px] font-medium text-[#cde6d4]/80">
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
                  className="inline-flex items-center gap-1 rounded-full border border-[#cfe0cb] bg-[#eef5ec] px-3 py-1 text-xs font-bold text-[#26563e] transition hover:bg-[#26563e] hover:text-white"
                >
                  Xem 80 bài <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />

            <div className="flex items-center gap-3 rounded-2xl border border-[#dfd8c8] bg-[#fffdf7] px-4 py-3 text-sm text-[#4a554c] shadow-2xs">
              <span className="rounded-lg border border-[#cfe0cb] bg-[#e9f0e7] px-2.5 py-0.5 text-xs font-extrabold text-[#26563e]">
                {JLPT_LEVEL_INFO[activeLevel].label}
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#e8e2d3]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#26563e] to-[#4a966e] transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
              <span className="text-xs font-extrabold text-[#18211a] sm:text-sm">
                {completedCount}/{totalLessons} bài ({completionPct}%)
              </span>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-8 left-8 hidden h-0.5 -translate-y-1/2 border-t-2 border-dashed border-[#cfd8cc] sm:block"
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
                        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 bg-[#fffdf8] p-4.5 shadow-[0_12px_28px_-16px_rgba(24,58,41,0.18)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_34px_-14px_rgba(24,58,41,0.28)]",
                        isFirst
                          ? "border-[#26563e] ring-2 ring-[#26563e]/15"
                          : "border-[#dfd8c8] hover:border-[#26563e]/65",
                      )}
                    >
                      {isFirst && (
                        <div className="h-1 inset-x-0 top-0 absolute bg-gradient-to-r from-[#c5422d] via-[#b58939] to-[#26563e]" />
                      )}
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={cn(
                              "flex h-11 w-11 items-center justify-center rounded-xl border text-lg font-extrabold transition-transform duration-200 group-hover:scale-105",
                              idx === 0
                                ? "border-[#b7cbbd] bg-[#e7f0e6] text-[#1f4d36]"
                                : idx === 1
                                  ? "border-[#e5d2a7] bg-[#fbf3de] text-[#875f18]"
                                  : "border-[#c7d7e6] bg-[#edf3f8] text-[#2f4e6d]",
                            )}
                          >
                            {kanjiBadges[idx % 3]}
                          </span>
                          <div className="flex flex-col items-end gap-1">
                            <span
                              className={cn(
                                "rounded-md px-2 py-0.5 text-[11px] font-extrabold tracking-wide",
                                isFirst
                                  ? "border border-[#c5422d]/45 bg-[#c5422d]/[0.08] text-[#b93520]"
                                  : "bg-[#f2eee3] text-[#666e67]",
                              )}
                            >
                              {isFirst ? "BƯỚC KẾ · " : ""}Bài{" "}
                              {String(lesson.order).padStart(2, "0")}
                            </span>
                          </div>
                        </div>
                        <h4 className="mt-3 line-clamp-2 text-[15px] leading-snug font-extrabold text-[#18211a] group-hover:text-[#26563e]">
                          {lesson.title}
                        </h4>
                        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#58635a]">
                          {lesson.summary || "Từ vựng, hội thoại & mẫu câu trọng tâm"}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-[#eee8da] pt-3 text-xs font-extrabold">
                        {lesson.isPro ? (
                          <span className="rounded-md bg-[#fbf1d4] px-2 py-0.5 text-[#87580d]">
                            PRO · Đầy đủ
                          </span>
                        ) : (
                          <span className="rounded-md bg-[#e8f4ea] px-2 py-0.5 text-[#1f5d38]">
                            ● Miễn phí
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-[#26563e]">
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
                  className="inline-flex items-center gap-1 rounded-full border border-[#dfd8c8] bg-white px-3 py-1 text-xs font-bold text-[#26563e] transition hover:border-[#26563e] hover:bg-[#eef5ec]"
                >
                  Khám phá thư viện <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  badge: "Aa",
                  badgeCls: "bg-[#f5efdf] text-[#83682f] border-[#e2d2ad]",
                  glowCls: "from-[#f5efdf]/75",
                  title: "Từ vựng",
                  desc: `${HARU_STATS.vocabularyFormatted} từ vựng N5 → N1 đầy đủ ${HARU_STATS.lessons} bài học`,
                  cta: `Ôn ${progress?.dueVocab ?? 12} thẻ đến hạn`,
                  ctaCls: "text-[#8e6215]",
                  href: `/vocabulary?level=${activeLevel}`,
                },
                {
                  badge: "文",
                  badgeCls: "bg-[#e8f0e6] text-[#26563e] border-[#c4d8c1]",
                  glowCls: "from-[#e8f0e6]/75",
                  title: "Ngữ pháp & Bài tập",
                  desc: `${HARU_STATS.grammarFormatted} mẫu ngữ pháp & ${HARU_STATS.exercisesFormatted} bài tập giải thích chi tiết`,
                  cta: "Luyện bài tập ngay",
                  ctaCls: "text-[#26563e]",
                  href: `/grammar/practice?level=${activeLevel}`,
                },
                {
                  badge: "聴",
                  badgeCls: "bg-[#e9f0f5] text-[#2e526b] border-[#c4d8e8]",
                  glowCls: "from-[#e9f0f5]/80",
                  title: "Luyện nghe & SRS",
                  desc: `Nghe hội thoại, bài văn đọc hiểu 80 bài & thẻ FSRS`,
                  cta: "Bắt đầu phiên nghe",
                  ctaCls: "text-[#2e526b]",
                  href: "/flashcard",
                },
                {
                  badge: "字",
                  badgeCls: "bg-[#f8ece8] text-[#a33b27] border-[#ecc6be]",
                  glowCls: "from-[#f8ece8]/75",
                  title: "Kanji 3D & Bộ thủ",
                  desc: `${HARU_STATS.kanjiFormatted} Kanji theo Bài & ${HARU_STATS.radicals} bộ thủ Khang Hy chuẩn KanjiVG`,
                  cta: "Luyện viết Kanji ngay",
                  ctaCls: "text-[#a33b27]",
                  href: `/kanji?level=${activeLevel}`,
                },
              ].map((card, idx) => (
                <MotionReveal key={card.title} delay={idx * 0.04}>
                  <Tilt3DCard maxTilt={5}>
                    <SpotlightBentoCard className="h-full rounded-2xl">
                      <Link
                        href={card.href}
                        className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-[#dcd5c4] bg-[#fffdf8] p-5 shadow-[0_10px_28px_-16px_rgba(24,58,41,0.16)] transition-all hover:border-[#26563e]/55 hover:shadow-[0_16px_34px_-16px_rgba(24,58,41,0.24)]"
                      >
                        <div
                          className={cn(
                            "pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-br to-transparent opacity-85 blur-xl",
                            card.glowCls,
                          )}
                        />
                        <span
                          className={cn(
                            "relative flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border-2 text-xl font-extrabold transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-2",
                            card.badgeCls,
                          )}
                        >
                          {card.badge}
                        </span>
                        <div className="relative min-w-0 flex-1">
                          <div className="text-[15.5px] font-extrabold text-[#18211a]">
                            {card.title}
                          </div>
                          <div className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#58635a]">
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
          <Card className="haru-seigaiha-ink relative overflow-hidden border-2 border-[#d4dfd0] bg-gradient-to-r from-[#fffdf8] via-[#f8fbf7] to-[#f4efe1]">
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <HankoSeal kanji="試験" label="JLPT" tone="vermilion" size="sm" />
                  <h4 className="text-lg font-extrabold text-[#18211a]">
                    Sẵn sàng chinh phục JLPT?
                  </h4>
                </div>
                <p className="text-sm text-[#58635a]">
                  Luyện đề sát cấu trúc thật, chấm điểm tự động và xem giải
                  thích chi tiết sau mỗi câu.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold text-[#4a554c]">
                  {ALL_JLPT_LEVELS.map((lvl) => (
                    <Link
                      key={lvl}
                      href={`/jlpt/${lvl}`}
                      className={cn(
                        "rounded-lg border px-3 py-1 font-bold transition hover:border-[#26563e]",
                        activeLevel === lvl
                          ? "border-[#26563e] bg-[#e9f0e7] text-[#26563e]"
                          : "border-[#dfd8c8] bg-white text-[#4a554c]",
                      )}
                    >
                      Đề JLPT {lvl}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href={`/jlpt/${activeLevel}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#2e6348] to-[#1f4934] px-5 py-3 text-sm font-extrabold text-white shadow-[0_10px_22px_-10px_rgba(31,73,52,0.55)] transition hover:-translate-y-0.5 hover:from-[#26543d] hover:to-[#193b2a]"
              >
                Luyện đề ngay <ArrowRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Right 4 cols */}
        <div className="space-y-5 lg:col-span-4">
          {/* Today Goal Ring */}
          <Card>
            <CardContent className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-[#18211a]">
                    Mục tiêu hôm nay
                  </h3>
                  <span className="text-xs font-semibold text-[#6b756c]">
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
                        <stop offset="0%" stopColor="#46926b" />
                        <stop offset="100%" stopColor="#1e4934" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      fill="none"
                      stroke="#ece8dc"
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
                  <span className="absolute text-sm font-extrabold text-[#18211a]">
                    <CountUpMetric value={goalPct} />%
                  </span>
                </div>
                <div>
                  <div className="text-lg font-extrabold text-[#18211a]">
                    <CountUpMetric value={todayMinutes} /> / {targetMinutes} phút
                  </div>
                  <div className="text-[13px] leading-relaxed text-[#58635a]">
                    {goalSubtext}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 border-t border-[#ece8dc] pt-3 text-center">
                {weekDays.map((d) => (
                  <div key={d.label} className="flex flex-col items-center gap-1">
                    <span
                      className={cn(
                        "text-[11px] font-semibold",
                        d.isToday ? "font-extrabold text-[#26563e]" : "text-[#6b756c]",
                      )}
                    >
                      {d.label}
                    </span>
                    {d.done ? (
                      <span
                        title={`Đã hoàn thành ngày ${d.dayOfMonth || ""}`}
                        className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-gradient-to-br from-[#2d6347] to-[#1e4934] text-white shadow-2xs"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    ) : d.isToday ? (
                      <span
                        title="Hôm nay"
                        className="flex h-6.5 w-6.5 items-center justify-center rounded-full border-2 border-[#7eb091] bg-[#e5f0e5] text-[11px] font-bold text-[#26563e]"
                      >
                        {d.dayOfMonth || "•"}
                      </span>
                    ) : (
                      <span className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-[#f3f0e7] text-[10px] text-[#9aa09a]">
                        ·
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Word of the day — Japanese Ema & Genkou Washi Hanko Tablet */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#decb9c] bg-gradient-to-br from-[#fcf7eb] via-[#f7efe0] to-[#efe3c8] shadow-[0_14px_32px_-16px_rgba(120,96,50,0.28)]">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#c5422d] via-[#b58939] to-[#26563e]" />
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <HankoSeal kanji="日" label="Mỗi ngày một từ" tone="vermilion" size="sm" />
                <span className="rounded-full border border-[#dfd2b4] bg-white/90 px-2.5 py-0.5 text-xs font-extrabold text-[#6b5d41]">
                  {activeLevel}
                </span>
              </div>

              <div className="haru-genkou-grid my-4 rounded-2xl border border-[#e3d7ba] bg-white/85 px-3 py-5 text-center shadow-2xs">
                <div className="text-sm font-semibold text-[#5e584b]">
                  {wordToday.reading}
                </div>
                <div className="mt-1 text-4xl font-black tracking-wide text-[#18211a] sm:text-5xl">
                  {wordToday.word}
                </div>
                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#e5d8b7] bg-[#faf4e4] px-3.5 py-1 text-xs font-bold text-[#5a4e37]">
                  {wordToday.romaji} · {wordToday.meaning}
                </div>
              </div>

              <div className="rounded-xl border border-[#e4dbc7] bg-white/75 px-3.5 py-3 text-sm">
                <div className="font-bold text-[#18211a]">
                  {wordToday.exampleJp}
                </div>
                <div className="mt-1 text-[13px] text-[#58635a]">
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
                      ? "border-[#26563e] bg-[#e9f0e7] text-[#26563e]"
                      : "border-[#dfd6c0] bg-white text-[#18211a] hover:bg-[#faf7ef]",
                  )}
                >
                  <Bookmark className="h-4 w-4" />
                  {savedWord ? "Đã lưu sổ từ" : "Lưu vào sổ từ"}
                </button>
                <SpeakButton
                  text={wordToday.reading}
                  className="h-10 w-10 rounded-xl border-[#dfd6c0] bg-[#e9e0ca] text-[#5c5340] hover:bg-[#26563e] hover:text-white"
                />
              </div>
            </div>
          </div>

          {/* Haru Rewards & Stickers Card */}
          <Card className="border-[#cfe0cb] bg-gradient-to-br from-[#ecf4ea] via-[#f8fbf7] to-[#fbf6ea]">
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-base font-extrabold text-[#18211a]">
                  <Gift className="h-4.5 w-4.5 text-[#26563e]" />
                  Phần thưởng &amp; Sticker
                </div>
                <span className="rounded-full border border-[#eadfc4] bg-white px-3 py-0.5 text-xs font-extrabold text-[#966a1d] shadow-2xs">
                  <CountUpMetric value={progress?.rewards?.sakuraCoins ?? 0} /> 🌸
                </span>
              </div>
              <div className="text-[13px] leading-relaxed text-[#4f5d50]">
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
                  className="inline-flex items-center gap-1 rounded-xl border border-[#d6e2d3] bg-white px-3 py-1.5 text-xs font-extrabold text-[#26563e] shadow-2xs transition hover:bg-[#26563e] hover:text-white"
                >
                  Xem tủ thưởng <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* SRS Tip Card */}
          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-extrabold text-[#18211a]">
                  Học ít hơn, nhớ lâu hơn
                </h4>
                <span className="rounded-md bg-[#f2efe6] px-2.5 py-0.5 text-xs font-extrabold text-[#26563e]">
                  FSRS
                </span>
              </div>
              <p className="text-[13px] leading-relaxed text-[#58635a]">
                Hệ thống tự nhắc ôn lại đúng thời điểm não sắp quên để tiết kiệm
                50% thời gian ghi nhớ từ vựng.
              </p>
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#58635a]">
                <span className="rounded-md bg-[#e9f0e7] px-2.5 py-1 text-[#26563e]">
                  1 ngày
                </span>
                <span>→</span>
                <span className="rounded-md bg-[#e9f0e7] px-2.5 py-1 text-[#26563e]">
                  3 ngày
                </span>
                <span>→</span>
                <span className="rounded-md bg-[#e9f0e7] px-2.5 py-1 text-[#26563e]">
                  7 ngày
                </span>
              </div>
              <Link
                href="/flashcard"
                className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold text-[#26563e] hover:underline"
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
