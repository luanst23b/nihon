"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useMemo, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  BookMarked,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Highlighter,
  Languages,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { apiGet, apiPost } from "@/lib/api-client";
import { ColdStartNotice } from "@/components/japanese/ColdStartNotice";
import { RubyText, stripRubyTags } from "@/components/japanese/RubyText";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type {
  ApiEnvelope,
  ReadingPassageDetail,
  ReadingQuestionGraded,
  ReadingSubmitResult,
} from "@/types";
import { cn } from "@/lib/utils";

type FontSizePreset = "sm" | "md" | "lg";

const FONT_SIZE_CLASSES: Record<FontSizePreset, string> = {
  sm: "text-[15px] leading-[2.05]",
  md: "text-[17px] leading-[2.2]",
  lg: "text-[20px] leading-[2.3]",
};

export function ReadingPassageClient({
  slug,
  initialEnvelope,
}: {
  slug: string;
  initialEnvelope: ApiEnvelope<ReadingPassageDetail> | null;
}) {
  const { data: session } = useSession();

  const initialLevel = initialEnvelope?.data?.level;
  const [showFurigana, setShowFurigana] = useState(
    initialLevel ? initialLevel === "N5" || initialLevel === "N4" : true,
  );
  const [fontSize, setFontSize] = useState<FontSizePreset>("md");
  const [showParagraphVi, setShowParagraphVi] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, number>
  >({});
  const [submitResult, setSubmitResult] = useState<ReadingSubmitResult | null>(
    null,
  );
  const [activeEvidenceQuote, setActiveEvidenceQuote] = useState<string | null>(
    null,
  );
  const [activeEvidenceQuestionId, setActiveEvidenceQuestionId] = useState<
    string | null
  >(null);

  const paragraphRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { data: passageRes, isLoading, error } = useQuery({
    queryKey: ["reading-passage", slug, session?.accessToken],
    queryFn: () =>
      apiGet<ReadingPassageDetail>(
        `/reading/passages/${encodeURIComponent(slug)}`,
        session?.accessToken,
      ),
    initialData: !session?.accessToken
      ? (initialEnvelope ?? undefined)
      : undefined,
    placeholderData: (prev) => prev ?? (initialEnvelope ?? undefined),
    enabled: Boolean(slug),
  });

  const passage = passageRes?.data ?? initialEnvelope?.data;
  const showLoading = isLoading && !passage;

  const submitMutation = useMutation({
    mutationFn: () =>
      apiPost<ReadingSubmitResult>(
        `/reading/passages/${encodeURIComponent(slug)}/submit`,
        { answers: selectedAnswers },
        session?.accessToken,
      ),
    onSuccess: (res) => {
      if (res.data) {
        setSubmitResult(res.data);
      }
    },
  });

  const resultMap = useMemo(() => {
    const map = new Map<string, ReadingQuestionGraded>();
    if (submitResult) {
      for (const r of submitResult.results) {
        map.set(r.questionId, r);
      }
    }
    return map;
  }, [submitResult]);

  const handleHighlightEvidence = (questionId: string, quote: string) => {
    setActiveEvidenceQuote(quote);
    setActiveEvidenceQuestionId(questionId);

    if (!passage) return;
    const paraIndex = passage.paragraphsRuby.findIndex((pRuby) =>
      stripRubyTags(pRuby).includes(quote),
    );
    if (paraIndex >= 0 && paragraphRefs.current[paraIndex]) {
      paragraphRefs.current[paraIndex]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmitResult(null);
    setActiveEvidenceQuote(null);
    setActiveEvidenceQuestionId(null);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const totalQuestions = passage?.questions.length ?? 0;

  if (showLoading) {
    return (
      <div className="mx-auto max-w-7xl space-y-4 px-3 py-6 sm:px-6 lg:px-8">
        <div className="rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] p-4 shadow-xs">
          <h1 className="text-lg font-extrabold text-[#1a0f08] sm:text-xl">
            Bài đọc hiểu Trường văn tiếng Nhật JLPT
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#5e4124] sm:text-sm">
            Luyện đọc hiểu tiếng Nhật theo lộ trình N5 → N1 với tính năng bật/tắt Furigana, đối chiếu dịch nghĩa từng đoạn văn, sổ tay từ vựng – ngữ pháp và tô sáng dẫn chứng đáp án trực quan.
          </p>
          <ColdStartNotice active />
        </div>
        <div className="grid min-h-[560px] gap-4 lg:grid-cols-12">
          <div className="h-[520px] animate-pulse rounded-2xl bg-[#f5ecd7] lg:col-span-7" />
          <div className="h-[520px] animate-pulse rounded-2xl bg-[#f5ecd7] lg:col-span-5" />
        </div>
      </div>
    );
  }

  if (error || !passage) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <Card className="border-[#b33022]/40 bg-[#fdf9ee]">
          <CardContent className="space-y-4 p-8">
            <h1 className="text-lg font-extrabold text-[#9b2519]">
              Không tải được bài đọc hiểu này
            </h1>
            <Link
              href="/reading"
              className="inline-flex items-center gap-2 rounded-xl border border-[#8c6534] bg-[#f7f2e5] px-4 py-2 text-sm font-bold text-[#2b1d14] hover:bg-[#efe3c6]"
            >
              <ArrowLeft className="h-4 w-4" /> Quay lại kho Đọc hiểu
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-4 px-3 py-5 sm:px-6 lg:px-8">
      {/* Top Breadcrumb + Title Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] p-4 shadow-xs">
        <div className="min-w-0 space-y-1.5">
          <Link
            href="/reading"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#8c6534] hover:text-[#b33022]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kho Đọc hiểu Trường văn
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-[#2b1d14] text-[#fff9eb]">
              {passage.level} · Bài {String(passage.orderIndex).padStart(2, "0")}
            </Badge>
            <Badge className="border-[#b33022]/30 bg-[#fbeae7] text-[#9b2519]">
              {passage.lengthType === "LONG" ? "Trường văn" : "Trung văn"}
            </Badge>
            <span className="text-xs font-bold text-[#6b4f39]">
              Chủ đề: {passage.topic}
            </span>
            <span className="text-xs font-bold text-[#6b4f39]">
              · ~{passage.charCount} chữ · ~{passage.estimatedMinutes} phút
            </span>
          </div>

          <h1 className="text-lg font-extrabold text-[#1a0f08] sm:text-xl">
            {passage.titleVi}
          </h1>
          <p className="text-sm font-bold text-[#5e4124]">
            <RubyText content={passage.title} showFurigana={showFurigana} />
          </p>
        </div>

        {/* Reading Tools */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFurigana((v) => !v)}
            aria-pressed={showFurigana}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
              showFurigana
                ? "border-[#1c3d2a] bg-[#2a543d] text-[#fff9eb]"
                : "border-[#ccb07b] bg-[#f7f2e5] text-[#2b1d14] hover:bg-[#efe3c6]",
            )}
          >
            {showFurigana ? (
              <Eye className="h-3.5 w-3.5" />
            ) : (
              <EyeOff className="h-3.5 w-3.5" />
            )}
            <span>{showFurigana ? "Đang bật Furigana" : "Bật Furigana"}</span>
          </button>

          <div
            className="inline-flex items-center rounded-xl border border-[#ccb07b] bg-[#f7f2e5] p-0.5 text-xs font-bold"
            role="group"
            aria-label="Cỡ chữ bài đọc"
          >
            {(
              [
                { key: "sm", label: "Nhỏ" },
                { key: "md", label: "Vừa" },
                { key: "lg", label: "Lớn" },
              ] as const
            ).map((preset) => (
              <button
                key={preset.key}
                type="button"
                onClick={() => setFontSize(preset.key)}
                className={cn(
                  "min-h-8 rounded-lg px-2.5 py-1 transition cursor-pointer",
                  fontSize === preset.key
                    ? "bg-[#b33022] text-[#fff9eb]"
                    : "text-[#4e3622] hover:bg-[#efe3c6]",
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowParagraphVi((v) => !v)}
            aria-pressed={showParagraphVi}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
              showParagraphVi
                ? "border-[#7b1f15] bg-[#fbeae7] text-[#9b2519]"
                : "border-[#ccb07b] bg-[#f7f2e5] text-[#2b1d14] hover:bg-[#efe3c6]",
            )}
          >
            <Languages className="h-3.5 w-3.5" />
            <span>
              {showParagraphVi ? "Ẩn dịch đối chiếu" : "Dịch từng đoạn"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setNotesOpen(true)}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#8c6534] bg-[#fdf3d7] px-3 py-1.5 text-xs font-extrabold text-[#5e4124] hover:bg-[#f2e2b8] cursor-pointer"
          >
            <BookMarked className="h-3.5 w-3.5 text-[#b33022]" />
            <span>
              Sổ tay ({passage.vocabNotes.length + passage.grammarNotes.length})
            </span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Split on Desktop */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Independent Scroll Japanese Passage */}
        <div className="min-w-0 lg:col-span-7">
          <Card className="border-[1.5px] border-[#b99b63] bg-[#fffdf6] shadow-xs">
            <CardContent className="p-4 sm:p-6 lg:max-h-[calc(100vh-14rem)] lg:overflow-y-auto">
              <div className="mb-4 flex items-center justify-between border-b border-[#e8d9b8] pb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6b4f39]">
                  <FileText className="h-4 w-4 text-[#b33022]" /> Nội dung bài
                  đọc ({passage.paragraphsRuby.length} đoạn)
                </span>
                {activeEvidenceQuote && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveEvidenceQuote(null);
                      setActiveEvidenceQuestionId(null);
                    }}
                    className="text-xs font-bold text-[#b33022] hover:underline cursor-pointer"
                  >
                    Bỏ tô sáng dẫn chứng
                  </button>
                )}
              </div>

              <div className="space-y-5">
                {passage.paragraphsRuby.map((paraRuby, idx) => {
                  const viText =
                    submitResult?.paragraphsVi?.[idx] ??
                    passage.paragraphsVi?.[idx] ??
                    "";
                  const plainPara = stripRubyTags(paraRuby);

                  return (
                    <div
                      key={idx}
                      ref={(el) => {
                        paragraphRefs.current[idx] = el;
                      }}
                      className="rounded-xl border border-[#efe4c8] bg-[#fdf9ee]/70 p-3.5 sm:p-4"
                    >
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="rounded bg-[#efe3c6] px-2 py-0.5 text-[11px] font-black text-[#5e4124]">
                          Đoạn [{idx + 1}]
                        </span>
                        <SpeakButton text={plainPara} size="sm" />
                      </div>

                      <p
                        className={cn(
                          "font-medium text-[#1a0f08] break-words",
                          FONT_SIZE_CLASSES[fontSize],
                        )}
                      >
                        <RubyText
                          content={paraRuby}
                          showFurigana={showFurigana}
                          highlightQuote={activeEvidenceQuote}
                        />
                      </p>

                      {showParagraphVi && viText && (
                        <div className="mt-3 rounded-lg border border-[#d6c298] bg-[#f7f2e5] p-3 text-xs leading-relaxed font-medium text-[#4e3622] sm:text-sm">
                          <span className="mr-1.5 font-extrabold text-[#2a543d]">
                            [Dịch đoạn {idx + 1}]:
                          </span>
                          {viText}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Comprehension Questions & Explanations */}
        <div className="min-w-0 lg:col-span-5">
          <Card className="border-[1.5px] border-[#b99b63] bg-[#fdf9ee] shadow-xs">
            <CardContent className="space-y-4 p-4 sm:p-5 lg:max-h-[calc(100vh-14rem)] lg:overflow-y-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e8d9b8] pb-3">
                <div>
                  <h2 className="text-sm font-extrabold text-[#1a0f08] sm:text-base">
                    Câu hỏi đọc hiểu ({answeredCount}/{totalQuestions})
                  </h2>
                  <p className="text-xs text-[#6b4f39]">
                    Chọn đáp án rồi bấm Nộp bài để xem dẫn chứng trong đoạn văn.
                  </p>
                </div>
                {submitResult && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleResetQuiz}
                    className="border-[#b99b63] bg-[#fffdf6] text-xs font-bold text-[#2b1d14] hover:bg-[#efe3c6]"
                  >
                    <RotateCcw className="mr-1 h-3.5 w-3.5" /> Làm lại
                  </Button>
                )}
              </div>

              {/* Post-Submit Summary Banner */}
              {submitResult && (
                <div
                  className={cn(
                    "rounded-xl border p-3.5",
                    submitResult.passed
                      ? "border-[#2a543d]/40 bg-[#e6f0e9] text-[#1c3d2a]"
                      : "border-[#b33022]/35 bg-[#fbeae7] text-[#8f2116]",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold">
                      Kết quả: Đúng {submitResult.correctCount}/
                      {submitResult.totalQuestions} câu ({submitResult.score}%)
                    </span>
                    <Sparkles className="h-4 w-4 shrink-0" />
                  </div>
                  <p className="mt-1 text-xs font-medium">
                    Bấm &ldquo;Xem dẫn chứng&rdquo; ở từng câu bên dưới để hệ
                    thống cuộn và tô sáng câu trích nguyên văn trong bài đọc.
                  </p>
                </div>
              )}

              {/* Questions List */}
              <div className="space-y-4">
                {passage.questions.map((q) => {
                  const graded = resultMap.get(q.id);
                  const chosen = selectedAnswers[q.id];
                  const isEvidenceActive = activeEvidenceQuestionId === q.id;

                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-[#dcc599] bg-[#fffdf6] p-3.5 shadow-2xs"
                    >
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <span className="rounded bg-[#2b1d14] px-2 py-0.5 text-[11px] font-black text-[#fff9eb]">
                          Câu {q.orderIndex}
                        </span>
                        {graded && (
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 text-xs font-extrabold",
                              graded.isCorrect
                                ? "text-[#2a543d]"
                                : "text-[#b33022]",
                            )}
                          >
                            {graded.isCorrect ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" /> Chính
                                xác
                              </>
                            ) : (
                              <>
                                <XCircle className="h-3.5 w-3.5" /> Chưa đúng
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-bold text-[#1a0f08]">
                        <RubyText
                          content={q.questionJa}
                          showFurigana={showFurigana}
                        />
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#6b4f39]">
                        {q.questionVi}
                      </p>

                      <div className="mt-3 space-y-1.5">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          const isRight = graded?.correctIndex === optIdx;
                          const isWrongSelected =
                            graded &&
                            isSelected &&
                            optIdx !== graded.correctIndex;

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={Boolean(submitResult)}
                              onClick={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: optIdx,
                                }))
                              }
                              className={cn(
                                "flex w-full items-start gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition sm:text-sm cursor-pointer disabled:cursor-default",
                                isRight
                                  ? "border-[#2a543d] bg-[#e6f0e9] font-bold text-[#1c3d2a]"
                                  : isWrongSelected
                                    ? "border-[#b33022] bg-[#fbeae7] text-[#9b2519]"
                                    : isSelected
                                      ? "border-[#8c6534] bg-[#fdf3d7] font-bold text-[#1a0f08]"
                                      : "border-[#e5d5b3] bg-[#fdf9ee] text-[#2b1d14] hover:border-[#b99b63] hover:bg-[#f7f2e5]",
                              )}
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[11px] font-black">
                                {optIdx + 1}
                              </span>
                              <span className="min-w-0 flex-1 break-words">
                                {opt}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {graded && (
                        <div className="mt-3 space-y-2 rounded-lg border border-[#e3d2ab] bg-[#f7f2e5] p-3 text-xs">
                          <p className="leading-relaxed font-medium text-[#2b1d14]">
                            <span className="font-extrabold text-[#2a543d]">
                              Giải thích:
                            </span>{" "}
                            {graded.explanationVi}
                          </p>
                          {graded.evidenceQuote && (
                            <button
                              type="button"
                              onClick={() =>
                                handleHighlightEvidence(
                                  q.id,
                                  graded.evidenceQuote,
                                )
                              }
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-extrabold transition cursor-pointer",
                                isEvidenceActive
                                  ? "border-[#b33022] bg-[#b33022] text-[#fff9eb]"
                                  : "border-[#b99b63] bg-[#fffdf6] text-[#9b2519] hover:bg-[#fde68a]/40",
                              )}
                            >
                              <Highlighter className="h-3.5 w-3.5" />
                              <span>Xem dẫn chứng trong bài</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!submitResult && (
                <Button
                  type="button"
                  disabled={submitMutation.isPending}
                  onClick={() => submitMutation.mutate()}
                  className="w-full rounded-xl bg-[#b33022] py-5 text-sm font-extrabold text-[#fff9eb] hover:bg-[#932418] cursor-pointer"
                >
                  {submitMutation.isPending
                    ? "Đang chấm điểm..."
                    : "Nộp bài & Chấm điểm"}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Vocabulary & Grammar Notes Slide-over Drawer */}
      {notesOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Sổ tay Từ vựng và Ngữ pháp trong bài"
        >
          <div
            className="fixed inset-0 bg-[#1a0f08]/45 backdrop-blur-xs"
            onClick={() => setNotesOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l-2 border-[#8c6534] bg-[#fdf9ee] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#dfc89a] bg-[#f7f2e5] px-4 py-3.5">
              <div>
                <h2 className="text-sm font-extrabold text-[#1a0f08]">
                  Sổ tay Từ vựng &amp; Ngữ pháp
                </h2>
                <p className="text-xs text-[#6b4f39]">
                  {passage.vocabNotes.length} từ vựng ·{" "}
                  {passage.grammarNotes.length} mẫu ngữ pháp trong bài
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNotesOpen(false)}
                aria-label="Đóng sổ tay"
                className="rounded-lg border border-[#b99b63] bg-[#fffdf6] p-1.5 text-[#2b1d14] hover:bg-[#efe3c6] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-4">
              <div className="space-y-2">
                <h3 className="text-xs font-black tracking-wide text-[#b33022] uppercase">
                  Từ vựng trọng tâm ({passage.vocabNotes.length})
                </h3>
                <div className="space-y-2">
                  {passage.vocabNotes.map((v, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-2 rounded-xl border border-[#e3d2ab] bg-[#fffdf6] p-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="text-sm font-extrabold text-[#1a0f08]">
                            {v.word}
                          </span>
                          <span className="text-xs font-semibold text-[#6b4f39]">
                            [{v.reading}]
                          </span>
                          {v.jlpt && (
                            <span className="rounded bg-[#efe3c6] px-1.5 py-0.5 text-[10px] font-bold text-[#5e4124]">
                              {v.jlpt}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-[#4e3622]">
                          {v.meaning}
                        </p>
                      </div>
                      <SpeakButton text={v.word} size="sm" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-[#e3d2ab] pt-4">
                <h3 className="text-xs font-black tracking-wide text-[#2a543d] uppercase">
                  Ngữ pháp xuất hiện ({passage.grammarNotes.length})
                </h3>
                <div className="space-y-2.5">
                  {passage.grammarNotes.map((g, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#cce0d1] bg-[#f4faf6] p-3"
                    >
                      <div className="text-sm font-extrabold text-[#1c3d2a]">
                        {g.pattern}
                      </div>
                      <p className="mt-0.5 text-xs font-bold text-[#2b1d14]">
                        {g.meaning}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4e3622]">
                        {g.nuance}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
