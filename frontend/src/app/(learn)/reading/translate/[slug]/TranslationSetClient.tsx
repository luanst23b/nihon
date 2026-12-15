"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Crown,
  Eye,
  EyeOff,
  Lightbulb,
  Lock,
  Send,
  Sparkles,
  Tag,
} from "lucide-react";
import { ApiError, apiGet, apiPost } from "@/lib/api-client";
import { convertToHiragana } from "@/lib/japanese";
import { ColdStartNotice } from "@/components/japanese/ColdStartNotice";
import { RubyText } from "@/components/japanese/RubyText";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { ProPaywallCard } from "@/components/pro-paywall";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type {
  ApiEnvelope,
  TranslationCheckResult,
  TranslationSetDetail,
} from "@/types";
import { cn } from "@/lib/utils";

const ITEM_DIFFICULTY_META: Record<
  number,
  { label: string; className: string }
> = {
  1: {
    label: "Cơ bản",
    className: "border-[#2a543d]/35 bg-[#e6f0e9] text-[#214531]",
  },
  2: {
    label: "Ứng dụng",
    className: "border-[#9d773e]/45 bg-[#fdf3d7] text-[#6b481b]",
  },
  3: {
    label: "Nâng cao / Tổng hợp",
    className: "border-[#b33022]/35 bg-[#fbeae7] text-[#9b2519]",
  },
};

const STATUS_BADGE: Record<
  TranslationCheckResult["status"],
  { label: string; className: string }
> = {
  EXACT: {
    label: "Chuẩn xác xuất sắc",
    className: "border-[#2a543d] bg-[#e6f0e9] text-[#1c3d2a]",
  },
  GOOD: {
    label: "Đạt yêu cầu tốt",
    className: "border-[#2a543d]/50 bg-[#eef7f1] text-[#214531]",
  },
  PARTIAL: {
    label: "Gần đúng — cần chỉnh thêm",
    className: "border-[#d97706]/50 bg-[#fef3c7] text-[#92400e]",
  },
  NEEDS_WORK: {
    label: "Cần xem lại cấu trúc",
    className: "border-[#b33022]/45 bg-[#fbeae7] text-[#9b2519]",
  },
};

