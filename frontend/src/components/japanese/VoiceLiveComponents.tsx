"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Circle,
  Gauge,
  Hand,
  Mic,
  Pause,
  Phone,
  PhoneOff,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import type { LiveMicStatus } from "@/lib/use-voice-recorder";
import { cn } from "@/lib/utils";

export type SpeechPace = "slow" | "normal" | "natural";
export type VoiceGender = "female" | "male";
export type CoachFocus = "pronunciation" | "conversation";

export interface LiveVoicePreset {
  id: string;
  label: string;
  instruction: string;
  pace?: SpeechPace;
  focus?: CoachFocus;
}

export const LIVE_VOICE_PRESETS: LiveVoicePreset[] = [
  {
    id: "pronounce",
    label: "Sửa phát âm tự nhiên",
    instruction:
      "Nói chậm vừa phải mỗi câu, dịch ngắn gọn và sửa phát âm tiếng Nhật cho tự nhiên nhất.",
    pace: "slow",
    focus: "pronunciation",
  },
  {
    id: "daily",
    label: "Trò chuyện hằng ngày",
    instruction:
      "Trò chuyện tự nhiên về cuộc sống hằng ngày, hỏi han và giữ mạch hội thoại gần gũi.",
    pace: "normal",
    focus: "conversation",
  },
  {
    id: "restaurant",
    label: "Gọi món quán ăn Nhật",
    instruction:
      "Đóng vai nhân viên quán ăn Nhật, hướng dẫn gọi món và sửa lỗi lịch sự.",
    pace: "slow",
    focus: "pronunciation",
  },
  {
    id: "interview",
    label: "Phỏng vấn & Baito",
    instruction:
      "Đóng vai người phỏng vấn xin việc làm thêm (Baito) nhẹ nhàng, sửa kính ngữ cơ bản.",
    pace: "normal",
    focus: "conversation",
  },
];

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(Math.max(0, totalSeconds) / 60);
  const secs = Math.floor(Math.max(0, totalSeconds) % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Compact inline audio player embedded inside user voice bubbles (Google AI Studio style)
 * so learners can immediately hear back their own Japanese recording.
 */
export function RecordedClipPlayer({
  audioUrl,
  durationMs,
}: {
  audioUrl: string;
  durationMs?: number;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    const el = new Audio(audioUrl);
    audioRef.current = el;

    const onTime = () => {
      setElapsedSec(el.currentTime || 0);
      const total =
        Number.isFinite(el.duration) && el.duration > 0
          ? el.duration
          : Math.max(0.5, (durationMs ?? 1000) / 1000);
      setProgress(Math.min(100, (el.currentTime / total) * 100));
    };
    const onEnd = () => {
      setPlaying(false);
      setProgress(0);
      setElapsedSec(0);
    };
    const onPause = () => setPlaying(false);

    el.addEventListener("timeupdate", onTime);
    el.addEventListener("ended", onEnd);
    el.addEventListener("pause", onPause);
    return () => {
      el.pause();
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("ended", onEnd);
      el.removeEventListener("pause", onPause);
      audioRef.current = null;
    };
  }, [audioUrl, durationMs]);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
    } else {
      el.currentTime = progress >= 98 ? 0 : el.currentTime;
      void el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  const totalSec = Math.max(1, Math.round((durationMs ?? 1000) / 1000));

  return (
    <div className="mb-1.5 flex items-center gap-2 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white/95">
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? "Tạm dừng giọng của bạn" : "Nghe lại giọng của bạn"}
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#1e4632] shadow-2xs transition hover:scale-105 cursor-pointer"
      >
        {playing ? (
          <Pause className="h-2.5 w-2.5 fill-current" />
        ) : (
          <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
        )}
      </button>
      <div className="h-1.5 min-w-[64px] flex-1 overflow-hidden rounded-full bg-white/25">
        <div
          className="h-full rounded-full bg-[#f4d176] transition-[width] duration-100"
          style={{ width: `${Math.max(4, progress)}%` }}
        />
      </div>
      <span className="shrink-0 tabular-nums text-[10px] text-white/85">
        {playing ? formatClock(elapsedSec) : formatClock(totalSec)}
      </span>
    </div>
  );
}

interface VoiceStageMission {
  id: number;
  titleVi: string;
  completed: boolean;
}

