import {
  AudioQuality,
  IOSOutputFormat,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
  type RecordingOptions,
} from 'expo-audio';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';

export const MIN_RECORD_MS = 700;
export const MAX_RECORD_MS = 40_000;
export const MAX_AUDIO_BASE64_CHARS = 2_400_000;
export const SILENCE_DB_THRESHOLD = -48;

export const HARU_VOICE_RECORD_OPTIONS: RecordingOptions = {
  extension: '.m4a',
  sampleRate: 24_000,
  numberOfChannels: 1,
  bitRate: 32_000,
  isMeteringEnabled: true,
  android: {
    outputFormat: 'mpeg4',
    audioEncoder: 'aac',
  },
  ios: {
    outputFormat: IOSOutputFormat.MPEG4AAC,
    audioQuality: AudioQuality.MEDIUM,
    linearPCMBitDepth: 16,
    linearPCMIsBigEndian: false,
    linearPCMIsFloat: false,
  },
  web: {
    mimeType: 'audio/webm',
    bitsPerSecond: 32_000,
  },
};

export interface MobileVoiceClip {
  base64: string;
  mimeType: string;
  durationMs: number;
}

export type VoiceStopOutcome =
  | { ok: true; clip: MobileVoiceClip }
  | { ok: false; reason: 'too-short' | 'too-quiet' | 'too-large' | 'read-failed' };

const BASE64_CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let output = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes[i];
    const b = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const c = i + 2 < bytes.length ? bytes[i + 2] : 0;
    const triplet = (a << 16) | (b << 8) | c;
    output += BASE64_CHARS[(triplet >> 18) & 63];
    output += BASE64_CHARS[(triplet >> 12) & 63];
    output += i + 1 < bytes.length ? BASE64_CHARS[(triplet >> 6) & 63] : '=';
    output += i + 2 < bytes.length ? BASE64_CHARS[triplet & 63] : '=';
  }
  return output;
}

export function useMobileVoiceRecorder(options?: {
  onInterrupted?: () => void;
  onAutoStopped?: (outcome: VoiceStopOutcome) => void;
}) {
  const recorder = useAudioRecorder(HARU_VOICE_RECORD_OPTIONS);
  const recorderState = useAudioRecorderState(recorder, 100);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const peakDbRef = useRef<number>(-160);
  const startedAtRef = useRef<number>(0);
  const maxTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onInterruptedRef = useRef(options?.onInterrupted);
  const onAutoStoppedRef = useRef(options?.onAutoStopped);
  onInterruptedRef.current = options?.onInterrupted;
  onAutoStoppedRef.current = options?.onAutoStopped;

  if (
    recorderState.isRecording &&
    typeof recorderState.metering === 'number' &&
    recorderState.metering > peakDbRef.current
  ) {
    peakDbRef.current = recorderState.metering;
  }

  const clearMaxTimer = useCallback(() => {
    if (maxTimerRef.current) {
      clearTimeout(maxTimerRef.current);
      maxTimerRef.current = null;
    }
  }, []);

  const stopRecording = useCallback(async (): Promise<VoiceStopOutcome> => {
    clearMaxTimer();
    const measuredDuration = Math.max(
      recorderState.durationMillis || 0,
      startedAtRef.current > 0 ? Date.now() - startedAtRef.current : 0,
    );
    startedAtRef.current = 0;
    const peakDb = peakDbRef.current;

    try {
      await recorder.stop();
    } catch {
      return { ok: false, reason: 'read-failed' };
    } finally {
      await setAudioModeAsync({
        allowsRecording: false,
        playsInSilentMode: true,
      }).catch(() => undefined);
    }

    if (measuredDuration < MIN_RECORD_MS) {
      return { ok: false, reason: 'too-short' };
    }

    if (peakDb > -159 && peakDb < SILENCE_DB_THRESHOLD) {
      return { ok: false, reason: 'too-quiet' };
    }

    const uri = recorder.uri;
    if (!uri) {
      return { ok: false, reason: 'read-failed' };
    }

    try {
      const response = await fetch(uri);
      const buffer = await response.arrayBuffer();
      const base64 = arrayBufferToBase64(buffer);
      if (!base64) {
        return { ok: false, reason: 'read-failed' };
      }
      if (base64.length > MAX_AUDIO_BASE64_CHARS) {
        return { ok: false, reason: 'too-large' };
      }
      return {
        ok: true,
        clip: {
          base64,
          mimeType: Platform.OS === 'web' ? 'audio/webm' : 'audio/mp4',
          durationMs: measuredDuration,
        },
      };
    } catch {
      return { ok: false, reason: 'read-failed' };
    }
  }, [clearMaxTimer, recorder, recorderState.durationMillis]);

  const stopRecordingRef = useRef(stopRecording);
  stopRecordingRef.current = stopRecording;

  // Release mic cleanly when interrupted by incoming call / backgrounding (AI-06)
  useEffect(() => {
    if (Platform.OS === 'web' || typeof AppState?.addEventListener !== 'function') {
      return;
    }
    const sub = AppState.addEventListener('change', (nextState) => {
      if (nextState !== 'active' && startedAtRef.current > 0) {
        clearMaxTimer();
        startedAtRef.current = 0;
        void recorder.stop().catch(() => undefined);
        void setAudioModeAsync({
          allowsRecording: false,
          playsInSilentMode: true,
        }).catch(() => undefined);
        onInterruptedRef.current?.();
      }
    });
    return () => {
      sub.remove();
    };
  }, [clearMaxTimer, recorder]);

  // Ensure mic handle is always released on unmount
  useEffect(() => {
    return () => {
      clearMaxTimer();
      if (startedAtRef.current > 0) {
        startedAtRef.current = 0;
        void recorder.stop().catch(() => undefined);
        void setAudioModeAsync({
          allowsRecording: false,
          playsInSilentMode: true,
        }).catch(() => undefined);
      }
    };
  }, [clearMaxTimer, recorder]);

  const startRecording = useCallback(async (): Promise<boolean> => {
    const perm = await requestRecordingPermissionsAsync();
    if (!perm.granted) {
      setPermissionDenied(true);
      return false;
    }
    setPermissionDenied(false);

    await setAudioModeAsync({
      allowsRecording: true,
      playsInSilentMode: true,
      interruptionMode: 'doNotMix',
    });

    peakDbRef.current = -160;
    startedAtRef.current = Date.now();
    await recorder.prepareToRecordAsync();
    recorder.record();

    clearMaxTimer();
    maxTimerRef.current = setTimeout(() => {
      if (startedAtRef.current > 0) {
        void stopRecordingRef.current().then((outcome) => {
          onAutoStoppedRef.current?.(outcome);
        });
      }
    }, MAX_RECORD_MS);

    return true;
  }, [clearMaxTimer, recorder]);

  return {
    isRecording: recorderState.isRecording,
    durationMs: recorderState.durationMillis,
    meteringDb: recorderState.metering ?? -60,
    permissionDenied,
    startRecording,
    stopRecording,
  };
}
