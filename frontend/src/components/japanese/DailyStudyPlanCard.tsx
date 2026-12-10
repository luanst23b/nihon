"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  Flame,
  Gauge,
  Headphones,
  History,
  Layers,
  PenTool,
  Target,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import { HankoSeal } from "@/components/japanese/HaruCraftMotifs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DailyPlanTask, PersonalizedDailyPlan } from "@/types";

const DAILY_CHECK_EVENT = "haru-daily-checks-change";

function getDailyCheckStorageKey(todayKey?: string) {
  return `haru:daily-plan-checks:${todayKey || "today"}`;
}

function subscribeDailyChecks(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(DAILY_CHECK_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(DAILY_CHECK_EVENT, callback);
  };
}

function readDailyChecksRaw(storageKey: string): string {
  if (typeof window === "undefined") return "[]";
  try {
    return window.localStorage.getItem(storageKey) ?? "[]";
  } catch {
    return "[]";
  }
}

function toggleDailyCheck(storageKey: string, taskId: string) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(storageKey) ?? "[]";
    const parsed = JSON.parse(raw);
    const current = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
    const next = current.includes(taskId)
      ? current.filter((id) => id !== taskId)
      : [...current, taskId];
    window.localStorage.setItem(storageKey, JSON.stringify(next));
    window.dispatchEvent(new Event(DAILY_CHECK_EVENT));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

const TASK_STYLES: Record<
  DailyPlanTask["kind"],
  {
    icon: typeof Layers;
    boxCls: string;
    badgeCls: string;
    ctaCls: string;
    hoverBorderCls: string;
  }
> = {
  srs: {
    icon: Layers,
    boxCls:
      "bg-[#fdf4df] text-[#9b6b16] border-[#ead096] border-b-2 border-b-[#d2b164]",
    badgeCls: "border border-[#edd6a0] bg-[#fdf4df] text-[#8a5d10]",
    ctaCls:
      "border-[#ead096] border-b-2 border-b-[#cba554] bg-[#fdf7e7] text-[#8a5d10] group-hover:border-[#b58939] group-hover:bg-[#b58939] group-hover:text-white",
    hoverBorderCls: "hover:border-[#d5ab54] hover:border-b-[#b58939]",
  },
  remedy: {
    icon: Target,
    boxCls:
      "bg-[#eaf0fb] text-[#294d8c] border-[#c5d6f3] border-b-2 border-b-[#94b1e6]",
    badgeCls: "border border-[#cbd9f4] bg-[#eef3fc] text-[#294d8c]",
    ctaCls:
      "border-[#c5d6f3] border-b-2 border-b-[#8aa9e2] bg-[#f3f6fd] text-[#294d8c] group-hover:border-[#30569c] group-hover:bg-[#30569c] group-hover:text-white",
    hoverBorderCls: "hover:border-[#789de0] hover:border-b-[#30569c]",
  },
  lesson: {
    icon: BookOpen,
    boxCls:
      "bg-[#e9f2ea] text-[#26563e] border-[#c4dbc7] border-b-2 border-b-[#9ac0a1]",
    badgeCls: "border border-[#cfe0cb] bg-[#e9f2ea] text-[#26563e]",
    ctaCls:
      "border-[#c4dbc7] border-b-2 border-b-[#88b48f] bg-[#f2f8f3] text-[#26563e] group-hover:border-[#26563e] group-hover:bg-[#26563e] group-hover:text-white",
    hoverBorderCls: "hover:border-[#77a884] hover:border-b-[#26563e]",
  },
  kanji: {
    icon: PenTool,
    boxCls:
      "bg-[#fcebe7] text-[#b43c29] border-[#f0c5bc] border-b-2 border-b-[#db988a]",
    badgeCls: "border border-[#f2cbc2] bg-[#fdf0ed] text-[#a53322]",
    ctaCls:
      "border-[#f0c5bc] border-b-2 border-b-[#d78979] bg-[#fef4f2] text-[#a53322] group-hover:border-[#c2412c] group-hover:bg-[#c2412c] group-hover:text-white",
    hoverBorderCls: "hover:border-[#de8d7e] hover:border-b-[#c2412c]",
  },
  quiz: {
    icon: FileCheck2,
    boxCls:
      "bg-[#f1ebfc] text-[#5b21b6] border-[#d8c8f5] border-b-2 border-b-[#b296eb]",
    badgeCls: "border border-[#dccdf6] bg-[#f4effd] text-[#5b21b6]",
    ctaCls:
      "border-[#d8c8f5] border-b-2 border-b-[#a888e8] bg-[#f7f3fe] text-[#5b21b6] group-hover:border-[#6d28d9] group-hover:bg-[#6d28d9] group-hover:text-white",
    hoverBorderCls: "hover:border-[#a78bfa] hover:border-b-[#6d28d9]",
  },
  listening: {
    icon: Headphones,
    boxCls:
      "bg-[#e6f6f4] text-[#0f766e] border-[#b7e2dc] border-b-2 border-b-[#82c9bf]",
    badgeCls: "border border-[#bce4de] bg-[#ebf8f6] text-[#0f766e]",
    ctaCls:
      "border-[#b7e2dc] border-b-2 border-b-[#72bfb4] bg-[#effaf8] text-[#0f766e] group-hover:border-[#0d9488] group-hover:bg-[#0d9488] group-hover:text-white",
    hoverBorderCls: "hover:border-[#5cc4b8] hover:border-b-[#0d9488]",
  },
};

