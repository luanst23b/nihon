import {
  createAudioPlayer,
  setAudioModeAsync,
  setIsAudioActiveAsync,
  type AudioPlayer,
} from 'expo-audio';
import { File, Paths } from 'expo-file-system';
import * as Speech from 'expo-speech';
import { AppState, Platform } from 'react-native';
import { API_BASE_URL, enforceTlsInProduction } from './api-client';
import { secureStorage } from './storage';

export interface SpeakOptions {
  lang?: 'ja' | 'vi';
  gender?: 'female' | 'male';
  style?: 'neutral' | 'sensei';
  rate?: number;
  audioUrl?: string | null;
  jlptLevel?: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
}

export function resolveNativeAudioUrl(
  rawUrl?: string | null,
): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) {
    return enforceTlsInProduction(trimmed);
  }
  if (trimmed.startsWith('/api/uploads/') || trimmed.startsWith('/uploads/')) {
    const apiOrigin = API_BASE_URL.replace(/\/api\/?$/, '');
    return enforceTlsInProduction(`${apiOrigin}${trimmed}`);
  }
  return null;
}

let currentPlayer: AudioPlayer | null = null;
let playbackGeneration = 0;
let cachedHasJaVoice: boolean | null = null;
let missingJaVoiceNotified = false;
let missingJaVoiceHandler: (() => void) | null = null;
const inFlightDownloads = new Map<string, Promise<string | null>>();

export function registerMissingJapaneseVoiceHandler(
  handler: (() => void) | null,
): void {
  missingJaVoiceHandler = handler;
}

export async function hasOfflineJapaneseVoice(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  if (cachedHasJaVoice !== null) return cachedHasJaVoice;
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    if (Array.isArray(voices) && voices.length > 0) {
      cachedHasJaVoice = voices.some((v) =>
        (v.language || '').toLowerCase().startsWith('ja'),
      );
      return cachedHasJaVoice;
    }
  } catch {
    // Some Android ROMs throw on voice enumeration; allow fallback attempt
  }
  return true;
}

if (
  Platform.OS !== 'web' &&
  typeof AppState?.addEventListener === 'function'
) {
  AppState.addEventListener('change', (nextState) => {
    if (nextState !== 'active') {
      stopJapaneseSpeech();
    }
  });
}

