"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {
  CheckCircle2,
  Crown,
  Eye,
  EyeOff,
  Headphones,
  Loader2,
  Play,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from "lucide-react";
import { ApiError, apiGet, apiPost } from "@/lib/api-client";
import {
  speakJapanese,
  stopJapaneseAudio,
  unlockAudioPlayback,
} from "@/lib/japanese";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { ProPaywallCard } from "@/components/pro-paywall";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { AiListeningExercise, JlptLevel } from "@/types";

const LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];
const TOPIC_PRESETS = [
  "コンビニで おべんとうを あたためる・ふくろの やりとり (N5 · Ít Kanji)",
  "えきで でんしゃの ばんせんと チャージを きく (N5 · Ít Kanji)",
  "スーパーで たまごと はんがくの おべんとうを さがす (N5 · Ít Kanji)",
  "カフェで アイスコーヒーを もちかえりで たのむ (N5 · Ít Kanji)",
  "バイトの めんせつ・シフトを かわって もらう (N4 · Đời sống)",
  "びょういんで かぜの しょうじょうと くすりを きく (N4 · Đời sống)",
  "ゆうびんきょくで さいはいたつの じかんを そうだんする (N4 · Đời sống)",
  "コンビニでの買い物",
  "駅・電車の乗り換え",
  "会社での報告・連絡・相談",
  "病院・薬局での診察",
  "就職・アルバイトの面接",
  "日本の文化と最新ニュース",
];

