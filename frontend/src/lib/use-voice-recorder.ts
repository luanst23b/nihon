"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type MicStatus = "idle" | "requesting" | "recording" | "denied" | "unsupported";

export type RecordRejectReason = "too-short" | "too-quiet" | "not-recording";

export interface RecordedClip {
  blob: Blob;
  mimeType: string;
  durationMs: number;
  peakLevel: number;
}

export type StopResult =
  | { ok: true; clip: RecordedClip }
  | { ok: false; reason: RecordRejectReason };

/** Dưới ngưỡng này (RMS 0–1) coi như không có tiếng nói. */
export const SPEECH_RMS_THRESHOLD = 0.02;
export const MIN_RECORD_MS = 700;
export const RECORDER_BITS_PER_SECOND = 32_000;

const PREFERRED_MIME_TYPES = [
  "audio/webm;codecs=opus",
  "audio/webm",
  "audio/ogg;codecs=opus",
  "audio/mp4",
];

export function pickRecorderMimeType(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  return PREFERRED_MIME_TYPES.find((t) => MediaRecorder.isTypeSupported(t));
}

/** Quyết định có gửi lên API hay không (dùng chung cho cả test). */
export function evaluateClip(
  durationMs: number,
  peakLevel: number,
): RecordRejectReason | null {
  if (durationMs < MIN_RECORD_MS) return "too-short";
  if (peakLevel < SPEECH_RMS_THRESHOLD) return "too-quiet";
  return null;
}

export async function blobToBase64(blob: Blob): Promise<string> {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

interface UseVoiceRecorderOptions {
  /** Gọi mỗi khung hình với dữ liệu sóng âm (0–255) để vẽ waveform. */
  onWaveFrame?: (data: Uint8Array) => void;
  /** Tự dừng sau số mili-giây tối đa (mặc định 45s). */
  maxDurationMs?: number;
  onAutoStop?: () => void;
}

/**
 * Bộ thu âm nhẹ: Opus 32 kbps, chống vọng/nhiễu/tự chỉnh gain,
 * AnalyserNode để vẽ sóng và kiểm tra ngưỡng im lặng.
 */
export function useVoiceRecorder(options: UseVoiceRecorderOptions = {}) {
  const { onWaveFrame, maxDurationMs = 45_000, onAutoStop } = options;
  const [micStatus, setMicStatus] = useState<MicStatus>("idle");

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const startedAtRef = useRef(0);
  const peakRef = useRef(0);
  const autoStopRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const waveCbRef = useRef(onWaveFrame);
  const autoStopCbRef = useRef(onAutoStop);

  useEffect(() => {
    waveCbRef.current = onWaveFrame;
    autoStopCbRef.current = onAutoStop;
  }, [onWaveFrame, onAutoStop]);

  const teardown = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (autoStopRef.current) {
      clearTimeout(autoStopRef.current);
      autoStopRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
    recorderRef.current = null;
  }, []);

  useEffect(() => teardown, [teardown]);

  const start = useCallback(async (): Promise<boolean> => {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setMicStatus("unsupported");
      return false;
    }
    if (recorderRef.current) return false;

    setMicStatus("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
        },
      });
      streamRef.current = stream;

      const mimeType = pickRecorderMimeType();
      const recorder = new MediaRecorder(stream, {
        ...(mimeType ? { mimeType } : {}),
        audioBitsPerSecond: RECORDER_BITS_PER_SECOND,
      });
      chunksRef.current = [];
      peakRef.current = 0;
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorderRef.current = recorder;

      // Web Audio: đo âm lượng + vẽ sóng
      const Ctx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (Ctx) {
        const ctx = new Ctx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.6;
        source.connect(analyser);
        const buf = new Uint8Array(analyser.fftSize);
        const tick = () => {
          analyser.getByteTimeDomainData(buf);
          let sum = 0;
          for (let i = 0; i < buf.length; i++) {
            const v = (buf[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / buf.length);
          if (rms > peakRef.current) peakRef.current = rms;
          waveCbRef.current?.(buf);
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      } else {
        // Không có Web Audio → không đo được âm lượng, bỏ qua kiểm tra im lặng.
        peakRef.current = 1;
      }

      startedAtRef.current = performance.now();
      recorder.start(250);
      setMicStatus("recording");
      autoStopRef.current = setTimeout(() => {
        autoStopCbRef.current?.();
      }, maxDurationMs);
      return true;
    } catch (err) {
      teardown();
      const name = err instanceof DOMException ? err.name : "";
      setMicStatus(
        name === "NotAllowedError" ||
          name === "SecurityError" ||
          name === "NotFoundError"
          ? "denied"
          : "unsupported",
      );
      return false;
    }
  }, [maxDurationMs, teardown]);

  const stop = useCallback((): Promise<StopResult> => {
    const recorder = recorderRef.current;
    if (!recorder || recorder.state === "inactive") {
      teardown();
      setMicStatus("idle");
      return Promise.resolve({ ok: false, reason: "not-recording" });
    }
    const durationMs = Math.round(performance.now() - startedAtRef.current);
    const peakLevel = peakRef.current;
    const type = recorder.mimeType || "audio/webm";

    return new Promise<StopResult>((resolve) => {
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type });
        chunksRef.current = [];
        teardown();
        setMicStatus("idle");
        const reject = evaluateClip(durationMs, peakLevel);
        if (reject) {
          resolve({ ok: false, reason: reject });
          return;
        }
        resolve({
          ok: true,
          clip: { blob, mimeType: type, durationMs, peakLevel },
        });
      };
      recorder.stop();
    });
  }, [teardown]);

  const cancel = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.onstop = null;
      try {
        recorder.stop();
      } catch {
        // ignore
      }
    }
    chunksRef.current = [];
    teardown();
    setMicStatus("idle");
  }, [teardown]);

  return { micStatus, start, stop, cancel };
}