interface LiveSenseiStageProps {
  liveActive: boolean;
  liveStatus: LiveMicStatus;
  aiSpeaking: boolean;
  busy: boolean;
  callSeconds: number;
  orbPulseRef: React.RefObject<HTMLDivElement | null>;
  speechPace: SpeechPace;
  voiceGender: VoiceGender;
  coachFocus: CoachFocus;
  readCoachingAloud: boolean;
  activePresetId: string;
  onStartLive: () => void;
  onStopLive: () => void;
  onPauseLive: () => void;
  onResumeLive: () => void;
  onInterruptAi: () => void;
  onCommitNow: () => void;
  onChangePace: (pace: SpeechPace) => void;
  onChangeGender: (g: VoiceGender) => void;
  onChangeCoachFocus: (f: CoachFocus) => void;
  onToggleReadAloud: () => void;
  onSelectPreset: (preset: LiveVoicePreset) => void;
  level: string;
  score: number;
  levelChange: "up" | "down" | "same";
  missions: VoiceStageMission[];
  quotaText?: string;
  quotaLow?: boolean;
  onReset: () => void;
}

/**
 * Full-height Desktop Studio Left Stage for Live Conversational Coaching (/ai-tutor)
 * matching Google AI Studio Live responsiveness inside Haru's Bamboo Scholar UI.
 */
