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
import {
  BambooScrollEndCap,
  CarvedSealStamp,
  HempCordTie,
} from "@/components/japanese/BambooMotifs";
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
      <div className="h-[180px] w-full animate-pulse rounded-3xl border border-[#dfd2b5] bg-[#faf4e4]/60" />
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

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-5 sm:space-y-6">
      {/* Unrolled Horizontal Bamboo Scholar Scroll Hero Banner */}
      <div className="relative flex items-stretch">
        <BambooScrollEndCap side="left" />

        <div className="scholar-scroll-bg relative flex-1 overflow-hidden rounded-2xl px-4 py-4 sm:rounded-md sm:px-6 sm:py-5">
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
                <div className="text-[10.5px] font-extrabold tracking-widest text-[#b33022] uppercase">
                  Hồ sơ học tập cá nhân
                </div>
                <h1 className="mt-0.5 text-xl font-extrabold tracking-tight text-[#1a0f08] sm:text-[26px]">
                  Xin chào, {session?.user?.name || "Học viên"}!
                </h1>
                <p className="mt-0.5 text-xs text-[#6b4f39] sm:text-sm">
                  Theo dõi chuỗi học tập, phần thưởng Sakura &amp; bộ sưu tập
                  Sticker của bạn.
                </p>
              </div>
            </div>

            {/* Right Action Wood & Bamboo Tags */}
            <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
              <Link
                href="/flashcard"
                className="inline-flex items-center gap-2 rounded-xl border border-[#3d2916] bg-gradient-to-b from-[#6a4e32] via-[#513a23] to-[#3f2c19] px-3.5 py-2 text-xs font-bold text-[#fdf5df] shadow-[inset_0_1px_0_rgba(255,244,210,0.35),0_3px_8px_-2px_rgba(43,29,20,0.35)] transition hover:from-[#5c432a] hover:to-[#332313] sm:text-sm"
              >
                <span className="h-3.5 w-[2px] rounded-full bg-[#b89253]/70" />
                <Headphones className="h-4 w-4 text-[#f3cf88]" />
                <span>Luyện nghe &amp; SRS ({summary?.dueVocab ?? 0})</span>
                <span className="h-3.5 w-[2px] rounded-full bg-[#b89253]/70" />
              </Link>

              <Link
                href="/courses"
                className="bamboo-slat relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-[#2b1d14] transition hover:-translate-y-0.5 hover:border-[#8c6534] sm:text-sm"
              >
                <span
                  aria-hidden="true"
                  className="mr-0.5 h-3 w-1.5 rounded-full border border-[#7c582b] bg-[#b89253]"
                />
                <span>Lộ trình 80 bài N5 → N1</span>
              </Link>
            </div>
          </div>
        </div>

        <BambooScrollEndCap side="right" />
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
                <div className="bamboo-slat relative flex h-full items-center justify-between gap-2 rounded-xl px-2 py-3.5 transition-transform duration-150 hover:-translate-y-0.5 sm:px-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <HempCordTie className="h-7 w-3" />
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8c6534]/50 bg-[#fdf7e7]/80 text-[#2b1d14] shadow-2xs">
                      <stat.icon className="h-5 w-5" strokeWidth={2.2} />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-[11.5px] font-bold text-[#6b4f39]">
                        {stat.label}
                      </div>
                      <div className="text-xl font-extrabold tracking-tight text-[#1a0f08] sm:text-2xl">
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
                    <HempCordTie className="h-7 w-3" />
                  </div>
                </div>
              </SpotlightBentoCard>
            ))}
          </div>

          <DailyStudyPlanCard showGuestPrompt={false} />

          <div id="sensei-coach">
            <SenseiWeaknessCoach />
          </div>

          {/* Hệ thống Phần thưởng XP, Điểm Sakura & Bộ sưu tập Sticker */}
          {rewards && (
            <Card className="border-[#cbb78c] bg-[#fdf9ee]">
              <CardHeader className="border-b border-[#e5d9be] pb-4">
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
                        <Gift className="h-4 w-4 text-[#2a543d]" />
                        Phần thưởng &amp; Bộ sưu tập Sticker (
                        {rewards.unlockedCount}/{rewards.totalBadges} huy hiệu)
                      </CardTitle>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-extrabold text-[#2a543d]">
                      <CountUpMetric value={rewards.xp} /> XP
                    </div>
                    <div className="text-xs text-[#6b4f39]">
                      Mục tiêu cấp tiếp: {rewards.nextRankXp} XP
                    </div>
                  </div>
                </div>

                {/* Progress bar to next rank */}
                <div className="mt-3 space-y-1">
                  <div className="h-2.5 overflow-hidden rounded-full border border-[#b89f72] bg-[#efe3c6]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#3d6e50] to-[#2a543d] transition-all"
                      style={{
                        width: `${Math.min(100, Math.round((rewards.xp / Math.max(1, rewards.nextRankXp)) * 100))}%`,
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap justify-between text-[11px] text-[#6b4f39]">
                    <span>
                      Cách nhận thưởng: Hoàn thành bài (+100 XP / +50 🌸) · Thuộc
                      từ SRS (+15 XP / +5 🌸) · Thi đạt ≥80% (+80 XP / +40 🌸)
                    </span>
                    <span className="font-bold text-[#2a543d]">
                      <Sparkles className="mr-1 inline h-3 w-3 text-[#b33022]" />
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
                            "flex h-full flex-col justify-between rounded-2xl border p-4 transition",
                            b.unlocked
                              ? "border-[#8fb59c] bg-white shadow-sm"
                              : "border-[#dfd2b5] bg-[#f4ebd3]/55 opacity-85",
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
                              <span className="inline-flex items-center gap-1 rounded border border-[#d6c59f] bg-[#fdf9ee] px-2 py-0.5 text-[10px] font-bold text-[#6b4f39]">
                                <Lock className="h-2.5 w-2.5" />
                                {b.progress}/{b.target}
                              </span>
                            )}
                          </div>
                          <div className="mt-3 space-y-1">
                            <div className="text-sm font-extrabold text-[#1a0f08]">
                              {b.title}
                            </div>
                            <p className="text-xs text-[#6b4f39]">{b.desc}</p>
                          </div>
                          <div className="mt-3 space-y-1.5">
                            <div className="h-1.5 overflow-hidden rounded-full bg-[#e6dac0]">
                              <div
                                className="h-full rounded-full bg-[#2a543d]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-[10px] font-bold text-[#2a543d]">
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
                  <TrendingUp className="h-5 w-5 text-[#2a543d]" />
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
                  className="text-xs font-bold text-[#2a543d] hover:underline"
                >
                  Xem chi tiết
                </Link>
              </CardHeader>
              <CardContent className="space-y-3">
                {!summary?.recentAttempts?.length ? (
                  <p className="text-sm text-[#6b4f39]">
                    Bạn chưa làm bài kiểm tra nào trong 7 ngày qua.
                  </p>
                ) : (
                  summary.recentAttempts.map((att) => (
                    <div
                      key={att.id}
                      className="flex items-center justify-between rounded-xl border border-[#d6c59f] bg-[#fbf5e6] p-3 text-sm"
                    >
                      <div>
                        <div className="font-bold text-[#1a0f08]">
                          {att.test.title}
                        </div>
                        <div className="text-xs text-[#6b4f39]">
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
