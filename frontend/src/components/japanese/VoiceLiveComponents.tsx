"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardList,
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
  X,
} from "lucide-react";
import type { LiveMicStatus } from "@/lib/use-voice-recorder";
import { cn } from "@/lib/utils";

export type SpeechPace = "slow" | "normal" | "natural";
export type VoiceGender = "female" | "male";
export type CoachFocus = "pronunciation" | "conversation";
export type VoiceJlptLevel = "N5" | "N4" | "N3" | "N2" | "N1";

export const VOICE_JLPT_LEVELS: VoiceJlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

export interface LiveVoicePreset {
  id: string;
  label: string;
  badge: string;
  instruction: string;
  pace?: SpeechPace;
  focus?: CoachFocus;
}

export const LIVE_VOICE_PRESETS: LiveVoicePreset[] = [
  {
    id: "pronounce",
    label: "Sửa phát âm tự nhiên",
    badge: "Trọng âm",
    instruction:
      "Nói chậm vừa phải mỗi câu, dịch ngắn gọn và sửa phát âm tiếng Nhật cho tự nhiên nhất.",
    pace: "slow",
    focus: "pronunciation",
  },
  {
    id: "daily",
    label: "Trò chuyện hằng ngày",
    badge: "N5–N4",
    instruction:
      "Trò chuyện tự nhiên về cuộc sống hằng ngày, hỏi han và giữ mạch hội thoại gần gũi.",
    pace: "normal",
    focus: "conversation",
  },
  {
    id: "restaurant",
    label: "Gọi món quán ăn Nhật",
    badge: "Izakaya",
    instruction:
      "Đóng vai nhân viên quán ăn Nhật, hướng dẫn gọi món và sửa lỗi lịch sự.",
    pace: "slow",
    focus: "pronunciation",
  },
  {
    id: "interview",
    label: "Phỏng vấn & Baito",
    badge: "Kính ngữ",
    instruction:
      "Đóng vai người phỏng vấn xin việc làm thêm (Baito) nhẹ nhàng, sửa kính ngữ cơ bản.",
    pace: "normal",
    focus: "conversation",
  },
  {
    id: "hotel",
    label: "Khách sạn & Du lịch",
    badge: "Kyoto",
    instruction:
      "Đóng vai lễ tân khách sạn/ryokan tại Kyoto, hỗ trợ check-in và hỏi đáp du lịch.",
    pace: "slow",
    focus: "conversation",
  },
  {
    id: "hospital",
    label: "Khám bệnh & Hiệu thuốc",
    badge: "Sinh hoạt",
    instruction:
      "Đóng vai bác sĩ/dược sĩ tại Nhật, hỏi triệu chứng nhẹ nhàng và hướng dẫn cách dùng từ chỉ đau.",
    pace: "slow",
    focus: "pronunciation",
  },
  {
    id: "meeting",
    label: "Họp công ty (Keigo)",
    badge: "N2–N1",
    instruction:
      "Đóng vai sếp/đồng nghiệp người Nhật, trao đổi tiến độ công việc và chỉnh Sonkeigo/Kenjogo.",
    pace: "natural",
    focus: "conversation",
  },
  {
    id: "custom",
    label: "Chủ đề tự nhập",
    badge: "Tùy chỉnh",
    instruction:
      "Nhập vai theo tình huống riêng do học viên đề xuất bên dưới và giữ mạch hỏi đáp tự nhiên.",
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
  customTopicDraft: string;
  canReviewSession: boolean;
  isGuestPreview?: boolean;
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
  onChangeCustomTopic: (val: string) => void;
  onApplyCustomTopic: () => void;
  onSelectLevel: (lvl: VoiceJlptLevel) => void;
  onOpenReview: () => void;
  level: VoiceJlptLevel;
  score: number;
  levelChange: "up" | "down" | "same";
  missions: VoiceStageMission[];
  quotaText?: string;
  quotaLow?: boolean;
  onReset: () => void;
}

/**
 * Full-height Desktop Studio Left Stage for Live Conversational Coaching (/ai-tutor)
 * with reactive Web Audio equalizer halo, JLPT switcher, and 8 roleplay scenarios.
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
  customTopicDraft,
  canReviewSession,
  isGuestPreview = false,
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
  onChangeCustomTopic,
  onApplyCustomTopic,
  onSelectLevel,
  onOpenReview,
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
            ? "Stream is live · Hãy nói tự nhiên bằng tiếng Nhật"
            : isGuestPreview
              ? "Bản xem thử Studio · Bấm Nghe thử hoặc Đăng nhập nói 1–1"
              : "Sẵn sàng trò chuyện trực tiếp không cần bấm giữ";

  return (
    <div className="flex h-full flex-col justify-between gap-2 overflow-y-auto border-b border-[#dfd2b5] bg-gradient-to-b from-[#f8f0dc] via-[#fdf9ee] to-[#f4e8cd] p-3 lg:border-r lg:border-b-0">
      <div className="space-y-2.5">
        {/* Top Meta Bar + Level Switcher + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="inline-flex items-center gap-0.5 rounded-lg border border-[#d6c297] bg-white/80 p-0.5">
            {VOICE_JLPT_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => onSelectLevel(lvl)}
                className={cn(
                  "rounded px-1.5 py-0.5 text-[10.5px] font-extrabold transition cursor-pointer",
                  level === lvl
                    ? "bg-[#2a543d] text-white shadow-2xs"
                    : "text-[#6b4f39] hover:bg-[#f4ebd3]",
                )}
              >
                {lvl}
                {level === lvl && levelChange === "up" && "▲"}
                {level === lvl && levelChange === "down" && "▼"}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            {quotaText && (
              <span
                className={cn(
                  "rounded-full border px-2 py-0.5 text-[10px] font-bold",
                  quotaLow
                    ? "border-[#d49aa3] bg-[#f1dde0] text-[#8f1f2f]"
                    : "border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]",
                )}
              >
                {quotaText}
              </span>
            )}
            {canReviewSession && (
              <button
                type="button"
                onClick={onOpenReview}
                title="Tổng kết buổi nói & lỗi đã sửa"
                className="inline-flex items-center gap-1 rounded-full border border-[#cbb78c] bg-white px-2 py-1 text-[10.5px] font-extrabold text-[#2a543d] hover:bg-[#edf6f1] cursor-pointer"
              >
                <ClipboardList className="h-3 w-3" /> Tổng kết
              </button>
            )}
            {!isGuestPreview && (
              <button
                type="button"
                onClick={onReset}
                title="Bắt đầu cuộc trò chuyện mới"
                aria-label="Hội thoại mới"
                className="rounded-full border border-[#d9c79c] bg-white/85 p-1.5 text-[#6b4f39] hover:bg-[#efe3c6] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Live Haru Sensei Kyoto Washitsu Stage Card */}
        <div className="relative flex flex-col items-center overflow-hidden rounded-2xl border border-[#2a3346] bg-gradient-to-b from-[#171d2e] via-[#1f263c] to-[#26202a] px-3.5 py-3 text-center text-white shadow-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#c9372c]/20 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#ecc87c]/15 blur-2xl"
          />

          <div className="relative z-10 mb-2 flex w-full items-center justify-between gap-2">
            {liveActive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff7a70]/45 bg-[#c9372c]/25 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#ffd4d0]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff5c52]" />
                LIVE · {formatClock(callSeconds)}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#ecc87c]/35 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#f7dca0]">
                <Sparkles className="h-3 w-3 text-[#ecc87c]" />
                Kyoto Studio 1–1
              </span>
            )}
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10.5px] font-bold text-[#dbe3f2]">
              Thành thạo {score}/100
            </span>
          </div>

          <div className="relative z-10 flex h-24 w-24 items-center justify-center">
            {/* Multi-layer Reactive Web Audio pulse aura */}
            <div
              ref={orbPulseRef}
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 rounded-full transition-colors duration-300",
                aiSpeaking
                  ? "animate-ping bg-emerald-400/30"
                  : isCapturing
                    ? "bg-[#f27a71]/40"
                    : busy
                      ? "animate-pulse bg-[#ecc87c]/40"
                      : liveActive
                        ? "bg-emerald-300/20"
                        : "bg-white/10",
              )}
              style={{
                transform: "scale(var(--rms-scale, 1))",
              }}
            />

            <div
              className={cn(
                "relative h-20 w-20 overflow-hidden rounded-full border-[2.5px] bg-[#fdf8ed] shadow-lg transition-all",
                aiSpeaking
                  ? "border-emerald-400 ring-4 ring-emerald-400/25"
                  : isCapturing
                    ? "border-[#ff6e64] ring-4 ring-[#ff6e64]/30"
                    : busy
                      ? "border-[#ecc87c] ring-4 ring-[#ecc87c]/35"
                      : "border-[#ecc87c]/75",
              )}
            >
              <Image
                src="/images/haru-sensei-chibi.jpg"
                alt="Haru Sensei"
                fill
                sizes="104px"
                priority
                className="object-cover object-[51%_26%] scale-[1.48]"
              />
            </div>
          </div>

          {/* Animated Voice Wave Bars */}
          <div aria-hidden="true" className="relative z-10 mt-1.5 flex h-3.5 items-center gap-1">
            {[0.45, 0.85, 0.65, 1, 0.7, 0.9, 0.5].map((h, i) => (
              <span
                key={i}
                className={cn(
                  "w-1 rounded-full transition-all duration-150",
                  aiSpeaking
                    ? "animate-pulse bg-emerald-300"
                    : isCapturing
                      ? "animate-pulse bg-[#ff7e75]"
                      : busy
                        ? "animate-pulse bg-[#ecc87c]"
                        : "bg-white/25",
                )}
                style={{
                  height:
                    aiSpeaking || isCapturing || busy
                      ? `${Math.round(h * 14)}px`
                      : "4px",
                  animationDelay: `${i * 90}ms`,
                }}
              />
            ))}
          </div>

          <p className="relative z-10 mt-1 text-xs font-extrabold text-[#fdfbf6]">
            {voiceGender === "female" ? "Haru Sensei (Nữ · Chuẩn Tokyo)" : "Ren Sensei (Nam · Trầm ấm)"}
          </p>
          <p className="relative z-10 mt-0.5 text-[11px] leading-snug font-medium text-[#cbd5e1]">
            {statusText}
          </p>

          {/* Primary Call Actions */}
          <div className="relative z-10 mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
            {isGuestPreview ? (
              <Link
                href="/login?callbackUrl=%2Fai-tutor"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#c9372c] px-4 py-2 text-xs font-extrabold text-white shadow-md transition hover:bg-[#ad2b21]"
              >
                <Phone className="h-3.5 w-3.5" />
                Đăng nhập mở Live 1–1
              </Link>
            ) : !liveActive ? (
              <button
                type="button"
                onClick={onStartLive}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#2f8564] to-[#1e6b52] px-4 py-2 text-xs font-extrabold text-white shadow-md transition hover:brightness-110 cursor-pointer"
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
                    className="inline-flex items-center gap-1 rounded-full border border-[#ff7e75]/50 bg-[#c9372c] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-2xs hover:bg-[#ad2b21] cursor-pointer"
                  >
                    <Hand className="h-3.5 w-3.5" /> Ngắt lời nói tiếp
                  </button>
                )}
                {isCapturing && (
                  <button
                    type="button"
                    onClick={onCommitNow}
                    className="inline-flex items-center gap-1 rounded-full bg-[#1e6b52] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-2xs hover:bg-[#175440] cursor-pointer"
                  >
                    <Mic className="h-3.5 w-3.5" /> Gửi câu này ngay
                  </button>
                )}
                {!aiSpeaking && !busy && (
                  <button
                    type="button"
                    onClick={isPaused ? onResumeLive : onPauseLive}
                    className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-white/20 cursor-pointer"
                  >
                    {isPaused ? (
                      <>
                        <Mic className="h-3.5 w-3.5 text-emerald-300" /> Mở mic lại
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

        {/* 8 Roleplay Context Scenarios + Optional Custom Topic */}
        <div className="space-y-1.5">
          <div className="text-[10.5px] font-extrabold tracking-wider text-[#8c6534] uppercase">
            Tình huống nhập vai ({LIVE_VOICE_PRESETS.length})
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {LIVE_VOICE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={cn(
                  "flex items-center justify-between gap-1 rounded-lg border px-2 py-1.5 text-left text-[11px] font-bold transition cursor-pointer",
                  activePresetId === preset.id
                    ? "border-[#7b1f15] bg-[#b33022] text-[#fff9eb]"
                    : "border-[#d6c297] bg-white/85 text-[#4a3a2a] hover:bg-[#f4ebd3]",
                )}
              >
                <span className="truncate">{preset.label}</span>
                <span
                  className={cn(
                    "shrink-0 rounded px-1 py-0.5 text-[9px] font-extrabold",
                    activePresetId === preset.id
                      ? "bg-white/20 text-white"
                      : "bg-[#f6ebd0] text-[#7e541c]",
                  )}
                >
                  {preset.badge}
                </span>
              </button>
            ))}
          </div>

          {activePresetId === "custom" && (
            <div className="flex gap-1.5 pt-1">
              <input
                type="text"
                value={customTopicDraft}
                onChange={(e) => onChangeCustomTopic(e.target.value)}
                maxLength={120}
                placeholder="Nhập tình huống (vd: Thuê nhà ở Tokyo)..."
                className="min-w-0 flex-1 rounded-lg border border-[#d6c297] bg-white px-2.5 py-1 text-[11px] text-[#1a0f08] outline-none focus:border-[#b33022]"
              />
              <button
                type="button"
                onClick={onApplyCustomTopic}
                className="rounded-lg bg-[#b33022] px-2.5 py-1 text-[11px] font-extrabold text-white hover:bg-[#8f1f2f] cursor-pointer"
              >
                Mở vai
              </button>
            </div>
          )}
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

export interface SessionReviewCorrection {
  wrongSegment: string;
  correctedSegment: string;
  explanationVi: string;
  nativeAlternative: string;
}

export interface SessionReviewVocab {
  word: string;
  reading: string;
  meaningVi: string;
}

export function VoiceSessionReviewModal({
  open,
  onClose,
  level,
  score,
  turnsCount,
  avgPronScore,
  missionsDone,
  missionsTotal,
  corrections,
  vocabList,
  onSpeakSample,
}: {
  open: boolean;
  onClose: () => void;
  level: VoiceJlptLevel;
  score: number;
  turnsCount: number;
  avgPronScore: number | null;
  missionsDone: number;
  missionsTotal: number;
  corrections: SessionReviewCorrection[];
  vocabList: SessionReviewVocab[];
  onSpeakSample: (ja: string) => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#171c21]/60 p-3 backdrop-blur-xs">
      <div className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#cbb78c] bg-[#fdf9ee] p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-[#dfd2b5] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b33022] text-white">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#1a0f08]">
                Tổng kết buổi luyện nói 1–1 cùng Haru Sensei
              </h3>
              <p className="text-xs text-[#6b4f39]">
                Xem lại điểm phát âm, lỗi sai đã sửa và từ vựng mới của phiên
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng tổng kết"
            className="rounded-full border border-[#d9c79c] bg-white p-1.5 text-[#6b4f39] hover:bg-[#f4ebd3] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-[#dfd2b5] bg-white p-3">
            <div className="text-[10.5px] font-bold text-[#6b4f39]">Trình độ</div>
            <div className="mt-0.5 text-lg font-extrabold text-[#2a543d]">
              {level} · {score}đ
            </div>
          </div>
          <div className="rounded-xl border border-[#dfd2b5] bg-white p-3">
            <div className="text-[10.5px] font-bold text-[#6b4f39]">Số lượt nói</div>
            <div className="mt-0.5 text-lg font-extrabold text-[#1a0f08]">
              {turnsCount} lượt
            </div>
          </div>
          <div className="rounded-xl border border-[#dfd2b5] bg-white p-3">
            <div className="text-[10.5px] font-bold text-[#6b4f39]">Phát âm TB</div>
            <div className="mt-0.5 text-lg font-extrabold text-[#b33022]">
              {avgPronScore !== null ? `${avgPronScore}/100` : "—"}
            </div>
          </div>
          <div className="rounded-xl border border-[#dfd2b5] bg-white p-3">
            <div className="text-[10.5px] font-bold text-[#6b4f39]">Nhiệm vụ</div>
            <div className="mt-0.5 text-lg font-extrabold text-[#1e6b52]">
              {missionsDone}/{missionsTotal || 3}
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          <h4 className="text-xs font-extrabold tracking-wider text-[#8c6534] uppercase">
            Câu đã sửa &amp; Cách nói bản xứ ({corrections.length})
          </h4>
          {corrections.length === 0 ? (
            <p className="rounded-xl border border-[#d6c297] bg-white/80 p-3 text-xs text-[#6b4f39]">
              Chưa ghi nhận lỗi ngữ pháp nào trong phiên này — phong độ cực ổn!
            </p>
          ) : (
            <div className="space-y-2">
              {corrections.map((c, idx) => (
                <div
                  key={`${c.correctedSegment}-${idx}`}
                  className="rounded-xl border border-[#d9a899] bg-white p-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[#8f1f2f] line-through">
                        {c.wrongSegment}
                      </span>{" "}
                      →{" "}
                      <span className="font-bold text-[#2a543d]">
                        {c.correctedSegment}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSpeakSample(c.correctedSegment)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#e6efe5] px-2.5 py-1 text-[10.5px] font-bold text-[#2a543d] hover:bg-[#d6e6d6] cursor-pointer"
                    >
                      <Volume2 className="h-3 w-3" /> Nghe chuẩn
                    </button>
                  </div>
                  {c.explanationVi && (
                    <p className="mt-1 text-[#5e4124]">{c.explanationVi}</p>
                  )}
                  {c.nativeAlternative && (
                    <p className="mt-0.5 text-[#6b4f39]">
                      Bản xứ hay nói: <b>{c.nativeAlternative}</b>
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-extrabold tracking-wider text-[#8c6534] uppercase">
              Từ vựng gợi ý trong phiên ({vocabList.length})
            </h4>
            <Link
              href="/search"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#2a543d] hover:underline"
            >
              <BookOpen className="h-3.5 w-3.5" /> Tra từ điển sâu →
            </Link>
          </div>
          {vocabList.length === 0 ? (
            <p className="rounded-xl border border-[#d6c297] bg-white/80 p-3 text-xs text-[#6b4f39]">
              Nói thêm vài lượt để Haru Sensei gợi ý các từ vựng FSRS phù hợp với bạn.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {vocabList.map((v) => (
                <button
                  key={v.word}
                  type="button"
                  onClick={() => onSpeakSample(v.reading || v.word)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#d6c297] bg-white px-2.5 py-1 text-xs text-[#1a0f08] hover:border-[#2a543d] cursor-pointer"
                >
                  <Volume2 className="h-3 w-3 text-[#2a543d]" />
                  <b>{v.word}</b>
                  {v.reading && <span className="text-[#6b4f39]">({v.reading})</span>}
                  <span>· {v.meaningVi}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}