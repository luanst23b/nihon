"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Brain, CheckCircle2, ChevronUp, Clock, ListChecks, Shuffle, XCircle } from "lucide-react";
import { ApiError, apiGet, apiPost } from "@/lib/api-client";
import { celebrateBambooSakura } from "@/lib/celebrate-motion";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { ProPaywallCard } from "@/components/pro-paywall";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TestDetail, TestGradeResult } from "@/types";
import { cn } from "@/lib/utils";

const OPTION_LETTERS = ["A", "B", "C", "D"];

function parsePromptCategory(prompt: string): {
  category: "Từ vựng" | "Ngữ pháp" | "Thử thách" | "Tổng hợp";
  tagText: string | null;
  cleanPrompt: string;
} {
  const match = prompt.match(/^\[(Từ vựng|Ngữ pháp|Thử thách)([^\]]*)\]\s*([\s\S]*)$/);
  if (!match) {
    return { category: "Tổng hợp", tagText: null, cleanPrompt: prompt };
  }
  const cat = match[1] as "Từ vựng" | "Ngữ pháp" | "Thử thách";
  const detail = match[2].replace(/^\s*·\s*/, "").trim();
  return {
    category: cat,
    tagText: detail ? `${cat} · ${detail}` : cat,
    cleanPrompt: match[3],
  };
}

