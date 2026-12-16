"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Headphones,
  Loader2,
  Mic,
  MicOff,
  PenTool,
  RefreshCw,
  Sparkles,
  Square,
  Target,
  Volume2,
} from "lucide-react";
import { ScholarHeroScroll } from "@/components/japanese/BambooMotifs";
import { JapaneseInput } from "@/components/japanese/JapaneseInput";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { apiGet, apiPost } from "@/lib/api-client";
import { speakJapanese, speakVietnamese, stopJapaneseAudio } from "@/lib/japanese";
import { blobToBase64, useVoiceRecorder } from "@/lib/use-voice-recorder";
import { cn } from "@/lib/utils";
import type { JlptLevel } from "@/types";

interface PlacementMcqItem {
  id: string;
  skill: "grammar_vocab" | "reading" | "listening";
  tier: JlptLevel;
  weight: number;
  passageTitle?: string;
  passageJp?: string;
  audioScriptJa?: string;
  speechRate?: number;
  promptVi: string;
  promptJp?: string;
  options: string[];
  grammarTag: string;
}

interface PlacementQuestionsPayload {
  mcqItems: PlacementMcqItem[];
  writingPrompt: {
    id: string;
    titleVi: string;
    instructionVi: string;
    levelGuides: { level: string; hintVi: string }[];
  };
  speakingPrompt: {
    id: string;
    titleVi: string;
    promptJa: string;
    promptReading: string;
    promptVi: string;
    instructionVi: string;
  };
}

interface PlacementReport {
  detectedLevel: JlptLevel;
  overallScore: number;
  skillScores: {
    grammarVocab: number;
    reading: number;
    listening: number;
    speakingWriting: number;
  };
  tierBreakdown: Record<JlptLevel, number>;
  spokenTranscript: string;
  levelSummaryVi: string;
  strengthsVi: string[];
  weaknessesVi: string[];
  pronunciationFeedbackVi: string;
  recommendedFocusVi: string;
  recommendedLessons: {
    slug: string;
    title: string;
    order: number;
    summary: string | null;
    isPro: boolean;
  }[];
  provider: "gemini" | "psychometric-engine";
  assessedAt: string;
}

interface PlacementStatusPayload {
  completed: boolean;
  dismissed: boolean;
  needsPlacementPrompt: boolean;
  currentLevel: JlptLevel;
  latestReport: PlacementReport | null;
}

type TestStage = "grammar_vocab" | "reading" | "listening" | "speaking_writing";

const STAGE_DEFS: { id: TestStage; label: string; icon: typeof Target }[] = [
  { id: "grammar_vocab", label: "1. Ngữ pháp & Từ vựng", icon: Target },
  { id: "reading", label: "2. Đọc hiểu", icon: BookOpen },
  { id: "listening", label: "3. Nghe hiểu", icon: Headphones },
  { id: "speaking_writing", label: "4. Viết & Nói AI", icon: Mic },
];

