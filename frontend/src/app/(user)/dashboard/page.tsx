"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import {
  Flame,
  Flower2,
  Gift,
  GraduationCap,
  Headphones,
  Lock,
  ScrollText,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const WeeklyActivityChart = dynamic(
  () =>
    import("@/components/dashboard/WeeklyActivityChart").then(
      (m) => m.WeeklyActivityChart,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full animate-pulse rounded-2xl bg-[#efe3c6]/60" />
    ),
  },
);
import { apiGet } from "@/lib/api-client";
import { Tilt3DCard } from "@/components/japanese/Interactive3D";
import { CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import { DailyStudyPlanCard } from "@/components/japanese/DailyStudyPlanCard";
import { HaruSticker } from "@/components/japanese/HaruStickers";

const SenseiWeaknessCoach = dynamic(
  () =>
    import("@/components/japanese/SenseiWeaknessCoach").then(
      (m) => m.SenseiWeaknessCoach,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-[180px] w-full animate-pulse rounded-lg border border-[#e2dcd0] bg-[#faf8f4]" />
    ),
  },
);
import {
  CountUpMetric,
  SpotlightBentoCard,
} from "@/components/japanese/ReactBitsMotion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProgressSummary } from "@/types";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { data: session } = useSession();

  const { data, isLoading } = useQuery({
    queryKey: ["progress-summary", session?.accessToken],
    queryFn: () =>
      apiGet<ProgressSummary>("/progress/summary", session?.accessToken),
    enabled: Boolean(session?.accessToken),
  });

  const summary = data?.data;
  const rewards = summary?.rewards;
  const syncedLevel = session?.user?.jlptLevel ?? "N5";

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-5 sm:space-y-6">
      {/* Architectural Japanese Profile Banner */}
      <div className="relative overflow-hidden rounded-lg border border-[#e2dcd0] border-l-[3px] border-l-[#c9372c] bg-white px-5 py-5 shadow-[0_1px_3px_rgba(23,28,33,0.04)] sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Seal + Personal Profile Heading */}
          <div className="flex items-start gap-3 sm:items-center sm:gap-4">
            <CarvedSealStamp
              kanji="春日"
              vertical
              size="md"
              tone="vermilion"
              className="mt-1 shrink-0 py-1.5 sm:mt-0"
            />
            <div className="min-w-0">
              <div className="text-[10.5px] font-bold tracking-widest text-[#c9372c] uppercase">
                Hồ sơ học tập cá nhân
              </div>
              <h1 className="mt-0.5 text-xl font-bold tracking-tight text-[#171c21] sm:text-[26px]">
                Xin chào, {session?.user?.name || "Học viên"}!
              </h1>
              <p className="mt-0.5 text-xs text-[#5c636a] sm:text-sm">
                Theo dõi chuỗi học tập, phần thưởng Sakura &amp; bộ sưu tập
                Sticker của bạn.
              </p>
            </div>
          </div>

          {/* Right Action Links */}
          <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
            <Link
              href="/flashcard"
              className="inline-flex items-center gap-2 rounded-md bg-[#1e6b52] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#16533f] sm:text-sm"
            >
              <Headphones className="h-4 w-4 text-[#b5d8c9]" />
              <span>Luyện nghe &amp; SRS ({summary?.dueVocab ?? 0})</span>
            </Link>

            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#e2dcd0] bg-white px-3.5 py-2 text-xs font-semibold text-[#171c21] transition-colors hover:bg-[#f4f1e8] sm:text-sm"
            >
              <span>Lộ trình 80 bài N5 → N1</span>
            </Link>
          </div>
        </div>
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#6b4f39]">
            Đang tải thống kê học tập &amp; phần thưởng...
          </CardContent>
        </Card>
      ) : (
        <>
          {/* 4 Flat Bamboo Slat Stats Clusters */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
            {[
              {
                label: "Chuỗi Streak",
                value: <CountUpMetric value={summary?.streakDays ?? 0} />,
                suffix: " ngày",
                kanji: "恆",
                icon: Flame,
                spotlight: "rgba(179, 48, 34, 0.12)",
              },
              {
                label: "Từ đã thuộc SRS",
                value: <CountUpMetric value={summary?.learnedVocab ?? 0} />,
                suffix: " từ",
                kanji: "記",
                icon: Flower2,
                spotlight: "rgba(42, 84, 61, 0.12)",
              },
              {
                label: "Bài hoàn thành",
                value: (
                  <>
                    <CountUpMetric value={summary?.completedLessons ?? 0} /> /{" "}
                    {summary?.totalLessons ?? 80}
                  </>
                ),
                suffix: "",
                kanji: "成",
                icon: ScrollText,
                spotlight: "rgba(140, 101, 52, 0.14)",
              },
              {
                label: "Điểm TB 7 ngày",
                value: <CountUpMetric value={summary?.avgQuizScore ?? 0} />,
                suffix: "%",
                kanji: "明",
                icon: GraduationCap,
                spotlight: "rgba(168, 133, 72, 0.14)",
              },
            ].map((stat) => (
              <SpotlightBentoCard
                key={stat.label}
                spotlightColor={stat.spotlight}
                className="rounded-xl"
              >
                <div className="flex h-full items-center justify-between gap-2 rounded-lg border border-[#e2dcd0] bg-white px-3.5 py-3.5 shadow-[0_1px_3px_rgba(23,28,33,0.04)] transition-colors hover:border-[#cfa96b]">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#e2dcd0] bg-[#faf8f4] text-[#171c21]">
                      <stat.icon className="h-5 w-5" strokeWidth={2} />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-[11.5px] font-medium text-[#5c636a]">
                        {stat.label}
                      </div>
                      <div className="text-xl font-bold tracking-tight text-[#171c21] sm:text-2xl">
                        {stat.value}
                        {stat.suffix}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <CarvedSealStamp
                      kanji={stat.kanji}
                      tone="vermilion"
                      size="sm"
                      className="self-end"
                    />
                  </div>
                </div>
              </SpotlightBentoCard>
            ))}
          </div>

          <DailyStudyPlanCard showGuestPrompt={false} />

          {/* Quick Deep Practice Hub Synced to User JLPT Level */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                kanji: "読",
                title: `Đọc hiểu Trường văn ${syncedLevel}`,
                sub: "50 bài kèm dịch từng đoạn & dẫn chứng",
                href: `/reading?level=${syncedLevel}`,
                accent: "text-[#c9372c] border-[#f0d0cb] bg-[#fdf3f1]",
              },
              {
                kanji: "訳",
                title: `Luyện dịch 7 câu ${syncedLevel}`,
                sub: "Chấm 2 lớp & phân tích cụm ngữ pháp",
                href: `/reading?tab=translate&level=${syncedLevel}`,
                accent: "text-[#1e6b52] border-[#b5d8c9] bg-[#edf6f1]",
              },
              {
                kanji: "変",
                title: "Chia thể 14 dạng & Kính ngữ",
                sub: "Ngữ cảnh hội thoại & 8 bẫy trợ từ",
                href: "/conjugation",
                accent: "text-[#553894] border-[#d3c7ee] bg-[#f4f1fb]",
              },
              {
                kanji: "試",
                title: `Đề thi & IRT CAT ${syncedLevel}`,
                sub: "Ước tính tỷ lệ đỗ & luyện đề tổng hợp",
                href: `/jlpt/${syncedLevel}`,
                accent: "text-[#8a5216] border-[#ead4a7] bg-[#fcf6e6]",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 rounded-xl border border-[#e2dcd0] bg-white p-3.5 shadow-[0_1px_2px_rgba(23,28,33,0.04)] transition hover:-translate-y-0.5 hover:border-[#cfa96b]"
              >
                <span
                  className={cn(
                    "font-jp flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border text-base font-bold",
                    item.accent,
                  )}
                >
                  {item.kanji}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-xs font-extrabold text-[#171c21] group-hover:text-[#1e6b52]">
                    {item.title}
                  </div>
                  <div className="mt-0.5 truncate text-[11px] text-[#5c636a]">
                    {item.sub}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div id="sensei-coach">
            <SenseiWeaknessCoach />
          </div>

          {/* Hệ thống Phần thưởng XP, Điểm Sakura & Bộ sưu tập Sticker */}
          {rewards && (
            <Card className="border border-[#e2dcd0] bg-white">
              <CardHeader className="border-b border-[#e2dcd0] pb-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <HaruSticker id="sakura" size="md" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="primary">
                          Cấp {rewards.rankLevel} · {rewards.rankTitle}
                        </Badge>
                        <Badge variant="warning">
                          <CountUpMetric value={rewards.sakuraCoins} /> 🌸 Sakura
                        </Badge>
                      </div>
                      <CardTitle className="mt-1.5 flex items-center gap-2 text-lg">
                        <Gift className="h-4 w-4 text-[#1e6b52]" />
                        Phần thưởng &amp; Bộ sưu tập Sticker (
                        {rewards.unlockedCount}/{rewards.totalBadges} huy hiệu)
                      </CardTitle>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-extrabold text-[#1e6b52]">
                      <CountUpMetric value={rewards.xp} /> XP
                    </div>
                    <div className="text-xs text-[#5c636a]">
                      Mục tiêu cấp tiếp: {rewards.nextRankXp} XP
                    </div>
                  </div>
                </div>

                {/* Progress bar to next rank */}
                <div className="mt-3 space-y-1">
                  <div className="h-2.5 overflow-hidden rounded-full border border-[#e2dcd0] bg-[#f4f1e8]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#23775b] to-[#1e6b52] transition-all"
                      style={{
                        width: `${Math.min(100, Math.round((rewards.xp / Math.max(1, rewards.nextRankXp)) * 100))}%`,
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap justify-between text-[11px] text-[#5c636a]">
                    <span>
                      Cách nhận thưởng: Hoàn thành bài (+100 XP / +50 🌸) · Thuộc
                      từ SRS (+15 XP / +5 🌸) · Thi đạt ≥80% (+80 XP / +40 🌸)
                    </span>
                    <span className="font-bold text-[#1e6b52]">
                      <Sparkles className="mr-1 inline h-3 w-3 text-[#c9372c]" />
                      Streak +20 XP/ngày
                    </span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-5">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {rewards.badges.map((b) => {
                    const pct = Math.min(
                      100,
                      Math.round((b.progress / Math.max(1, b.target)) * 100),
                    );
                    return (
                      <Tilt3DCard
                        key={b.id}
                        maxTilt={b.unlocked ? 8 : 3}
                        glare={b.unlocked}
                      >
                        <div
                          className={cn(
                            "flex h-full flex-col justify-between rounded-xl border p-4 transition",
                            b.unlocked
                              ? "border-[#b5d8c9] bg-[#f8fcfa] shadow-xs"
                              : "border-[#e2dcd0] bg-[#faf8f4] opacity-85",
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <HaruSticker
                              id={b.stickerId}
                              size="md"
                              locked={!b.unlocked}
                            />
                            {b.unlocked ? (
                              <Badge variant="primary">ĐÃ MỞ</Badge>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded border border-[#e2dcd0] bg-white px-2 py-0.5 text-[10px] font-bold text-[#5c636a]">
                                <Lock className="h-2.5 w-2.5" />
                                {b.progress}/{b.target}
                              </span>
                            )}
                          </div>
                          <div className="mt-3 space-y-1">
                            <div className="text-sm font-extrabold text-[#171c21]">
                              {b.title}
                            </div>
                            <p className="text-xs text-[#5c636a]">{b.desc}</p>
                          </div>
                          <div className="mt-3 space-y-1.5">
                            <div className="h-1.5 overflow-hidden rounded-full bg-[#e2dcd0]">
                              <div
                                className="h-full rounded-full bg-[#1e6b52]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-[10px] font-bold text-[#1e6b52]">
                              <span>+{b.rewardXp} XP</span>
                              <span>+{b.rewardSakura} 🌸</span>
                            </div>
                          </div>
                        </div>
                      </Tilt3DCard>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <TrendingUp className="h-5 w-5 text-[#1e6b52]" />
                  Hoạt động 7 ngày gần nhất
                </CardTitle>
              </CardHeader>
              <CardContent className="h-72">
                <WeeklyActivityChart data={summary?.weeklyChart ?? []} />
              </CardContent>
            </Card>

            <Card className="lg:col-span-5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Lần làm đề gần đây</CardTitle>
                <Link
                  href="/progress"
                  className="text-xs font-bold text-[#1e6b52] hover:underline"
                >
                  Xem chi tiết
                </Link>
              </CardHeader>
              <CardContent className="space-y-3">
                {!summary?.recentAttempts?.length ? (
                  <p className="text-sm text-[#5c636a]">
                    Bạn chưa làm bài kiểm tra nào trong 7 ngày qua.
                  </p>
                ) : (
                  summary.recentAttempts.map((att) => (
                    <div
                      key={att.id}
                      className="flex items-center justify-between rounded-xl border border-[#e2dcd0] bg-[#faf8f4] p-3 text-sm"
                    >
                      <div>
                        <div className="font-bold text-[#171c21]">
                          {att.test.title}
                        </div>
                        <div className="text-xs text-[#5c636a]">
                          {att.correctCount}/{att.totalQuestions} câu đúng ·{" "}
                          {new Date(att.finishedAt).toLocaleDateString("vi-VN")}
                        </div>
                      </div>
                      <Badge variant="primary">{att.score}%</Badge>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