export function AiListeningStudio() {
  const { data: session, status } = useSession();
  const isPro =
    session?.user?.plan === "PRO" || session?.user?.role === "ADMIN";
  const [proBillingEnabled, setProBillingEnabled] = useState(true);

  useEffect(() => {
    if (status !== "authenticated") return;
    let cancelled = false;
    void apiGet<{ proBillingEnabled?: boolean }>(
      "/ai/quota",
      session?.accessToken,
    )
      .then((res) => {
        if (!cancelled && typeof res?.data?.proBillingEnabled === "boolean") {
          setProBillingEnabled(res.data.proBillingEnabled);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [session?.accessToken, status]);
  const canUseListeningPro = isPro || !proBillingEnabled;
  const [manualLevel, setManualLevel] = useState<JlptLevel | null>(null);
  const level: JlptLevel = manualLevel ?? session?.user?.jlptLevel ?? "N5";
  const [topic, setTopic] = useState("日常生活・職場での会話");
  const [includeWeakWords, setIncludeWeakWords] = useState(true);
  const [loading, setLoading] = useState(false);
  const [serverProBlocked, setServerProBlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [exercise, setExercise] = useState<AiListeningExercise | null>(null);

  const [speed, setSpeed] = useState<number>(0.95);
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [showScript, setShowScript] = useState(false);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  const stopPlayback = useCallback(() => {
    setIsPlayingAll(false);
    setPlayingIdx(null);
    stopJapaneseAudio();
  }, []);

  useEffect(() => {
    return () => {
      stopJapaneseAudio();
    };
  }, []);

  const handleGenerate = async () => {
    if (!session?.accessToken) return;
    stopPlayback();
    setLoading(true);
    setErrorMsg(null);
    setServerProBlocked(false);
    setSelectedAnswers({});
    setSubmittedQuiz(false);
    setShowScript(false);

    try {
      const res = await apiPost<AiListeningExercise>(
        "/ai/listening-generate",
        {
          level,
          topic: topic.trim() || undefined,
          includeWeakWords,
        },
        session.accessToken,
      );
      setExercise(res.data);
    } catch (err) {
      if (err instanceof ApiError && err.statusCode === 403) {
        setServerProBlocked(true);
      } else {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : "聴解問題の生成に失敗しました。もう一度お試しください。",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePlayDialogue = async () => {
    if (!exercise || exercise.dialogue.length === 0) return;
    if (isPlayingAll) {
      stopPlayback();
      return;
    }

    unlockAudioPlayback();
    setIsPlayingAll(true);

    for (let i = 0; i < exercise.dialogue.length; i++) {
      setPlayingIdx(i);
      const line = exercise.dialogue[i];
      await speakJapanese(line.jp, speed, { gender: line.gender });
      // Respect user cancellation
      let canceled = false;
      setIsPlayingAll((curr) => {
        if (!curr) canceled = true;
        return curr;
      });
      if (canceled) break;
    }

    setPlayingIdx(null);
    setIsPlayingAll(false);
  };

  const correctTotal = exercise
    ? exercise.questions.filter((q) => selectedAnswers[q.id] === q.correctAnswer).length
    : 0;

  if (status === "loading") {
    return (
      <div className="flex min-h-[220px] items-center justify-center rounded-3xl border border-[#e4dfd1] bg-[#fbfaf7] p-6 text-xs text-[#666e67]">
        Đang kiểm tra quyền truy cập Haru Pro...
      </div>
    );
  }

  if (!session?.accessToken) {
    return (
      <div className="flex min-h-[260px] items-center justify-center rounded-3xl border border-[#dfcfad] bg-[#faf6eb]/70 p-6">
        <div className="w-full max-w-md rounded-2xl border border-[#e2dac8] bg-white p-6 text-center shadow-sm">
          <Badge variant="warning" className="mb-2">
            <Crown className="mr-1 h-3 w-3" /> HARU PRO EXCLUSIVE
          </Badge>
          <h3 className="text-base font-bold text-[#1c241e]">
            AI Sinh Bài Nghe 100% Tiếng Nhật (N5 → N1)
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#586059]">
            Đăng nhập bằng tài khoản <strong>Haru Pro</strong> để mở khóa phòng luyện nghe JLPT hoàn toàn bằng tiếng Nhật theo chủ đề &amp; từ vựng SRS của riêng bạn.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link href="/login">
              <Button size="sm">Đăng nhập</Button>
            </Link>
            <Link href="/pricing">
              <Button size="sm" variant="outline">
                Xem gói Haru Pro
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!canUseListeningPro || serverProBlocked) {
    return (
      <ProPaywallCard
        title="AI Sinh Bài Nghe 100% Tiếng Nhật chỉ dành cho Haru Pro"
        description="Nâng cấp Haru Pro để AI tự sáng tác hội thoại & đề trắc nghiệm nghe hiểu chuẩn JLPT N5 → N1 hoàn toàn bằng tiếng Nhật, tích hợp từ vựng bạn hay quên."
      />
    );
  }

  return (
    <div className="space-y-6">
      <Card className="border-[#d6e2d3] bg-gradient-to-br from-[#ffffff] via-[#fbfaf7] to-[#f2f6ef]">
        <CardHeader className="border-b border-[#ece7da] pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e7efe5] px-2.5 py-0.5 text-[11px] font-bold text-[#26563e]">
                <Crown className="h-3.5 w-3.5 text-[#b58939]" />
                HARU PRO · 100% 日本語聴解 (N5 → N1)
              </div>
              <CardTitle className="text-lg">
                AI 聴解問題ジェネレーター（完全日本語モード）
              </CardTitle>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#626b63]">レベル:</span>
            {LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setManualLevel(lv)}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer",
                  level === lv
                    ? "bg-[#26563e] text-white shadow-2xs"
                    : "border border-[#e2ddd0] bg-white text-[#4f5851] hover:bg-[#f2efe6]",
                )}
              >
                JLPT {lv}
              </button>
            ))}

            {session?.accessToken && (
              <label className="ml-auto flex cursor-pointer items-center gap-2 py-1 text-xs font-semibold text-[#26563e]">
                <input
                  type="checkbox"
                  checked={includeWeakWords}
                  onChange={(e) => setIncludeWeakWords(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#26563e]"
                />
                SRS復習語彙を優先出題
              </label>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TOPIC_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTopic(preset)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer",
                  topic === preset
                    ? "border-[#26563e] bg-[#eef5ec] font-bold text-[#26563e]"
                    : "border-[#e4dfd1] bg-white text-[#5c655d] hover:bg-[#f6f4ed]",
                )}
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="テーマを入力してください（例：有給休暇の申請、部屋探し、病院...）"
              className="h-10.5 w-full min-w-0 flex-1 rounded-xl border border-[#e0dacc] bg-white px-3.5 text-base text-[#1a231c] placeholder:text-xs focus:border-[#26563e] focus:outline-none sm:h-10 sm:text-sm sm:placeholder:text-sm"
            />
            <Button
              type="button"
              onClick={() => void handleGenerate()}
              disabled={loading}
              className="h-10.5 w-full px-5 sm:h-10 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  聴解問題を作成中...
                </>
              ) : (
                <>
                  <Headphones className="h-4 w-4" />
                  新しい聴解問題を作成
                </>
              )}
            </Button>
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-rose-600">{errorMsg}</p>
          )}
        </CardContent>
      </Card>

      {exercise && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Audio Player + Vocabulary + Script */}
          <Card className="lg:col-span-6">
            <CardHeader className="border-b border-[#efede6] pb-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Badge variant="primary">JLPT {exercise.level}</Badge>
                  <CardTitle className="mt-1.5 text-base">{exercise.title}</CardTitle>
                </div>
                <span className="text-[11px] font-medium text-[#7a827b]">
                  {exercise.speakers.join(" & ")}
                </span>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 pt-4">
              {/* Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#dce6da] bg-[#f7faf6] p-3">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => void handlePlayDialogue()}
                  variant={isPlayingAll ? "outline" : "default"}
                >
                  {isPlayingAll ? (
                    <>
                      <Square className="h-3.5 w-3.5" /> 停止
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" /> 会話をすべて再生
                    </>
                  )}
                </Button>

                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-[#626b63]">速度:</span>
                  {[0.75, 0.95, 1.15].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setSpeed(r)}
                      className={cn(
                        "rounded-lg px-2 py-1 text-[11px] font-bold cursor-pointer",
                        speed === r
                          ? "bg-[#26563e] text-white"
                          : "bg-white text-[#545d55] hover:bg-[#e7efe5]",
                      )}
                    >
                      {r}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Used Vocab Chips - 100% Japanese */}
              {exercise.usedVocab.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold tracking-wider text-[#626b63]">
                    キーワード語彙
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {exercise.usedVocab.map((v) => (
                      <button
                        key={v.word}
                        type="button"
                        onClick={() => void speakJapanese(v.reading || v.word, speed)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#e4dfd1] bg-[#fbfaf7] px-2 py-1 text-xs hover:border-[#26563e] cursor-pointer"
                      >
                        <Volume2 className="h-3 w-3 text-[#26563e]" />
                        <strong>{v.word}</strong>
                        {v.reading && v.reading !== v.word && (
                          <span className="text-[#626b63]">（{v.reading}）</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Script Toggle */}
              <div className="flex items-center justify-between border-t border-[#efede6] pt-3">
                <span className="text-xs font-semibold text-[#545d55]">
                  対話スクリプト（全{exercise.dialogue.length}ターン）
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setShowScript((p) => !p)}
                >
                  {showScript ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> スクリプトを隠す
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> スクリプトを表示
                    </>
                  )}
                </Button>
              </div>

              <div className="space-y-2.5">
                {exercise.dialogue.map((line, idx) => {
                  const isCurrent = playingIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={cn(
                        "rounded-2xl border p-3 transition",
                        isCurrent
                          ? "border-2 border-[#26563e] bg-[#eef5ec]/90 shadow-2xs"
                          : "border-[#ebe6d9] bg-white",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#26563e]">
                          {line.speaker}
                        </span>
                        <SpeakButton
                          text={line.jp}
                          gender={line.gender}
                          rate={speed}
                        />
                      </div>
                      {showScript ? (
                        <div className="mt-1.5 space-y-1">
                          <div className="text-sm font-bold leading-relaxed text-[#1a231c]">
                            {line.jp}
                          </div>
                        </div>
                      ) : (
                        <div className="mt-1 text-xs italic text-[#8c948c]">
                          （音声のみで聞き取り練習中です。「スクリプトを表示」で確認できます）
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Listening Comprehension Questions - 100% Japanese */}
          <Card className="lg:col-span-6">
            <CardHeader className="border-b border-[#efede6] pb-3.5">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">
                  聴解確認テスト（全{exercise.questions.length}問）
                </CardTitle>
                {submittedQuiz && (
                  <Badge
                    variant={
                      correctTotal === exercise.questions.length
                        ? "success"
                        : "warning"
                    }
                  >
                    正解 {correctTotal}/{exercise.questions.length}
                  </Badge>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-4 pt-4">
              {exercise.questions.map((q, qIdx) => {
                const picked = selectedAnswers[q.id];
                const isCorrect = picked === q.correctAnswer;
                return (
                  <div
                    key={q.id}
                    className="space-y-2.5 rounded-2xl border border-[#ebe6d9] bg-[#fbfaf7] p-3.5"
                  >
                    <div className="text-xs font-bold text-[#1a231c]">
                      問{qIdx + 1}：{q.prompt}
                    </div>
                    <div className="space-y-1.5">
                      {q.options.map((opt) => {
                        const isPicked = picked === opt;
                        const isAnswer = opt === q.correctAnswer;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={submittedQuiz}
                            onClick={() =>
                              setSelectedAnswers((prev) => ({
                                ...prev,
                                [q.id]: opt,
                              }))
                            }
                            className={cn(
                              "flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer",
                              !submittedQuiz && isPicked &&
                                "border-[#26563e] bg-[#e7efe5] font-bold text-[#1a231c]",
                              !submittedQuiz && !isPicked &&
                                "border-[#e2ddd0] bg-white hover:border-[#9ebfa9]",
                              submittedQuiz && isAnswer &&
                                "border-emerald-500 bg-emerald-50 font-bold text-emerald-900",
                              submittedQuiz && isPicked && !isAnswer &&
                                "border-rose-400 bg-rose-50 text-rose-800",
                              submittedQuiz && !isPicked && !isAnswer &&
                                "border-[#ece7da] bg-white/60 text-[#626b63]",
                            )}
                          >
                            <span>{opt}</span>
                            {submittedQuiz && isAnswer && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                            )}
                            {submittedQuiz && isPicked && !isAnswer && (
                              <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {submittedQuiz && (
                      <div
                        className={cn(
                          "rounded-xl px-3 py-2 text-xs",
                          isCorrect
                            ? "bg-emerald-50 text-emerald-900"
                            : "bg-amber-50 text-amber-900",
                        )}
                      >
                        <strong>解説：</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-wrap gap-2 pt-1">
                {!submittedQuiz ? (
                  <Button
                    type="button"
                    onClick={() => {
                      setSubmittedQuiz(true);
                      setShowScript(true);
                    }}
                    disabled={
                      Object.keys(selectedAnswers).length < exercise.questions.length
                    }
                    className="w-full"
                  >
                    採点してスクリプトを確認する
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => void handleGenerate()}
                    className="w-full"
                  >
                    <Sparkles className="h-4 w-4" />
                    次の聴解問題を作成する
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

