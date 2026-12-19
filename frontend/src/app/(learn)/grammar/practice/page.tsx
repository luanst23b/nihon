"use client";

import { useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Suspense, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { apiGet, apiPost } from "@/lib/api-client";
import { HARU_STATS } from "@/lib/curriculum-meta";
import { ScholarHeroScroll } from "@/components/japanese/BambooMotifs";
import { JapaneseInput } from "@/components/japanese/JapaneseInput";
import { ProPaywallCard } from "@/components/pro-paywall";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { GrammarExercise, JlptLevel } from "@/types";
import { cn } from "@/lib/utils";

const LEVELS: (JlptLevel | "ALL")[] = ["ALL", "N5", "N4", "N3", "N2", "N1"];

function GrammarPracticeContent() {
  const searchParams = useSearchParams();
  const initialLevel = (searchParams.get("level") as JlptLevel) || "ALL";
  const { data: session } = useSession();

  const [level, setLevel] = useState<JlptLevel | "ALL">(initialLevel);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<
    Record<
      string,
      { isCorrect: boolean; correctAnswer: string; explanation: string }
    >
  >({});

  const { data, isLoading } = useQuery({
    queryKey: ["grammar-practice", level, session?.accessToken],
    queryFn: () =>
      apiGet<{ exercises: GrammarExercise[]; lockedCount: number }>(
        level === "ALL"
          ? "/grammar/exercises/practice"
          : `/grammar/exercises/practice?level=${level}`,
        session?.accessToken,
      ),
  });

  const checkMutation = useMutation({
    mutationFn: (payload: { exerciseId: string; answer: string }) =>
      apiPost<{
        exerciseId: string;
        isCorrect: boolean;
        correctAnswer: string;
        explanation: string;
      }>("/grammar/exercises/check", payload, session?.accessToken),
    onSuccess: (res) => {
      setResults((prev) => ({
        ...prev,
        [res.data.exerciseId]: res.data,
      }));
    },
  });

  const exercises = data?.data?.exercises ?? [];
  const lockedCount = data?.data?.lockedCount ?? 0;

  const answeredCount = Object.keys(results).length;
  const correctCount = Object.values(results).filter((r) => r.isCorrect).length;

  const handleReset = () => {
    setAnswers({});
    setResults({});
  };

  return (
    <div className="space-y-6">
      <ScholarHeroScroll
        sealKanji="練"
        eyebrow="THỰC HÀNH CHIA THỂ & TRỢ TỪ"
        title="Bài tập ngữ pháp N5 → N1"
        description="Luyện tập chọn trợ từ, chia thể động từ và cấu trúc câu với đáp án giải thích ngay lập tức."
        rightPanel={
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success">
                Đúng: {correctCount}/{answeredCount}
              </Badge>
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RotateCcw className="h-3.5 w-3.5" />
                Làm lại
              </Button>
            </div>
            <div className="flex flex-wrap gap-1 rounded-xl border border-[#e2dcd0] bg-[#f4f1e8] p-1">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setLevel(lvl);
                    handleReset();
                  }}
                  className={cn(
                    "min-h-9 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer",
                    level === lvl
                      ? "bg-white text-[#171c21] shadow-2xs ring-1 ring-[#e2dcd0]"
                      : "text-[#5c636a] hover:text-[#171c21]",
                  )}
                >
                  {lvl === "ALL" ? "Tất cả" : lvl}
                </button>
              ))}
            </div>
          </div>
        }
      />

      {isLoading ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#6b645c]">
            Đang tải bộ bài tập ngữ pháp...
          </CardContent>
        </Card>
      ) : exercises.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#6b645c]">
            Không có bài tập miễn phí ở bộ lọc này.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {exercises.map((ex, idx) => {
            const res = results[ex.id];
            return (
              <Card key={ex.id}>
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">
                        {ex.grammar?.level || "N5"}
                      </Badge>
                      <span className="text-xs font-semibold text-[#c83e37]">
                        {ex.grammar?.pattern}
                      </span>
                    </div>
                    <span className="text-xs text-[#6b645c]">
                      Câu {idx + 1} / {exercises.length}
                    </span>
                  </div>
                  <CardTitle className="pt-1 text-base font-semibold">
                    {ex.prompt}
                  </CardTitle>
                  {ex.hint && (
                    <p className="text-xs text-[#6b645c]">Gợi ý: {ex.hint}</p>
                  )}
                </CardHeader>
                <CardContent className="space-y-3">
                  {ex.type === "FILL_BLANK" ? (
                    <div className="space-y-2">
                      <JapaneseInput
                        value={answers[ex.id] ?? ""}
                        onChange={(val) =>
                          setAnswers((prev) => ({ ...prev, [ex.id]: val }))
                        }
                        placeholder="Gõ đáp án bằng Romaji hoặc Kana..."
                      />
                      <Button
                        size="sm"
                        disabled={
                          !(answers[ex.id] ?? "").trim() ||
                          checkMutation.isPending
                        }
                        onClick={() =>
                          checkMutation.mutate({
                            exerciseId: ex.id,
                            answer: answers[ex.id] ?? "",
                          })
                        }
                      >
                        Kiểm tra đáp án
                      </Button>
                    </div>
                  ) : (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {(Array.isArray(ex.options) ? ex.options : []).map(
                        (opt) => {
                          const chosen = answers[ex.id] === opt;
                          const isCorrectOption =
                            res && opt === res.correctAnswer;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setAnswers((prev) => ({
                                  ...prev,
                                  [ex.id]: opt,
                                }));
                                checkMutation.mutate({
                                  exerciseId: ex.id,
                                  answer: opt,
                                });
                              }}
                              className={cn(
                                "rounded-xl border px-4 py-2.5 text-left text-sm transition cursor-pointer",
                                isCorrectOption
                                  ? "border-[#2a543d] bg-[#e6efe5] font-semibold text-[#234832]"
                                  : chosen && res && !res.isCorrect
                                    ? "border-[#b33022] bg-[#fae8e3] text-[#8f2115]"
                                    : chosen
                                      ? "border-[#b33022] bg-[#fae8e3]/60 font-semibold text-[#b33022]"
                                      : "border-[#cbb78c] bg-[#fdf9ee] hover:bg-[#f4e8cd]",
                              )}
                            >
                              {opt}
                            </button>
                          );
                        },
                      )}
                    </div>
                  )}

                  {res && (
                    <div
                      className={cn(
                        "rounded-xl p-3 text-sm",
                        res.isCorrect
                          ? "border border-[#a8c0a8] bg-[#e6efe5] text-[#234832]"
                          : "border border-[#e2b8b0] bg-[#fae8e3] text-[#8f2115]",
                      )}
                    >
                      <div className="flex items-center gap-1.5 font-semibold">
                        {res.isCorrect ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-[#2a543d]" />
                            Chính xác!
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4 text-[#b33022]" />
                            Chưa chính xác · Đáp án đúng:{" "}
                            <span className="underline">
                              {res.correctAnswer}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed">
                        {res.explanation}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {lockedCount > 0 && (
        <ProPaywallCard
          title={`Còn ${lockedCount} bài tập ngữ pháp N5 → N1 đang chờ mở khóa`}
          description={`Nâng cấp gói Pro để luyện tập trọn bộ ${HARU_STATS.exercisesFormatted}+ bài tập từ thể て, kính ngữ đến các cấu trúc văn viết N3–N1.`}
        />
      )}

      {exercises.length > 0 && lockedCount === 0 && (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#a8c0a8] bg-[#e6efe5] p-4 text-sm font-medium text-[#234832]">
          <Sparkles className="h-4 w-4" />
          Bạn đang mở khóa toàn bộ bài tập ngữ pháp N5 → N1!
        </div>
      )}
    </div>
  );
}

export default function GrammarPracticePage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-[#6b645c]">Đang tải bài tập...</div>
      }
    >
      <GrammarPracticeContent />
    </Suspense>
  );
}

