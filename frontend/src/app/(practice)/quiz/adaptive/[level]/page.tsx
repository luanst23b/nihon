"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState } from "react";
import {
  ArrowLeft,
  Brain,
  CheckCircle2,
  Gauge,
  Loader2,
  RotateCcw,
  Sparkles,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { apiPost } from "@/lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type {
  AdaptiveAnswerFeedback,
  AdaptiveQuestionItem,
  AdaptiveTestAnswerResponse,
  AdaptiveTestStartResponse,
  JlptLevel,
} from "@/types";

const TIER_LABELS: Record<1 | 2 | 3, { label: string; badge: string }> = {
  1: { label: "Cơ bản (Tier 1)", badge: "border border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]" },
  2: { label: "Trung cấp (Tier 2)", badge: "border border-[#d1b479] bg-[#f6ebd0] text-[#7e541c]" },
  3: { label: "Thử thách JLPT (Tier 3)", badge: "border border-[#e2b3aa] bg-[#fae8e3] text-[#b33022]" },
};

export default function AdaptiveJlptExamPage() {
  const params = useParams<{ level: string }>();
  const rawLevel = String(params?.level || "N5").toUpperCase();
  const level: JlptLevel = (["N5", "N4", "N3", "N2", "N1"].includes(rawLevel)
    ? rawLevel
    : "N5") as JlptLevel;

  const { data: session } = useSession();
  const [questionCount, setQuestionCount] = useState(10);
  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [totalQuestions, setTotalQuestions] = useState(10);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [theta, setTheta] = useState(50);
  const [currentQ, setCurrentQ] = useState<AdaptiveQuestionItem | null>(null);
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [lastFeedback, setLastFeedback] =
    useState<AdaptiveAnswerFeedback | null>(null);
  const [finalResult, setFinalResult] =
    useState<AdaptiveTestAnswerResponse | null>(null);

  const handleStart = async () => {
    setStarting(true);
    setErrorMsg(null);
    setFinalResult(null);
    setLastFeedback(null);
    setPickedOption(null);

    try {
      const res = await apiPost<AdaptiveTestStartResponse>(
        "/tests/adaptive/start",
        { level, questionCount },
        session?.accessToken,
      );
      setSessionId(res.data.sessionId);
      setTotalQuestions(res.data.totalQuestions);
      setAnsweredCount(0);
      setTheta(res.data.estimatedTheta);
      setCurrentQ(res.data.question);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Không thể khởi tạo bài thi thích ứng.",
      );
    } finally {
      setStarting(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!sessionId || !currentQ || !pickedOption || submitting) return;
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await apiPost<AdaptiveTestAnswerResponse>(
        "/tests/adaptive/answer",
        {
          sessionId,
          questionId: currentQ.id,
          answer: pickedOption,
        },
        session?.accessToken,
      );
      const data = res.data;
      setTheta(data.estimatedTheta);
      setAnsweredCount(data.answeredCount);
      setPickedOption(null);

      if (data.finished) {
        setFinalResult(data);
        setCurrentQ(null);
        setLastFeedback(null);
      } else {
        setLastFeedback(data.lastResult ?? null);
        setCurrentQ(data.nextQuestion);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Lỗi khi chấm câu trả lời.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/jlpt/${level}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#26563e] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại đề thi JLPT {level}
        </Link>
        <Badge variant="primary">Adaptive Examination Engine · JLPT {level}</Badge>
      </div>

      {/* Intro / Setup Screen */}
      {!currentQ && !finalResult && (
        <Card className="scholar-scroll-bg border-[1.5px] border-[#b99b63]">
          <CardHeader className="space-y-2 border-b border-[#dfd2b5] pb-5">
            <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#a8c0a8] bg-[#e6efe5] px-3 py-1 text-[11px] font-extrabold text-[#2a543d]">
              <Sparkles className="h-3.5 w-3.5 text-[#b33022]" />
              Kiểm tra năng lực thích ứng thông minh (IRT CAT)
            </div>
            <CardTitle className="text-2xl font-extrabold text-[#1a0f08]">
              Đánh giá mức sẵn sàng thi JLPT {level}
            </CardTitle>
            <p className="text-sm leading-relaxed text-[#6b4f39]">
              Hệ thống sẽ bắt đầu từ mức trung bình (Tier 2), tự động nâng lên mức thử thách JLPT (Tier 3) nếu bạn làm đúng liên tiếp, hoặc hạ nhịp (Tier 1) để dò đúng lỗ hổng kiến thức và ước tính xác suất đỗ thực tế.
            </p>
          </CardHeader>

          <CardContent className="space-y-5 pt-5">
            <div className="space-y-2">
              <div className="text-xs font-extrabold text-[#6b4f39] uppercase">
                Số câu kiểm tra thích ứng
              </div>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 15].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={cn(
                      "rounded-xl px-4 py-2 text-xs font-extrabold transition cursor-pointer",
                      questionCount === cnt
                        ? "bamboo-slat-active text-[#1a0f08]"
                        : "border border-[#cbb78c] bg-[#fdf9ee] text-[#6b4f39] hover:bg-[#efe3c6]",
                    )}
                  >
                    {cnt} câu ({cnt === 5 ? "Nhanh 3 phút" : cnt === 10 ? "Chuẩn 6 phút" : "Chuyên sâu 10 phút"})
                  </button>
                ))}
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-rose-600">{errorMsg}</p>
            )}

            <Button
              type="button"
              size="lg"
              onClick={() => void handleStart()}
              disabled={starting}
            >
              {starting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Đang khởi tạo ngân hàng câu hỏi {level}...
                </>
              ) : (
                <>
                  <Gauge className="h-4 w-4" />
                  Bắt đầu thi thích ứng JLPT {level}
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Active Question Stage */}
      {currentQ && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e4dfd1] bg-white px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1a231c]">
              <span>
                Câu {answeredCount + 1} / {totalQuestions}
              </span>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                  TIER_LABELS[currentQ.tier].badge,
                )}
              >
                {TIER_LABELS[currentQ.tier].label}
              </span>
              <Badge variant="secondary">{currentQ.categoryLabel}</Badge>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#26563e]">
              <TrendingUp className="h-4 w-4" />
              Chỉ số Theta: {theta}/100
            </div>
          </div>

          {lastFeedback && (
            <div
              className={cn(
                "flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs",
                lastFeedback.isCorrect
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-amber-200 bg-amber-50 text-amber-900",
              )}
            >
              {lastFeedback.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              )}
              <div>
                <div className="font-bold">
                  Câu vừa rồi ({lastFeedback.categoryLabel}):{" "}
                  {lastFeedback.isCorrect
                    ? "Chính xác! Độ khó giữ vững / tăng lên."
                    : `Chưa đúng — đáp án đúng là "${lastFeedback.correctAnswer}". Độ khó điều chỉnh về mức vừa sức hơn.`}
                </div>
                {lastFeedback.explanation && (
                  <p className="mt-0.5 opacity-90">{lastFeedback.explanation}</p>
                )}
              </div>
            </div>
          )}

          <Card>
            <CardContent className="space-y-5 p-6">
              <div className="space-y-1.5">
                <div className="text-lg font-bold leading-relaxed text-[#1a231c]">
                  {currentQ.prompt}
                </div>
                {currentQ.promptFurigana && (
                  <div className="text-xs text-[#626b63]">
                    {currentQ.promptFurigana}
                  </div>
                )}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {currentQ.options.map((opt, idx) => {
                  const active = pickedOption === opt;
                  return (
                    <button
                      key={`${opt}-${idx}`}
                      type="button"
                      onClick={() => setPickedOption(opt)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-2xl border p-3.5 text-left text-sm transition cursor-pointer",
                        active
                          ? "border-2 border-[#26563e] bg-[#eef5ec] font-bold text-[#1a231c]"
                          : "border-[#e4dfd1] bg-[#fbfaf7] text-[#353d36] hover:border-[#9ebfa9] hover:bg-white",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                          active
                            ? "bg-[#26563e] text-white"
                            : "border border-[#d8d1bf] bg-white text-[#626b63]",
                        )}
                      >
                        {idx + 1}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-rose-600">{errorMsg}</p>
              )}

              <Button
                type="button"
                onClick={() => void handleSubmitAnswer()}
                disabled={!pickedOption || submitting}
                className="w-full"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Đang điều chỉnh câu tiếp theo...
                  </>
                ) : answeredCount + 1 >= totalQuestions ? (
                  "Hoàn thành & Xem dự đoán đỗ JLPT"
                ) : (
                  "Xác nhận & Chuyển câu thích ứng tiếp"
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Results & Readiness Prediction */}
      {finalResult && (
        <div className="space-y-6">
          <Card className="border-2 border-[#26563e]/30 bg-gradient-to-br from-[#f2f7f0] via-white to-[#fbf7eb]">
            <CardContent className="space-y-5 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <Badge variant="primary">
                    Báo cáo năng lực thích ứng · JLPT {level}
                  </Badge>
                  <h2 className="text-2xl font-bold text-[#1a231c]">
                    Ước tính xác suất đỗ JLPT {level}:{" "}
                    <span className="text-[#26563e]">
                      {finalResult.estimatedPassProbability}%
                    </span>
                  </h2>
                  <p className="max-w-xl text-sm text-[#4e5950]">
                    {finalResult.readinessVerdictVi}
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[#dce6da] bg-white px-5 py-3 shadow-xs">
                  <div className="text-center">
                    <div className="text-[11px] font-bold text-[#626b63] uppercase">
                      Chính xác
                    </div>
                    <div className="text-2xl font-bold text-[#1a231c]">
                      {finalResult.correctCount}/{finalResult.totalQuestions}
                    </div>
                  </div>
                  <div className="h-8 w-px bg-[#e4dfd1]" />
                  <div className="text-center">
                    <div className="text-[11px] font-bold text-[#626b63] uppercase">
                      Chỉ số IRT
                    </div>
                    <div className="text-2xl font-bold text-[#26563e]">
                      {finalResult.estimatedTheta}
                    </div>
                  </div>
                </div>
              </div>

              {finalResult.tierStats && (
                <div className="grid gap-3 sm:grid-cols-3">
                  {finalResult.tierStats.map((t) => (
                    <div
                      key={t.tier}
                      className="rounded-2xl border border-[#e4dfd1] bg-white p-3.5"
                    >
                      <div className="text-xs font-bold text-[#626b63]">
                        {t.label}
                      </div>
                      <div className="mt-1 text-xl font-bold text-[#1a231c]">
                        {t.total > 0 ? `${t.correct}/${t.total}` : "—"}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <Button type="button" onClick={() => void handleStart()}>
                  <RotateCcw className="h-4 w-4" />
                  Thi thích ứng lại ({questionCount} câu)
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(
                        new CustomEvent("haru-open-sensei-prompt", {
                          detail: `Tôi vừa thi thử thích ứng JLPT ${level} đạt ${finalResult.estimatedPassProbability}%, phần còn yếu: ${(finalResult.weakAreas || []).join(", ") || "Tổng hợp"}. Hãy lập kế hoạch ôn 7 ngày giúp tôi!`,
                        }),
                      );
                    }
                  }}
                >
                  <Brain className="h-4 w-4" />
                  Hỏi Haru Sensei lộ trình ôn tiếp
                </Button>
                <Link href={`/jlpt/${level}`}>
                  <Button variant="outline">Danh sách đề JLPT {level}</Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {finalResult.results && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Chi tiết từng câu trong phiên thi thích ứng
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {finalResult.results.map((r, idx) => (
                  <div
                    key={`${r.questionId}-${idx}`}
                    className={cn(
                      "rounded-2xl border p-3.5 text-xs",
                      r.isCorrect
                        ? "border-emerald-200 bg-emerald-50/40"
                        : "border-rose-200 bg-rose-50/40",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#1a231c]">
                        Câu {idx + 1} · {r.categoryLabel} (Tier {r.tier})
                      </span>
                      <Badge variant={r.isCorrect ? "success" : "warning"}>
                        {r.isCorrect ? "Đúng" : "Sai"}
                      </Badge>
                    </div>
                    <div className="mt-1 font-medium text-[#1a231c]">{r.prompt}</div>
                    <div className="mt-1 text-[#545d55]">
                      Bạn chọn: <strong>{r.selected}</strong> · Đáp án chuẩn:{" "}
                      <strong className="text-[#26563e]">{r.correctAnswer}</strong>
                    </div>
                    {r.explanation && (
                      <div className="mt-1 text-[#626b63]">{r.explanation}</div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