export function LiveSenseiDesktopStage({
  liveActive,
  liveStatus,
  aiSpeaking,
  busy,
  callSeconds,
  orbPulseRef,
  speechPace,
  voiceGender,
  coachFocus,
  readCoachingAloud,
  activePresetId,
  onStartLive,
  onStopLive,
  onPauseLive,
  onResumeLive,
  onInterruptAi,
  onCommitNow,
  onChangePace,
  onChangeGender,
  onChangeCoachFocus,
  onToggleReadAloud,
  onSelectPreset,
  level,
  score,
  levelChange,
  missions,
  quotaText,
  quotaLow,
  onReset,
}: LiveSenseiStageProps) {
  const isCapturing = liveStatus === "capturing";
  const isPaused = liveActive && liveStatus === "paused" && !busy && !aiSpeaking;
  const doneCount = missions.filter((m) => m.completed).length;

  const statusText = busy
    ? "Sensei đang nghe & phân tích phát âm…"
    : aiSpeaking
      ? "Haru Sensei đang nói — bấm Ngắt lời bất cứ lúc nào"
      : isCapturing
        ? "Đang thu giọng bạn (tự gửi sau 1.2s ngưng nói)"
        : isPaused
          ? "Micro đang tạm tắt"
          : liveActive
            ? "🔴 Stream is live · Hãy nói tự nhiên bằng tiếng Nhật"
            : "Sẵn sàng trò chuyện trực tiếp không cần bấm giữ";

  return (
    <div className="flex h-full flex-col justify-between gap-2 overflow-y-auto border-b border-[#dfd2b5] bg-gradient-to-b from-[#f8f0dc] via-[#fdf9ee] to-[#f4e8cd] p-3 lg:border-r lg:border-b-0">
      <div className="space-y-2">
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="rounded-md border border-[#2a543d]/40 bg-[#e6efe5] px-2 py-0.5 text-[11px] font-extrabold text-[#2a543d]">
              {level}
              {levelChange === "up" && " ▲"}
              {levelChange === "down" && " ▼"}
            </span>
            <span className="text-[11px] font-bold text-[#6b4f39]">
              {score}/100 điểm
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {quotaText && (
              <span
                className={cn(
                  "rounded-full border px-2 py-0.5 text-[10.5px] font-bold",
                  quotaLow
                    ? "border-[#d49aa3] bg-[#f1dde0] text-[#8f1f2f]"
                    : "border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]",
                )}
              >
                {quotaText}
              </span>
            )}
            <button
              type="button"
              onClick={onReset}
              title="Bắt đầu cuộc trò chuyện mới"
              aria-label="Hội thoại mới"
              className="rounded-full border border-[#d9c79c] bg-white/80 p-1.5 text-[#6b4f39] hover:bg-[#efe3c6] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Live Haru Sensei Animated Avatar Orb */}
        <div className="relative flex flex-col items-center rounded-2xl border border-[#cbb78c] bg-[#fdf9ee]/95 px-3 py-2.5 text-center shadow-2xs">
          <div className="mb-1.5 flex items-center gap-2">
            {liveActive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b33022]/35 bg-[#fbeae7] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#b33022]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#b33022]" />
                LIVE · {formatClock(callSeconds)}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#cbb78c] bg-[#f6ebd0] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#6b4f39]">
                <Sparkles className="h-3 w-3 text-[#b33022]" />
                Phòng gọi trực tiếp Haru AI
              </span>
            )}
          </div>

          <div className="relative flex h-22 w-22 items-center justify-center">
            {/* Reactive Web Audio pulse aura driven directly via CSS vars (--rms-scale) */}
            <div
              ref={orbPulseRef}
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 rounded-full transition-colors duration-300",
                aiSpeaking
                  ? "animate-ping bg-[#2a543d]/25"
                  : isCapturing
                    ? "bg-[#b33022]/30"
                    : busy
                      ? "animate-pulse bg-[#d4b776]/45"
                      : liveActive
                        ? "bg-[#2a543d]/15"
                        : "bg-transparent",
              )}
              style={{
                transform: "scale(var(--rms-scale, 1))",
              }}
            />

            <div
              className={cn(
                "relative h-18 w-18 overflow-hidden rounded-full border-[2.5px] shadow-md transition-all",
                aiSpeaking
                  ? "border-[#2a543d] ring-4 ring-[#2a543d]/20"
                  : isCapturing
                    ? "border-[#b33022] ring-4 ring-[#b33022]/25"
                    : busy
                      ? "border-[#c78a22] ring-4 ring-[#d4b776]/35"
                      : "border-[#b99b63]",
              )}
            >
              <Image
                src="/images/haru-sensei-chibi.jpg"
                alt="Haru Sensei"
                fill
                sizes="96px"
                priority
                className="object-cover object-[51%_26%] scale-[1.48]"
              />
            </div>
          </div>

          <p className="mt-1.5 text-xs font-extrabold text-[#1a0f08]">
            {voiceGender === "female" ? "Haru Sensei (Nữ · Chuẩn Tokyo)" : "Ren Sensei (Nam · Trầm ấm)"}
          </p>
          <p className="mt-0.5 text-[11px] leading-snug font-medium text-[#6b4f39]">
            {statusText}
          </p>

          {/* Primary Call Actions */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
            {!liveActive ? (
              <button
                type="button"
                onClick={onStartLive}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1d3a29] bg-gradient-to-b from-[#3d6e50] to-[#234833] px-4 py-2 text-xs font-extrabold text-[#fff9eb] shadow-sm transition hover:brightness-110 cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5" />
                Bắt đầu nói trực tiếp (Live)
              </button>
            ) : (
              <>
                {aiSpeaking && (
                  <button
                    type="button"
                    onClick={onInterruptAi}
                    className="inline-flex items-center gap-1 rounded-full border border-[#b33022] bg-[#fbeae7] px-3 py-1.5 text-[11px] font-extrabold text-[#b33022] shadow-2xs hover:bg-[#f6d6cf] cursor-pointer"
                  >
                    <Hand className="h-3.5 w-3.5" /> Ngắt lời nói tiếp
                  </button>
                )}
                {isCapturing && (
                  <button
                    type="button"
                    onClick={onCommitNow}
                    className="inline-flex items-center gap-1 rounded-full bg-[#2a543d] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-2xs hover:bg-[#1e402d] cursor-pointer"
                  >
                    <Mic className="h-3.5 w-3.5" /> Gửi câu này ngay
                  </button>
                )}
                {!aiSpeaking && !busy && (
                  <button
                    type="button"
                    onClick={isPaused ? onResumeLive : onPauseLive}
                    className="inline-flex items-center gap-1 rounded-full border border-[#cbb78c] bg-[#fdf9ee] px-3 py-1.5 text-[11px] font-bold text-[#2b1d14] hover:bg-[#f4ebd3] cursor-pointer"
                  >
                    {isPaused ? (
                      <>
                        <Mic className="h-3.5 w-3.5 text-[#2a543d]" /> Mở mic lại
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" /> Tạm im
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onStopLive}
                  className="inline-flex items-center gap-1 rounded-full bg-[#b33022] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-2xs hover:bg-[#8f1f2f] cursor-pointer"
                >
                  <PhoneOff className="h-3.5 w-3.5" /> Kết thúc
                </button>
              </>
            )}
          </div>
        </div>

        {/* Pace, Voice & Coaching Preferences */}
        <div className="space-y-2 rounded-2xl border border-[#d6c297] bg-[#fdf9ee]/85 p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#6b4f39]">
              <Gauge className="h-3.5 w-3.5 text-[#b33022]" /> Tốc độ nói
            </span>
            <div className="inline-flex rounded-lg border border-[#d6c297] bg-[#f4ebd3] p-0.5 text-[10.5px] font-bold">
              {(
                [
                  { id: "slow", label: "0.8x Chậm" },
                  { id: "normal", label: "1.0x Vừa" },
                  { id: "natural", label: "1.1x Thật" },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onChangePace(p.id)}
                  className={cn(
                    "rounded-md px-2 py-0.5 transition cursor-pointer",
                    speechPace === p.id
                      ? "bg-[#2a543d] text-white"
                      : "text-[#5e4124] hover:text-[#1a0f08]",
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#6b4f39]">
              <Volume2 className="h-3.5 w-3.5 text-[#2a543d]" /> Giọng &amp; Sửa
            </span>
            <div className="flex items-center gap-1">
              {(["female", "male"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onChangeGender(g)}
                  className={cn(
                    "rounded-md border px-2 py-0.5 text-[10.5px] font-bold cursor-pointer",
                    voiceGender === g
                      ? "border-[#b33022] bg-[#fbeae7] text-[#9b2519]"
                      : "border-[#d6c297] bg-white text-[#6b4f39]",
                  )}
                >
                  {g === "female" ? "Haru Nữ" : "Ren Nam"}
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  onChangeCoachFocus(
                    coachFocus === "pronunciation"
                      ? "conversation"
                      : "pronunciation",
                  )
                }
                className={cn(
                  "rounded-md border px-2 py-0.5 text-[10.5px] font-bold cursor-pointer",
                  coachFocus === "pronunciation"
                    ? "border-[#2a543d] bg-[#e6efe5] text-[#2a543d]"
                    : "border-[#d6c297] bg-white text-[#6b4f39]",
                )}
              >
                {coachFocus === "pronunciation" ? "Sửa phát âm" : "Tự nhiên"}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#e5d9bc] pt-1.5">
            <span className="text-[11px] font-semibold text-[#5e4124]">
              Đọc nhận xét &amp; cà khịa bằng tiếng Việt
            </span>
            <button
              type="button"
              onClick={onToggleReadAloud}
              className={cn(
                "rounded-full border px-2.5 py-0.5 text-[10.5px] font-extrabold transition cursor-pointer",
                readCoachingAloud
                  ? "border-[#2a543d] bg-[#2a543d] text-white"
                  : "border-[#cbb78c] bg-white text-[#6b4f39]",
              )}
            >
              {readCoachingAloud ? "Đang bật" : "Đang tắt"}
            </button>
          </div>
        </div>

        {/* Quick Context Scenarios */}
        <div className="space-y-1.5">
          <div className="text-[10.5px] font-extrabold tracking-wider text-[#8c6534] uppercase">
            Chủ đề buổi nói
          </div>
          <div className="flex flex-wrap gap-1.5">
            {LIVE_VOICE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={cn(
                  "rounded-lg border px-2 py-1 text-[11px] font-bold transition cursor-pointer",
                  activePresetId === preset.id
                    ? "border-[#7b1f15] bg-[#b33022] text-[#fff9eb]"
                    : "border-[#d6c297] bg-white/85 text-[#4a3a2a] hover:bg-[#f4ebd3]",
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Missions Footer */}
      {missions.length > 0 && (
        <div className="rounded-xl border border-[#d6c297] bg-white/80 p-2.5">
          <div className="mb-1 text-[10px] font-extrabold tracking-wide text-[#8c6534] uppercase">
            Nhiệm vụ phiên này · {doneCount}/{missions.length}
          </div>
          <ul className="space-y-1">
            {missions.map((m) => (
              <li
                key={m.id}
                className={cn(
                  "flex items-start gap-1.5 text-[11px] leading-snug",
                  m.completed ? "text-[#2a543d]" : "text-[#4a3a2a]",
                )}
              >
                {m.completed ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2a543d]" />
                ) : (
                  <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b99b63]" />
                )}
                <span
                  className={
                    m.completed ? "line-through decoration-[#2a543d]/50" : ""
                  }
                >
                  {m.titleVi}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