export function TranslationSetClient({
  slug,
  initialEnvelope,
}: {
  slug: string;
  initialEnvelope: ApiEnvelope<TranslationSetDetail> | null;
}) {
  const { data: session } = useSession();

  const [preStudyOpen, setPreStudyOpen] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>({});
  const [checkResults, setCheckResults] = useState<
    Record<string, TranslationCheckResult>
  >({});
  const [showHintMap, setShowHintMap] = useState<Record<string, boolean>>({});
  const [romajiMode, setRomajiMode] = useState(false);
  const [showSampleFurigana, setShowSampleFurigana] = useState(true);
  const [errorBanner, setErrorBanner] = useState<{
    message: string;
    code?: string;
    status?: number;
  } | null>(null);

  const { data: setRes, isLoading, error } = useQuery({
    queryKey: ["translation-set", slug, session?.accessToken],
    queryFn: () =>
      apiGet<TranslationSetDetail>(
        `/reading/translation-sets/${encodeURIComponent(slug)}`,
        session?.accessToken,
      ),
    initialData: !session?.accessToken
      ? (initialEnvelope ?? undefined)
      : undefined,
    placeholderData: (prev) => prev ?? (initialEnvelope ?? undefined),
    enabled: Boolean(slug),
  });

  const setDetail = setRes?.data ?? initialEnvelope?.data;
  const showLoading = isLoading && !setDetail;
  const items = useMemo(() => setDetail?.items ?? [], [setDetail]);
  const currentItem = items[activeIndex] ?? null;

  const currentAnswer = currentItem
    ? draftAnswers[currentItem.id] ??
      currentItem.userProgress?.userAnswer ??
      ""
    : "";

  const currentResult = currentItem
    ? checkResults[currentItem.id] ?? null
    : null;

  const currentHintVisible = currentItem
    ? Boolean(showHintMap[currentItem.id])
    : false;

  const checkMutation = useMutation({
    mutationFn: async ({
      itemId,
      userAnswer,
      useAiReview,
    }: {
      itemId: string;
      userAnswer: string;
      useAiReview: boolean;
    }) => {
      return apiPost<TranslationCheckResult>(
        `/reading/translation-items/${encodeURIComponent(itemId)}/check`,
        { userAnswer, useAiReview },
        session?.accessToken,
      );
    },
    onMutate: () => {
      setErrorBanner(null);
    },
    onSuccess: (res, vars) => {
      if (res.data) {
        setCheckResults((prev) => ({
          ...prev,
          [vars.itemId]: res.data!,
        }));
      }
    },
    onError: (err) => {
      if (err instanceof ApiError) {
        setErrorBanner({
          message: err.message,
          code: err.code,
          status: err.statusCode,
        });
      } else {
        setErrorBanner({
          message:
            "Không thể kiểm tra câu dịch lúc này. Vui lòng thử lại sau vài giây.",
        });
      }
    },
  });

  const passedCountLive = useMemo(() => {
    if (!items.length) return 0;
    return items.filter(
      (it) => checkResults[it.id]?.passed || it.userProgress?.passed,
    ).length;
  }, [items, checkResults]);

  const handleSelectItem = (idx: number) => {
    setActiveIndex(idx);
    setErrorBanner(null);
  };

  const handleAnswerChange = (raw: string) => {
    if (!currentItem) return;
    const nextValue = romajiMode ? convertToHiragana(raw) : raw;
    setDraftAnswers((prev) => ({ ...prev, [currentItem.id]: nextValue }));
  };

  const triggerCheck = (useAiReview: boolean) => {
    if (!currentItem) return;
    if (!currentAnswer.trim()) {
      setErrorBanner({
        message: "Hãy nhập câu tiếng Nhật của bạn trước khi kiểm tra.",
      });
      return;
    }
    checkMutation.mutate({
      itemId: currentItem.id,
      userAnswer: currentAnswer.trim(),
      useAiReview,
    });
  };

  if (showLoading) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 px-3 py-6 sm:px-6 lg:px-8">
        <div className="rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] p-4 shadow-xs">
          <h1 className="text-lg font-extrabold text-[#1a0f08] sm:text-xl">
            Bộ bài Luyện dịch Việt → Nhật chuyên sâu
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#5e4124] sm:text-sm">
            Thực hành dịch câu Việt → Nhật 7 bước tăng dần độ khó theo ngữ pháp trọng tâm và từ vựng cốt lõi, kèm chấm tự động tức thì và giải phẫu từng cụm cấu trúc chi tiết.
          </p>
          <ColdStartNotice active />
        </div>
        <div className="h-[520px] animate-pulse rounded-2xl bg-[#f5ecd7]" />
      </div>
    );
  }

  if (error || !setDetail || !currentItem) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <Card className="border-[#b33022]/40 bg-[#fdf9ee]">
          <CardContent className="space-y-4 p-8">
            <h1 className="text-lg font-extrabold text-[#9b2519]">
              Không tải được bộ bài luyện dịch này
            </h1>
            <Link
              href="/reading?tab=translate"
              className="inline-flex items-center gap-2 rounded-xl border border-[#8c6534] bg-[#f7f2e5] px-4 py-2 text-sm font-bold text-[#2b1d14] hover:bg-[#efe3c6]"
            >
              <ArrowLeft className="h-4 w-4" /> Quay lại kho Luyện dịch
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const diffMeta =
    ITEM_DIFFICULTY_META[currentItem.difficulty] ?? ITEM_DIFFICULTY_META[1];

  return (
    <div className="mx-auto max-w-5xl space-y-5 px-3 py-5 sm:px-6 lg:px-8">
      {/* Header Card */}
      <div className="rounded-2xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/reading?tab=translate"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#8c6534] hover:text-[#2a543d]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kho Luyện dịch Việt → Nhật
          </Link>

          <span className="rounded-full border border-[#2a543d]/35 bg-[#e6f0e9] px-3 py-1 text-xs font-extrabold text-[#214531]">
            Tiến độ bộ bài: {passedCountLive} / {items.length} câu đạt
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <Badge className="bg-[#2a543d] text-[#fff9eb]">
            {setDetail.level} · Bộ {String(setDetail.orderIndex).padStart(2, "0")}
          </Badge>
          {setDetail.locked ? (
            <Badge className="gap-1 border-[#d1b479] bg-[#f6ebd0] text-[#7e541c]">
              <Lock className="h-3 w-3 text-[#b33022]" /> KHÓA PRO · XEM TRƯỚC CÂU 01
            </Badge>
          ) : setDetail.isPro ? (
            <Badge className="gap-1 border-[#d1b479] bg-[#f6ebd0] text-[#7e541c]">
              <Crown className="h-3 w-3" /> HARU PRO
            </Badge>
          ) : (
            <Badge className="border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]">
              MIỄN PHÍ
            </Badge>
          )}
          <span className="rounded-md border border-[#d6c298] bg-[#f7f2e5] px-2 py-0.5 text-xs font-bold text-[#5e4124]">
            {setDetail.topic}
          </span>
        </div>

        <h1 className="mt-2 text-lg font-extrabold text-[#1a0f08] sm:text-xl">
          {setDetail.title}
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#5e4124] sm:text-sm">
          {setDetail.description}
        </p>
      </div>

      {setDetail.locked ? (
        <div className="space-y-4">
          {currentItem && (
            <Card className="border-[1.5px] border-[#b99b63] bg-[#fdf9ee] shadow-xs">
              <CardContent className="space-y-3 p-4 sm:p-5">
                <div className="text-[11px] font-black tracking-wider text-[#8c6534] uppercase">
                  Xem trước Câu 01 / {setDetail.totalItems} · {currentItem.contextNote}
                </div>
                <p className="text-base leading-relaxed font-extrabold text-[#1a0f08]">
                  {currentItem.vietnamesePrompt}
                </p>
                <div className="text-xs font-semibold text-[#5e4124]">
                  Ngữ pháp trọng tâm: {currentItem.focusGrammar}
                </div>
              </CardContent>
            </Card>
          )}
          <ProPaywallCard
            title="Mở khóa trọn bộ 50 bộ (350 câu) Luyện dịch Việt → Nhật"
            description="N5 Bộ 01–05 đang mở miễn phí cho mọi học viên. Bạn đang xem trước câu mở đầu — nâng cấp Haru Pro để luyện dịch toàn bộ 7 câu mỗi bộ từ N5 đến N1 kèm chấm sâu 2 lớp cùng AI Sensei."
          />
        </div>
      ) : (
        <>
          {/* Collapsible Pre-Study Grammar + Core Vocab Box */}
      <Card className="border-[1.5px] border-[#b99b63] bg-[#fffdf6] shadow-xs">
        <button
          type="button"
          onClick={() => setPreStudyOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left sm:px-5 cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 shrink-0 text-[#b33022]" />
            <span className="text-xs font-extrabold text-[#1a0f08] sm:text-sm">
              Ôn tập đầu bài: {setDetail.targetGrammar.length} ngữ pháp trọng
              tâm &amp; {setDetail.coreVocab.length} từ vựng cốt lõi
            </span>
          </div>
          {preStudyOpen ? (
            <ChevronUp className="h-4 w-4 text-[#6b4f39]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#6b4f39]" />
          )}
        </button>

        {preStudyOpen && (
          <CardContent className="space-y-4 border-t border-[#e8d9b8] p-4 sm:p-5">
            <div className="space-y-2">
              <h2 className="text-xs font-black tracking-wide text-[#b33022] uppercase">
                Ngữ pháp trọng tâm
              </h2>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {setDetail.targetGrammar.map((g, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#e3d2ab] bg-[#fdf9ee] p-3"
                  >
                    <div className="text-sm font-extrabold text-[#1a0f08]">
                      {g.pattern}
                    </div>
                    <p className="mt-0.5 text-xs font-bold text-[#2a543d]">
                      {g.meaning}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#5e4124]">
                      {g.usageNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xs font-black tracking-wide text-[#2a543d] uppercase">
                Từ vựng cốt lõi nên dùng
              </h2>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {setDetail.coreVocab.map((v, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#e5d5b3] bg-[#fdf9ee] px-3 py-2"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-extrabold text-[#1a0f08]">
                        {v.word}
                      </div>
                      <div className="truncate text-[11px] font-semibold text-[#6b4f39]">
                        {v.reading}
                      </div>
                      <div className="truncate text-[11px] text-[#4e3622]">
                        {v.meaning}
                      </div>
                    </div>
                    <SpeakButton text={v.word} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* 7-Item Progressive Step Navigator */}
      <div
        role="tablist"
        aria-label="Thanh điều hướng 7 câu luyện dịch"
        className="flex flex-wrap gap-2 rounded-2xl border border-[#ccb07b] bg-[#f7f2e5] p-2.5"
      >
        {items.map((it, idx) => {
          const isSelected = idx === activeIndex;
          const isPassed = Boolean(
            checkResults[it.id]?.passed || it.userProgress?.passed,
          );
          return (
            <button
              key={it.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectItem(idx)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                isSelected
                  ? "border-[#7b1f15] bg-[#b33022] text-[#fff9eb] shadow-xs"
                  : isPassed
                    ? "border-[#2a543d]/45 bg-[#e6f0e9] text-[#1c3d2a] hover:bg-[#d7e8dc]"
                    : "border-[#ccb07b] bg-[#fffdf6] text-[#2b1d14] hover:bg-[#efe3c6]",
              )}
            >
              <span>Câu {it.orderIndex}</span>
              {isPassed && <CheckCircle2 className="h-3.5 w-3.5" />}
            </button>
          );
        })}
      </div>

      {/* Main Active Translation Exercise Workspace */}
      <Card className="border-[1.5px] border-[#b99b63] bg-[#fdf9ee] shadow-sm">
        <CardContent className="space-y-4 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#2b1d14] px-2.5 py-1 text-xs font-black text-[#fff9eb]">
                Câu {currentItem.orderIndex} / {items.length}
              </span>
              <span
                className={cn(
                  "rounded-md border px-2.5 py-0.5 text-xs font-extrabold",
                  diffMeta.className,
                )}
              >
                {diffMeta.label}
              </span>
            </div>

            <div className="inline-flex items-center gap-1 rounded-lg border border-[#d6c298] bg-[#fffdf6] px-2.5 py-1 text-[11px] font-bold text-[#5e4124]">
              <Tag className="h-3 w-3 text-[#b33022]" />
              <span>Ngữ cảnh: {currentItem.contextNote}</span>
            </div>
          </div>

          {/* Vietnamese Source Sentence */}
          <div className="rounded-2xl border-[1.5px] border-[#dec697] bg-[#fffdf6] p-4 shadow-2xs sm:p-5">
            <div className="text-[11px] font-black tracking-wider text-[#8c6534] uppercase">
              Câu tiếng Việt cần dịch sang tiếng Nhật
            </div>
            <p className="mt-1.5 text-base leading-relaxed font-extrabold text-[#1a0f08] sm:text-lg">
              {currentItem.vietnamesePrompt}
            </p>
          </div>

          {/* Hidden-by-default Hint Box */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() =>
                setShowHintMap((prev) => ({
                  ...prev,
                  [currentItem.id]: !prev[currentItem.id],
                }))
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#d97706]/45 bg-[#fdf3d7] px-3 py-1.5 text-xs font-extrabold text-[#6b481b] hover:bg-[#fae7b3] cursor-pointer"
            >
              <Lightbulb className="h-3.5 w-3.5 text-[#d97706]" />
              <span>
                {currentHintVisible
                  ? "Ẩn gợi ý từ vựng & ngữ pháp"
                  : "Xem gợi ý từ vựng & ngữ pháp"}
              </span>
            </button>

            {currentHintVisible && (
              <div className="rounded-xl border border-[#e3d2ab] bg-[#fff9e8] p-3.5 text-xs space-y-2">
                <div>
                  <span className="font-extrabold text-[#2a543d]">
                    Ngữ pháp gợi ý:
                  </span>{" "}
                  <span className="font-bold text-[#1a0f08]">
                    {currentItem.focusGrammar}
                  </span>
                </div>
                {currentItem.hintVocab?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {currentItem.hintVocab.map((hv, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6c298] bg-white px-2.5 py-1 font-semibold text-[#2b1d14]"
                      >
                        <span className="text-[#6b4f39]">{hv.vi}:</span>
                        <span className="font-extrabold text-[#1a0f08]">
                          {hv.ja}
                        </span>
                        <span className="text-[11px] text-[#8c6534]">
                          ({hv.reading})
                        </span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Japanese Answer Box */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="translation-input"
                className="text-xs font-extrabold text-[#2b1d14]"
              >
                Bản dịch tiếng Nhật của bạn (chấp nhận cả Hiragana lẫn Kanji):
              </label>

              <button
                type="button"
                onClick={() => setRomajiMode((r) => !r)}
                aria-pressed={romajiMode}
                className={cn(
                  "rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                  romajiMode
                    ? "border-[#2a543d] bg-[#e6f0e9] text-[#1c3d2a]"
                    : "border-[#ccb07b] bg-[#f7f2e5] text-[#5e4124]",
                )}
              >
                {romajiMode
                  ? "Đang bật: Tự chuyển Romaji → ひらがな"
                  : "Bật gõ nhanh Romaji → ひらがな"}
              </button>
            </div>

            <textarea
              id="translation-input"
              rows={3}
              value={currentAnswer}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder="Ví dụ: わたしは がくせいです。 / 私は学生です。"
              className="w-full rounded-xl border-[1.5px] border-[#b99b63] bg-[#fffdf6] p-3.5 text-base font-semibold text-[#1a0f08] placeholder:text-[#9a8060] focus:border-[#2a543d] focus:outline-none"
            />
          </div>

          {errorBanner && (
            <div className="rounded-xl border border-[#b33022]/40 bg-[#fbeae7] p-3 text-xs font-bold text-[#9b2519] flex flex-wrap items-center justify-between gap-2">
              <span>{errorBanner.message}</span>
              {errorBanner.status === 401 && (
                <Link
                  href={`/login?callbackUrl=${encodeURIComponent(`/reading/translate/${slug}`)}`}
                  className="rounded-lg bg-[#b33022] px-3 py-1 text-xs font-extrabold text-white"
                >
                  Đăng nhập ngay
                </Link>
              )}
              {errorBanner.status === 429 && (
                <Link
                  href="/pricing"
                  className="rounded-lg bg-[#b33022] px-3 py-1 text-xs font-extrabold text-white"
                >
                  Xem gói Pro
                </Link>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              disabled={checkMutation.isPending}
              onClick={() => triggerCheck(false)}
              className="rounded-xl bg-[#2a543d] px-4 py-5 text-xs font-extrabold text-[#fff9eb] hover:bg-[#1f412e] sm:text-sm cursor-pointer"
            >
              <Send className="mr-1.5 h-4 w-4" />
              {checkMutation.isPending && !checkMutation.variables?.useAiReview
                ? "Đang kiểm tra..."
                : "Kiểm tra ngay"}
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={checkMutation.isPending}
              onClick={() => triggerCheck(true)}
              className="rounded-xl border-[1.5px] border-[#b33022] bg-[#fbeae7]/70 px-4 py-5 text-xs font-extrabold text-[#9b2519] hover:bg-[#fbeae7] sm:text-sm cursor-pointer"
            >
              <Bot className="mr-1.5 h-4 w-4" />
              {checkMutation.isPending && checkMutation.variables?.useAiReview
                ? "AI Sensei đang chấm..."
                : "Chấm sâu cùng AI Sensei"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Graded Answer Anatomy Card */}
      {currentResult && (
        <Card className="border-[1.5px] border-[#2a543d]/45 bg-[#fffdf6] shadow-sm">
          <CardContent className="space-y-5 p-4 sm:p-6">
            {/* Score & Status Summary */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8d9b8] pb-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#2a543d] bg-[#e6f0e9] text-base font-black text-[#1c3d2a]">
                  {currentResult.matchScore}%
                </span>
                <div>
                  <span
                    className={cn(
                      "inline-block rounded-lg border px-2.5 py-0.5 text-xs font-extrabold",
                      STATUS_BADGE[currentResult.status].className,
                    )}
                  >
                    {STATUS_BADGE[currentResult.status].label}
                  </span>
                  <p className="mt-1 text-xs font-medium text-[#5e4124]">
                    {currentResult.matchedTokens.length > 0 && (
                      <span>
                        Khớp từ khóa:{" "}
                        <strong className="text-[#2a543d]">
                          {currentResult.matchedTokens.join(", ")}
                        </strong>
                      </span>
                    )}
                    {currentResult.missingHints.length > 0 && (
                      <span className="ml-2">
                        · Nên bổ sung/để ý:{" "}
                        <strong className="text-[#b33022]">
                          {currentResult.missingHints.join(", ")}
                        </strong>
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowSampleFurigana((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#ccb07b] bg-[#f7f2e5] px-2.5 py-1.5 text-xs font-bold text-[#2b1d14] cursor-pointer"
              >
                {showSampleFurigana ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
                <span>{showSampleFurigana ? "Ẩn Furigana mẫu" : "Hiện Furigana mẫu"}</span>
              </button>
            </div>

            {/* AI Sensei Layer 2 Deep Review OR Fallback Notice */}
            {currentResult.aiFeedback && (
              <div
                className={cn(
                  "rounded-2xl border p-4",
                  currentResult.aiFeedback.fallbackUsed
                    ? "border-[#d97706]/40 bg-[#fffbeb] text-[#92400e]"
                    : "border-[#b33022]/35 bg-[#fff8f6] text-[#1a0f08]",
                )}
              >
                {currentResult.aiFeedback.fallbackUsed ? (
                  <p className="text-xs font-bold">
                    <Sparkles className="mr-1.5 inline h-4 w-4 text-[#d97706]" />
                    {currentResult.aiFeedback.noticeVi}
                  </p>
                ) : (
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-extrabold text-[#b33022]">
                        <Bot className="h-4 w-4" /> Nhận xét chuyên sâu từ Haru
                        AI Sensei
                      </span>
                      <span className="rounded bg-[#b33022] px-2 py-0.5 text-[11px] font-black text-white">
                        AI chấm: {currentResult.aiFeedback.score ?? currentResult.matchScore}%
                      </span>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-3">
                      <div className="rounded-xl border border-[#e8d9b8] bg-white p-2.5">
                        <div className="text-[11px] font-black text-[#2a543d]">
                          1. Đúng nghĩa
                        </div>
                        <p className="mt-1 text-xs text-[#2b1d14]">
                          {currentResult.aiFeedback.accuracyVi}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#e8d9b8] bg-white p-2.5">
                        <div className="text-[11px] font-black text-[#b33022]">
                          2. Ngữ pháp &amp; Trợ từ
                        </div>
                        <p className="mt-1 text-xs text-[#2b1d14]">
                          {currentResult.aiFeedback.grammarVi}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#e8d9b8] bg-white p-2.5">
                        <div className="text-[11px] font-black text-[#8c6534]">
                          3. Độ tự nhiên bản xứ
                        </div>
                        <p className="mt-1 text-xs text-[#2b1d14]">
                          {currentResult.aiFeedback.naturalnessVi}
                        </p>
                      </div>
                    </div>
                    {currentResult.aiFeedback.correctedJa && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#cce0d1] bg-[#f4faf6] p-3">
                        <div className="min-w-0">
                          <span className="text-[11px] font-black text-[#2a543d]">
                            Câu gợi ý sửa chuẩn hơn:
                          </span>
                          <div className="mt-0.5 text-sm font-extrabold text-[#1a0f08]">
                            {currentResult.aiFeedback.correctedRuby ? (
                              <RubyText
                                content={currentResult.aiFeedback.correctedRuby}
                                showFurigana={showSampleFurigana}
                              />
                            ) : (
                              currentResult.aiFeedback.correctedJa
                            )}
                          </div>
                        </div>
                        <SpeakButton
                          text={currentResult.aiFeedback.correctedJa}
                          size="sm"
                        />
                      </div>
                    )}
                    {currentResult.aiFeedback.overallCommentVi && (
                      <p className="text-xs font-semibold text-[#5e4124]">
                        💬 {currentResult.aiFeedback.overallCommentVi}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Reference Sample Answers */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-black tracking-wide text-[#2a543d] uppercase">
                Đáp án mẫu chuẩn tự nhiên (bấm loa để nghe giọng Tokyo)
              </h2>
              <div className="space-y-2">
                {currentResult.sampleAnswers.map((sa, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "flex items-start justify-between gap-3 rounded-xl border p-3.5",
                      idx === currentResult.matchedSampleIndex
                        ? "border-[#2a543d]/45 bg-[#f4faf6]"
                        : "border-[#e3d2ab] bg-[#fdf9ee]",
                    )}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="text-sm leading-loose font-extrabold text-[#1a0f08] sm:text-base">
                        <RubyText
                          content={sa.ruby || sa.ja}
                          showFurigana={showSampleFurigana}
                        />
                      </div>
                      {sa.note && (
                        <p className="text-xs font-medium text-[#5e4124]">
                          💡 {sa.note}
                        </p>
                      )}
                    </div>
                    <SpeakButton text={sa.ja} size="sm" />
                  </div>
                ))}
              </div>
            </div>

            {/* Grammar & Vocabulary Chunk Breakdown Table */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-black tracking-wide text-[#b33022] uppercase">
                Giải phẫu cấu trúc từng cụm từ trong câu
              </h2>

              <div className="overflow-x-auto rounded-xl border border-[#dfc89a]">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#dfc89a] bg-[#f7f2e5] text-[11px] font-black text-[#5e4124] uppercase">
                      <th className="px-3 py-2.5">Cụm tiếng Nhật</th>
                      <th className="px-3 py-2.5">Vai trò ngữ pháp</th>
                      <th className="px-3 py-2.5">Giải thích chi tiết</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#efe4c8] bg-white">
                    {currentResult.breakdown.map((chunk, idx) => (
                      <tr key={idx}>
                        <td className="px-3 py-2.5 align-top">
                          <div className="flex items-center gap-2">
                            <SpeakButton text={chunk.chunk} size="sm" />
                            <div>
                              <div className="font-extrabold text-[#1a0f08]">
                                {chunk.chunk}
                              </div>
                              <div className="text-[11px] font-semibold text-[#8c6534]">
                                {chunk.reading}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-2.5 align-top font-bold text-[#2a543d]">
                          {chunk.role}
                        </td>
                        <td className="px-3 py-2.5 align-top leading-relaxed text-[#4e3622]">
                          {chunk.explanationVi}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-[#e3d2ab] bg-[#fdf9ee] p-3 text-xs leading-relaxed text-[#2b1d14]">
                <span className="font-extrabold text-[#b33022]">
                  Tổng kết mẹo nhớ:
                </span>{" "}
                {currentResult.explanationVi}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Prev / Next Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <Button
          type="button"
          variant="outline"
          disabled={activeIndex === 0}
          onClick={() => handleSelectItem(Math.max(0, activeIndex - 1))}
          className="rounded-xl border-[#b99b63] bg-[#fdf9ee] text-xs font-bold text-[#2b1d14] hover:bg-[#efe3c6] cursor-pointer"
        >
          <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Câu trước
        </Button>

        {activeIndex < items.length - 1 ? (
          <Button
            type="button"
            onClick={() =>
              handleSelectItem(Math.min(items.length - 1, activeIndex + 1))
            }
            className="rounded-xl bg-[#b33022] px-4 text-xs font-extrabold text-[#fff9eb] hover:bg-[#922317] cursor-pointer"
          >
            <span>Sang câu tiếp theo</span>
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        ) : (
          <Link
            href="/reading?tab=translate"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#2a543d] px-4 text-xs font-extrabold text-[#fff9eb] hover:bg-[#1f412e]"
          >
            <span>Hoàn tất bộ bài · Về kho Luyện dịch</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
        </>
      )}
    </div>
  );
}
