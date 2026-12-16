"use client";

const SFX_MUTE_KEY = "haru_game_sfx_muted";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

export function isGameSfxMuted(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(SFX_MUTE_KEY) === "1";
}

export function setGameSfxMuted(muted: boolean) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SFX_MUTE_KEY, muted ? "1" : "0");
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = "triangle",
  gainPeak = 0.14,
) {
  const start = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export type GameSfxKind =
  | "correct"
  | "combo"
  | "wrong"
  | "pop"
  | "flip"
  | "win";

export function playGameSfx(kind: GameSfxKind) {
  if (isGameSfxMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    switch (kind) {
      case "pop":
        playTone(ctx, 560, 0, 0.065, "sine", 0.09);
        break;
      case "flip":
        playTone(ctx, 420, 0, 0.07, "triangle", 0.08);
        playTone(ctx, 640, 0.04, 0.08, "sine", 0.08);
        break;
      case "correct":
        playTone(ctx, 523.25, 0, 0.1, "triangle", 0.13);
        playTone(ctx, 659.25, 0.07, 0.14, "sine", 0.14);
        break;
      case "combo":
        playTone(ctx, 587.33, 0, 0.09, "triangle", 0.13);
        playTone(ctx, 739.99, 0.06, 0.09, "triangle", 0.14);
        playTone(ctx, 880, 0.12, 0.18, "sine", 0.16);
        break;
      case "wrong":
        playTone(ctx, 220, 0, 0.12, "sawtooth", 0.08);
        playTone(ctx, 175, 0.09, 0.16, "sawtooth", 0.08);
        break;
      case "win":
        playTone(ctx, 523.25, 0, 0.11, "triangle", 0.14);
        playTone(ctx, 659.25, 0.09, 0.11, "triangle", 0.14);
        playTone(ctx, 783.99, 0.18, 0.12, "triangle", 0.14);
        playTone(ctx, 1046.5, 0.28, 0.28, "sine", 0.17);
        break;
    }
  } catch {
    // Trình duyệt có thể chặn nếu chưa có thao tác người dùng
  }
}