export default function QuizPage() {
  const params = useParams<{ testId: string }>();
  const testId = params?.testId;
  const { data: session } = useSession();

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeftOverride, setSecondsLeftOverride] = useState<
    number | null
  >(null);
  const [startedAt] = useState(() => new Date().toISOString());
  const [result, setResult] = useState<TestGradeResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong" | "correct">(
    "all",
  );
  const [showMobileSheet, setShowMobileSheet] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ["test-detail", testId, session?.accessToken],
    queryFn: () =>
      apiGet<TestDetail>(`/tests/${testId}`, session?.accessToken),
    enabled: Boolean(testId),
    retry: false,
  });

  const test = data?.data;
  const secondsLeft =
    secondsLeftOverride ?? (test ? test.timeLimit : null);

  const submitMutation = useMutation({
    mutationFn: () =>
      apiPost<TestGradeResult>(
        `/tests/${testId}/attempt`,
        {
          startedAt,
          answers: Object.entries(answers).map(([questionId, answer]) => ({
            questionId,
            answer,
          })),
        },
        session?.accessToken,
      ),
    onSuccess: (res) => {
      setResult(res.data);
      window.scrollTo({ top: 0, behavior: "smooth" });
      void celebrateBambooSakura(res.data.score >= 70 ? "grand" : "soft");
    },
  });

  useEffect(() => {
    if (!test || result) return;
    const timer = setInterval(() => {
      setSecondsLeftOverride((s) => {
        const current = s ?? test.timeLimit;
        return current > 0 ? current - 1 : 0;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [test, result]);

  const answeredCount = useMemo(
    () => (test ? test.questions.filter((q) => Boolean(answers[q.id])).length : 0),
    [test, answers],
  );

  const jumpToQuestion = (index: number) => {
    const el = document.getElementById(`quiz-q-${index}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center text-sm text-[#666e67]">
        Đang tải đề thi...
      </div>
    );
  }

  if (error instanceof ApiError && error.code === "PRO_REQUIRED") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <ProPaywallCard
          title="Đề thi JLPT dành riêng cho thành viên Pro"
          description="Nâng cấp gói Pro để làm không giới hạn các đề thi chuẩn JLPT N5–N1 chuyên sâu và trọn bộ kiểm tra Bài 04–80."
        />
      </div>
    );
  }

  if (!test) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center text-sm text-red-600">
        Không tìm thấy bài kiểm tra.
      </div>
    );
  }

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const totalQ = test.questions.length;
  const challengeCount = test.questions.filter((q) =>
    q.prompt.startsWith("[Thử thách"),
  ).length;
  const progressPct = Math.round((answeredCount / Math.max(1, totalQ)) * 100);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header Banner */}
      <Card className="scholar-scroll-bg border-[1.5px] border-[#b99b63]">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary">{test.level}</Badge>
              <Badge variant="secondary" className="gap-1">
                <Shuffle className="h-3 w-3" />
                {totalQ} câu Từ vựng & Ngữ pháp trộn lẫn
              </Badge>
              {challengeCount > 0 && (
                <Badge className="gap-1 border-[#e2b3aa] bg-[#fae8e3] text-[#b33022]">
                  <Brain className="h-3 w-3" />
                  {challengeCount} câu Thử thách tư duy
                </Badge>
              )}
            </div>
            <CardTitle className="text-xl text-[#1a0f08]">{test.title}</CardTitle>
            {test.description && (
              <p className="text-xs text-[#6b4f39]">{test.description}</p>
            )}
          </div>
          {secondsLeft !== null && !result && (
            <div className="bamboo-slat flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-base font-extrabold text-[#1a0f08]">
              <Clock className="h-4 w-4 text-[#b33022]" />
              {formatTime(secondsLeft)}
            </div>
          )}
        </CardHeader>
      </Card>

      {result ? (
        <div className="space-y-6">
          <Card className="border-2 border-[#a88548] bg-[#fdf9ee]">
            <CardContent className="flex flex-col items-center space-y-3 p-6 text-center">
              <HaruSticker
                id={result.score >= 80 ? "daruma" : "shiba"}
                size="lg"
              />
              <div className="text-xs font-extrabold tracking-wider text-[#6b4f39] uppercase">
                Kết quả bài làm
              </div>
              <div className="text-5xl font-extrabold text-[#2a543d]">
                {result.score} / 100
              </div>
              <p className="text-sm text-[#6b4f39]">
                Đúng{" "}
                <span className="font-extrabold text-[#2a543d]">
                  {result.correctCount}
                </span>{" "}
                / {result.totalQuestions} câu hỏi
              </p>
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#a8c0a8] bg-[#e6efe5] px-4 py-1.5 text-xs font-extrabold text-[#2a543d]">
                <span>Phần thưởng: +80 XP</span>
                {result.score >= 80 && <span>· +40 🌸 Sakura (Đạt ≥80%)</span>}
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link href="/dashboard">
                  <Button variant="outline">Về Dashboard</Button>
                </Link>
                <Link href={`/jlpt/${test.level}`}>
                  <Button>Làm đề khác</Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-[#1a0f08]">
              Chi tiết từng câu & Giải thích
            </h2>
            <div className="flex gap-1.5">
              {[
                { id: "all", label: `Tất cả (${result.totalQuestions})` },
                {
                  id: "wrong",
                  label: `Câu sai (${result.totalQuestions - result.correctCount})`,
                },
                { id: "correct", label: `Câu đúng (${result.correctCount})` },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReviewFilter(f.id as typeof reviewFilter)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                    reviewFilter === f.id
                      ? "bamboo-slat-active text-[#1a0f08]"
                      : "border border-[#cbb78c] bg-[#fdf9ee] text-[#6b4f39]",
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3.5">
            {test.questions.map((q, idx) => {
              const item = result.results.find((r) => r.questionId === q.id);
              if (reviewFilter === "wrong" && item?.isCorrect) return null;
              if (reviewFilter === "correct" && !item?.isCorrect) return null;
              const parsed = parsePromptCategory(q.prompt);
              return (
                <Card key={q.id}>
                  <CardContent className="space-y-2.5 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-bold text-[#7a827b]">
                            CÂU {String(idx + 1).padStart(2, "0")}
                          </span>
                          <Badge
                            variant={
                              parsed.category === "Từ vựng"
                                ? "warning"
                                : "primary"
                            }
                            className={
                              parsed.category === "Thử thách"
                                ? "gap-1 border-[#d6c2f5] bg-[#efe7fb] text-[#54348d]"
                                : undefined
                            }
                          >
                            {parsed.category === "Thử thách" && (
                              <Brain className="h-3 w-3" />
                            )}
                            {parsed.tagText || parsed.category}
                          </Badge>
                        </div>
                        <div className="whitespace-pre-line text-sm font-semibold leading-relaxed text-[#1c241e]">
                          {parsed.cleanPrompt}
                        </div>
                      </div>
                      {item?.isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2b5d44]" />
                      ) : (
                        <XCircle className="h-5 w-5 shrink-0 text-red-600" />
                      )}
                    </div>
                    <div className="text-xs">
                      Bạn chọn:{" "}
                      <span
                        className={
                          item?.isCorrect
                            ? "font-bold text-[#2b5d44]"
                            : "font-bold text-red-600"
                        }
                      >
                        {item?.selected || "(Chưa chọn)"}
                      </span>{" "}
                      · Đáp án đúng:{" "}
                      <span className="font-bold text-[#2b5d44]">
                        {item?.correctAnswer}
                      </span>
                    </div>
                    {item?.explanation && (
                      <div className="rounded-xl bg-[#fbfaf7] p-3 text-xs text-[#454d46]">
                        <span className="font-bold">Giải thích: </span>
                        {item.explanation}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left Questions Column */}
          <div className="space-y-4 lg:col-span-8">
            {!session?.accessToken && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
                Bạn cần{" "}
                <Link href="/login" className="font-bold underline">
                  đăng nhập
                </Link>{" "}
                để nộp bài, xem giải thích chi tiết và lưu điểm vào hồ sơ học tập.
              </div>
            )}

            {test.questions.map((q, idx) => {
              const parsed = parsePromptCategory(q.prompt);
              return (
                <Card
                  key={q.id}
                  id={`quiz-q-${idx}`}
                  className={
                    parsed.category === "Thử thách"
                      ? "border-[#d9c9f0] bg-[#fcfaff]"
                      : undefined
                  }
                >
                  <CardContent className="space-y-3 p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#f3f1ea] px-2 py-0.5 text-[10px] font-bold text-[#586059]">
                        CÂU {String(idx + 1).padStart(2, "0")} / {totalQ}
                      </span>
                      <Badge
                        variant={
                          parsed.category === "Từ vựng" ? "warning" : "primary"
                        }
                        className={
                          parsed.category === "Thử thách"
                            ? "gap-1 border-[#d6c2f5] bg-[#efe7fb] text-[#54348d]"
                            : undefined
                        }
                      >
                        {parsed.category === "Thử thách" && (
                          <Brain className="h-3 w-3" />
                        )}
                        {parsed.tagText || parsed.category}
                      </Badge>
                    </div>
                    <div className="whitespace-pre-line text-sm font-semibold leading-relaxed text-[#1c241e]">
                      {parsed.cleanPrompt}
                    </div>
                    {q.promptFurigana && (
                      <div className="rounded-lg bg-[#f6f4ec] px-2.5 py-1 text-xs text-[#626b63]">
                        {q.promptFurigana}
                      </div>
                    )}
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {(Array.isArray(q.options) ? q.options : []).map(
                        (opt, oIdx) => {
                          const checked = answers[q.id] === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: opt,
                                }))
                              }
                              className={cn(
                                "flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition cursor-pointer",
                                checked
                                  ? "border-[#2b5d44] bg-[#e9f0e7] font-semibold text-[#2b5d44]"
                                  : "border-[#e6e4db] bg-[#fbfaf7] hover:bg-white",
                              )}
                            >
                              <span
                                className={cn(
                                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold",
                                  checked
                                    ? "bg-[#2b5d44] text-white"
                                    : "bg-white text-[#7a827b]",
                                )}
                              >
                                {OPTION_LETTERS[oIdx] ?? oIdx + 1}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        },
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {/* Sticky Mobile Quick Answer Bar (kept clear of bottom nav + Haru AI launcher) */}
            <div className="sticky bottom-[calc(4.65rem+env(safe-area-inset-bottom))] z-20 mr-15 lg:hidden">
              {showMobileSheet && (
                <div className="mb-2 max-h-56 overflow-y-auto rounded-2xl border border-[#d6e2d3] bg-white/98 p-3 shadow-xl backdrop-blur-md">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-bold text-[#1c241e]">
                    <span>Chọn nhanh câu hỏi ({answeredCount}/{totalQ})</span>
                    <button
                      type="button"
                      onClick={() => setShowMobileSheet(false)}
                      className="rounded-lg bg-[#f3f1ea] px-2 py-0.5 text-[11px] font-semibold text-[#586059]"
                    >
                      Đóng
                    </button>
                  </div>
                  <div className="grid grid-cols-6 gap-1.5">
                    {test.questions.map((q, idx) => {
                      const done = Boolean(answers[q.id]);
                      return (
                        <button
                          key={`mob-${q.id}`}
                          type="button"
                          onClick={() => {
                            jumpToQuestion(idx);
                            setShowMobileSheet(false);
                          }}
                          className={cn(
                            "h-9 rounded-lg text-xs font-bold transition cursor-pointer",
                            done
                              ? "bg-[#2b5d44] text-white"
                              : "border border-[#e6e4db] bg-[#fbfaf7] text-[#666e67]",
                          )}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#cfe0cb] bg-white/95 px-2.5 py-2 shadow-[0_12px_28px_-10px_rgba(24,58,41,0.3)] backdrop-blur-md">
                <div className="flex min-w-0 items-center gap-1.5 text-xs font-extrabold text-[#1c241e]">
                  {secondsLeft !== null && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#eef5ec] px-2 py-1 font-mono text-[11px] font-bold text-[#2b5d44]">
                      <Clock className="h-3 w-3 shrink-0" />
                      {formatTime(secondsLeft)}
                    </span>
                  )}
                  <span className="truncate text-[11px] text-[#526053]">
                    {answeredCount}/{totalQ}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowMobileSheet((p) => !p)}
                    className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#dcd6c8] bg-[#fbfaf7] px-2.5 text-xs font-bold text-[#1c241e]"
                  >
                    {showMobileSheet ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ListChecks className="h-3.5 w-3.5 text-[#2b5d44]" />
                    )}
                    Câu
                  </button>
                  <Button
                    size="sm"
                    disabled={!session?.accessToken || submitMutation.isPending}
                    onClick={() => submitMutation.mutate()}
                    className="h-9 rounded-xl px-3 text-xs font-bold"
                  >
                    {submitMutation.isPending ? "Đang nộp..." : "Nộp bài"}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sticky Question Navigator */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
            <Card>
              <CardContent className="space-y-4 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1c241e] uppercase">
                    Phiếu trả lời ({answeredCount}/{totalQ})
                  </span>
                  <span className="text-xs font-bold text-[#2b5d44]">
                    {progressPct}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#efede6]">
                  <div
                    className="h-full rounded-full bg-[#2b5d44] transition-all"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {test.questions.map((q, idx) => {
                    const done = Boolean(answers[q.id]);
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => jumpToQuestion(idx)}
                        className={cn(
                          "h-8 rounded-lg text-xs font-bold transition cursor-pointer",
                          done
                            ? "bg-[#2b5d44] text-white"
                            : "border border-[#e6e4db] bg-[#fbfaf7] text-[#666e67] hover:border-[#8fb59c]",
                        )}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <Button
                  size="lg"
                  className="w-full"
                  disabled={!session?.accessToken || submitMutation.isPending}
                  onClick={() => submitMutation.mutate()}
                >
                  {submitMutation.isPending
                    ? "Đang chấm bài..."
                    : `Nộp bài (${answeredCount}/${totalQ} câu)`}
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      )}
    </div>
  );
}