function hashSpeechKey(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/([\u4E00-\u9FAF\u3400-\u4DBF々〆ヶヵ]+)\[[^\]\n]+\]/g, '$1')
    .replace(/\*\*|###|##|#|__|~~|`/g, '')
    .replace(/[「」『』]/g, ' ')
    .replace(/[*_|]/g, ' ')
    .replace(/[→↔⇒]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stopJapaneseSpeech(): void {
  playbackGeneration += 1;
  if (currentPlayer) {
    const player = currentPlayer;
    currentPlayer = null;
    try {
      player.pause();
    } catch {
      // Ignore already paused player
    }
    try {
      player.remove();
    } catch {
      // Ignore already disposed audio player
    }
  }
  void Speech.stop().catch(() => {});
}

async function resolveCachedLocalUri(
  remoteUri: string,
  cacheKey: string,
  token: string | null,
  isWav: boolean,
): Promise<string | null> {
  const flightKey = `${cacheKey}:${isWav ? 'wav' : 'mp3'}`;
  const existingFlight = inFlightDownloads.get(flightKey);
  if (existingFlight) {
    return await existingFlight;
  }

  const cachedMp3 = new File(Paths.cache, `haru-tts-${cacheKey}.mp3`);
  if (cachedMp3.exists) {
    if (cachedMp3.size >= 256) {
      return cachedMp3.uri;
    }
    try {
      cachedMp3.delete();
    } catch {
      // Ignore invalid cache cleanup failure
    }
  }
  const cachedWav = new File(Paths.cache, `haru-tts-${cacheKey}.wav`);
  if (cachedWav.exists) {
    if (cachedWav.size >= 256) {
      const normalizedExisting = await normalizeCachedAudioFile(
        cachedWav,
        cachedWav,
        cachedMp3,
      );
      if (normalizedExisting) {
        return normalizedExisting;
      }
    }
    try {
      cachedWav.delete();
    } catch {
      // Ignore invalid cache cleanup failure
    }
  }

  const downloadTask = (async (): Promise<string | null> => {
    const targetFile = isWav ? cachedWav : cachedMp3;
    const downloadPromise = File.downloadFileAsync(remoteUri, targetFile, {
      idempotent: true,
      ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
    });

    const downloadTimeoutMs = isWav ? 18_000 : 8_000;
    const timeoutPromise = new Promise<null>((resolve) => {
      setTimeout(() => resolve(null), downloadTimeoutMs);
    });

    const downloaded = await Promise.race([downloadPromise, timeoutPromise]);
    if (!downloaded) {
      console.warn(
        `[HaruAudio] Cache download timed out after ${downloadTimeoutMs}ms`,
      );
      return null;
    }
    if (downloaded.exists && downloaded.size >= 256) {
      return await normalizeCachedAudioFile(downloaded, cachedWav, cachedMp3);
    }
    return null;
  })();

  inFlightDownloads.set(flightKey, downloadTask);
  try {
    return await downloadTask;
  } finally {
    inFlightDownloads.delete(flightKey);
  }
}

function isRiffWaveBytes(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x41 &&
    bytes[10] === 0x56 &&
    bytes[11] === 0x45
  );
}

function looksLikeMarkupOrJson(bytes: Uint8Array): boolean {
  return (
    bytes.length > 0 &&
    (bytes[0] === 0x3c || bytes[0] === 0x7b || bytes[0] === 0x5b)
  );
}

async function normalizeCachedAudioFile(
  file: File,
  cachedWav: File,
  cachedMp3: File,
): Promise<string | null> {
  try {
    const bytes = await file.bytes();
    if (looksLikeMarkupOrJson(bytes)) {
      try {
        file.delete();
      } catch {
        // Ignore invalid cache cleanup failure
      }
      return null;
    }
    const desiredFile = isRiffWaveBytes(bytes) ? cachedWav : cachedMp3;
    if (file.uri !== desiredFile.uri) {
      // Fallback providers (Edge Neural / Google Translate) return MP3 even when Sensei WAV was requested.
      const targetUri = desiredFile.uri;
      await file.move(desiredFile, { overwrite: true });
      return targetUri;
    }
    return file.uri;
  } catch {
    return file.uri;
  }
}

async function speakWithDeviceTts(
  text: string,
  lang: 'ja' | 'vi',
  rate: number,
  gen: number,
): Promise<boolean> {
  if (gen !== playbackGeneration) return false;
  if (Platform.OS === 'web') return false;

  const speechRate = Math.max(0.5, Math.min(1.5, rate));
  const language = lang === 'vi' ? 'vi-VN' : 'ja-JP';

  if (lang === 'ja') {
    const hasJa = await hasOfflineJapaneseVoice();
    if (!hasJa) {
      if (!missingJaVoiceNotified) {
        missingJaVoiceNotified = true;
        const dismissed = await secureStorage
          .getCustomItem('haru_ja_tts_notice_dismissed')
          .catch(() => null);
        if (dismissed !== '1') {
          console.warn(
            '[HaruAudio] Thiết bị chưa cài gói giọng đọc tiếng Nhật (Google Speech Services).',
          );
          missingJaVoiceHandler?.();
        }
      }
      return false;
    }
  }

  try {
    if (await Speech.isSpeakingAsync().catch(() => false)) {
      await Speech.stop().catch(() => {});
    }
  } catch {
    // Ignore prior stop errors
  }

  if (gen !== playbackGeneration) return false;

  return new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      clearTimeout(guardTimer);
      resolve(ok);
    };

    const guardTimer = setTimeout(
      () => finish(true),
      Math.max(8_000, text.length * 320),
    );

    try {
      Speech.speak(text, {
        language,
        rate: speechRate,
        volume: 1.0,
        ...(Platform.OS === 'ios' ? { useApplicationAudioSession: false } : {}),
        onDone: () => finish(true),
        onStopped: () => finish(false),
        onError: (err) => {
          console.warn('[HaruAudio] expo-speech error:', err);
          finish(false);
        },
      });
    } catch (err) {
      console.warn('[HaruAudio] expo-speech exception:', err);
      finish(false);
    }
  });
}

