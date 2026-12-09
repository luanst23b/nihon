"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Award,
  BookCheck,
  BrainCircuit,
  Flame,
  Gift,
  Lock,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import { Tilt3DCard } from "@/components/japanese/Interactive3D";
import { DailyStudyPlanCard } from "@/components/japanese/DailyStudyPlanCard";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { SenseiWeaknessCoach } from "@/components/japanese/SenseiWeaknessCoach";
import {
  CountUpMetric,
  SpotlightBentoCard,
} from "@/components/japanese/ReactBitsMotion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <div className="relative overflow-hidden rounded-[26px] border border-[#dce6da] bg-gradient-to-br from-[#ecf4ea] via-white to-[#faf6eb] p-5 shadow-[0_12px_32px_-16px_rgba(24,58,41,0.16)] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <HaruSticker id="shiba" size="md" />
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#26563e] uppercase shadow-2xs">
                Hồ sơ học tập cá nhân
              </div>
              <h1 className="mt-1 text-xl font-bold text-[#1a231c] sm:text-2xl">
                Xin chào, {session?.user?.name || "Học viên"}!
              </h1>
              <p className="text-xs text-[#626b63] sm:text-sm">
                Theo dõi chuỗi học tập, phần thưởng Sakura & bộ sưu tập Sticker
                của bạn.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/flashcard">
              <Button>
                <BrainCircuit className="h-4 w-4" />
                Luyện nghe & SRS ({summary?.dueVocab ?? 0})
              </Button>
            </Link>
            <Link href="/courses">
              <Button variant="outline">Lộ trình 80 bài N5 → N1</Button>
            </Link>
          </div>
        </div>
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#626b63]">
            Đang tải thống kê học tập & phần thưởng...
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SpotlightBentoCard
              spotlightColor="rgba(234, 88, 12, 0.10)"
              className="rounded-2xl"
            >
              <Card className="h-full border-t-2 border-t-orange-400">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-amber-50 text-orange-600 shadow-2xs">
                    <Flame className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#626b63]">Chuỗi Streak</div>
                    <div className="text-2xl font-bold text-[#1a231c]">
                      <CountUpMetric value={summary?.streakDays ?? 0} /> ngày
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SpotlightBentoCard>

            <SpotlightBentoCard className="rounded-2xl">
              <Card className="h-full border-t-2 border-t-[#2b5d44]">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e7f1e6] to-[#f4faf3] text-[#26563e] shadow-2xs">
                    <BrainCircuit className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#626b63]">Từ đã thuộc SRS</div>
                    <div className="text-2xl font-bold text-[#1a231c]">
                      <CountUpMetric value={summary?.learnedVocab ?? 0} /> từ
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SpotlightBentoCard>

            <SpotlightBentoCard
              spotlightColor="rgba(53, 93, 135, 0.10)"
              className="rounded-2xl"
            >
              <Card className="h-full border-t-2 border-t-[#355d87]">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#eaf1f8] to-[#f4f8fc] text-[#355d87] shadow-2xs">
                    <BookCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#626b63]">Bài hoàn thành</div>
                    <div className="text-2xl font-bold text-[#1a231c]">
                      <CountUpMetric value={summary?.completedLessons ?? 0} /> /{" "}
                      {summary?.totalLessons ?? 80}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SpotlightBentoCard>

            <SpotlightBentoCard
              spotlightColor="rgba(181, 137, 57, 0.11)"
              className="rounded-2xl"
            >
              <Card className="h-full border-t-2 border-t-[#b58939]">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f6efdd] to-[#fbf8ef] text-[#966a1d] shadow-2xs">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#626b63]">Điểm TB 7 ngày</div>
                    <div className="text-2xl font-bold text-[#1a231c]">
                      <CountUpMetric value={summary?.avgQuizScore ?? 0} />%
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SpotlightBentoCard>
          </div>

          <DailyStudyPlanCard showGuestPrompt={false} />

          <div id="sensei-coach">
            <SenseiWeaknessCoach />
          </div>

          {/* Hệ thống Phần thưởng XP, Điểm Sakura & Bộ sưu tập Sticker */}
          {rewards && (
            <Card className="border-[#d6e2d3] bg-[#fbfaf7]">
              <CardHeader className="border-b border-[#efede6] pb-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <HaruSticker id="sakura" size="md" />
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="primary">
                          Cấp {rewards.rankLevel} · {rewards.rankTitle}
                        </Badge>
                        <Badge variant="warning">
                          <CountUpMetric value={rewards.sakuraCoins} /> 🌸 Sakura
                        </Badge>
                      </div>
                      <CardTitle className="mt-1.5 flex items-center gap-2 text-lg">
                        <Gift className="h-4 w-4 text-[#2b5d44]" />
                        Phần thưởng &amp; Bộ sưu tập Sticker (
                        {rewards.unlockedCount}/{rewards.totalBadges} huy hiệu)
                      </CardTitle>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-[#2b5d44]">
                      <CountUpMetric value={rewards.xp} /> XP
                    </div>
                    <div className="text-xs text-[#666e67]">
                      Mục tiêu cấp tiếp: {rewards.nextRankXp} XP
                    </div>
                  </div>
                </div>

                {/* Progress bar to next rank */}
                <div className="mt-3 space-y-1">
                  <div className="h-2 overflow-hidden rounded-full bg-[#e6e4db]">
                    <div
                      className="h-full rounded-full bg-[#2b5d44] transition-all"
                      style={{
                        width: `${Math.min(100, Math.round((rewards.xp / Math.max(1, rewards.nextRankXp)) * 100))}%`,
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap justify-between text-[11px] text-[#666e67]">
                    <span>
                      Cách nhận thưởng: Hoàn thành bài (+100 XP / +50 🌸) · Thuộc
                      từ SRS (+15 XP / +5 🌸) · Thi đạt ≥80% (+80 XP / +40 🌸)
                    </span>
                    <span className="font-semibold text-[#2b5d44]">
                      <Sparkles className="mr-1 inline h-3 w-3" />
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
                              : "border-[#e6e4db] bg-[#f3f1ea]/50 opacity-85",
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
                              <span className="inline-flex items-center gap-1 rounded bg-white px-2 py-0.5 text-[10px] font-bold text-[#7a827b]">
                                <Lock className="h-2.5 w-2.5" />
                                {b.progress}/{b.target}
                              </span>
                            )}
                          </div>
                          <div className="mt-3 space-y-1">
                            <div className="text-sm font-bold text-[#1c241e]">
                              {b.title}
                            </div>
                            <p className="text-xs text-[#666e67]">{b.desc}</p>
                          </div>
                          <div className="mt-3 space-y-1.5">
                            <div className="h-1.5 overflow-hidden rounded-full bg-[#e6e4db]">
                              <div
                                className="h-full rounded-full bg-[#2b5d44]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-[10px] font-bold text-[#2b5d44]">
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
                  <TrendingUp className="h-5 w-5 text-[#2b5d44]" />
                  Hoạt động 7 ngày gần nhất
                </CardTitle>
              </CardHeader>
              <CardContent className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={summary?.weeklyChart ?? []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e6dfd5" />
                    <XAxis dataKey="date" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Bar
                      dataKey="reviewed"
                      name="Thẻ đã ôn"
                      fill="#2b5d44"
                      radius={[6, 6, 0, 0]}
                    />
                    <Bar
                      dataKey="quizAvg"
                      name="Điểm Quiz (%)"
                      fill="#b58939"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="lg:col-span-5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Lần làm đề gần đây</CardTitle>
                <Link
                  href="/progress"
                  className="text-xs font-semibold text-[#2b5d44] hover:underline"
                >
                  Xem chi tiết
                </Link>
              </CardHeader>
              <CardContent className="space-y-3">
                {!summary?.recentAttempts?.length ? (
                  <p className="text-sm text-[#666e67]">
                    Bạn chưa làm bài kiểm tra nào trong 7 ngày qua.
                  </p>
                ) : (
                  summary.recentAttempts.map((att) => (
                    <div
                      key={att.id}
                      className="flex items-center justify-between rounded-xl border border-[#e6e4db] bg-[#fbfaf7] p-3 text-sm"
                    >
                      <div>
                        <div className="font-semibold">{att.test.title}</div>
                        <div className="text-xs text-[#666e67]">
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