export function DailyStudyPlanCard({
  showGuestPrompt = true,
  className,
}: {
  showGuestPrompt?: boolean;
  className?: string;
}) {
  const { data: session, status } = useSession();

  const { data, isLoading } = useQuery({
    queryKey: ["daily-study-plan", session?.accessToken],
    queryFn: () =>
      apiGet<PersonalizedDailyPlan>("/progress/daily-plan", session?.accessToken),
    enabled: Boolean(session?.accessToken),
    staleTime: 20_000,
  });

  const plan = data?.data;
  const storageKey = getDailyCheckStorageKey(plan?.todayKey);
  const checksRaw = useSyncExternalStore(
    subscribeDailyChecks,
    () => readDailyChecksRaw(storageKey),
    () => "[]",
  );

  const manualDoneIds = useMemo(() => {
    try {
      const parsed = JSON.parse(checksRaw);
      return new Set<string>(
        Array.isArray(parsed)
          ? parsed.filter((x): x is string => typeof x === "string")
          : [],
      );
    } catch {
      return new Set<string>();
    }
  }, [checksRaw]);

  if (status === "unauthenticated" || !session?.accessToken) {
    if (!showGuestPrompt) return null;
    return (
      <Card
        className={cn(
          "haru-genkou-grid border-2 border-[#d4dfd0] bg-gradient-to-br from-[#eef5ec]/95 via-[#fffdf8] to-[#fbf6ea]",
          className,
        )}
      >
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <HankoSeal kanji="計画" label="Lộ trình 2 tiếng/ngày" tone="vermilion" size="sm" />
            </div>
            <h3 className="text-lg font-extrabold text-[#18211a]">
              Hôm qua học gì? Hôm nay học tròn 2 tiếng ra sao?
            </h3>
            <p className="max-w-2xl text-[13.5px] leading-relaxed text-[#4b564d]">
              Đăng nhập để Haru tự động đọc lại lịch sử ôn thẻ FSRS, đề kiểm tra và bài đang học của riêng bạn rồi chia thành lộ trình 2 tiếng mỗi ngày (120 phút) gồm 6 chặng chỉ với 1 chạm.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link href="/login">
              <Button size="sm">Đăng nhập xem lộ trình</Button>
            </Link>
            <Link href="/quiz/adaptive/N5">
              <Button size="sm" variant="outline">
                <Gauge className="h-3.5 w-3.5" />
                Kiểm tra trình độ N5
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isLoading && !plan) {
    return (
      <Card className={cn("border-[#d6e2d3] bg-white/90", className)}>
        <CardContent className="p-5 text-xs text-[#626b63]">
          Haru đang phân tích lịch sử học tập hôm qua và lộ trình 2 tiếng hôm nay của bạn...
        </CardContent>
      </Card>
    );
  }

  if (!plan) return null;

  const { yesterdayRecap, todayTasks } = plan;
  const isTaskDone = (task: DailyPlanTask) =>
    task.doneToday || manualDoneIds.has(task.id);
  const plannedTotalMinutes =
    plan.plannedTotalMinutes ??
    todayTasks.reduce((sum, task) => sum + task.estimatedMinutes, 0);
  const dailyTargetMinutes =
    plan.dailyTargetMinutes ?? Math.max(120, plannedTotalMinutes);
  const completedMinutes = todayTasks.reduce(
    (sum, task) => sum + (isTaskDone(task) ? task.estimatedMinutes : 0),
    0,
  );
  const remainingMinutes = Math.max(0, dailyTargetMinutes - completedMinutes);
  const completedCount = todayTasks.filter(isTaskDone).length;
  const progressPct =
    dailyTargetMinutes > 0
      ? Math.min(100, Math.round((completedMinutes / dailyTargetMinutes) * 100))
      : 0;
  const targetHoursLabel =
    dailyTargetMinutes % 60 === 0
      ? `${dailyTargetMinutes / 60} tiếng/ngày`
      : `${dailyTargetMinutes} phút/ngày`;

  const groupMinutes = {
    vocabAndLesson: todayTasks
      .filter((t) => t.kind === "srs" || t.kind === "lesson")
      .reduce((s, t) => s + t.estimatedMinutes, 0),
    kanjiAndListen: todayTasks
      .filter((t) => t.kind === "kanji" || t.kind === "listening")
      .reduce((s, t) => s + t.estimatedMinutes, 0),
    practiceAndQuiz: todayTasks
      .filter((t) => t.kind === "remedy" || t.kind === "quiz")
      .reduce((s, t) => s + t.estimatedMinutes, 0),
  };

  return (
    <Card
      className={cn(
        "haru-genkou-grid overflow-hidden border-2 border-b-[5px] border-[#cfdccb] border-b-[#a8bfa3] bg-gradient-to-br from-[#f2f7f0] via-[#fffdf8] to-[#fbf6ea] shadow-[0_16px_36px_-20px_rgba(24,58,41,0.24)]",
        className,
      )}
    >
      <CardContent className="space-y-4 p-5">
        {/* Top Personal Analysis Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e5dfd0] pb-3.5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" className="gap-1 px-2.5 py-1 text-xs">
                <CalendarClock className="h-3.5 w-3.5" />
                Kế hoạch hôm nay ({plan.todayKey.slice(5).split("-").reverse().join("/")})
              </Badge>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#e7cfa0] border-b-2 border-b-[#cba554] bg-[#fdf5e2] px-2.5 py-0.5 text-[11px] font-extrabold text-[#8a5d10]">
                <Flame className="h-3 w-3 text-[#c86428]" />
                Mục tiêu {targetHoursLabel} ({dailyTargetMinutes}p)
              </span>
              <span className="text-sm font-extrabold text-[#26563e]">
                {plan.learnerHeadlineVi}
              </span>
            </div>
            <p className="text-[13.5px] leading-relaxed text-[#465148]">
              {plan.senseiAdviceVi}
            </p>
          </div>

          <div className="w-full space-y-1.5 rounded-2xl border-2 border-b-[4px] border-[#ded8c9] border-b-[#beb6a2] bg-white px-3.5 py-2.5 text-xs shadow-2xs sm:w-auto sm:min-w-[225px]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#26563e]" />
                <span className="font-extrabold text-[#1a231c]">
                  {completedCount}/{todayTasks.length} chặng xong
                </span>
              </div>
              <span className="rounded-full bg-[#e9f2ea] px-2 py-0.5 text-[11px] font-extrabold text-[#26563e]">
                {progressPct}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#ece7da]">
              <div
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#38825b] to-[#1e4934] transition-transform duration-300 motion-reduce:transition-none"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium text-[#5f6860]">
              <span>
                Đã học {completedMinutes}/{dailyTargetMinutes} phút
              </span>
              <span className="font-bold text-[#26563e]">
                {remainingMinutes > 0
                  ? `Còn ${remainingMinutes} phút`
                  : "Tròn 2 tiếng! 🎉"}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Yesterday Recap + 2-hour Rhythm Card */}
          <div className="flex flex-col justify-between space-y-3.5 rounded-2xl border-2 border-b-[4px] border-[#e5dfd1] border-b-[#c7bfae] bg-white/95 p-4 lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1a231c]">
                <History className="h-4 w-4 text-[#9b7022]" />
                Hôm qua đã học gì ({yesterdayRecap.dateKey.slice(5).split("-").reverse().join("/")})
              </div>

              <p className="text-xs leading-relaxed text-[#545d55]">
                {yesterdayRecap.summaryVi}
              </p>

              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div className="rounded-xl border border-[#ece6d8] bg-[#f8f6ef] p-2">
                  <div className="text-sm font-extrabold text-[#1a231c]">
                    {yesterdayRecap.stats.lessonsCompleted}
                  </div>
                  <div className="text-[10px] text-[#666e67]">Bài học</div>
                </div>
                <div className="rounded-xl border border-[#ece6d8] bg-[#f8f6ef] p-2">
                  <div className="text-sm font-extrabold text-[#26563e]">
                    {yesterdayRecap.stats.srsReviewed}
                  </div>
                  <div className="text-[10px] text-[#666e67]">Thẻ SRS</div>
                </div>
                <div className="rounded-xl border border-[#ece6d8] bg-[#f8f6ef] p-2">
                  <div className="text-sm font-extrabold text-[#9b7022]">
                    {yesterdayRecap.stats.avgScore !== null
                      ? `${yesterdayRecap.stats.avgScore}%`
                      : `${yesterdayRecap.stats.quizzesTaken}`}
                  </div>
                  <div className="text-[10px] text-[#666e67]">
                    {yesterdayRecap.stats.avgScore !== null ? "Điểm TB" : "Bài thi"}
                  </div>
                </div>
              </div>

              {yesterdayRecap.highlights.length > 0 && (
                <div className="space-y-1.5 border-t border-[#efede6] pt-2.5">
                  <div className="text-[10px] font-bold tracking-wider text-[#7a827b] uppercase">
                    Mở lại nhanh nội dung hôm qua
                  </div>
                  {yesterdayRecap.highlights.map((h, idx) => (
                    <Link
                      key={idx}
                      href={h.href}
                      className="group flex items-center justify-between gap-2 rounded-xl border border-[#ece7da] bg-[#fbfaf7] px-2.5 py-2 text-xs transition hover:border-[#8fb59c] hover:bg-[#eef5ec]/60"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-[#1a231c] group-hover:text-[#26563e]">
                          {h.label}
                        </div>
                        <div className="truncate text-[10px] text-[#626b63]">
                          {h.detail}
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#8c938c] group-hover:translate-x-0.5 group-hover:text-[#26563e]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 2-hour structure overview */}
            <div className="space-y-2 rounded-xl border border-[#e6dec9] bg-gradient-to-br from-[#faf6eb] to-[#f4f8f3] p-3">
              <div className="flex items-center justify-between text-[11px] font-extrabold text-[#26563e]">
                <span>Phân bổ 2 tiếng ({dailyTargetMinutes} phút)</span>
                <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] text-[#8a5d10]">
                  6 chặng chuẩn
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                <div className="rounded-lg border border-[#e8dfc8] bg-white/90 px-2 py-1.5">
                  <div className="font-extrabold text-[#26563e]">
                    {groupMinutes.vocabAndLesson} phút
                  </div>
                  <div className="text-[10px] text-[#5e6860]">Từ vựng &amp; Bài</div>
                </div>
                <div className="rounded-lg border border-[#e8dfc8] bg-white/90 px-2 py-1.5">
                  <div className="font-extrabold text-[#b43c29]">
                    {groupMinutes.kanjiAndListen} phút
                  </div>
                  <div className="text-[10px] text-[#5e6860]">Kanji &amp; Nghe</div>
                </div>
                <div className="rounded-lg border border-[#e8dfc8] bg-white/90 px-2 py-1.5">
                  <div className="font-extrabold text-[#5b21b6]">
                    {groupMinutes.practiceAndQuiz} phút
                  </div>
                  <div className="text-[10px] text-[#5e6860]">Chia thể &amp; Test</div>
                </div>
              </div>
              <p className="text-[10.5px] leading-snug text-[#5d665f]">
                Mẹo: bấm ô tròn ở đầu mỗi chặng để tự tích xác nhận sau khi hoàn thành Kanji, Nghe hoặc Chia thể nhé.
              </p>
            </div>
          </div>

          {/* Today Personalized 2-Hour Action Plan */}
          <div className="space-y-2.5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold tracking-wider text-[#26563e] uppercase">
                Lộ trình {targetHoursLabel} ({plannedTotalMinutes} phút) — bấm từng chặng để học ngay
              </span>
              <span className="text-[11px] font-semibold text-[#5f6860]">
                Học xen kẽ đa kỹ năng giúp nhớ lâu gấp đôi
              </span>
            </div>
            <div className="space-y-2">
              {todayTasks.map((task) => {
                const style = TASK_STYLES[task.kind] ?? TASK_STYLES.lesson;
                const Icon = style.icon;
                const done = isTaskDone(task);
                return (
                  <div
                    key={task.id}
                    className={cn(
                      "group flex items-center gap-2.5 rounded-2xl border-2 border-b-[4px] p-3 transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 motion-reduce:hover:transform-none sm:gap-3 sm:p-3.5",
                      done
                        ? "border-emerald-300 border-b-emerald-500 bg-emerald-50/55"
                        : cn(
                            "border-[#e4dfd1] border-b-[#cac1ae] bg-white shadow-[0_8px_18px_-14px_rgba(32,46,35,0.22)]",
                            style.hoverBorderCls,
                          ),
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (!task.doneToday) {
                          toggleDailyCheck(storageKey, task.id);
                        }
                      }}
                      disabled={task.doneToday}
                      aria-label={
                        done
                          ? `Đã hoàn thành: ${task.title}`
                          : `Đánh dấu hoàn thành: ${task.title}`
                      }
                      title={
                        task.doneToday
                          ? "Hệ thống đã ghi nhận hoàn thành hôm nay"
                          : done
                            ? "Bấm để bỏ đánh dấu"
                            : "Bấm để đánh dấu đã học xong chặng này"
                      }
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-b-[3px] transition active:translate-y-[1px] active:border-b-2",
                        done
                          ? "border-emerald-500 border-b-emerald-700 bg-emerald-600 text-white"
                          : "border-[#d8d2c4] border-b-[#bab19e] bg-[#faf8f2] text-[#7a827b] hover:border-[#26563e] hover:text-[#26563e]",
                      )}
                    >
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </button>

                    <Link
                      href={task.href}
                      className="flex min-w-0 flex-1 items-center justify-between gap-3"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className={cn(
                            "mt-0.5 hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:flex",
                            style.boxCls,
                          )}
                        >
                          {done ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          ) : (
                            <Icon className="h-5 w-5" />
                          )}
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[10px] font-bold",
                                done
                                  ? "border border-emerald-200 bg-emerald-100 text-emerald-800"
                                  : style.badgeCls,
                              )}
                            >
                              {done ? "Hoàn thành hôm nay" : task.tag}
                            </span>
                            <span className="rounded-md bg-[#f5f2e8] px-1.5 py-0.5 text-[10.5px] font-bold text-[#5a635b]">
                              {task.estimatedMinutes} phút
                            </span>
                          </div>
                          <div
                            className={cn(
                              "truncate text-sm font-extrabold",
                              done
                                ? "text-emerald-950/80 line-through decoration-emerald-500/60"
                                : "text-[#1a231c] group-hover:text-[#26563e]",
                            )}
                          >
                            {task.title}
                          </div>
                          <div className="line-clamp-1 text-xs text-[#5c655d]">
                            {task.subtitle}
                          </div>
                        </div>
                      </div>

                      <div
                        className={cn(
                          "flex shrink-0 items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition",
                          done
                            ? "border-emerald-200 border-b-2 border-b-emerald-400 bg-emerald-50 text-emerald-700"
                            : style.ctaCls,
                        )}
                      >
                        <span className="hidden sm:inline">{task.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