async function playViaExpoAudio(
  playSource: { uri: string; headers?: Record<string, string> },
  rate: number,
  gen: number,
  textLength: number,
): Promise<boolean> {
  if (gen !== playbackGeneration) return false;

  const player = createAudioPlayer(playSource, {
    updateInterval: 100,
    downloadFirst:
      Platform.OS !== 'web' && !playSource.uri.startsWith('file://'),
  });
  currentPlayer = player;
  player.muted = false;
  player.volume = 1.0;

  let playbackStarted = false;
  let everPlayed = false;

  const startPlayback = () => {
    if (playbackStarted || gen !== playbackGeneration) return;
    playbackStarted = true;
    try {
      if (rate !== 1.0) {
        player.setPlaybackRate(rate);
      }
    } catch {
      // Ignore if rate adjustment is unavailable on device
    }
    try {
      player.muted = false;
      player.volume = 1.0;
      player.play();
    } catch (err) {
      console.warn('[HaruAudio] player.play failed:', err);
    }
  };

  return new Promise<boolean>((resolve) => {
    let settled = false;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      clearTimeout(startupWatchdog);
      clearTimeout(timeout);
      if (currentPlayer === player) {
        currentPlayer = null;
      }
      try {
        player.remove();
      } catch {
        // Ignore already disposed
      }
      resolve(ok);
    };

    const startupWatchdog = setTimeout(() => {
      if (!everPlayed && gen === playbackGeneration) {
        console.warn('[HaruAudio] Playback startup stalled after 3.5s', {
          uri: playSource.uri,
          isLoaded: player.isLoaded,
          playing: player.playing,
          duration: player.duration,
        });
        done(false);
      }
    }, 3_500);

    const timeout = setTimeout(
      () => done(everPlayed || playbackStarted),
      Math.max(15_000, textLength * 260),
    );

    player.addListener('playbackStatusUpdate', (status) => {
      if (gen !== playbackGeneration) {
        done(false);
        return;
      }
      if (status.error) {
        console.warn('[HaruAudio] playbackStatusUpdate error:', status.error);
        done(false);
        return;
      }
      if (status.playing || status.currentTime > 0) {
        everPlayed = true;
      }
      if (status.isLoaded && !playbackStarted) {
        startPlayback();
      }
      if (status.didJustFinish) {
        done(true);
      }
    });

    if (player.isLoaded) {
      startPlayback();
    }
  });
}

interface PreparedSpeechTarget {
  safeText: string;
  requestedLang: 'ja' | 'vi';
  effectiveLang: 'ja' | 'vi';
  effectiveStyle: 'neutral' | 'sensei';
  token: string | null;
  isWav: boolean;
  remoteUri: string;
  key: string;
}

async function prepareSpeechTarget(
  rawText: string,
  options?: SpeakOptions,
): Promise<PreparedSpeechTarget | null> {
  const cleaned = cleanTextForSpeech(rawText);
  if (!cleaned) return null;

  const requestedLang = options?.lang ?? 'ja';
  const gender = options?.gender ?? 'female';
  const requestedStyle = options?.style ?? 'neutral';

  const token = await secureStorage.getAccessToken();
  // Guest backend TTS allows `lang=ja` and `style=neutral` up to 100 chars
  const effectiveLang: 'ja' | 'vi' =
    !token && requestedLang === 'vi' ? 'ja' : requestedLang;
  const effectiveStyle: 'neutral' | 'sensei' =
    !token && requestedStyle === 'sensei' ? 'neutral' : requestedStyle;
  const safeText = token ? cleaned.slice(0, 400) : cleaned.slice(0, 96);

  const isWav = effectiveStyle === 'sensei' && effectiveLang === 'vi';
  const params = new URLSearchParams({
    text: safeText,
    lang: effectiveLang,
    gender,
    style: effectiveStyle,
  });
  if (options?.jlptLevel) {
    params.set('level', options.jlptLevel);
  }

  const remotePath = isWav ? 'audio/tts' : 'audio/tts.mp3';
  const remoteUri = `${API_BASE_URL}/${remotePath}?${params.toString()}`;
  const key = hashSpeechKey(
    `${safeText}|${effectiveLang}|${gender}|${effectiveStyle}|${options?.jlptLevel ?? ''}`,
  );

  return {
    safeText,
    requestedLang,
    effectiveLang,
    effectiveStyle,
    token,
    isWav,
    remoteUri,
    key,
  };
}

