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

export type LiveMicStatus =
  | "off"
  | "requesting"
  | "listening"
  | "capturing"
  | "paused"
  | "denied"
  | "unsupported";

export const LIVE_SPEECH_START_RMS = 0.028;
export const LIVE_SPEECH_CONTINUE_RMS = 0.018;
export const LIVE_SILENCE_COMMIT_MS = 1200;
export const LIVE_MAX_UTTERANCE_MS = 35_000;

export function shouldCommitLiveUtterance(
  durationMs: number,
  peakLevel: number,
): boolean {
  return durationMs >= 650 && peakLevel >= 0.026;
}

interface UseLiveVoiceStreamOptions {
  silenceCommitMs?: number;
  onUtteranceCaptured: (clip: RecordedClip) => void;
  onWaveFrame?: (data: Uint8Array, rms: number) => void;
}

/**
 * Luồng trò chuyện trực tiếp rảnh tay (Voice Activity Detection):
 * giữ micro hoạt động liên tục, tự động nhận diện khi người dùng bắt đầu nói,
 * tự chốt và gửi câu sau khoảng im lặng tự nhiên (~1.2s) và tạm nghỉ khi AI đang đáp.
 */
export function useLiveVoiceStream(options: UseLiveVoiceStreamOptions) {
  const {
    silenceCommitMs = LIVE_SILENCE_COMMIT_MS,
    onUtteranceCaptured,
    onWaveFrame,
  } = options;
  const [liveStatus, setLiveStatus] = useState<LiveMicStatus>("off");

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const activeRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const pausedRef = useRef(false);
  const stoppingRef = useRef(false);
  const triggerFramesRef = useRef(0);
  const startedAtRef = useRef(0);
  const lastSpeechAtRef = useRef(0);
  const peakRef = useRef(0);

  const captureCbRef = useRef(onUtteranceCaptured);
  const waveCbRef = useRef(onWaveFrame);
  const silenceMsRef = useRef(silenceCommitMs);

  useEffect(() => {
    captureCbRef.current = onUtteranceCaptured;
    waveCbRef.current = onWaveFrame;
    silenceMsRef.current = silenceCommitMs;
  }, [onUtteranceCaptured, onWaveFrame, silenceCommitMs]);

  const stopActiveUtterance = useCallback((discard: boolean) => {
    const rec = activeRecorderRef.current;
    if (!rec) return;
    activeRecorderRef.current = null;
    if (rec.state === "inactive") return;

    if (discard) {
      rec.onstop = null;
      try {
        rec.stop();
      } catch {
        // ignore
      }
      chunksRef.current = [];
      return;
    }

    const durationMs = Math.round(performance.now() - startedAtRef.current);
    const peakLevel = peakRef.current;
    const type = rec.mimeType || "audio/webm";
    rec.onstop = () => {
      const blob = new Blob(chunksRef.current, { type });
      chunksRef.current = [];
      if (shouldCommitLiveUtterance(durationMs, peakLevel) && blob.size > 0) {
        captureCbRef.current({ blob, mimeType: type, durationMs, peakLevel });
      }
      if (streamRef.current && !stoppingRef.current) {
        setLiveStatus(pausedRef.current ? "paused" : "listening");
      }
    };
    try {
      rec.stop();
    } catch {
      chunksRef.current = [];
    }
  }, []);

  const teardownAll = useCallback(() => {
    stoppingRef.current = true;
    stopActiveUtterance(true);
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
  }, [stopActiveUtterance]);

  useEffect(() => teardownAll, [teardownAll]);

  const beginUtteranceCapture = useCallback((initialRms: number) => {
    const stream = streamRef.current;
    if (!stream || activeRecorderRef.current || pausedRef.current) return;
    try {
      const mimeType = pickRecorderMimeType();
      const rec = new MediaRecorder(stream, {
        ...(mimeType ? { mimeType } : {}),
        audioBitsPerSecond: RECORDER_BITS_PER_SECOND,
      });
      chunksRef.current = [];
      peakRef.current = initialRms;
      startedAtRef.current = performance.now();
      lastSpeechAtRef.current = performance.now();
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      activeRecorderRef.current = rec;
      rec.start(200);
      setLiveStatus("capturing");
    } catch {
      activeRecorderRef.current = null;
    }
  }, []);

  const startLive = useCallback(async (): Promise<boolean> => {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setLiveStatus("unsupported");
      return false;
    }
    if (streamRef.current) {
      pausedRef.current = false;
      setLiveStatus("listening");
      return true;
    }

    stoppingRef.current = false;
    pausedRef.current = false;
    setLiveStatus("requesting");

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

      const Ctx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) {
        teardownAll();
        setLiveStatus("unsupported");
        return false;
      }

      const ctx = new Ctx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.55;
      source.connect(analyser);

      const buf = new Uint8Array(analyser.fftSize);
      setLiveStatus("listening");

      const loop = () => {
        if (stoppingRef.current) return;
        analyser.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) {
          const v = (buf[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / buf.length);
        waveCbRef.current?.(buf, rms);

        const now = performance.now();
        if (!pausedRef.current) {
          if (!activeRecorderRef.current) {
            if (rms >= LIVE_SPEECH_START_RMS) {
              triggerFramesRef.current += 1;
              if (triggerFramesRef.current >= 2) {
                triggerFramesRef.current = 0;
                beginUtteranceCapture(rms);
              }
            } else {
              triggerFramesRef.current = 0;
            }
          } else {
            if (rms > peakRef.current) peakRef.current = rms;
            if (rms >= LIVE_SPEECH_CONTINUE_RMS) {
              lastSpeechAtRef.current = now;
            }
            const totalMs = now - startedAtRef.current;
            const silentMs = now - lastSpeechAtRef.current;
            if (
              silentMs >= silenceMsRef.current ||
              totalMs >= LIVE_MAX_UTTERANCE_MS
            ) {
              stopActiveUtterance(false);
            }
          }
        }

        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
      return true;
    } catch (err) {
      teardownAll();
      const name = err instanceof DOMException ? err.name : "";
      setLiveStatus(
        name === "NotAllowedError" ||
          name === "SecurityError" ||
          name === "NotFoundError"
          ? "denied"
          : "unsupported",
      );
      return false;
    }
  }, [beginUtteranceCapture, stopActiveUtterance, teardownAll]);

  const pauseLive = useCallback(() => {
    pausedRef.current = true;
    triggerFramesRef.current = 0;
    if (activeRecorderRef.current) {
      stopActiveUtterance(true);
    }
    if (streamRef.current) {
      setLiveStatus("paused");
    }
  }, [stopActiveUtterance]);

  const resumeLive = useCallback(() => {
    if (!streamRef.current) return;
    pausedRef.current = false;
    triggerFramesRef.current = 0;
    if (!activeRecorderRef.current) {
      setLiveStatus("listening");
    }
  }, []);

  const commitNow = useCallback(() => {
    if (activeRecorderRef.current) {
      stopActiveUtterance(false);
    }
  }, [stopActiveUtterance]);

  const stopLive = useCallback(() => {
    teardownAll();
    pausedRef.current = false;
    triggerFramesRef.current = 0;
    setLiveStatus("off");
  }, [teardownAll]);

  return {
    liveStatus,
    startLive,
    pauseLive,
    resumeLive,
    commitNow,
    stopLive,
  };
}

