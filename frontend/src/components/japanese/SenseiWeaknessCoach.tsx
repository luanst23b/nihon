"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  Loader2,
  MessageSquarePlus,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import { apiGet, apiPost } from "@/lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type {
  LearnerWeaknessSummary,
  RemedialDrillResponse,
} from "@/types";

export function SenseiWeaknessCoach() {
  const { data: session } = useSession();
  const [drillLoading, setDrillLoading] = useState(false);
  const [drill, setDrill] = useState<RemedialDrillResponse | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const { data: weaknessRes, isLoading } = useQuery({
    queryKey: ["ai-weaknesses", session?.accessToken],
    queryFn: () =>
      apiGet<LearnerWeaknessSummary>("/ai/weaknesses", session?.accessToken),
    enabled: Boolean(session?.accessToken),
  });

  const summary = weaknessRes?.data;

  const handleGenerateDrill = async (focusTopic?: string) => {
    if (!session?.accessToken) return;
    setDrillLoading(true);
    setAnswers({});
    setChecked(false);
    try {
      const res = await apiPost<RemedialDrillResponse>(
        "/ai/remedial-drill",
        {
          level: summary?.targetLevel,
          focusTopic,
        },
        session.accessToken,
      );
      setDrill(res.data);
    } finally {
      setDrillLoading(false);
    }
  };

  const askSensei = (prompt: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("haru-open-sensei-prompt", { detail: prompt }),
      );
    }
  };

  if (!session?.accessToken) return null;

  return (
    <Card className="border-[#cbb78c] bg-gradient-to-br from-[#fdf9ee] via-[#faf4e4] to-[#f4e9cf]">
      <CardHeader className="border-b border-[#dfd2b5] pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-base">
                  Haru AI Sensei — Phân tích lỗ hổng thực tế
                </CardTitle>
                {summary && (
                  <Badge variant="primary">{summary.targetLevel}</Badge>
                )}
              </div>
              <p className="text-xs text-[#6b4f39]">
                Tổng hợp từ thẻ SRS hay quên &amp; câu làm sai trong đề kiểm tra của bạn.
              </p>
            </div>
          </div>

          <Button
            type="button"
            size="sm"
            onClick={() => void handleGenerateDrill()}
            disabled={drillLoading || isLoading}
          >
            {drillLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Đang tạo đề vá lỗi...
              </>
            ) : (
              <>
                <Target className="h-4 w-4" />
                Tạo bài luyện vá lỗ hổng
              </>
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-4">
        {isLoading ? (
          <div className="text-xs text-[#626b63]">
            Đang quét dữ liệu FSRS &amp; bài kiểm tra của bạn...
          </div>
        ) : summary ? (
          <>
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#e3decb] bg-[#fbf7eb] p-3.5 text-xs text-[#6c521b]">
              <Sparkles className="h-4 w-4 shrink-0 text-[#b58939]" />
              <span className="flex-1 font-medium">{summary.focusAdviceVi}</span>
              <div className="flex items-center gap-2">
                <Badge variant="warning">
                  {summary.weakVocabCount} từ dễ quên
                </Badge>
                <Badge variant="secondary">
                  {summary.weakTestQuestionsCount} câu từng sai
                </Badge>
              </div>
            </div>

            {summary.topWeaknesses.length > 0 && (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {summary.topWeaknesses.slice(0, 4).map((w, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between gap-2 rounded-2xl border border-[#e6e1d3] bg-white p-3.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge
                          variant={w.kind === "vocab" ? "primary" : "warning"}
                          className="text-[10px]"
                        >
                          {w.kind === "vocab" ? "SRS Từ vựng" : "Câu từng sai"} ·{" "}
                          {w.level}
                        </Badge>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700">
                          <AlertTriangle className="h-3 w-3" />
                          {w.reason}
                        </span>
                      </div>
                      <div className="mt-1.5 text-sm font-bold text-[#1a231c]">
                        {w.title}
                      </div>
                      <div className="text-xs text-[#545d55]">{w.subtitle}</div>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[#f0ece1] pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          askSensei(
                            `Giải thích thật dễ nhớ điểm yếu ${w.level} này và cho 2 ví dụ ngắn: "${w.title}" (${w.subtitle})`,
                          )
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#26563e] hover:underline cursor-pointer"
                      >
                        <MessageSquarePlus className="h-3.5 w-3.5" />
                        Hỏi Sensei
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleGenerateDrill(w.title.split(" ")[0])}
                        className="text-[11px] font-semibold text-[#8a651d] hover:underline cursor-pointer"
                      >
                        Luyện riêng phần này →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : null}

        {drill && drill.items.length > 0 && (
          <div className="space-y-3 rounded-2xl border-2 border-[#26563e]/25 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#26563e]">
                {drill.title} ({drill.items.length} câu)
              </div>
              {checked && (
                <Badge variant="success">
                  Đúng {drill.items.filter((i) => answers[i.id] === i.correctAnswer).length}/
                  {drill.items.length}
                </Badge>
              )}
            </div>

            <div className="space-y-3">
              {drill.items.map((item, idx) => {
                const picked = answers[item.id];
                const ok = picked === item.correctAnswer;
                return (
                  <div
                    key={item.id}
                    className="space-y-2 rounded-xl border border-[#ebe6d9] bg-[#fbfaf7] p-3"
                  >
                    <div className="text-xs font-bold text-[#1a231c]">
                      Câu {idx + 1}: {item.prompt}
                    </div>
                    {item.hint && (
                      <div className="text-[11px] text-[#7a827b]">{item.hint}</div>
                    )}
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      {item.options.map((opt) => {
                        const isPicked = picked === opt;
                        const isRight = opt === item.correctAnswer;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={checked}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [item.id]: opt }))
                            }
                            className={cn(
                              "flex items-center justify-between rounded-lg border px-2.5 py-2 text-left text-xs transition cursor-pointer",
                              !checked &&
                                isPicked &&
                                "border-[#26563e] bg-[#e7efe5] font-bold text-[#1a231c]",
                              !checked &&
                                !isPicked &&
                                "border-[#e2ddd0] bg-white hover:border-[#9ebfa9]",
                              checked &&
                                isRight &&
                                "border-emerald-500 bg-emerald-50 font-bold text-emerald-900",
                              checked &&
                                isPicked &&
                                !isRight &&
                                "border-rose-400 bg-rose-50 text-rose-800",
                            )}
                          >
                            <span>{opt}</span>
                            {checked && isRight && (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            )}
                            {checked && isPicked && !isRight && (
                              <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-600" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {checked && (
                      <div
                        className={cn(
                          "rounded-lg px-2.5 py-1.5 text-[11px]",
                          ok ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900",
                        )}
                      >
                        {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!checked && (
              <Button
                type="button"
                size="sm"
                onClick={() => setChecked(true)}
                disabled={Object.keys(answers).length < drill.items.length}
              >
                Kiểm tra đáp án bài vá lỗi
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

