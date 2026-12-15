"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  BookMarked,
  CheckCircle2,
  Crown,
  Eye,
  EyeOff,
  FileText,
  Highlighter,
  Languages,
  ListChecks,
  Lock,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  X,
  XCircle,
} from "lucide-react";
import { apiGet, apiPost } from "@/lib/api-client";
import { speakJapanese } from "@/lib/japanese";
import {
  BambooCordPins,
  CarvedSealStamp,
} from "@/components/japanese/BambooMotifs";
import { ColdStartNotice } from "@/components/japanese/ColdStartNotice";
import { RubyText, stripRubyTags } from "@/components/japanese/RubyText";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { ProPaywallCard } from "@/components/pro-paywall";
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
  md: "text-[17px] leading-[2.25]",
  lg: "text-[20px] leading-[2.35]",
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
  const [questionView, setQuestionView] = useState<"all" | "single">("all");
  const [focusedQuestionIdx, setFocusedQuestionIdx] = useState(0);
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
  const [playingParaIdx, setPlayingParaIdx] = useState<number | null>(null);
  const playCancelledRef = useRef(false);

  const paragraphRefs = useRef<(HTMLDivElement | null)[]>([]);
  const questionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    return () => {
      playCancelledRef.current = true;
    };
  }, []);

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

  const handleJumpQuestion = (idx: number) => {
    setFocusedQuestionIdx(idx);
    if (questionView === "all") {
      questionRefs.current[idx]?.scrollIntoView({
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
    setFocusedQuestionIdx(0);
  };

  const handleTogglePlayAll = async () => {
    if (!passage) return;
    if (playingParaIdx !== null) {
      playCancelledRef.current = true;
      setPlayingParaIdx(null);
      return;
    }

    playCancelledRef.current = false;
    for (let i = 0; i < passage.paragraphsRuby.length; i++) {
      if (playCancelledRef.current) break;
      setPlayingParaIdx(i);
      const plain = stripRubyTags(passage.paragraphsRuby[i]).trim();
      if (plain) {
        await speakJapanese(plain, 0.96);
      }
    }
    if (!playCancelledRef.current) {
      setPlayingParaIdx(null);
    }
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const totalQuestions = passage?.questions.length ?? 0;

  if (showLoading) {
    return (
      <div className="w-full space-y-5">
        <div className="rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] p-5 shadow-xs">
          <h1 className="text-lg font-extrabold text-[#1a0f08] sm:text-xl">
            Bài đọc hiểu Trường văn tiếng Nhật JLPT
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#5e4124] sm:text-sm">
            Luyện đọc hiểu tiếng Nhật theo lộ trình N5 → N1 với tính năng bật/tắt Furigana, đối chiếu dịch nghĩa từng đoạn văn, sổ tay từ vựng – ngữ pháp và tô sáng dẫn chứng đáp án trực quan.
          </p>
          <ColdStartNotice active />
        </div>
        <div className="grid min-h-[560px] gap-5 lg:grid-cols-12">
          <div className="h-[540px] animate-pulse rounded-2xl bg-[#f5ecd7] lg:col-span-7" />
          <div className="h-[540px] animate-pulse rounded-2xl bg-[#f5ecd7] lg:col-span-5" />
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

  const displayedQuestions =
    questionView === "single"
      ? passage.questions.slice(focusedQuestionIdx, focusedQuestionIdx + 1)
      : passage.questions;

  const matchedParagraphIdx = activeEvidenceQuote
    ? passage.paragraphsRuby.findIndex((p) =>
        stripRubyTags(p).includes(activeEvidenceQuote),
      )
    : -1;

  return (
    <div className="w-full space-y-5">
      {/* Top Bamboo Scholar Header & Unified Reader Toolbar */}
      <div className="relative overflow-hidden rounded-2xl border-[1.5px] border-[#b99b63] bg-gradient-to-br from-[#fdf9ee] via-[#faf3e0] to-[#f4e7c6] p-4 shadow-xs sm:px-6 sm:py-5">
        <BambooCordPins />
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="min-w-0 space-y-2">
            <Link
              href="/reading"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#8c6534] transition hover:text-[#b33022]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Kho Đọc hiểu Trường văn
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <CarvedSealStamp kanji="読" tone="vermilion" size="xs" />
              <Badge className="bg-[#2b1d14] text-[#fff9eb]">
                {passage.level} · Bài {String(passage.orderIndex).padStart(2, "0")}
              </Badge>
              <Badge className="border-[#b33022]/30 bg-[#fbeae7] text-[#9b2519]">
                {passage.lengthType === "LONG" ? "Trường văn" : "Trung văn"}
              </Badge>
              {passage.locked ? (
                <Badge className="gap-1 border-[#d1b479] bg-[#f6ebd0] text-[#7e541c]">
                  <Lock className="h-3 w-3 text-[#b33022]" /> KHÓA PRO · XEM TRƯỚC
                </Badge>
              ) : passage.isPro ? (
                <Badge className="gap-1 border-[#d1b479] bg-[#f6ebd0] text-[#7e541c]">
                  <Crown className="h-3 w-3" /> HARU PRO
                </Badge>
              ) : (
                <Badge className="border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]">
                  MIỄN PHÍ
                </Badge>
              )}
              <span className="text-xs font-bold text-[#6b4f39]">
                Chủ đề: {passage.topic} · ~{passage.charCount} chữ · ~
                {passage.estimatedMinutes} phút
              </span>
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#1a0f08] sm:text-2xl">
                {passage.titleVi}
              </h1>
              <p className="mt-0.5 font-jp text-sm font-bold text-[#5e4124] sm:text-base">
                <RubyText content={passage.title} showFurigana={showFurigana} />
              </p>
            </div>
          </div>

          {/* Reading Tools Dock */}
          <div className="flex flex-wrap items-center gap-2 xl:justify-end">
            <button
              type="button"
              onClick={() => setShowFurigana((v) => !v)}
              aria-pressed={showFurigana}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                showFurigana
                  ? "border-[#1c3d2a] bg-[#2a543d] text-[#fff9eb] shadow-2xs"
                  : "border-[#ccb07b] bg-[#fffdf7] text-[#2b1d14] hover:bg-[#efe3c6]",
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
              className="inline-flex items-center rounded-xl border border-[#ccb07b] bg-[#fffdf7] p-0.5 text-xs font-bold"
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
                  : "border-[#ccb07b] bg-[#fffdf7] text-[#2b1d14] hover:bg-[#efe3c6]",
              )}
            >
              <Languages className="h-3.5 w-3.5" />
              <span>
                {showParagraphVi ? "Ẩn dịch đối chiếu" : "Dịch từng đoạn"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleTogglePlayAll}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                playingParaIdx !== null
                  ? "border-[#b33022] bg-[#b33022] text-[#fff9eb]"
                  : "border-[#ccb07b] bg-[#fffdf7] text-[#2a543d] hover:bg-[#e8f0e6]",
              )}
            >
              {playingParaIdx !== null ? (
                <>
                  <Square className="h-3 w-3 fill-current" />
                  <span>Dừng nghe ({playingParaIdx + 1}/{passage.paragraphsRuby.length})</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Nghe cả bài</span>
                </>
              )}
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
      </div>

      {/* Main 2-Column Reading Room (Sticky Passage Left + Smooth Questions Right) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN: Washi Book Page Passage (stays sticky while scrolling questions) */}
        <section
          aria-label="Nội dung văn bản đọc hiểu"
          className="min-w-0 lg:sticky lg:top-20 lg:col-span-7"
        >
          <div className="overflow-hidden rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdfaf0] shadow-[0_14px_34px_-18px_rgba(43,29,20,0.22)]">
            {/* Fixed Passage Sheet Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e3d2ab] bg-[#f7edd5]/80 px-5 py-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#5e4124]">
                <FileText className="h-4 w-4 text-[#b33022]" />
                <span>
                  Bản đọc Trường văn ({passage.paragraphsRuby.length} đoạn)
                </span>
              </div>

              {activeEvidenceQuote ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveEvidenceQuote(null);
                    setActiveEvidenceQuestionId(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#b33022]/40 bg-[#fbeae7] px-2.5 py-1 text-xs font-extrabold text-[#9b2519] hover:bg-[#f7d8d1] cursor-pointer"
                >
                  <Highlighter className="h-3 w-3" />
                  Đang tô sáng dẫn chứng · Bỏ chọn
                </button>
              ) : (
                <span className="text-[11px] font-bold text-[#8c6534]">
                  Bấm nút loa ở từng đoạn để luyện nghe · Đọc ngắt nhịp tự nhiên
                </span>
              )}
            </div>

            {/* Clean Continuous Reading Sheet (no nested inner paragraph borders!) */}
            <div className="relative px-5 py-5 sm:px-8 sm:py-6 lg:max-h-[calc(100vh-14.5rem)] lg:overflow-y-auto">
              {/* Vertical Red Japanese Notebook Margin Hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-6 hidden w-px bg-[#b33022]/15 sm:block"
              />

              <div className="space-y-6 sm:pl-4">
                {passage.paragraphsRuby.map((paraRuby, idx) => {
                  const viText =
                    submitResult?.paragraphsVi?.[idx] ??
                    passage.paragraphsVi?.[idx] ??
                    "";
                  const plainPara = stripRubyTags(paraRuby);
                  const isEvidenceMatched = matchedParagraphIdx === idx;
                  const isCurrentlySpoken = playingParaIdx === idx;

                  return (
                    <div
                      key={idx}
                      ref={(el) => {
                        paragraphRefs.current[idx] = el;
                      }}
                      className={cn(
                        "rounded-xl px-2 py-1.5 transition",
                        isEvidenceMatched &&
                          "bg-[#fef3c7]/55 ring-1 ring-[#d97706]/50",
                        isCurrentlySpoken &&
                          "bg-[#eef5ed]/80 ring-1 ring-[#2a543d]/45",
                      )}
                    >
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-[#efe3c6] px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#6b4f39]">
                            Đoạn {String(idx + 1).padStart(2, "0")}
                          </span>
                          {isCurrentlySpoken && (
                            <span className="text-[11px] font-extrabold text-[#2a543d]">
                              ● Đang đọc đoạn này...
                            </span>
                          )}
                          {isEvidenceMatched && (
                            <span className="text-[11px] font-extrabold text-[#b33022]">
                              ● Dẫn chứng câu hỏi
                            </span>
                          )}
                        </div>
                        <SpeakButton
                          text={plainPara}
                          size="sm"
                          className="h-7 w-7 border-[#dcc99f] bg-[#f8efd9] text-[#5e4124] hover:bg-[#2a543d] hover:text-white"
                        />
                      </div>

                      <p
                        className={cn(
                          "font-jp font-medium text-[#1a0f08] break-words",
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
                        <div className="mt-3 rounded-r-xl border-l-[3px] border-[#2a543d] bg-[#eef5ed]/75 px-3.5 py-2.5 text-xs leading-relaxed font-medium text-[#1e3d2b] sm:text-[13px]">
                          <span className="mr-1.5 font-extrabold text-[#2a543d]">
                            Dịch đoạn {idx + 1}:
                          </span>
                          {viText}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clean Sheet Footer with direct Notes Shortcut */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e3d2ab] bg-[#f8efd9]/65 px-5 py-3 text-xs text-[#6b4f39]">
              <span>
                Trong bài có{" "}
                <strong className="text-[#1a0f08]">
                  {passage.vocabNotes.length} từ vựng
                </strong>{" "}
                &amp;{" "}
                <strong className="text-[#1a0f08]">
                  {passage.grammarNotes.length} mẫu ngữ pháp
                </strong>{" "}
                cần ghi nhớ
              </span>
              <button
                type="button"
                onClick={() => setNotesOpen(true)}
                className="font-extrabold text-[#b33022] hover:underline cursor-pointer"
              >
                Xem Sổ tay ghi chú →
              </button>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: Question Navigator + Natural Scroll Questions + Pinned Submit */}
        <section
          aria-label="Câu hỏi đọc hiểu và đáp án"
          className="min-w-0 space-y-4 lg:col-span-5"
        >
          {passage.locked ? (
            <ProPaywallCard
              title="Mở khóa toàn bài đọc & câu hỏi đối chiếu dẫn chứng"
              description="5 bài Đọc hiểu N5 đầu tiên (Bài 01–05) được mở miễn phí. Bạn đang xem trước đoạn mở đầu — nâng cấp Haru Pro để đọc trọn vẹn 50 bài N5–N1, bật dịch từng đoạn và làm toàn bộ câu hỏi đọc hiểu."
            />
          ) : (
            <>
          {/* Top Progress & Question Pill Navigator */}
          <div className="rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] p-4 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-extrabold text-[#1a0f08] sm:text-base">
                  Câu hỏi đọc hiểu ({answeredCount}/{totalQuestions})
                </h2>
                <p className="text-xs text-[#6b4f39]">
                  {submitResult
                    ? "Bấm 'Xem dẫn chứng' để tô sáng câu trả lời trong bài."
                    : "Chọn đáp án bên dưới, bài đọc luôn cố định bên trái để bạn đối chiếu."}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setQuestionView((v) => (v === "all" ? "single" : "all"))
                }
                className="inline-flex items-center gap-1 rounded-xl border border-[#ccb07b] bg-[#fffdf7] px-2.5 py-1.5 text-[11px] font-extrabold text-[#5e4124] hover:bg-[#efe3c6] cursor-pointer"
              >
                <ListChecks className="h-3.5 w-3.5 text-[#2a543d]" />
                {questionView === "all" ? "Xem từng câu" : "Xem tất cả"}
              </button>
            </div>

            {/* Quick Jump Question Pills + Progress Bar */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {passage.questions.map((q, qIdx) => {
                const isSelected = selectedAnswers[q.id] !== undefined;
                const graded = resultMap.get(q.id);
                const isCurrentSingle =
                  questionView === "single" && focusedQuestionIdx === qIdx;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleJumpQuestion(qIdx)}
                    className={cn(
                      "inline-flex h-8 min-w-8 items-center justify-center gap-1 rounded-lg border px-2 text-xs font-extrabold transition cursor-pointer",
                      graded
                        ? graded.isCorrect
                          ? "border-[#2a543d] bg-[#e6f0e9] text-[#1c3d2a]"
                          : "border-[#b33022] bg-[#fbeae7] text-[#9b2519]"
                        : isCurrentSingle
                          ? "border-[#b33022] bg-[#b33022] text-[#fff9eb]"
                          : isSelected
                            ? "border-[#8c6534] bg-[#fdf3d7] text-[#1a0f08]"
                            : "border-[#dfd0ab] bg-[#fffdf7] text-[#6b4f39] hover:border-[#8c6534]",
                    )}
                  >
                    Câu {q.orderIndex}
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#efe3c6]">
              <div
                className="h-full rounded-full bg-[#2a543d] transition-all duration-300"
                style={{
                  width: `${
                    totalQuestions > 0
                      ? Math.round((answeredCount / totalQuestions) * 100)
                      : 0
                  }%`,
                }}
              />
            </div>

            {submitResult && (
              <div
                className={cn(
                  "mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3",
                  submitResult.passed
                    ? "border-[#2a543d]/40 bg-[#e6f0e9] text-[#1c3d2a]"
                    : "border-[#b33022]/35 bg-[#fbeae7] text-[#8f2116]",
                )}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span className="text-sm font-extrabold">
                    Đúng {submitResult.correctCount}/{submitResult.totalQuestions}{" "}
                    câu ({submitResult.score}%)
                  </span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleResetQuiz}
                  className="border-[#b99b63] bg-[#fffdf6] text-xs font-bold text-[#2b1d14] hover:bg-[#efe3c6]"
                >
                  <RotateCcw className="mr-1 h-3.5 w-3.5" /> Làm lại
                </Button>
              </div>
            )}
          </div>

          {/* Question Cards (never clipped!) */}
          <div className="space-y-3.5">
            {displayedQuestions.map((q) => {
              const originalIdx = passage.questions.findIndex(
                (item) => item.id === q.id,
              );
              const graded = resultMap.get(q.id);
              const chosen = selectedAnswers[q.id];
              const isEvidenceActive = activeEvidenceQuestionId === q.id;

              return (
                <div
                  key={q.id}
                  ref={(el) => {
                    if (originalIdx >= 0) {
                      questionRefs.current[originalIdx] = el;
                    }
                  }}
                  className="rounded-2xl border border-[#d6c297] bg-[#fffdf7] p-4 shadow-2xs sm:p-5"
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#2b1d14] px-2.5 py-0.5 text-[11px] font-extrabold text-[#fff9eb]">
                      Câu {q.orderIndex} / {totalQuestions}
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
                            <CheckCircle2 className="h-3.5 w-3.5" /> Chính xác
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" /> Chưa đúng
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <p className="font-jp text-[15px] font-bold leading-relaxed text-[#1a0f08]">
                    <RubyText
                      content={q.questionJa}
                      showFurigana={showFurigana}
                    />
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#6b4f39]">
                    {q.questionVi}
                  </p>

                  <div className="mt-3.5 space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isRight = graded?.correctIndex === optIdx;
                      const isWrongSelected =
                        graded && isSelected && optIdx !== graded.correctIndex;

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
                            "flex min-h-10 w-full items-start gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition sm:text-sm cursor-pointer disabled:cursor-default",
                            isRight
                              ? "border-[#2a543d] bg-[#e6f0e9] font-bold text-[#1c3d2a]"
                              : isWrongSelected
                                ? "border-[#b33022] bg-[#fbeae7] text-[#9b2519]"
                                : isSelected
                                  ? "border-[#8c6534] bg-[#fdf3d7] font-bold text-[#1a0f08]"
                                  : "border-[#e5d5b3] bg-[#fdfaf2] text-[#2b1d14] hover:border-[#b99b63] hover:bg-[#f7eed4]",
                          )}
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[11px] font-black">
                            {optIdx + 1}
                          </span>
                          <span className="min-w-0 flex-1 font-jp break-words">
                            {opt}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {graded && (
                    <div className="mt-3.5 space-y-2 rounded-r-xl border-l-[3px] border-[#2a543d] bg-[#f4f8f3] px-3.5 py-2.5 text-xs">
                      <p className="leading-relaxed font-medium text-[#2b1d14]">
                        <span className="font-extrabold text-[#2a543d]">
                          Giải thích:{" "}
                        </span>
                        {graded.explanationVi}
                      </p>
                      {graded.evidenceQuote && (
                        <button
                          type="button"
                          onClick={() =>
                            handleHighlightEvidence(q.id, graded.evidenceQuote)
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

          {questionView === "single" && totalQuestions > 1 && (
            <div className="flex items-center justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={focusedQuestionIdx === 0}
                onClick={() =>
                  setFocusedQuestionIdx((i) => Math.max(0, i - 1))
                }
              >
                ← Câu trước
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={focusedQuestionIdx >= totalQuestions - 1}
                onClick={() =>
                  setFocusedQuestionIdx((i) =>
                    Math.min(totalQuestions - 1, i + 1),
                  )
                }
              >
                Câu tiếp →
              </Button>
            </div>
          )}

          {/* Always Accessible Bottom Submit / Action Dock */}
          <div className="sticky bottom-20 z-20 rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee]/95 p-3.5 shadow-md backdrop-blur-xs lg:bottom-3 lg:pr-16">
            {!submitResult ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-bold text-[#5e4124]">
                  Đã chọn{" "}
                  <span className="font-extrabold text-[#1a0f08]">
                    {answeredCount}/{totalQuestions}
                  </span>{" "}
                  câu hỏi
                </div>
                <Button
                  type="button"
                  disabled={submitMutation.isPending}
                  onClick={() => submitMutation.mutate()}
                  className="rounded-xl bg-[#b33022] px-6 py-2.5 text-sm font-extrabold text-[#fff9eb] hover:bg-[#932418] cursor-pointer"
                >
                  {submitMutation.isPending
                    ? "Đang chấm điểm..."
                    : "Nộp bài & Chấm điểm"}
                </Button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/reading"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2a543d] hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Chọn bài đọc khác
                </Link>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleResetQuiz}
                  className="bg-[#2a543d] text-[#fff9eb] hover:bg-[#1f412f]"
                >
                  <RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Làm lại bài này
                </Button>
              </div>
            )}
          </div>
            </>
          )}
        </section>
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
                <div className="divide-y divide-[#e3d2ab] rounded-xl border border-[#dcc599] bg-[#fffdf6]">
                  {passage.vocabNotes.map((v, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-2 p-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-jp text-sm font-extrabold text-[#1a0f08]">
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
                      className="rounded-r-xl border-l-[3px] border-[#2a543d] bg-[#f4faf6] p-3"
                    >
                      <div className="font-jp text-sm font-extrabold text-[#1c3d2a]">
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