/**
 * Warm up remote TTS audio in the local cache ahead of sequential playback.
 * Uses in-flight deduplication so a follow-up `speakJapaneseText` joins cleanly.
 */
export async function prefetchSpeechAudio(
  rawText: string,
  options?: SpeakOptions,
): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    const target = await prepareSpeechTarget(rawText, options);
    if (!target) return;
    if (target.requestedLang === 'vi' && !target.token) return;
    await resolveCachedLocalUri(
      target.remoteUri,
      target.key,
      target.token,
      target.isWav,
    );
  } catch {
    // Non-fatal background cache warmup
  }
}

export async function speakJapaneseText(
  rawText: string,
  options?: SpeakOptions,
): Promise<boolean> {
  const cleaned = cleanTextForSpeech(rawText);
  if (!cleaned) return false;

  stopJapaneseSpeech();
  const gen = playbackGeneration;

  const prepared = await prepareSpeechTarget(rawText, options);
  if (!prepared || gen !== playbackGeneration) return false;

  const { safeText, effectiveLang, token, isWav, remoteUri, key } = prepared;
  const rate =
    options?.rate && options.rate > 0 && options.rate <= 2 ? options.rate : 1.0;

  try {
    await setAudioModeAsync({
      playsInSilentMode: true,
      allowsRecording: false,
      interruptionMode: 'duckOthers',
      shouldRouteThroughEarpiece: false,
    });
    if (Platform.OS !== 'web') {
      await setIsAudioActiveAsync(true).catch((err) => {
        console.warn('[HaruAudio] setIsAudioActiveAsync warn:', err);
      });
    }

    if (gen !== playbackGeneration) return false;

    // Prioritize authentic pre-recorded native audio clips (R2/S3/PostgreSQL /uploads/)
    // before falling back to Neural TTS / device Speech.
    const nativeAudioUri = resolveNativeAudioUrl(options?.audioUrl);
    if (nativeAudioUri) {
      let nativeSource: { uri: string; headers?: Record<string, string> } = {
        uri: nativeAudioUri,
        ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
      };
      if (Platform.OS !== 'web') {
        try {
          const cachedNative = await resolveCachedLocalUri(
            nativeAudioUri,
            hashSpeechKey(`native:${nativeAudioUri}`),
            token,
            nativeAudioUri.toLowerCase().endsWith('.wav'),
          );
          if (gen !== playbackGeneration) return false;
          if (cachedNative) {
            nativeSource = { uri: cachedNative };
          }
        } catch {
          // Stream direct URL if local cache fails
        }
      }
      if (gen !== playbackGeneration) return false;
      const playedNative = await playViaExpoAudio(
        nativeSource,
        rate,
        gen,
        Math.max(40, safeText.length),
      );
      if (playedNative || gen !== playbackGeneration) {
        return playedNative;
      }
    }

    let playSource: { uri: string; headers?: Record<string, string> } = {
      uri: remoteUri,
      ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
    };

    if (Platform.OS !== 'web') {
      try {
        const localUri = await resolveCachedLocalUri(
          remoteUri,
          key,
          token,
          isWav,
        );
        if (gen !== playbackGeneration) return false;
        if (localUri) {
          playSource = { uri: localUri };
        }
      } catch (err) {
        console.warn('[HaruAudio] local cache download failed:', err);
      }
    }

    if (gen !== playbackGeneration) return false;

    const played = await playViaExpoAudio(
      playSource,
      rate,
      gen,
      safeText.length,
    );
    if (played || gen !== playbackGeneration) {
      return played;
    }

    console.warn('[HaruAudio] Falling back to device Speech TTS');
    return await speakWithDeviceTts(safeText, effectiveLang, rate, gen);
  } catch (err) {
    console.warn('[HaruAudio] speakJapaneseText error:', err);
    if (gen === playbackGeneration) {
      return await speakWithDeviceTts(safeText, effectiveLang, rate, gen);
    }
    stopJapaneseSpeech();
    return false;
  }
}
