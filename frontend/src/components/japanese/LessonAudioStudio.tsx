"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpenText,
  CheckCircle2,
  Eye,
  EyeOff,
  Gauge,
  Headphones,
  MessageCircle,
  Mic,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  prefetchJapaneseSpeech,
  speakJapanese,
  stopJapaneseAudio,
  unlockAudioPlayback,
} from "@/lib/japanese";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { DialogueLine, DialogueScene, LessonPassage } from "@/types";
import { cn } from "@/lib/utils";

interface LessonAudioStudioProps {
  dialogue?: DialogueLine[];
  dialogues?: DialogueScene[];
  passage?: LessonPassage;
  mode?: "dialogue" | "passage" | "both";
}

const SPEEDS = [
  { value: 0.78, label: "0.75x Chậm" },
  { value: 0.98, label: "1.0x Chuẩn" },
  { value: 1.15, label: "1.15x Nhanh" },
];

export function LessonAudioStudio({
  dialogue = [],
  dialogues,
  passage,
  mode = "both",
}: LessonAudioStudioProps) {
  const scenes: DialogueScene[] =
    dialogues && dialogues.length > 0
      ? dialogues
      : dialogue.length > 0
        ? [
            {
              id: "default",
              title: "Cảnh 1: Hội thoại chính trong bài",
              context: "Luyện nghe & nhại lại hội thoại mẫu",
              lines: dialogue,
            },
          ]
        : [];

  const [sceneIdx, setSceneIdx] = useState(0);
  const [speed, setSpeed] = useState(0.98);
  const [showJp, setShowJp] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [loopScene, setLoopScene] = useState(false);
  const [shadowingMode, setShadowingMode] = useState(false);
  const [shadowWaiting, setShadowWaiting] = useState(false);

  const [activeDialogueLine, setActiveDialogueLine] = useState<number | null>(
    null,
  );
  const [activeParagraphIdx, setActiveParagraphIdx] = useState<number | null>(
    null,
  );
  const [playingTarget, setPlayingTarget] = useState<
    "dialogue" | "passage" | null
  >(null);

  // Mini blind-listening comprehension quiz inside active dialogue scene
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizLineIdx, setQuizLineIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);

  const playLockRef = useRef(false);
  const playGenRef = useRef(0);
  const loopRef = useRef(false);
  const shadowingRef = useRef(false);
  const speedRef = useRef(0.98);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const paraRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [prevResetKey, setPrevResetKey] = useState(
    `${scenes.length}:${passage?.titleJp ?? ""}`,
  );

  const resetKey = `${scenes.length}:${passage?.titleJp ?? ""}`;
  if (prevResetKey !== resetKey) {
    setPrevResetKey(resetKey);
    setSceneIdx(0);
    setPlayingTarget(null);
    setActiveDialogueLine(null);
    setActiveParagraphIdx(null);
    setShadowWaiting(false);
    setQuizOpen(false);
    setQuizLineIdx(0);
    setQuizPicked(null);
  }

  const stopAll = () => {
    playGenRef.current += 1;
    playLockRef.current = false;
    setPlayingTarget(null);
    setActiveDialogueLine(null);
    setActiveParagraphIdx(null);
    setShadowWaiting(false);
    stopJapaneseAudio();
  };

  useEffect(() => {
    return () => {
      playGenRef.current += 1;
      playLockRef.current = false;
      stopJapaneseAudio();
    };
  }, [resetKey]);

  const activeScene = scenes[sceneIdx] ?? scenes[0];

  const playDialogueFrom = async (startIdx = 0) => {
    if (!activeScene || activeScene.lines.length === 0) return;
    unlockAudioPlayback();
    stopAll();
    const myGen = playGenRef.current;
    playLockRef.current = true;
    setPlayingTarget("dialogue");

    let cur = Math.max(0, Math.min(startIdx, activeScene.lines.length - 1));
    while (playLockRef.current && playGenRef.current === myGen) {
      for (let i = cur; i < activeScene.lines.length; i++) {
        if (!playLockRef.current || playGenRef.current !== myGen) break;
        setActiveDialogueLine(i);
        setShadowWaiting(false);
        lineRefs.current[i]?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });

        const line = activeScene.lines[i];
        const jp = line.segments.map((s) => s.text).join("");
        const nextLine = activeScene.lines[i + 1];
        if (nextLine) {
          void prefetchJapaneseSpeech(
            nextLine.segments.map((s) => s.text).join(""),
            { gender: nextLine.gender },
          );
        }

        await speakJapanese(jp, speedRef.current, { gender: line.gender });
        if (!playLockRef.current || playGenRef.current !== myGen) break;

        // Shadowing pause: let learner repeat aloud right after the native sentence
        if (shadowingRef.current && i < activeScene.lines.length - 1) {
          setShadowWaiting(true);
          await new Promise<void>((r) => setTimeout(r, 1500));
          setShadowWaiting(false);
        }
      }
      if (!loopRef.current || !playLockRef.current || playGenRef.current !== myGen) {
        break;
      }
      cur = 0;
    }

    if (playGenRef.current === myGen) {
      stopAll();
    }
  };

  const handlePlayAllDialogue = () => {
    if (playingTarget === "dialogue") {
      stopAll();
      return;
    }
    void playDialogueFrom(0);
  };

  const playPassageFrom = async (startIdx = 0) => {
    if (!passage || passage.paragraphs.length === 0) return;
    unlockAudioPlayback();
    stopAll();
    const myGen = playGenRef.current;
    playLockRef.current = true;
    setPlayingTarget("passage");

    let cur = Math.max(0, Math.min(startIdx, passage.paragraphs.length - 1));
    while (playLockRef.current && playGenRef.current === myGen) {
      for (let i = cur; i < passage.paragraphs.length; i++) {
        if (!playLockRef.current || playGenRef.current !== myGen) break;
        setActiveParagraphIdx(i);
        setShadowWaiting(false);
        paraRefs.current[i]?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });

        const nextPara = passage.paragraphs[i + 1];
        if (nextPara) {
          void prefetchJapaneseSpeech(nextPara.jp);
        }
        await speakJapanese(passage.paragraphs[i].jp, speedRef.current);
        if (!playLockRef.current || playGenRef.current !== myGen) break;

        if (shadowingRef.current && i < passage.paragraphs.length - 1) {
          setShadowWaiting(true);
          await new Promise<void>((r) => setTimeout(r, 1500));
          setShadowWaiting(false);
        }
      }
      if (!loopRef.current || !playLockRef.current || playGenRef.current !== myGen) {
        break;
      }
      cur = 0;
    }

    if (playGenRef.current === myGen) {
      stopAll();
    }
  };

  const handlePlayPassage = () => {
    if (playingTarget === "passage") {
      stopAll();
      return;
    }
    void playPassageFrom(0);
  };

  // Blind listening quiz options built from active scene lines
  const quizTargetLine = activeScene?.lines[quizLineIdx];
  const quizOptions = useMemo(() => {
    if (!activeScene || !quizTargetLine || activeScene.lines.length < 2) {
      return [];
    }
    const others: string[] = [];
    for (let k = 1; k < activeScene.lines.length && others.length < 3; k++) {
      const cand =
        activeScene.lines[(quizLineIdx + k) % activeScene.lines.length]
          .meaningVi;
      if (cand !== quizTargetLine.meaningVi && !others.includes(cand)) {
        others.push(cand);
      }
    }
    const raw = [quizTargetLine.meaningVi, ...others];
    const rot = quizLineIdx % raw.length;
    return [...raw.slice(rot), ...raw.slice(0, rot)];
  }, [activeScene, quizLineIdx, quizTargetLine]);

  const showDialogueSection =
    (mode === "dialogue" || mode === "both") && scenes.length > 0;
  const showPassageSection =
    (mode === "passage" || mode === "both") && Boolean(passage);

  const totalPlayingCount =
    playingTarget === "dialogue"
      ? (activeScene?.lines.length ?? 0)
      : playingTarget === "passage"
        ? (passage?.paragraphs.length ?? 0)
        : 0;
  const currentPlayingPos =
    playingTarget === "dialogue"
      ? (activeDialogueLine ?? 0)
      : playingTarget === "passage"
        ? (activeParagraphIdx ?? 0)
        : 0;

  return (
    <div className="space-y-5">
      {/* Shared Controls Bar: Speed, Loop, Shadowing & Blind Listening */}
      <div className="space-y-2.5 rounded-2xl border border-[#e6e4db] bg-[#fbfaf7] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-1 text-[11px] font-bold text-[#526053]">
              <Gauge className="h-3.5 w-3.5 text-[#2b5d44]" />
              Tốc độ:
            </span>
            {SPEEDS.map((sp) => (
              <button
                key={sp.value}
                type="button"
                onClick={() => {
                  speedRef.current = sp.value;
                  setSpeed(sp.value);
                }}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                  speed === sp.value
                    ? "bg-[#2b5d44] text-white"
                    : "border border-[#e6e4db] bg-white text-[#586059] hover:bg-[#e9f0e7]",
                )}
              >
                {sp.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setShadowingMode((p) => {
                  const next = !p;
                  shadowingRef.current = next;
                  return next;
                });
              }}
              title="Dừng 1,5 giây sau mỗi câu để bạn kịp đọc nhại theo"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                shadowingMode
                  ? "border-emerald-300 bg-[#e9f0e7] text-[#2b5d44]"
                  : "border-[#e6e4db] bg-white text-[#586059] hover:bg-[#f3f1ea]",
              )}
            >
              <Mic className="h-3 w-3" />
              Nhại theo {shadowingMode ? "Bật" : "Tắt"}
            </button>
            <button
              type="button"
              onClick={() => {
                setLoopScene((p) => {
                  const next = !p;
                  loopRef.current = next;
                  return next;
                });
              }}
              title="Lặp lại liên tục đoạn đang nghe"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                loopScene
                  ? "border-amber-300 bg-amber-50 text-amber-800"
                  : "border-[#e6e4db] bg-white text-[#586059] hover:bg-[#f3f1ea]",
              )}
            >
              <Repeat className="h-3 w-3" />
              Lặp lại
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#efede6] pt-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowJp((p) => !p)}
            >
              {showJp ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" /> Ẩn chữ Nhật
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" /> Hiện chữ Nhật
                </>
              )}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowVi((p) => !p)}
            >
              {showVi ? "Ẩn tiếng Việt" : "Hiện tiếng Việt"}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => {
              const hideBoth = showJp || showVi;
              setShowJp(!hideBoth);
              setShowVi(!hideBoth);
            }}
            className={cn(
              "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
              !showJp && !showVi
                ? "border-[#2b5d44] bg-[#2b5d44] text-white"
                : "border-[#cfe0cb] bg-white text-[#2b5d44] hover:bg-[#e9f0e7]",
            )}
          >
            <Headphones className="h-3.5 w-3.5" />
            {!showJp && !showVi ? "Đang ẩn chữ (Nghe thuần 100%)" : "Nghe thuần không chữ"}
          </button>
        </div>
      </div>

      {/* Live Sticky Mini Audio Player Bar while playing Dialogue or Passage */}
      {playingTarget && totalPlayingCount > 0 && (
        <div className="sticky top-14 z-20 rounded-2xl border border-[#2b5d44]/40 bg-gradient-to-r from-[#1d4431] via-[#2b5d44] to-[#23523b] p-3 text-white shadow-lg sm:top-16">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-xs font-bold">
                <Volume2 className="h-4 w-4 shrink-0 animate-pulse text-emerald-300" />
                <span className="truncate">
                  {playingTarget === "dialogue"
                    ? `${activeScene?.lines[currentPlayingPos]?.speaker ?? "Hội thoại"} · Câu ${currentPlayingPos + 1}/${totalPlayingCount}`
                    : `Đoạn ${currentPlayingPos + 1}/${totalPlayingCount}`}
                </span>
                {shadowWaiting && (
                  <span className="rounded-full bg-amber-400/25 px-2 py-0.5 text-[10px] text-amber-200">
                    🎙️ Đến lượt bạn nhại theo...
                  </span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-emerald-300 transition-all duration-300"
                  style={{
                    width: `${((currentPlayingPos + 1) / totalPlayingCount) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                aria-label="Câu trước"
                onClick={() => {
                  const prev = Math.max(0, currentPlayingPos - 1);
                  if (playingTarget === "dialogue") void playDialogueFrom(prev);
                  else void playPassageFrom(prev);
                }}
                className="rounded-xl bg-white/15 p-2 text-white hover:bg-white/25 cursor-pointer"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Dừng phát"
                onClick={stopAll}
                className="rounded-xl bg-rose-500 px-2.5 py-2 text-[11px] font-bold text-white hover:bg-rose-600 cursor-pointer"
              >
                <Square className="inline h-3 w-3 fill-current" /> Dừng
              </button>
              <button
                type="button"
                aria-label="Câu tiếp theo"
                onClick={() => {
                  const next = Math.min(
                    totalPlayingCount - 1,
                    currentPlayingPos + 1,
                  );
                  if (playingTarget === "dialogue") void playDialogueFrom(next);
                  else void playPassageFrom(next);
                }}
                className="rounded-xl bg-white/15 p-2 text-white hover:bg-white/25 cursor-pointer"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTION A: MULTI-SCENE DIALOGUES */}
      {showDialogueSection && activeScene && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5">
              {scenes.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    stopAll();
                    setSceneIdx(idx);
                    setQuizLineIdx(0);
                    setQuizPicked(null);
                  }}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition cursor-pointer",
                    sceneIdx === idx
                      ? "bg-[#2b5d44] text-white shadow-2xs"
                      : "border border-[#e6e4db] bg-white text-[#586059] hover:bg-[#e9f0e7]/60",
                  )}
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Đoạn {idx + 1} ({sc.lines.length} câu)
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeScene.lines.length >= 2 && (
                <Button
                  size="sm"
                  variant={quizOpen ? "secondary" : "outline"}
                  onClick={() => {
                    setQuizOpen((p) => !p);
                    setQuizPicked(null);
                  }}
                >
                  <Headphones className="h-3.5 w-3.5" />
                  {quizOpen ? "Đóng kiểm tra" : "Test nghe hiểu"}
                </Button>
              )}
              <Button
                size="sm"
                variant={playingTarget === "dialogue" ? "outline" : "default"}
                onClick={handlePlayAllDialogue}
              >
                {playingTarget === "dialogue" ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" /> Dừng phát
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Nghe cả đoạn
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Interactive Blind Listening Quiz inside the Scene */}
          {quizOpen && quizTargetLine && quizOptions.length > 0 && (
            <Card className="border-2 border-[#2b5d44]/40 bg-[#f6faf4]">
              <CardContent className="space-y-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <Badge variant="primary">
                      TEST NGHE HIỂU CÂU {quizLineIdx + 1}/{activeScene.lines.length}
                    </Badge>
                    <p className="mt-1 text-xs text-[#526053]">
                      Nghe câu thoại của <strong>{quizTargetLine.speaker}</strong> rồi chọn nghĩa tiếng Việt đúng:
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => {
                      unlockAudioPlayback();
                      void speakJapanese(
                        quizTargetLine.segments.map((s) => s.text).join(""),
                        speed,
                        { gender: quizTargetLine.gender },
                      );
                    }}
                  >
                    <Volume2 className="h-4 w-4" /> Phát câu thoại
                  </Button>
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  {quizOptions.map((opt) => {
                    const isPicked = quizPicked === opt;
                    const isCorrect = opt === quizTargetLine.meaningVi;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(quizPicked)}
                        onClick={() => setQuizPicked(opt)}
                        className={cn(
                          "rounded-xl border p-3 text-left text-xs font-semibold transition cursor-pointer",
                          quizPicked
                            ? isCorrect
                              ? "border-[#2b5d44] bg-[#e9f0e7] text-[#2b5d44]"
                              : isPicked
                                ? "border-red-400 bg-red-50 text-red-700"
                                : "border-[#e6e4db] bg-white opacity-60"
                            : "border-[#d6e2d3] bg-white hover:border-[#2b5d44]",
                        )}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {quizPicked && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 text-xs">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5 font-bold">
                        {quizPicked === quizTargetLine.meaningVi ? (
                          <span className="inline-flex items-center gap-1 text-[#2b5d44]">
                            <CheckCircle2 className="h-4 w-4" /> Chính xác!
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-600">
                            <XCircle className="h-4 w-4" /> Đáp án: {quizTargetLine.meaningVi}
                          </span>
                        )}
                      </div>
                      <div className="font-semibold text-[#1c241e]">
                        {quizTargetLine.segments.map((s) => s.text).join("")}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => {
                        setQuizPicked(null);
                        setQuizLineIdx((i) => (i + 1) % activeScene.lines.length);
                      }}
                    >
                      Câu tiếp theo →
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <div className="rounded-xl border border-[#d6e2d3] bg-[#e9f0e7]/50 px-4 py-2.5">
            <div className="text-xs font-bold text-[#2b5d44]">
              {activeScene.title}
            </div>
            <div className="text-[11px] text-[#526053]">
              {activeScene.context} · Bấm nút &ldquo;Từ đây&rdquo; ở bất kỳ câu nào để phát nối tiếp
            </div>
          </div>

          <div className="space-y-2.5">
            {activeScene.lines.map((line, idx) => {
              const jpText = line.segments.map((s) => s.text).join("");
              const isPlayingHere =
                playingTarget === "dialogue" && activeDialogueLine === idx;

              return (
                <div
                  key={idx}
                  ref={(el) => {
                    lineRefs.current[idx] = el;
                  }}
                >
                  <Card
                    className={cn(
                      "transition",
                      isPlayingHere &&
                        "border-2 border-[#2b5d44] bg-[#eef5ef]/85 shadow-sm",
                    )}
                  >
                    <CardContent className="flex items-start justify-between gap-3 p-3.5 sm:gap-4 sm:p-5">
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="primary">{line.speaker}</Badge>
                          {line.gender && (
                            <span className="text-[10px] font-medium text-[#7a827b]">
                              {line.gender === "female" ? "Giọng nữ" : "Giọng nam"}
                            </span>
                          )}
                          {isPlayingHere && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#2b5d44] px-2 py-0.5 text-[10px] font-bold text-white">
                              <Volume2 className="h-3 w-3 animate-pulse" />
                              {shadowWaiting ? "Nhại theo..." : "Đang đọc"}
                            </span>
                          )}
                        </div>

                        {showJp ? (
                          <>
                            <div className="text-base font-bold text-[#1c241e]">
                              {line.segments.map((seg, sIdx) =>
                                seg.reading ? (
                                  <ruby key={sIdx} className="mr-0.5">
                                    {seg.text}
                                    <rt className="text-[10px] font-normal text-[#2b5d44]">
                                      {seg.reading}
                                    </rt>
                                  </ruby>
                                ) : (
                                  <span key={sIdx}>{seg.text}</span>
                                ),
                              )}
                            </div>
                            {line.romaji && (
                              <div className="text-xs text-[#7a827b]">
                                {line.romaji}
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="text-xs italic text-[#8c938c]">
                            (Đang ẩn chữ Nhật — Bấm loa để luyện nghe thuần)
                          </div>
                        )}

                        {showVi && (
                          <div className="text-xs font-medium text-[#526053]">
                            {line.meaningVi}
                          </div>
                        )}
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <SpeakButton
                          text={jpText}
                          size="md"
                          rate={speed}
                          gender={line.gender}
                        />
                        <button
                          type="button"
                          onClick={() => void playDialogueFrom(idx)}
                          title="Phát nối tiếp từ câu này"
                          className="rounded-lg border border-[#e2ddd1] bg-[#fbfaf7] px-2 py-0.5 text-[10px] font-semibold text-[#526053] hover:bg-[#e9f0e7] hover:text-[#2b5d44] cursor-pointer"
                        >
                          Từ đây ▶
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION B: FULL LESSON ESSAY / READING-LISTENING PASSAGE */}
      {showPassageSection && passage && (
        <Card className="border-[#d6e2d3] bg-white">
          <CardContent className="space-y-4 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efede6] pb-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#2b5d44] uppercase">
                  <BookOpenText className="h-4 w-4" />
                  Bài văn luyện nghe &amp; đọc hiểu · {passage.topicTag}
                </div>
                <h3 className="text-lg font-bold text-[#1c241e]">
                  {passage.titleVi}
                </h3>
                <div className="text-xs font-semibold text-[#666e67]">
                  {passage.titleJp}
                </div>
              </div>

              <Button
                size="sm"
                variant={playingTarget === "passage" ? "outline" : "default"}
                onClick={handlePlayPassage}
              >
                {playingTarget === "passage" ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" /> Dừng đọc bài văn
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Nghe cả bài văn ({passage.paragraphs.length} đoạn)
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-3">
              {passage.paragraphs.map((para, pIdx) => {
                const isReadingPara =
                  playingTarget === "passage" && activeParagraphIdx === pIdx;
                return (
                  <div
                    key={pIdx}
                    ref={(el) => {
                      paraRefs.current[pIdx] = el;
                    }}
                    className={cn(
                      "rounded-2xl border p-3.5 transition sm:p-4",
                      isReadingPara
                        ? "border-2 border-[#2b5d44] bg-[#eef5ef]/80 shadow-xs"
                        : "border-[#e6e4db] bg-[#fbfaf7]",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-[#e9f0e7] px-2 py-0.5 text-[10px] font-bold text-[#2b5d44]">
                            Đoạn {pIdx + 1}
                          </span>
                          {isReadingPara && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#2b5d44]">
                              <Volume2 className="h-3 w-3 animate-pulse" />
                              {shadowWaiting ? "Nhại theo..." : "Đang đọc..."}
                            </span>
                          )}
                        </div>

                        {showJp ? (
                          <p className="text-sm font-bold leading-relaxed text-[#1c241e] sm:text-base">
                            {para.jp}
                          </p>
                        ) : (
                          <p className="text-xs italic text-[#8c938c]">
                            (Đang ẩn chữ Nhật — Bấm Nghe cả bài văn hoặc nút loa bên phải để luyện nghe hiểu)
                          </p>
                        )}

                        {showVi && (
                          <p className="text-xs leading-relaxed text-[#526053]">
                            {para.vi}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <SpeakButton text={para.jp} rate={speed} />
                        <button
                          type="button"
                          onClick={() => void playPassageFrom(pIdx)}
                          className="rounded-lg border border-[#e2ddd1] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#526053] hover:bg-[#e9f0e7] hover:text-[#2b5d44] cursor-pointer"
                        >
                          Từ đây ▶
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
