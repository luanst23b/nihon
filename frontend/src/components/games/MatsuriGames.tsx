"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Flame,
  Heart,
  HelpCircle,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Sparkles,
  Timer,
  Trophy,
  Volume2,
  XCircle,
  Zap,
} from "lucide-react";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { celebrateBambooSakura } from "@/lib/celebrate-motion";
import { playGameSfx } from "@/lib/game-sfx";
import { speakJapanese } from "@/lib/japanese";
import { cn } from "@/lib/utils";
import type { Grammar, Vocabulary } from "@/types";

function shuffleArray<T>(list: readonly T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ==========================================================================
 * 1. SPEED REFLEX RUSH (ĐẤU TRƯỜNG TỐC ĐỘ JP <-> VI)
 * ========================================================================== */
interface RushRound {
  target: Vocabulary;
  options: Vocabulary[];
}

function buildRushRound(items: Vocabulary[], excludeId?: string): RushRound | null {
  if (items.length < 4) return null;
  const candidates = items.filter((i) => i.id !== excludeId);
  const pool = candidates.length > 0 ? candidates : items;
  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = shuffleArray(
    items.filter(
      (i) => i.id !== target.id && i.meaningVi !== target.meaningVi,
    ),
  ).slice(0, 3);
  if (distractors.length < 3) return null;
  return {
    target,
    options: shuffleArray([target, ...distractors]),
  };
}

export function SpeedRushGame({
  items,
  onEarnXp,
}: {
  items: Vocabulary[];
  onEarnXp?: (xp: number) => void;
}) {
  const [direction, setDirection] = useState<"jp-vi" | "vi-jp">("jp-vi");
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [phase, setPhase] = useState<"ready" | "playing" | "finished">("ready");
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [hearts, setHearts] = useState(3);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [round, setRound] = useState<RushRound | null>(null);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    const saved = Number(localStorage.getItem("haru_game_best_rush") || "0");
    return Number.isFinite(saved) ? saved : 0;
  });

  const nextTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setPhase("finished");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  const finishGame = useCallback(
    (finalScore: number) => {
      setPhase("finished");
      if (finalScore > bestScore) {
        setBestScore(finalScore);
        if (typeof window !== "undefined") {
          localStorage.setItem("haru_game_best_rush", String(finalScore));
        }
      }
      if (finalScore >= 40) {
        playGameSfx("win");
        void celebrateBambooSakura("soft");
      }
    },
    [bestScore],
  );

  const startGame = () => {
    if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
    const first = buildRushRound(items);
    setRound(first);
    setPickedId(null);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setHearts(3);
    setSecondsLeft(45);
    setAnsweredCount(0);
    setCorrectCount(0);
    setPhase("playing");
    if (first && autoSpeak) {
      void speakJapanese(first.target.reading || first.target.word);
    }
  };

  const handleChoose = useCallback(
    (option: Vocabulary) => {
      if (phase !== "playing" || !round || pickedId) return;
      setPickedId(option.id);
      setAnsweredCount((c) => c + 1);
      const isCorrect = option.id === round.target.id;

      let nextHearts = hearts;
      let nextScore = score;

      if (isCorrect) {
        const nextCombo = combo + 1;
        const mult = nextCombo >= 5 ? 3 : nextCombo >= 3 ? 2 : 1;
        const gained = 10 * mult;
        nextScore = score + gained;
        setScore(nextScore);
        setCombo(nextCombo);
        setBestCombo((b) => Math.max(b, nextCombo));
        setCorrectCount((c) => c + 1);
        onEarnXp?.(gained);
        playGameSfx(nextCombo >= 3 ? "combo" : "correct");
        if (autoSpeak && direction === "vi-jp") {
          void speakJapanese(round.target.reading || round.target.word);
        }
      } else {
        nextHearts = hearts - 1;
        setHearts(nextHearts);
        setCombo(0);
        playGameSfx("wrong");
      }

      if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
      nextTimerRef.current = setTimeout(() => {
        if (nextHearts <= 0) {
          finishGame(nextScore);
          return;
        }
        const nextRound = buildRushRound(items, round.target.id);
        setRound(nextRound);
        setPickedId(null);
        if (nextRound && autoSpeak && direction === "jp-vi") {
          void speakJapanese(nextRound.target.reading || nextRound.target.word);
        }
      }, isCorrect ? 420 : 880);
    },
    [
      autoSpeak,
      combo,
      direction,
      finishGame,
      hearts,
      items,
      onEarnXp,
      phase,
      pickedId,
      round,
      score,
    ],
  );

  // Number key shortcuts 1..4 for desktop speed players
  useEffect(() => {
    if (phase !== "playing" || !round) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opt = round.options[idx];
        if (opt) {
          e.preventDefault();
          handleChoose(opt);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, round, handleChoose]);

  if (items.length < 4) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-sm text-[#5c636a]">
          Cần tối thiểu 4 từ vựng trong bộ lọc hiện tại để mở Đấu trường Tốc độ.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden border-[#e5dac5] bg-white/95">
      <CardContent className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#1b2228]">
              <Zap className="h-5 w-5 text-[#c9372c]" />
              Săn Chữ Tốc Độ (45 giây · 3 Mạng)
            </h2>
            <p className="text-xs text-[#5c636a]">
              Giữ chuỗi đúng liên tiếp để nhân điểm x2, x3! Có thể bấm phím 1–4 trên máy tính.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setDirection((d) => (d === "jp-vi" ? "vi-jp" : "jp-vi"))
              }
              className="rounded-xl border border-[#e5dac5] bg-[#faf5ea] px-3 py-1.5 text-xs font-extrabold text-[#1b2228] transition hover:border-[#cfa96b] cursor-pointer"
            >
              Chế độ: {direction === "jp-vi" ? "Nhật → Việt" : "Việt → Nhật"}
            </button>
            <button
              type="button"
              onClick={() => setAutoSpeak((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer",
                autoSpeak
                  ? "border-[#b5d8c9] bg-[#e9f5ef] text-[#1e6b52]"
                  : "border-[#e5dac5] bg-white text-[#5c636a]",
              )}
            >
              <Volume2 className="h-3.5 w-3.5" />
              {autoSpeak ? "Tự phát âm" : "Tắt âm"}
            </button>
          </div>
        </div>

        {phase === "ready" && (
          <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-[#e2dcd0] bg-white px-5 py-9 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#f0d0cb] bg-[#fdf3f1] text-[#c9372c]">
              <Zap className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <div className="text-lg font-bold text-[#171c21]">
                Sẵn sàng thử thách {items.length} từ vựng?
              </div>
              <p className="max-w-md text-xs text-[#5c636a] sm:text-sm">
                Bạn có 45 giây và 3 trái tim Sakura. Trả lời đúng càng nhanh liên tiếp, combo x2/x3 điểm càng bùng nổ!
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold text-[#5c636a]">
              <Badge variant="warning">Kỷ lục hiện tại: {bestScore} điểm</Badge>
              <Badge variant="primary">Nguồn: {items.length} từ vựng</Badge>
            </div>
            <Button variant="vermilion" size="lg" onClick={startGame}>
              <Zap className="h-4 w-4" /> Bắt đầu ngay (45s)
            </Button>
          </div>
        )}

        {phase === "playing" && round && (
          <div className="space-y-5">
            {/* HUD */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#e2dcd0] bg-[#fbfaf7] px-4 py-2.5">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-xs font-black",
                    secondsLeft <= 10
                      ? "animate-pulse border-[#c9372c] bg-[#fff2f0] text-[#c9372c]"
                      : "border-[#b5d8c9] bg-[#e9f5ef] text-[#1e6b52]",
                  )}
                >
                  <Timer className="h-3.5 w-3.5" />
                  {secondsLeft}s
                </span>

                <div className="flex items-center gap-1" aria-label={`Còn ${hearts} mạng`}>
                  {[0, 1, 2].map((idx) => (
                    <Heart
                      key={idx}
                      className={cn(
                        "h-4.5 w-4.5 transition",
                        idx < hearts
                          ? "fill-[#c9372c] text-[#c9372c]"
                          : "text-[#e5dac5]",
                      )}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {combo >= 2 && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#f2c4be] bg-[#fff2f0] px-2.5 py-0.5 text-xs font-black text-[#c9372c]">
                    <Flame className="h-3.5 w-3.5" />
                    Combo x{combo >= 5 ? 3 : combo >= 3 ? 2 : 1} ({combo})
                  </span>
                )}
                <Badge variant="warning" className="text-xs font-black">
                  Điểm: {score}
                </Badge>
              </div>
            </div>

            {/* 3D Interactive Stage Prompt Box + Mascot Cheer */}
            <div className="[perspective:1200px]">
              <div
                className={cn(
                  "relative overflow-hidden rounded-3xl border border-b-[5px] p-6 text-center transition-all duration-300 [transform-style:preserve-3d] hover:[transform:rotateX(3deg)_rotateY(-2deg)]",
                  combo >= 3
                    ? "border-[#c9372c] border-b-[#9a2319] bg-gradient-to-br from-[#fffdf8] via-[#fff2f0] to-[#fde5e1] shadow-[0_18px_36px_-14px_rgba(201,55,44,0.35)]"
                    : "border-[#e5dac5] border-b-[#cfa96b] bg-gradient-to-br from-white via-[#fffcf6] to-[#fff4f2] shadow-[0_14px_28px_-14px_rgba(27,34,40,0.18)]",
                )}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e5dac5] bg-white/90 px-2.5 py-0.5 text-[10.5px] font-black text-[#1e6b52]">
                    <span>{combo >= 5 ? "FEVER x3!" : combo >= 3 ? "COMBO x2!" : `Cấp ${round.target.level}`}</span>
                  </div>
                  {combo >= 2 && (
                    <span className="animate-bounce rounded-full bg-[#c9372c] px-2.5 py-0.5 text-[10px] font-black text-white shadow-xs">
                      Chuỗi {combo} siêu đỉnh!
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-center gap-2 text-[11px] font-extrabold tracking-widest text-[#5c636a] uppercase">
                  <span>{round.target.level}</span>
                  {direction === "jp-vi" && (
                    <SpeakButton
                      text={round.target.reading || round.target.word}
                      size="sm"
                    />
                  )}
                </div>

                {direction === "jp-vi" ? (
                  <div className="mt-2 space-y-1">
                    <div className="text-3xl font-black text-[#1b2228] sm:text-4xl">
                      {round.target.word}
                    </div>
                    {round.target.reading && round.target.reading !== round.target.word && (
                      <div className="text-sm font-semibold text-[#1e6b52]">
                        {round.target.reading}
                      </div>
                    )}
                    {round.target.sinoVi && (
                      <div className="text-xs font-bold text-[#8d5c16]">
                        Hán Việt: {round.target.sinoVi}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-3 text-2xl font-black text-[#1b2228] sm:text-3xl">
                    {round.target.meaningVi}
                  </div>
                )}
              </div>
            </div>

            {/* 4 Options 3D Arcade Keycaps */}
            <div className="grid gap-3 sm:grid-cols-2">
              {round.options.map((opt, idx) => {
                const isTarget = opt.id === round.target.id;
                const showResult = Boolean(pickedId);
                const isSelectedWrong = pickedId === opt.id && !isTarget;
                const isHighlightedCorrect = showResult && isTarget;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(pickedId)}
                    onClick={() => handleChoose(opt)}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-2xl border border-b-[5px] px-4 py-3.5 text-left transition-all duration-150 cursor-pointer active:translate-y-1 active:border-b",
                      isHighlightedCorrect
                        ? "border-[#1e6b52] border-b-[#124534] bg-[#e9f5ef] text-[#15523e] -translate-y-0.5 shadow-md"
                        : isSelectedWrong
                          ? "border-[#c9372c] border-b-[#8b1f17] bg-[#fff2f0] text-[#9e261d]"
                          : "border-[#e5dac5] border-b-[#d2bf9f] bg-white hover:-translate-y-0.5 hover:border-[#cfa96b] hover:bg-[#fffdf8] hover:shadow-sm",
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#e5dac5] bg-[#faf5ea] text-xs font-black text-[#5c636a]">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-extrabold text-[#1b2228] sm:text-base">
                          {direction === "jp-vi" ? opt.meaningVi : opt.word}
                        </div>
                        {direction === "vi-jp" && opt.reading !== opt.word && (
                          <div className="text-xs text-[#1e6b52]">{opt.reading}</div>
                        )}
                      </div>
                    </div>
                    {isHighlightedCorrect && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1e6b52]" />
                    )}
                    {isSelectedWrong && (
                      <XCircle className="h-5 w-5 shrink-0 text-[#c9372c]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {phase === "finished" && (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-[#e5dac5] bg-gradient-to-br from-white via-[#fffcf6] to-[#e9f5ef]/55 px-5 py-8 text-center">
            <Trophy className="h-12 w-12 text-[#c6973c]" />
            <div className="space-y-1">
              <div className="text-2xl font-black text-[#1b2228]">
                Tổng điểm: {score}
              </div>
              <div className="text-xs font-semibold text-[#5c636a] sm:text-sm">
                Trả lời đúng {correctCount}/{answeredCount} câu · Combo cao nhất: {bestCombo} · Kỷ lục: {bestScore}
              </div>
            </div>
            <Button variant="vermilion" onClick={startGame}>
              <RefreshCw className="h-4 w-4" /> Chơi lại vòng mới
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ==========================================================================
 * 2. TOKYO AUDIO CATCH (NGHE CHUẨN & BẮT CHỮ NHẬT)
 * ========================================================================== */
export function AudioCatchGame({
  items,
  onEarnXp,
}: {
  items: Vocabulary[];
  onEarnXp?: (xp: number) => void;
}) {
  const [roundSeed, setRoundSeed] = useState(0);
  const [rounds, setRounds] = useState<RushRound[]>(() => {
    if (items.length < 4) return [];
    return shuffleArray(items)
      .slice(0, Math.min(8, items.length))
      .map((target) => {
        const distractors = shuffleArray(
          items.filter((i) => i.id !== target.id && i.word !== target.word),
        ).slice(0, 3);
        return {
          target,
          options: shuffleArray([target, ...distractors]),
        };
      });
  });
  const [qIdx, setQIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showKanaHint, setShowKanaHint] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const rebuild = () => {
    if (items.length < 4) return;
    const nextRounds = shuffleArray(items)
      .slice(0, Math.min(8, items.length))
      .map((target) => {
        const distractors = shuffleArray(
          items.filter((i) => i.id !== target.id && i.word !== target.word),
        ).slice(0, 3);
        return {
          target,
          options: shuffleArray([target, ...distractors]),
        };
      });
    setRounds(nextRounds);
    setQIdx(0);
    setSelectedId(null);
    setShowKanaHint(false);
    setScore(0);
    setDone(false);
    setRoundSeed((s) => s + 1);
    const first = nextRounds[0];
    if (first) void speakJapanese(first.target.reading || first.target.word, 0.94);
  };

  if (items.length < 4 || rounds.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-sm text-[#5c636a]">
          Cần tối thiểu 4 từ vựng có phát âm để chơi Nghe &amp; Bắt Chữ.
        </CardContent>
      </Card>
    );
  }

  if (done) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
          <HaruSticker id="sakura" size="lg" />
          <div className="text-2xl font-black text-[#1b2228]">
            Hoàn thành: {score}/{rounds.length} câu nghe chuẩn!
          </div>
          <p className="text-xs text-[#5c636a]">
            Luyện tai nghe phân biệt phát âm &amp; từ vựng giúp tăng phản xạ phần Nghe hiểu JLPT.
          </p>
          <Button onClick={rebuild}>
            <RefreshCw className="h-4 w-4" /> Thử bộ nghe mới
          </Button>
        </CardContent>
      </Card>
    );
  }

  const current = rounds[qIdx] ?? rounds[0];

  const handleSelect = (opt: Vocabulary) => {
    if (selectedId) return;
    setSelectedId(opt.id);
    if (opt.id === current.target.id) {
      setScore((s) => s + 1);
      onEarnXp?.(15);
      playGameSfx("correct");
    } else {
      playGameSfx("wrong");
    }
  };

  return (
    <Card key={roundSeed}>
      <CardContent className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#1b2228]">
              <Volume2 className="h-5 w-5 text-[#1e6b52]" />
              Nghe Chuẩn &amp; Bắt Chữ (Listening Catch)
            </h2>
            <p className="text-xs text-[#5c636a]">
              Nghe giọng đọc bản xứ và chọn đúng từ tiếng Nhật tương ứng.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="primary">
              Câu {qIdx + 1}/{rounds.length}
            </Badge>
            <Badge variant="warning">Đúng: {score}</Badge>
          </div>
        </div>

        {/* Audio Studio Box */}
        <div className="rounded-3xl border border-[#b5d8c9] bg-gradient-to-br from-white via-[#f5fbf8] to-[#e9f5ef] p-6 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              onClick={() =>
                void speakJapanese(current.target.reading || current.target.word, 0.96)
              }
            >
              <Volume2 className="h-4.5 w-4.5" /> Nghe tốc độ chuẩn (1.0x)
            </Button>
            <Button
              size="default"
              variant="outline"
              onClick={() =>
                void speakJapanese(current.target.reading || current.target.word, 0.72)
              }
            >
              Nghe chậm (0.72x)
            </Button>
            <button
              type="button"
              onClick={() => setShowKanaHint((v) => !v)}
              className="inline-flex items-center gap-1 rounded-xl border border-[#e5dac5] bg-white px-3 py-2 text-xs font-bold text-[#5c636a] hover:border-[#cfa96b] cursor-pointer"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              {showKanaHint ? "Ẩn gợi ý" : "Gợi ý Kana / Nghĩa"}
            </button>
          </div>

          {showKanaHint && (
            <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-[#e5dac5] bg-white px-4 py-2 text-xs font-bold text-[#1b2228] shadow-2xs">
              <span>Đọc là: {current.target.reading}</span>
              <span className="text-[#c9372c]">·</span>
              <span className="text-[#5c636a]">Nghĩa: {current.target.meaningVi}</span>
            </div>
          )}
        </div>

        {/* Choices */}
        <div className="grid gap-3 sm:grid-cols-2">
          {current.options.map((opt) => {
            const isCorrect = selectedId && opt.id === current.target.id;
            const isWrong = selectedId === opt.id && opt.id !== current.target.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(selectedId)}
                onClick={() => handleSelect(opt)}
                className={cn(
                  "rounded-2xl border px-4 py-4 text-left transition cursor-pointer shadow-[0_3px_0_#e8dfd0] active:translate-y-0.5 active:shadow-none",
                  isCorrect
                    ? "border-[#1e6b52] bg-[#e9f5ef] text-[#15523e] shadow-[0_3px_0_#a7d4bf]"
                    : isWrong
                      ? "border-[#c9372c] bg-[#fff2f0] text-[#9e261d] shadow-[0_3px_0_#f2c4be]"
                      : "border-[#e5dac5] bg-white hover:border-[#1e6b52]",
                )}
              >
                <div className="text-lg font-black text-[#1b2228]">{opt.word}</div>
                {selectedId ? (
                  <div className="mt-1 text-xs font-semibold text-[#5c636a]">
                    {opt.reading} — {opt.meaningVi}
                  </div>
                ) : (
                  <div className="mt-0.5 text-xs text-[#7c838a]">{opt.level}</div>
                )}
              </button>
            );
          })}
        </div>

        {selectedId && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e5dac5] pt-3">
            <div className="text-xs font-bold text-[#1b2228]">
              Đáp án chuẩn:{" "}
              <span className="text-[#1e6b52]">
                {current.target.word} ({current.target.reading})
              </span>{" "}
              — {current.target.meaningVi}
            </div>
            <Button
              size="sm"
              onClick={() => {
                if (qIdx + 1 >= rounds.length) {
                  setDone(true);
                  playGameSfx("win");
                  void celebrateBambooSakura("soft");
                } else {
                  const nextIdx = qIdx + 1;
                  setQIdx(nextIdx);
                  setSelectedId(null);
                  setShowKanaHint(false);
                  const nextItem = rounds[nextIdx];
                  if (nextItem) {
                    void speakJapanese(
                      nextItem.target.reading || nextItem.target.word,
                      0.96,
                    );
                  }
                }
              }}
            >
              {qIdx + 1 >= rounds.length ? "Xem kết quả" : "Câu tiếp theo →"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ==========================================================================
 * 3. TORII SENTENCE BRIDGE (GHÉP CÂU NGỮ PHÁP & TRỢ TỪ)
 * ========================================================================== */
interface SentencePuzzle {
  id: string;
  level: string;
  pattern: string;
  vi: string;
  chunks: string[];
  fullJp: string;
}

const FALLBACK_SENTENCE_PUZZLES: SentencePuzzle[] = [
  {
    id: "sb-1",
    level: "N5",
    pattern: "A は B です",
    vi: "Tôi là học sinh trường tiếng Nhật.",
    chunks: ["わたし", "は", "にほんごがっこう", "の", "がくせい", "です。"],
    fullJp: "わたしはにほんごがっこうのがくせいです。",
  },
  {
    id: "sb-2",
    level: "N5",
    pattern: "Địa điểm へ 行きます",
    vi: "Ngày mai tôi đi Tokyo bằng tàu điện.",
    chunks: ["あした", "でんしゃ", "で", "とうきょう", "へ", "いきます。"],
    fullJp: "あしたでんしゃでとうきょうへいきます。",
  },
  {
    id: "sb-3",
    level: "N5",
    pattern: "V て います",
    vi: "Bây giờ anh ấy đang đọc sách ở thư viện.",
    chunks: ["いま", "かれ", "は", "としょかん", "で", "ほんをよんでいます。"],
    fullJp: "いまかれはとしょかんでほんをよんでいます。",
  },
  {
    id: "sb-4",
    level: "N4",
    pattern: "V たことがあります",
    vi: "Tôi đã từng leo núi Phú Sĩ một lần.",
    chunks: ["わたし", "は", "ふじさん", "に", "のぼった", "ことがあります。"],
    fullJp: "わたしはふじさんにのぼったことがあります。",
  },
  {
    id: "sb-5",
    level: "N4",
    pattern: "～ようにしています",
    vi: "Mỗi ngày tôi cố gắng học từ vựng mới.",
    chunks: ["まいにち", "あたらしい", "たんご", "を", "おぼえる", "ようにしています。"],
    fullJp: "まいにちあたらしいたんごをおぼえるようにしています。",
  },
  {
    id: "sb-6",
    level: "N3",
    pattern: "～おかげで",
    vi: "Nhờ có thầy giáo mà tiếng Nhật đã giỏi lên.",
    chunks: ["せんせい", "の", "おかげで", "にほんご", "が", "じょうずになりました。"],
    fullJp: "せんせいのおかげでにほんごがじょうずになりました。",
  },
];

function splitJapaneseSentenceIntoChunks(jp: string): string[] | null {
  const clean = jp.replace(/\s+/g, "").trim();
  if (clean.length < 8 || clean.length > 42) return null;
  // Split after common Japanese particles while keeping short natural segments
  const rough = clean
    .split(/(は|が|を|に|へ|で|と|も|の|から|まで)/g)
    .filter((s) => s.length > 0);
  if (rough.length < 4 || rough.length > 9) return null;
  return rough;
}

function buildSentencePuzzles(grammarItems: Grammar[]): SentencePuzzle[] {
  const built: SentencePuzzle[] = [];
  for (const g of grammarItems) {
    if (!Array.isArray(g.examples) || g.examples.length === 0) continue;
    for (const ex of g.examples.slice(0, 1)) {
      const chunks = splitJapaneseSentenceIntoChunks(ex.jp);
      if (chunks && chunks.length >= 4) {
        built.push({
          id: `${g.id}-${built.length}`,
          level: g.level,
          pattern: g.pattern,
          vi: ex.vi,
          chunks,
          fullJp: chunks.join(""),
        });
      }
    }
    if (built.length >= 8) break;
  }
  return built.length >= 3 ? built : FALLBACK_SENTENCE_PUZZLES;
}

export function SentenceBridgeGame({
  grammarItems,
  onEarnXp,
}: {
  grammarItems: Grammar[];
  onEarnXp?: (xp: number) => void;
}) {
  const [puzzles] = useState<SentencePuzzle[]>(() =>
    buildSentencePuzzles(grammarItems),
  );
  const [idx, setIdx] = useState(0);
  const current = puzzles[idx % puzzles.length];

  const [pool, setPool] = useState<{ id: number; text: string }[]>(() =>
    shuffleArray(current.chunks.map((text, i) => ({ id: i, text }))),
  );
  const [picked, setPicked] = useState<{ id: number; text: string }[]>([]);
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [solvedCount, setSolvedCount] = useState(0);

  const loadPuzzle = (nextIdx: number) => {
    const target = puzzles[nextIdx % puzzles.length];
    setIdx(nextIdx);
    setPool(shuffleArray(target.chunks.map((text, i) => ({ id: i, text }))));
    setPicked([]);
    setStatus("idle");
  };

  const handlePickTile = (tile: { id: number; text: string }) => {
    if (status === "correct") return;
    setStatus("idle");
    playGameSfx("pop");
    setPool((prev) => prev.filter((x) => x.id !== tile.id));
    setPicked((prev) => [...prev, tile]);
  };

  const handleRemoveTile = (tile: { id: number; text: string }) => {
    if (status === "correct") return;
    setStatus("idle");
    playGameSfx("pop");
    setPicked((prev) => prev.filter((x) => x.id !== tile.id));
    setPool((prev) => [...prev, tile]);
  };

  const handleCheck = () => {
    const attempt = picked.map((t) => t.text).join("");
    if (attempt === current.fullJp) {
      setStatus("correct");
      setSolvedCount((c) => c + 1);
      onEarnXp?.(20);
      playGameSfx("combo");
      void speakJapanese(current.fullJp);
      void celebrateBambooSakura("soft");
    } else {
      setStatus("wrong");
      playGameSfx("wrong");
    }
  };

  return (
    <Card>
      <CardContent className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#1b2228]">
              <Sparkles className="h-5 w-5 text-[#c9372c]" />
              Cầu Ghép Câu Trợ Từ &amp; Ngữ Pháp
            </h2>
            <p className="text-xs text-[#5c636a]">
              Chạm từng mảnh chữ &amp; trợ từ theo đúng trật tự câu tiếng Nhật tự nhiên.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="primary">
              Câu {(idx % puzzles.length) + 1}/{puzzles.length}
            </Badge>
            <Badge variant="warning">Hoàn thành: {solvedCount}</Badge>
          </div>
        </div>

        {/* Prompt */}
        <div className="rounded-3xl border border-[#e5dac5] bg-gradient-to-br from-white via-[#fffdf9] to-[#fff5f4] p-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{current.level}</Badge>
            <span className="rounded-md border border-[#f2c4be] bg-[#fff2f0] px-2 py-0.5 text-xs font-extrabold text-[#c9372c]">
              Mẫu: {current.pattern}
            </span>
          </div>
          <div className="mt-3 text-base font-extrabold text-[#1b2228] sm:text-lg">
            “{current.vi}”
          </div>
        </div>

        {/* Answer Tray */}
        <div
          className={cn(
            "min-h-[74px] rounded-2xl border-2 border-dashed p-3.5 transition",
            status === "correct"
              ? "border-[#1e6b52] bg-[#e9f5ef]/75"
              : status === "wrong"
                ? "border-[#c9372c] bg-[#fff2f0]/80"
                : "border-[#dfd3bc] bg-[#faf5ea]/65",
          )}
        >
          {picked.length === 0 ? (
            <div className="flex h-10 items-center justify-center text-xs font-medium text-[#7c838a]">
              Bấm các thẻ bên dưới để ghép thành câu tiếng Nhật...
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {picked.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handleRemoveTile(tile)}
                  className="rounded-xl border border-[#1e6b52] bg-white px-3.5 py-2 text-sm font-extrabold text-[#1b2228] shadow-xs transition hover:bg-[#fff2f0] cursor-pointer"
                >
                  {tile.text}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Scrambled Pool */}
        <div className="flex flex-wrap justify-center gap-2.5 py-2">
          {pool.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => handlePickTile(tile)}
              className="rounded-xl border border-b-[3px] border-[#e5dac5] border-b-[#cfa96b] bg-white px-4 py-2 text-sm font-extrabold text-[#1b2228] transition hover:-translate-y-0.5 hover:border-[#c9372c] active:translate-y-0 cursor-pointer"
            >
              {tile.text}
            </button>
          ))}
        </div>

        {status === "correct" && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#a7d4bf] bg-[#e9f5ef] px-4 py-3 text-xs font-bold text-[#15523e]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
              <span>Chính xác tuyệt đối! Câu chuẩn: {current.fullJp}</span>
            </div>
            <SpeakButton text={current.fullJp} size="sm" />
          </div>
        )}

        {status === "wrong" && (
          <div className="flex items-center gap-2 rounded-2xl border border-[#f2c4be] bg-[#fff2f0] px-4 py-2.5 text-xs font-bold text-[#9e261d]">
            <XCircle className="h-4 w-4 shrink-0" />
            <span>Chưa khớp trợ từ hoặc vị trí từ rồi — thử sắp lại nhé!</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e5dac5] pt-3">
          <Button
            size="sm"
            variant="outline"
            onClick={() => loadPuzzle(idx)}
          >
            <RotateCcw className="h-3.5 w-3.5" /> Xếp lại câu này
          </Button>
          <div className="flex items-center gap-2">
            {status !== "correct" ? (
              <Button
                disabled={pool.length > 0}
                onClick={handleCheck}
              >
                Kiểm tra câu
              </Button>
            ) : (
              <Button
                variant="vermilion"
                onClick={() => loadPuzzle(idx + 1)}
              >
                Câu tiếp theo →
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ==========================================================================
 * 4. KANA DOJO 46 (PHẢN XẠ NHANH HIRAGANA / KATAKANA CHO NGƯỜI MỚI)
 * ========================================================================== */
const KANA_ITEMS: { hira: string; kata: string; romaji: string }[] = [
  { hira: "あ", kata: "ア", romaji: "a" },
  { hira: "い", kata: "イ", romaji: "i" },
  { hira: "う", kata: "ウ", romaji: "u" },
  { hira: "え", kata: "エ", romaji: "e" },
  { hira: "お", kata: "オ", romaji: "o" },
  { hira: "か", kata: "カ", romaji: "ka" },
  { hira: "き", kata: "キ", romaji: "ki" },
  { hira: "く", kata: "ク", romaji: "ku" },
  { hira: "け", kata: "ケ", romaji: "ke" },
  { hira: "こ", kata: "コ", romaji: "ko" },
  { hira: "さ", kata: "サ", romaji: "sa" },
  { hira: "し", kata: "シ", romaji: "shi" },
  { hira: "す", kata: "ス", romaji: "su" },
  { hira: "せ", kata: "セ", romaji: "se" },
  { hira: "そ", kata: "ソ", romaji: "so" },
  { hira: "た", kata: "タ", romaji: "ta" },
  { hira: "ち", kata: "チ", romaji: "chi" },
  { hira: "つ", kata: "ツ", romaji: "tsu" },
  { hira: "て", kata: "テ", romaji: "te" },
  { hira: "と", kata: "ト", romaji: "to" },
  { hira: "な", kata: "ナ", romaji: "na" },
  { hira: "に", kata: "ニ", romaji: "ni" },
  { hira: "ぬ", kata: "ヌ", romaji: "nu" },
  { hira: "ね", kata: "ネ", romaji: "ne" },
  { hira: "の", kata: "ノ", romaji: "no" },
  { hira: "は", kata: "ハ", romaji: "ha" },
  { hira: "ひ", kata: "ヒ", romaji: "hi" },
  { hira: "ふ", kata: "フ", romaji: "fu" },
  { hira: "へ", kata: "ヘ", romaji: "he" },
  { hira: "ほ", kata: "ホ", romaji: "ho" },
  { hira: "ま", kata: "マ", romaji: "ma" },
  { hira: "み", kata: "ミ", romaji: "mi" },
  { hira: "む", kata: "ム", romaji: "mu" },
  { hira: "め", kata: "メ", romaji: "me" },
  { hira: "も", kata: "モ", romaji: "mo" },
  { hira: "や", kata: "ヤ", romaji: "ya" },
  { hira: "ゆ", kata: "ユ", romaji: "yu" },
  { hira: "よ", kata: "ヨ", romaji: "yo" },
  { hira: "ら", kata: "ラ", romaji: "ra" },
  { hira: "り", kata: "リ", romaji: "ri" },
  { hira: "る", kata: "ル", romaji: "ru" },
  { hira: "れ", kata: "レ", romaji: "re" },
  { hira: "ろ", kata: "ロ", romaji: "ro" },
  { hira: "わ", kata: "ワ", romaji: "wa" },
  { hira: "を", kata: "ヲ", romaji: "o (wo)" },
  { hira: "ん", kata: "ン", romaji: "n" },
];

function nextKanaRound(excludeRomaji?: string) {
  const pool = KANA_ITEMS.filter((k) => k.romaji !== excludeRomaji);
  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = shuffleArray(
    KANA_ITEMS.filter((k) => k.romaji !== target.romaji),
  ).slice(0, 3);
  return {
    target,
    options: shuffleArray([target, ...distractors]),
  };
}

export function KanaDojoGame({ onEarnXp }: { onEarnXp?: (xp: number) => void }) {
  const [script, setScript] = useState<"hira" | "kata" | "both">("hira");
  const [playStyle, setPlayStyle] = useState<"quiz" | "flip3d">("quiz");
  const [cardFlipped, setCardFlipped] = useState(false);
  const [round, setRound] = useState(() => nextKanaRound());
  const [pickedRomaji, setPickedRomaji] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const choose = (opt: (typeof KANA_ITEMS)[number]) => {
    if (pickedRomaji) return;
    setPickedRomaji(opt.romaji);
    const glyph = script === "kata" ? round.target.kata : round.target.hira;
    void speakJapanese(glyph);
    if (opt.romaji === round.target.romaji) {
      const next = streak + 1;
      setStreak(next);
      onEarnXp?.(10);
      playGameSfx(next >= 4 ? "combo" : "correct");
    } else {
      setStreak(0);
      playGameSfx("wrong");
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setRound(nextKanaRound(round.target.romaji));
      setPickedRomaji(null);
    }, 650);
  };

  return (
    <Card>
      <CardContent className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-[#1b2228]">
              Dojo 46 Ký tự Hiragana &amp; Katakana 3D
            </h2>
            <p className="text-xs text-[#5c636a]">
              Phản xạ nhanh mặt chữ Kana hoặc bật chế độ Lật Thẻ 3D 360°.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "hira", label: "Hiragana" },
                { id: "kata", label: "Katakana" },
                { id: "both", label: "Cả 2 bảng" },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setScript(m.id)}
                className={cn(
                  "rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                  script === m.id
                    ? "border-[#c9372c] bg-[#fff2f0] text-[#c9372c]"
                    : "border-[#e5dac5] bg-white text-[#5c636a]",
                )}
              >
                {m.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                playGameSfx("flip");
                setPlayStyle((s) => (s === "quiz" ? "flip3d" : "quiz"));
                setCardFlipped(false);
              }}
              className={cn(
                "inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                playStyle === "flip3d"
                  ? "border-[#5b3b9c] bg-[#f2effb] text-[#5b3b9c]"
                  : "border-[#e5dac5] bg-[#faf5ea] text-[#1b2228]",
              )}
            >
              <RotateCw className="h-3.5 w-3.5" />
              {playStyle === "flip3d" ? "Đang bật Thẻ 3D" : "Lật Thẻ 3D"}
            </button>
            <Badge variant="warning" className="ml-1">
              Chuỗi đúng: {streak}
            </Badge>
          </div>
        </div>

        {playStyle === "flip3d" ? (
          <div className="space-y-4">
            <div className="mx-auto max-w-sm [perspective:1200px]">
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  const next = !cardFlipped;
                  setCardFlipped(next);
                  playGameSfx("flip");
                  if (next) void speakJapanese(round.target.hira);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    const next = !cardFlipped;
                    setCardFlipped(next);
                    playGameSfx("flip");
                  }
                }}
                className="relative h-64 w-full cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] focus:outline-none"
                style={{
                  transform: cardFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* Front Kana Face */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-[#e5dac5] bg-gradient-to-br from-[#ffffff] via-[#fffdf8] to-[#fff4f2] p-6 shadow-md [backface-visibility:hidden]">
                  <span className="text-[11px] font-extrabold tracking-widest text-[#9f7944] uppercase">
                    Bấm để lật 3D xem âm đọc
                  </span>
                  <div className="flex items-center justify-center gap-4">
                    {(script === "hira" || script === "both") && (
                      <span className="text-7xl font-black text-[#1b2228]">
                        {round.target.hira}
                      </span>
                    )}
                    {script === "both" && (
                      <span className="text-2xl font-bold text-[#cfa96b]">/</span>
                    )}
                    {(script === "kata" || script === "both") && (
                      <span className="text-7xl font-black text-[#1e6b52]">
                        {round.target.kata}
                      </span>
                    )}
                  </div>
                </div>

                {/* Back Romaji Answer Face */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-[#1e6b52] bg-gradient-to-br from-[#f2faf5] to-[#ffffff] p-6 shadow-lg [backface-visibility:hidden]"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <span className="rounded-full bg-[#1e6b52] px-3 py-0.5 text-xs font-extrabold text-white">
                    Đáp án Romaji
                  </span>
                  <div className="text-5xl font-black text-[#c9372c]">
                    {round.target.romaji}
                  </div>
                  <div className="text-sm font-bold text-[#1b2228]">
                    Hiragana: {round.target.hira} · Katakana: {round.target.kata}
                  </div>
                  <div onClick={(e) => e.stopPropagation()}>
                    <SpeakButton text={round.target.hira} size="sm" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  playGameSfx("pop");
                  setCardFlipped(false);
                  setRound(nextKanaRound(round.target.romaji));
                }}
              >
                <RefreshCw className="h-4 w-4" /> Ký tự tiếp theo (+5 XP)
              </Button>
              <Button
                variant="vermilion"
                onClick={() => {
                  playGameSfx("correct");
                  onEarnXp?.(5);
                  setStreak((s) => s + 1);
                  setCardFlipped(false);
                  setRound(nextKanaRound(round.target.romaji));
                }}
              >
                <CheckCircle2 className="h-4 w-4" /> Đã thuộc chữ này!
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="rounded-3xl border border-[#e5dac5] bg-gradient-to-br from-white via-[#fffdf9] to-[#fff5f6] py-8 text-center">
              <div className="flex items-center justify-center gap-4">
                {(script === "hira" || script === "both") && (
                  <span className="text-6xl font-black text-[#1b2228] sm:text-7xl">
                    {round.target.hira}
                  </span>
                )}
                {script === "both" && (
                  <span className="text-2xl font-bold text-[#cfa96b]">/</span>
                )}
                {(script === "kata" || script === "both") && (
                  <span className="text-6xl font-black text-[#1e6b52] sm:text-7xl">
                    {round.target.kata}
                  </span>
                )}
              </div>
              <div className="mt-3 flex justify-center">
                <SpeakButton text={round.target.hira} size="sm" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {round.options.map((opt) => {
                const isCorrect = pickedRomaji && opt.romaji === round.target.romaji;
                const isWrong =
                  pickedRomaji === opt.romaji && opt.romaji !== round.target.romaji;
                return (
                  <button
                    key={opt.romaji}
                    type="button"
                    disabled={Boolean(pickedRomaji)}
                    onClick={() => choose(opt)}
                    className={cn(
                      "rounded-2xl border border-b-[5px] py-4 text-center text-lg font-black transition-all duration-150 cursor-pointer active:translate-y-1 active:border-b",
                      isCorrect
                        ? "border-[#1e6b52] border-b-[#124534] bg-[#e9f5ef] text-[#15523e] -translate-y-0.5"
                        : isWrong
                          ? "border-[#c9372c] border-b-[#8b1f17] bg-[#fff2f0] text-[#9e261d]"
                          : "border-[#e5dac5] border-b-[#d2bf9f] bg-white text-[#1b2228] hover:-translate-y-0.5 hover:border-[#cfa96b]",
                    )}
                  >
                    {opt.romaji}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

