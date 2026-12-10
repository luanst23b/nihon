"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  FileCheck2,
  Gauge,
  Headphones,
  History,
  Layers,
  PenTool,
  Target,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import {
  BambooCordPins,
  BambooSlipBundleIcon,
  BambooStalkProgress,
  CalligraphyBrushRibbon,
  CarvedSealStamp,
} from "@/components/japanese/BambooMotifs";
import { HankoSeal } from "@/components/japanese/HaruCraftMotifs";
import { BambooSlipSpring } from "@/components/japanese/ReactBitsMotion";
import { celebrateBambooSakura } from "@/lib/celebrate-motion";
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
    kanjiStamp: string;
    boxCls: string;
    badgeCls: string;
  }
> = {
  srs: {
    icon: Layers,
    kanjiStamp: "詞",
    boxCls: "border-[#a88548] bg-gradient-to-b from-[#f3e3b8] to-[#dfbf7c] text-[#2b1d14]",
    badgeCls: "border border-[#d1b479] bg-[#f8efd7] text-[#6b4f39]",
  },
  remedy: {
    icon: Target,
    kanjiStamp: "補",
    boxCls: "border-[#a88548] bg-gradient-to-b from-[#efe3c6] to-[#d9c496] text-[#2b1d14]",
    badgeCls: "border border-[#cbb78c] bg-[#f6ebd0] text-[#6b4f39]",
  },
  lesson: {
    icon: BookOpen,
    kanjiStamp: "読",
    boxCls: "border-[#3d6e50] bg-gradient-to-b from-[#e4efe3] to-[#cbe0cc] text-[#2a543d]",
    badgeCls: "border border-[#a8c4aa] bg-[#eaf3ea] text-[#2a543d]",
  },
  kanji: {
    icon: PenTool,
    kanjiStamp: "筆",
    boxCls: "border-[#b33022]/60 bg-gradient-to-b from-[#fceae4] to-[#f4d3c8] text-[#b33022]",
    badgeCls: "border border-[#e2b3aa] bg-[#fbeee9] text-[#b33022]",
  },
  quiz: {
    icon: FileCheck2,
    kanjiStamp: "試",
    boxCls: "border-[#8c6534] bg-gradient-to-b from-[#f2e4c2] to-[#dfc68f] text-[#2b1d14]",
    badgeCls: "border border-[#cfb685] bg-[#f7edd6] text-[#6b4f39]",
  },
  listening: {
    icon: Headphones,
    kanjiStamp: "聴",
    boxCls: "border-[#2a543d]/70 bg-gradient-to-b from-[#e5f0ec] to-[#cce0d8] text-[#2a543d]",
    badgeCls: "border border-[#a8c7bc] bg-[#ecf5f2] text-[#2a543d]",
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
          "haru-genkou-grid border-[1.5px] border-[#b99b63] bg-gradient-to-br from-[#fbf6e8] via-[#fdf9ee] to-[#f2e6ca]",
          className,
        )}
      >
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <HankoSeal kanji="計画" label="Lộ trình 2 tiếng/ngày" tone="vermilion" size="sm" />
            </div>
            <h3 className="text-lg font-extrabold text-[#1a0f08]">
              Hôm qua học gì? Hôm nay học tròn 2 tiếng ra sao?
            </h3>
            <p className="max-w-2xl text-[13.5px] leading-relaxed text-[#6b4f39]">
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
      <Card className={cn("border-[#cbb78c] bg-[#fdf9ee]", className)}>
        <CardContent className="p-5 text-xs text-[#6b4f39]">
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
        "haru-genkou-grid relative overflow-hidden border-[1.5px] border-b-[4px] border-[#b99b63] border-b-[#8c6534] bg-gradient-to-br from-[#fdf9ee] via-[#faf3e1] to-[#f4e8cd] shadow-[0_10px_24px_-12px_rgba(43,29,20,0.24)]",
        className,
      )}
    >
      {/* Classical wooden corner ornament top-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 80 80"
        className="pointer-events-none absolute top-2 right-2 h-14 w-14 text-[#8c6534]/20"
        fill="none"
      >
        <path d="M12 8H72V68M28 20H60V52" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <CardContent className="relative z-10 space-y-5 p-4 sm:p-6">
        {/* Section 6: Today's Study Header + Natural 6-Node Bamboo Progress */}
        <div className="space-y-4 border-b border-[#dccaa3] pb-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#a88548] bg-[#f4e7c8] px-2.5 py-1 text-xs font-extrabold text-[#1a0f08] shadow-2xs">
                Kế hoạch hôm nay ({plan.todayKey.slice(5).split("-").reverse().join("/")})
              </span>
              <span className="bamboo-slat inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-[#2b1d14]">
                Mục tiêu {targetHoursLabel} ({dailyTargetMinutes}p)
              </span>
              <span className="text-xs font-bold text-[#2b1d14] sm:text-sm">
                {plan.learnerHeadlineVi}
              </span>
            </div>
            <p className="max-w-4xl text-xs leading-relaxed text-[#6b4f39] sm:text-[13.5px]">
              {plan.senseiAdviceVi}
            </p>
          </div>

          <BambooStalkProgress
            completedSegments={completedCount}
            totalSegments={Math.max(todayTasks.length, 6)}
            progressPct={progressPct}
            completedMinutes={completedMinutes}
            dailyTargetMinutes={dailyTargetMinutes}
            remainingMinutes={remainingMinutes}
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Column: Yesterday Recap + Mini Bamboo Slats + 2-Hour Rhythm */}
          <div className="flex flex-col justify-between space-y-3.5 rounded-2xl border-[1.5px] border-[#cbb78c] bg-[#f8f1dd]/90 p-4 shadow-[inset_0_1px_0_rgba(255,252,242,0.75)] lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#1a0f08]">
                <History className="h-4 w-4 text-[#8c6534]" />
                Hôm qua đã học gì ({yesterdayRecap.dateKey.slice(5).split("-").reverse().join("/")})
              </div>

              <p className="text-xs leading-relaxed text-[#6b4f39]">
                {yesterdayRecap.summaryVi}
              </p>

              {/* 3 Mini Bamboo Cards */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bamboo-slat rounded-xl px-1.5 py-2">
                  <div className="text-base font-extrabold text-[#1a0f08]">
                    {yesterdayRecap.stats.lessonsCompleted}
                  </div>
                  <div className="text-[10.5px] font-bold text-[#6b4f39]">
                    Bài học
                  </div>
                </div>
                <div className="bamboo-slat rounded-xl px-1.5 py-2">
                  <div className="text-base font-extrabold text-[#2a543d]">
                    {yesterdayRecap.stats.srsReviewed}
                  </div>
                  <div className="text-[10.5px] font-bold text-[#6b4f39]">
                    Thẻ SRS
                  </div>
                </div>
                <div className="bamboo-slat rounded-xl px-1.5 py-2">
                  <div className="text-base font-extrabold text-[#b33022]">
                    {yesterdayRecap.stats.avgScore !== null
                      ? `${yesterdayRecap.stats.avgScore}%`
                      : `${yesterdayRecap.stats.quizzesTaken}`}
                  </div>
                  <div className="text-[10.5px] font-bold text-[#6b4f39]">
                    {yesterdayRecap.stats.avgScore !== null ? "Điểm TB" : "Bài thi"}
                  </div>
                </div>
              </div>

              {yesterdayRecap.highlights.length > 0 && (
                <div className="space-y-1.5 border-t border-[#dfd2b5] pt-2.5">
                  <div className="text-[10px] font-bold tracking-wider text-[#6b4f39] uppercase">
                    Mở lại nhanh nội dung hôm qua
                  </div>
                  {yesterdayRecap.highlights.map((h, idx) => (
                    <Link
                      key={idx}
                      href={h.href}
                      className="group flex items-center justify-between gap-2 rounded-xl border border-[#cbb78c] bg-[#fdf9ee] px-2.5 py-2 text-xs transition hover:border-[#2a543d] hover:bg-[#edf4ec]"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-bold text-[#1a0f08] group-hover:text-[#2a543d]">
                          {h.label}
                        </div>
                        <div className="truncate text-[10px] text-[#6b4f39]">
                          {h.detail}
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#8c6534] group-hover:translate-x-0.5 group-hover:text-[#2a543d]" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 2-hour allocation summary */}
            <div className="space-y-2 rounded-xl border border-[#cbb78c] bg-[#f4e9cf]/80 p-3">
              <div className="flex items-center justify-between text-[11px] font-extrabold text-[#2b1d14]">
                <span>Phân bổ 2 tiếng ({dailyTargetMinutes} phút)</span>
                <span className="rounded border border-[#a88548] bg-[#fdf9ee] px-1.5 py-0.5 text-[10px] text-[#8c6534]">
                  {todayTasks.length} chặng chuẩn
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                <div className="rounded-lg border border-[#d6c49e] bg-[#fdf9ee] px-2 py-1.5">
                  <div className="font-extrabold text-[#2a543d]">
                    {groupMinutes.vocabAndLesson} phút
                  </div>
                  <div className="text-[10px] text-[#6b4f39]">Từ vựng &amp; Bài</div>
                </div>
                <div className="rounded-lg border border-[#d6c49e] bg-[#fdf9ee] px-2 py-1.5">
                  <div className="font-extrabold text-[#b33022]">
                    {groupMinutes.kanjiAndListen} phút
                  </div>
                  <div className="text-[10px] text-[#6b4f39]">Kanji &amp; Nghe</div>
                </div>
                <div className="rounded-lg border border-[#d6c49e] bg-[#fdf9ee] px-2 py-1.5">
                  <div className="font-extrabold text-[#6b4f39]">
                    {groupMinutes.practiceAndQuiz} phút
                  </div>
                  <div className="text-[10px] text-[#6b4f39]">Chia thể &amp; Test</div>
                </div>
              </div>
              <p className="text-[10.5px] leading-snug text-[#6b4f39]">
                Mẹo: bấm ô tròn ở đầu mỗi chặng để tự tích xác nhận sau khi hoàn thành Kanji, Nghe hoặc Chia thể nhé.
              </p>
            </div>
          </div>

          {/* Section 7: Sumi-Ink Brush Roadmap & Tied Bamboo Slip Cards */}
          <div className="space-y-3 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CalligraphyBrushRibbon>
                Lộ trình {targetHoursLabel} ({plannedTotalMinutes} phút) — bấm từng chặng để học ngay
              </CalligraphyBrushRibbon>
              <span className="text-[11px] font-semibold italic text-[#6b4f39]">
                Học xen kẽ đa kỹ năng giúp nhớ lâu gấp đôi
              </span>
            </div>

            <div className="relative space-y-2.5 sm:px-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 bottom-4 left-4 hidden w-0 border-l-2 border-dashed border-[#8c6534]/55 sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 bottom-4 right-4 hidden w-0 border-l-2 border-dashed border-[#8c6534]/55 sm:block"
              />
              {todayTasks.map((task, idx) => {
                const style = TASK_STYLES[task.kind] ?? TASK_STYLES.lesson;
                const Icon = style.icon;
                const done = isTaskDone(task);
                return (
                  <BambooSlipSpring key={task.id} slideX={5}>
                    <div
                      className={cn(
                        "group relative flex items-center gap-2.5 rounded-2xl p-3 px-4 transition-[border-color,box-shadow] duration-150 sm:gap-3.5 sm:px-5 sm:py-3.5",
                        done
                          ? "border-[1.5px] border-[#2a543d] border-b-[4px] border-b-[#1b3a29] bg-[#e6efe5]/95 shadow-xs"
                          : "bamboo-plaque hover:border-[#8c6534]",
                      )}
                    >
                      <BambooCordPins variant="sides" active={!done && idx === 0} />
                      <button
                        type="button"
                        onClick={() => {
                          if (!task.doneToday) {
                            const wasDone = isTaskDone(task);
                            toggleDailyCheck(storageKey, task.id);
                            if (!wasDone) {
                              void celebrateBambooSakura(
                                completedCount + 1 >= todayTasks.length
                                  ? "grand"
                                  : "soft",
                              );
                            }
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
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-b-[3px] transition active:translate-y-[1px] active:border-b-2 cursor-pointer",
                        done
                          ? "border-[#2a543d] border-b-[#1b3a29] bg-[#2a543d] text-[#fff9eb]"
                          : "border-[#cbb78c] border-b-[#9c7e47] bg-[#f8efd9] text-[#6b4f39] hover:border-[#2a543d] hover:text-[#2a543d]",
                      )}
                    >
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </button>

                    <Link
                      href={task.href}
                      className="flex min-w-0 flex-1 items-center justify-between gap-2.5 sm:gap-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={cn(
                            "hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border shadow-2xs sm:flex",
                            idx === 0 || task.kind === "srs"
                              ? "border-[#cbb78c] bg-[#f6ebd0]"
                              : style.boxCls,
                          )}
                        >
                          {done ? (
                            <CheckCircle2 className="h-5 w-5 text-[#2a543d]" />
                          ) : idx === 0 || task.kind === "srs" ? (
                            <BambooSlipBundleIcon className="h-9 w-9" />
                          ) : (
                            <Icon className="h-5 w-5" />
                          )}
                        </span>

                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={cn(
                                "rounded-md px-2 py-0.5 text-[10.5px] font-extrabold",
                                done
                                  ? "border border-[#9bb99d] bg-[#dcecd9] text-[#2a543d]"
                                  : style.badgeCls,
                              )}
                            >
                              {done ? "Hoàn thành hôm nay" : task.tag}
                            </span>
                            <span className="rounded-md border border-[#dcd0b5] bg-[#f3ead3] px-1.5 py-0.5 text-[10.5px] font-bold text-[#6b4f39]">
                              {task.estimatedMinutes} phút
                            </span>
                          </div>
                          <div
                            className={cn(
                              "truncate text-sm font-extrabold sm:text-[15px]",
                              done
                                ? "text-[#2a543d]/80 line-through decoration-[#2a543d]/60"
                                : "text-[#1a0f08] group-hover:text-[#2a543d]",
                            )}
                          >
                            {task.title}
                          </div>
                          <div className="line-clamp-1 text-xs text-[#6b4f39]">
                            {task.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <div
                          className={cn(
                            "flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition shadow-2xs",
                            done
                              ? "border-[#9bb99d] bg-[#e6efe5] text-[#2a543d]"
                              : "border-[#1d3e2b] bg-gradient-to-b from-[#3d6e50] via-[#2a543d] to-[#1e402d] text-[#fff9eb] group-hover:from-[#336045] group-hover:to-[#183324]",
                          )}
                        >
                          <span className="hidden sm:inline">{task.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </div>
                        <CarvedSealStamp
                          kanji={style.kanjiStamp}
                          tone="vermilion"
                          size="xs"
                          className="hidden sm:inline-flex"
                        />
                      </div>
                    </Link>
                  </div>
                </BambooSlipSpring>
              );
            })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