export default function PlacementTestPage() {
  const { data: session, status: sessionStatus, update } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();

  const [stageIdx, setStageIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [writtenText, setWrittenText] = useState("");
  const [spokenText, setSpokenText] = useState("");
  const [spokenAudio, setSpokenAudio] = useState<{
    base64: string;
    mimeType: string;
    durationMs: number;
  } | null>(null);
  const [micWarning, setMicWarning] = useState<string | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [freshReport, setFreshReport] = useState<PlacementReport | null>(null);
  const [retakeMode, setRetakeMode] = useState(false);

  const recorder = useVoiceRecorder();

  const { data: questionsRes, isLoading: qLoading } = useQuery({
    queryKey: ["placement-questions", session?.accessToken],
    queryFn: () =>
      apiGet<PlacementQuestionsPayload>(
        "/ai/placement-test/questions",
        session?.accessToken,
      ),
    enabled: Boolean(session?.accessToken),
  });

  const { data: statusRes } = useQuery({
    queryKey: ["placement-status", session?.accessToken],
    queryFn: () =>
      apiGet<PlacementStatusPayload>(
        "/ai/placement-test/status",
        session?.accessToken,
      ),
    enabled: Boolean(session?.accessToken),
  });

  const questions = questionsRes?.data;
  const activeReport = freshReport ?? (!retakeMode ? statusRes?.data?.latestReport ?? null : null);

  const grammarVocabItems = useMemo(
    () => (questions?.mcqItems ?? []).filter((q) => q.skill === "grammar_vocab"),
    [questions?.mcqItems],
  );
  const readingItems = useMemo(
    () => (questions?.mcqItems ?? []).filter((q) => q.skill === "reading"),
    [questions?.mcqItems],
  );
  const listeningItems = useMemo(
    () => (questions?.mcqItems ?? []).filter((q) => q.skill === "listening"),
    [questions?.mcqItems],
  );

  const stages = useMemo(
    () => [
      {
        ...STAGE_DEFS[0],
        sub: `${grammarVocabItems.length || 13} câu N5–N1`,
      },
      {
        ...STAGE_DEFS[1],
        sub: `${readingItems.length || 6} đoạn văn`,
      },
      {
        ...STAGE_DEFS[2],
        sub: `${listeningItems.length || 6} bài nghe`,
      },
      {
        ...STAGE_DEFS[3],
        sub: "Viết & Nói AI",
      },
    ],
    [grammarVocabItems.length, readingItems.length, listeningItems.length],
  );

  const activeStage = stages[stageIdx] ?? stages[0];
  const answeredMcqCount = Object.keys(answers).length;
  const totalMcqCount = questions?.mcqItems.length ?? 25;

  const goStage = (idx: number) => {
    setStageIdx(idx);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePlayListening = async (item: PlacementMcqItem) => {
    if (!item.audioScriptJa) return;
    stopJapaneseAudio();
    setPlayingAudioId(item.id);
    try {
      await speakJapanese(item.audioScriptJa, item.speechRate ?? 0.95);
    } finally {
      setPlayingAudioId((cur) => (cur === item.id ? null : cur));
    }
  };

  const handleToggleMic = async () => {
    setMicWarning(null);
    if (recorder.micStatus === "recording") {
      const result = await recorder.stop();
      if (!result.ok) {
        setMicWarning(
          result.reason === "too-short"
            ? "Đoạn ghi âm hơi ngắn (< 0.7s), hãy nói rõ hơn 1–2 câu nhé!"
            : "Micro chưa bắt rõ âm lượng, bạn hãy nói gần mic hơn hoặc gõ trực tiếp bên dưới.",
        );
        return;
      }
      const b64 = await blobToBase64(result.clip.blob);
      setSpokenAudio({
        base64: b64,
        mimeType: result.clip.mimeType,
        durationMs: result.clip.durationMs,
      });
      return;
    }

    stopJapaneseAudio();
    const ok = await recorder.start();
    if (!ok) {
      setMicWarning(
        "Trình duyệt chưa cấp quyền Micro. Bạn có thể gõ câu trả lời tiếng Nhật vào ô thay thế bên dưới!",
      );
    }
  };

  const handleSubmitAll = async () => {
    if (!session?.accessToken || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    stopJapaneseAudio();
    try {
      const res = await apiPost<PlacementReport>(
        "/ai/placement-test/submit",
        {
          answers,
          writtenText: writtenText.trim() || undefined,
          spokenText: spokenText.trim() || undefined,
          spokenAudioBase64: spokenAudio?.base64,
          spokenAudioMimeType: spokenAudio?.mimeType,
        },
        session.accessToken,
      );
      setFreshReport(res.data);
      setRetakeMode(false);
      // Đồng bộ session NextAuth + toàn bộ React Query cache ngay lập tức!
      await update();
      await queryClient.invalidateQueries({ queryKey: ["placement-status"] });
      await queryClient.invalidateQueries({ queryKey: ["progress-summary"] });
      await queryClient.invalidateQueries({ queryKey: ["courses"] });
      router.refresh();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Không thể gửi bài đánh giá lúc này. Vui lòng thử lại!",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (sessionStatus === "loading") {
    return (
      <div className="flex min-h-[55vh] items-center justify-center gap-2 text-sm text-[#5c636a]">
        <Loader2 className="h-4 w-4 animate-spin text-[#1e6b52]" />
        Đang chuẩn bị Phòng Đánh giá Năng lực 4 Kỹ năng...
      </div>
    );
  }

  if (!session?.accessToken) {
    return (
      <div className="mx-auto max-w-2xl py-10">
        <Card className="border-[#e5dac5] bg-white/95 shadow-sm">
          <CardContent className="space-y-4 p-6 text-center sm:p-8">
            <Badge variant="warning">ĐÁNH GIÁ NĂNG LỰC 4 KỸ NĂNG AI</Badge>
            <h1 className="text-2xl font-black text-[#1b2228]">
              Kiểm tra Trình độ Đầu vào (Nghe · Nói · Đọc · Viết)
            </h1>
            <p className="text-sm text-[#5c636a]">
              Đăng nhập hoặc tạo tài khoản miễn phí để AI phân tích chính xác cấp độ JLPT (N5 → N1) và tự động đồng bộ toàn bộ lộ trình, bài nghe và AI Tutor cho riêng bạn.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/register?callbackUrl=%2Fplacement-test"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#c9372c] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#b02b21]"
              >
                Đăng ký &amp; Làm bài Test ngay →
              </Link>
              <Link
                href="/login?callbackUrl=%2Fplacement-test"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#e5dac5] bg-[#faf5ea] px-5 py-2.5 text-sm font-extrabold text-[#1b2228] hover:border-[#cfa96b]"
              >
                Đã có tài khoản · Đăng nhập
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // MÀN HÌNH BÁO CÁO PHÂN TÍCH AI & ĐỒNG BỘ HOÀN TẤT
  if (activeReport) {
    return (
      <div className="mx-auto max-w-5xl space-y-6 pb-8" data-testid="placement-report-view">
        <ScholarHeroScroll
          sealKanji={activeReport.detectedLevel}
          eyebrow="KẾT QUẢ ĐÁNH GIÁ 4 KỸ NĂNG · ĐÃ ĐỒNG BỘ TOÀN WEB"
          title={`Trình độ phù hợp của bạn: JLPT ${activeReport.detectedLevel}`}
          description={activeReport.levelSummaryVi}
          rightPanel={
            <div className="flex flex-col gap-2 sm:items-end">
              <div className="rounded-2xl border border-[#b5d8c9] bg-[#e9f5ef] px-4 py-2 text-center">
                <div className="text-[11px] font-bold text-[#1e6b52] uppercase">
                  Điểm tổng hợp 4 kỹ năng
                </div>
                <div className="text-3xl font-black text-[#15523e]">
                  {activeReport.overallScore}/100
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setFreshReport(null);
                  setRetakeMode(true);
                  setStageIdx(0);
                }}
              >
                <RefreshCw className="h-3.5 w-3.5" /> Làm lại bài đánh giá
              </Button>
            </div>
          }
        />

        {/* Banner Đồng bộ thành công */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-[#1e6b52] bg-gradient-to-r from-[#e9f5ef] via-[#f4faf6] to-white px-5 py-4 shadow-xs">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-[#1e6b52]" />
            <div className="text-xs sm:text-sm">
              <div className="font-extrabold text-[#15523e]">
                Đã tự động đồng bộ toàn bộ website sang cấp độ {activeReport.detectedLevel}!
              </div>
              <div className="text-[#2c3e35]">
                Lộ trình Học tập, Haru AI Tutor, Sinh bài nghe AI, Đề thi và Game học của bạn đã được chuyển khớp trình độ <strong>{activeReport.detectedLevel}</strong>.
              </div>
            </div>
          </div>
          <Link
            href={`/courses?level=${activeReport.detectedLevel}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e6b52] px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#15523e] sm:text-sm"
          >
            Vào Lộ trình {activeReport.detectedLevel} ngay <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4 Skill Breakdown + JLPT Tier Mastery */}
        <div className="grid gap-4 lg:grid-cols-12">
          <Card className="border-[#e5dac5] bg-white/95 lg:col-span-7">
            <CardContent className="space-y-4 p-5">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#1b2228]">
                <Award className="h-4.5 w-4.5 text-[#c9372c]" />
                Biểu đồ 4 Kỹ năng Ngôn ngữ
              </h2>
              <div className="space-y-3">
                {[
                  { label: "Ngữ pháp · Từ vựng · Kanji", val: activeReport.skillScores.grammarVocab, cls: "bg-[#1e6b52]" },
                  { label: "Đọc hiểu (Dokkai)", val: activeReport.skillScores.reading, cls: "bg-[#1f3a5f]" },
                  { label: "Nghe hiểu (Choukai)", val: activeReport.skillScores.listening, cls: "bg-[#c9372c]" },
                  { label: "Viết câu & Phản xạ Nói", val: activeReport.skillScores.speakingWriting, cls: "bg-[#b47b2b]" },
                ].map((s) => (
                  <div key={s.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-[#1b2228]">{s.label}</span>
                      <span className="font-extrabold text-[#1e6b52]">{s.val}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#f3ece0]">
                      <div
                        className={cn("h-full rounded-full transition-all duration-500", s.cls)}
                        style={{ width: `${Math.max(4, s.val)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#e5dac5] bg-white/95 lg:col-span-5">
            <CardContent className="space-y-4 p-5">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#1b2228]">
                <Compass className="h-4.5 w-4.5 text-[#1e6b52]" />
                Độ vững theo Từng bậc JLPT
              </h2>
              <div className="grid grid-cols-5 gap-2 text-center">
                {(["N5", "N4", "N3", "N2", "N1"] as const).map((tier) => {
                  const pct = activeReport.tierBreakdown[tier] ?? 0;
                  const isTarget = tier === activeReport.detectedLevel;
                  return (
                    <div
                      key={tier}
                      className={cn(
                        "rounded-2xl border p-2.5",
                        isTarget
                          ? "border-[#c9372c] bg-[#fff2f0] ring-1 ring-[#c9372c]/25"
                          : "border-[#e5dac5] bg-[#fffdf9]",
                      )}
                    >
                      <div className="text-xs font-black text-[#1b2228]">{tier}</div>
                      <div className="mt-1 text-base font-black text-[#1e6b52]">{pct}%</div>
                      {isTarget && (
                        <div className="mt-0.5 text-[9px] font-extrabold text-[#c9372c] uppercase">
                          Mục tiêu
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="rounded-xl bg-[#faf5ea] p-3 text-xs leading-relaxed text-[#5c636a]">
                <strong className="text-[#1b2228]">Định hướng từ Sensei:</strong>{" "}
                {activeReport.recommendedFocusVi}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Strengths, Weaknesses & Pronunciation Roast */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="border-[#b5d8c9] bg-[#f5fbf7]">
            <CardContent className="space-y-2.5 p-5">
              <h3 className="text-sm font-extrabold text-[#15523e]">Điểm mạnh nổi bật</h3>
              <ul className="space-y-1.5 text-xs text-[#2c3e35] sm:text-sm">
                {activeReport.strengthsVi.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1e6b52]" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-[#f2c4be] bg-[#fff7f6]">
            <CardContent className="space-y-2.5 p-5">
              <h3 className="text-sm font-extrabold text-[#9e221b]">Điểm cần bù ngay</h3>
              <ul className="space-y-1.5 text-xs text-[#5a2a1c] sm:text-sm">
                {activeReport.weaknessesVi.map((w) => (
                  <li key={w} className="flex items-start gap-2">
                    <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c9372c]" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Sensei Spoken/Written Feedback Card */}
        <Card className="border-[#e5dac5] bg-white">
          <CardContent className="space-y-3 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#1b2228]">
                <Sparkles className="h-4 w-4 text-[#c9372c]" />
                Nhận xét Phản xạ Nói &amp; Viết từ Haru Sensei
              </h3>
              <button
                type="button"
                onClick={() =>
                  void speakVietnamese(activeReport.pronunciationFeedbackVi, 1.04, {
                    style: "sensei",
                  })
                }
                className="inline-flex items-center gap-1 rounded-full border border-[#a8c0a8] bg-[#e9f5ef] px-3 py-1 text-xs font-extrabold text-[#1e6b52] hover:bg-[#d7ede0] cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5" /> Nghe Sensei đọc nhận xét
              </button>
            </div>
            {activeReport.spokenTranscript && (
              <div className="rounded-xl bg-[#faf5ea] px-3 py-2 text-xs text-[#5c636a]">
                <strong>Câu bạn đã nói:</strong>{" "}
                <span className="font-jp font-bold text-[#1b2228]">
                  {activeReport.spokenTranscript}
                </span>
              </div>
            )}
            <p className="text-sm leading-relaxed text-[#2c3e35]">
              {activeReport.pronunciationFeedbackVi}
            </p>
          </CardContent>
        </Card>

        {/* Recommended Next Lessons */}
        {activeReport.recommendedLessons.length > 0 && (
          <Card className="border-[#e5dac5] bg-white">
            <CardContent className="space-y-3 p-5">
              <h3 className="text-sm font-extrabold text-[#1b2228]">
                Bài học mở màn gợi ý cho cấp độ {activeReport.detectedLevel}
              </h3>
              <div className="grid gap-3 sm:grid-cols-3">
                {activeReport.recommendedLessons.map((lesson) => (
                  <Link
                    key={lesson.slug}
                    href={`/lessons/${lesson.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-[#e5dac5] bg-[#fffdf9] p-4 transition hover:border-[#1e6b52] hover:shadow-sm"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-black text-[#c9372c]">
                        Bài {String(lesson.order).padStart(2, "0")}
                      </span>
                      <div className="font-extrabold text-[#1b2228] group-hover:text-[#1e6b52]">
                        {lesson.title}
                      </div>
                      {lesson.summary && (
                        <p className="line-clamp-2 text-xs text-[#5c636a]">
                          {lesson.summary}
                        </p>
                      )}
                    </div>
                    <span className="mt-3 text-xs font-extrabold text-[#1e6b52]">
                      Học ngay →
                    </span>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-8">
      <ScholarHeroScroll
        sealKanji="試"
        eyebrow="BÀI TEST ĐẦU VÀO 4 KỸ NĂNG · ĐỒNG BỘ TOÀN BỘ LỘ TRÌNH"
        title="Kiểm tra Trình độ Tiếng Nhật 4 Kỹ năng"
        description="Hoàn thành 4 phần Ngữ pháp–Từ vựng, Đọc hiểu, Nghe hiểu và Viết/Nói. AI sẽ định vị chuẩn xác bạn đang ở N5, N4, N3, N2 hay N1 và tự động đồng bộ toàn bộ web khớp kiến thức của bạn."
        rightPanel={
          <div className="bamboo-slat rounded-xl px-4 py-2 text-center">
            <div className="text-[11px] font-bold text-[#6b4f39]">Đã chọn trắc nghiệm</div>
            <div className="text-xl font-black text-[#1e6b52]">
              {answeredMcqCount}/{totalMcqCount} câu
            </div>
          </div>
        }
      />

      {/* Stage Stepper */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stages.map((st, idx) => {
          const active = idx === stageIdx;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => goStage(idx)}
              className={cn(
                "flex flex-col gap-1 rounded-2xl border p-3 text-left transition cursor-pointer",
                active
                  ? "border-[#c9372c] bg-[#fff2f0] shadow-xs ring-1 ring-[#c9372c]/25"
                  : "border-[#e5dac5] bg-white hover:border-[#cfa96b]",
              )}
            >
              <div className="flex items-center justify-between">
                <st.icon className={cn("h-4 w-4", active ? "text-[#c9372c]" : "text-[#1e6b52]")} />
                <span className="text-[10px] font-bold text-[#5c636a]">{st.sub}</span>
              </div>
              <div className="text-xs font-extrabold text-[#1b2228]">{st.label}</div>
            </button>
          );
        })}
      </div>

      {qLoading && (
        <div className="flex items-center gap-2 text-sm text-[#5c636a]">
          <Loader2 className="h-4 w-4 animate-spin text-[#1e6b52]" />
          Đang tải bộ câu hỏi đánh giá 4 kỹ năng...
        </div>
      )}

      {/* STAGE 1: GRAMMAR, VOCAB & KANJI */}
      {activeStage.id === "grammar_vocab" && (
        <div className="space-y-4">
          {grammarVocabItems.map((q, idx) => (
            <Card key={q.id} className="border-[#e5dac5] bg-white">
              <CardContent className="space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#1e6b52] uppercase">
                    Câu {idx + 1}/{grammarVocabItems.length}
                  </span>
                  <span className="rounded-full bg-[#faf5ea] px-2.5 py-0.5 text-[10.5px] font-bold text-[#8c6534]">
                    {q.tier}
                  </span>
                </div>
                <div className="text-sm font-bold text-[#1b2228]">{q.promptVi}</div>
                {q.promptJp && (
                  <div className="font-jp rounded-xl border border-[#e5dac5] bg-[#fffdf9] px-4 py-2.5 text-base font-extrabold text-[#1b2228]">
                    {q.promptJp}
                  </div>
                )}
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = answers[q.id] === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={cn(
                          "font-jp rounded-xl border px-4 py-2.5 text-left text-sm font-bold transition cursor-pointer",
                          selected
                            ? "border-[#1e6b52] bg-[#e9f5ef] text-[#15523e]"
                            : "border-[#e5dac5] bg-white text-[#1b2228] hover:border-[#cfa96b]",
                        )}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* STAGE 2: READING */}
      {activeStage.id === "reading" && (
        <div className="space-y-4">
          {readingItems.map((q) => (
            <Card key={q.id} className="border-[#e5dac5] bg-white">
              <CardContent className="space-y-3.5 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#1f3a5f] uppercase">
                    {q.passageTitle}
                  </span>
                  <Badge variant="default">{q.tier}</Badge>
                </div>
                {q.passageJp && (
                  <div className="font-jp rounded-2xl border border-[#e5dac5] bg-[#faf5ea]/75 p-4 text-sm leading-relaxed font-semibold text-[#1b2228] sm:text-base">
                    {q.passageJp}
                  </div>
                )}
                <div className="text-sm font-extrabold text-[#1b2228]">{q.promptVi}</div>
                <div className="grid gap-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = answers[q.id] === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={cn(
                          "rounded-xl border px-4 py-2.5 text-left text-xs font-bold transition sm:text-sm cursor-pointer",
                          selected
                            ? "border-[#1e6b52] bg-[#e9f5ef] text-[#15523e]"
                            : "border-[#e5dac5] bg-white text-[#1b2228] hover:border-[#cfa96b]",
                        )}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* STAGE 3: LISTENING */}
      {activeStage.id === "listening" && (
        <div className="space-y-4">
          {listeningItems.map((q, idx) => (
            <Card key={q.id} className="border-[#e5dac5] bg-white">
              <CardContent className="space-y-3.5 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#c9372c] uppercase">
                    Bài nghe 0{idx + 1} · Chuẩn {q.tier}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handlePlayListening(q)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-extrabold transition cursor-pointer",
                      playingAudioId === q.id
                        ? "border-[#c9372c] bg-[#c9372c] text-white"
                        : "border-[#1e6b52] bg-[#e9f5ef] text-[#1e6b52] hover:bg-[#d7ede0]",
                    )}
                  >
                    <Volume2 className="h-4 w-4" />
                    {playingAudioId === q.id ? "Đang phát âm thanh..." : "Bấm để nghe hội thoại"}
                  </button>
                </div>
                <div className="text-sm font-extrabold text-[#1b2228]">{q.promptVi}</div>
                <div className="grid gap-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = answers[q.id] === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={cn(
                          "rounded-xl border px-4 py-2.5 text-left text-xs font-bold transition sm:text-sm cursor-pointer",
                          selected
                            ? "border-[#1e6b52] bg-[#e9f5ef] text-[#15523e]"
                            : "border-[#e5dac5] bg-white text-[#1b2228] hover:border-[#cfa96b]",
                        )}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* STAGE 4: WRITING & SPEAKING */}
      {activeStage.id === "speaking_writing" && questions && (
        <div className="space-y-5">
          {/* 4A Writing */}
          <Card className="border-[#e5dac5] bg-white">
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#1b2228]">
                <PenTool className="h-4 w-4 text-[#1e6b52]" />
                {questions.writingPrompt.titleVi}
              </div>
              <p className="text-xs leading-relaxed text-[#5c636a]">
                {questions.writingPrompt.instructionVi}
              </p>
              <div className="space-y-1.5 rounded-xl bg-[#faf5ea] p-3 text-[11px] text-[#6b4f39]">
                {questions.writingPrompt.levelGuides.map((g) => (
                  <div key={g.level}>
                    <strong>{g.level}:</strong> {g.hintVi}
                  </div>
                ))}
              </div>
              <textarea
                rows={3}
                value={writtenText}
                onChange={(e) => setWrittenText(e.target.value)}
                placeholder="Viết 1–3 câu tiếng Nhật của bạn tại đây (để trống nếu muốn bỏ qua)..."
                className="font-jp w-full rounded-2xl border border-[#e5dac5] bg-[#fffdf9] p-3 text-sm text-[#1b2228] focus:border-[#1e6b52] focus:outline-none"
              />
            </CardContent>
          </Card>

          {/* 4B Speaking */}
          <Card className="border-[#e5dac5] bg-white">
            <CardContent className="space-y-3.5 p-5">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#1b2228]">
                <Mic className="h-4 w-4 text-[#c9372c]" />
                {questions.speakingPrompt.titleVi}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#b5d8c9] bg-[#f4faf6] p-4">
                <div className="space-y-1">
                  <div className="font-jp text-base font-extrabold text-[#15523e]">
                    {questions.speakingPrompt.promptJa}
                  </div>
                  {questions.speakingPrompt.promptReading && (
                    <div className="font-jp text-xs font-semibold text-[#1e6b52]">
                      {questions.speakingPrompt.promptReading}
                    </div>
                  )}
                  <div className="text-xs text-[#5c636a]">
                    {questions.speakingPrompt.promptVi}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void speakJapanese(questions.speakingPrompt.promptJa)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#1e6b52] bg-white px-3 py-1.5 text-xs font-extrabold text-[#1e6b52] cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Nghe câu hỏi
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleToggleMic()}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-extrabold shadow-xs transition cursor-pointer",
                    recorder.micStatus === "recording"
                      ? "animate-pulse bg-[#c9372c] text-white"
                      : "bg-[#1e6b52] text-white hover:bg-[#15523e]",
                  )}
                >
                  {recorder.micStatus === "recording" ? (
                    <>
                      <Square className="h-4 w-4" /> Dừng ghi âm &amp; Lưu
                    </>
                  ) : recorder.micStatus === "denied" ? (
                    <>
                      <MicOff className="h-4 w-4" /> Thử bật lại Micro
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4" /> {spokenAudio ? "Ghi âm lại câu trả lời" : "Bấm để ghi âm trả lời"}
                    </>
                  )}
                </button>

                {spokenAudio && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9f5ef] px-3 py-1 text-xs font-bold text-[#15523e]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Đã lưu đoạn nói ({Math.max(1, Math.round(spokenAudio.durationMs / 1000))}s)
                  </span>
                )}
              </div>

              {micWarning && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-800">
                  {micWarning}
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#5c636a]">
                  Hoặc gõ câu bạn muốn trả lời (nếu chưa tiện mở mic):
                </label>
                <JapaneseInput
                  value={spokenText}
                  onChange={setSpokenText}
                  placeholder="Gõ tiếng Nhật / Romaji thay thế lời nói..."
                />
              </div>
            </CardContent>
          </Card>

          {submitError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-bold text-red-700">
              {submitError}
            </div>
          )}
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5dac5] bg-white p-4">
        <Button
          variant="outline"
          disabled={stageIdx === 0}
          onClick={() => goStage(Math.max(0, stageIdx - 1))}
        >
          <ArrowLeft className="h-4 w-4" /> Phần trước
        </Button>

        {stageIdx < stages.length - 1 ? (
          <Button onClick={() => goStage(Math.min(stages.length - 1, stageIdx + 1))}>
            Phần tiếp theo ({stages[stageIdx + 1]?.label}) <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            variant="vermilion"
            disabled={submitting}
            onClick={() => void handleSubmitAll()}
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> AI đang phân tích 4 kỹ năng...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Hoàn thành &amp; Đồng bộ Lộ trình ngay
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}

