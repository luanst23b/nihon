import { isRomaji, toHiragana, toKatakana, toRomaji } from "wanakana";
import { getApiBaseUrlForPath } from "@/lib/api-client";

export function convertToHiragana(input: string): string {
  return toHiragana(input, { IMEMode: true });
}

export function convertToKatakana(input: string): string {
  return toKatakana(input, { IMEMode: true });
}

export function convertToRomaji(input: string): string {
  return toRomaji(input);
}

export function looksLikeRomaji(input: string): boolean {
  return isRomaji(input);
}

export interface SpeakOptions {
  gender?: "female" | "male";
  lang?: "ja" | "vi";
  style?: "neutral" | "sensei";
}

let activeAudio: HTMLAudioElement | null = null;
let activePlaybackResolver: (() => void) | null = null;
let persistentAudio: HTMLAudioElement | null = null;
let audioUnlocked = false;
let playbackGeneration = 0;
let speechAuthToken: string | null = null;
const audioBlobUrlCache = new Map<string, string>();

export function setClientSpeechToken(token?: string | null): void {
  speechAuthToken = token?.trim() || null;
}

const SILENT_WAV_DATA_URI =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

function getPersistentAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!persistentAudio) {
    persistentAudio = new Audio();
    persistentAudio.preload = "auto";
  }
  return persistentAudio;
}

/**
 * Call synchronously inside a user gesture (click / Enter key) so subsequent async
 * AI responses can auto-play audio immediately without browser autoplay blocking.
 */
export function unlockAudioPlayback(): void {
  if (typeof window === "undefined") return;
  const audio = getPersistentAudio();
  if (audio && !audioUnlocked) {
    try {
      audio.muted = true;
      audio.src = SILENT_WAV_DATA_URI;
      const p = audio.play();
      if (p) {
        void p
          .then(() => {
            audio.pause();
            audio.currentTime = 0;
            audio.muted = false;
            audioUnlocked = true;
          })
          .catch(() => {
            audio.muted = false;
          });
      }
    } catch {
      audio.muted = false;
    }
  }
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.getVoices();
    } catch {
      // ignore
    }
  }
}

export function stopJapaneseAudio(): void {
  playbackGeneration += 1;
  if (activeAudio) {
    try {
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  if (activePlaybackResolver) {
    const fn = activePlaybackResolver;
    activePlaybackResolver = null;
    fn();
  }
}

function cleanSpeechInput(raw: string): string {
  return raw
    .replace(/\p{Extended_Pictographic}/gu, " ")
    .replace(/[「」『』]/g, " ")
    .replace(/[*_`~#|]/g, " ")
    .replace(/[→↔⇒]/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

function splitSpeechChunks(
  raw: string,
  options?: SpeakOptions,
): string[] {
  const normalized = cleanSpeechInput(raw);
  if (!normalized) return [];

  const isSenseiVi = options?.lang === "vi" && options?.style === "sensei";
  const firstLimit = isSenseiVi ? 220 : 85;
  const maxLen = isSenseiVi ? 280 : 165;
  if (normalized.length <= firstLimit) return [normalized];

  const sentences = normalized
    .split(/(?<=[。？！.!?\n])/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let buf = "";
  for (const s of sentences) {
    // Keep the very first chunk snappy for low TTFA while letting Sensei jokes stay cohesive
    const limit = chunks.length === 0 ? firstLimit : maxLen;
    if (s.length > limit) {
      if (buf) {
        chunks.push(buf);
        buf = "";
      }
      const subParts =
        chunks.length === 0
          ? s.split(/(?<=[,、;:])\s*/).filter(Boolean)
          : [s];
      let subBuf = "";
      for (const part of subParts) {
        const curLimit = chunks.length === 0 ? firstLimit : maxLen;
        if (part.length > curLimit) {
          if (subBuf) {
            chunks.push(subBuf);
            subBuf = "";
          }
          for (let i = 0; i < part.length; i += curLimit) {
            chunks.push(part.slice(i, i + curLimit));
          }
        } else if ((subBuf + " " + part).trim().length > curLimit) {
          if (subBuf) chunks.push(subBuf);
          subBuf = part;
        } else {
          subBuf = subBuf ? `${subBuf} ${part}` : part;
        }
      }
      if (subBuf) chunks.push(subBuf);
      continue;
    }
    if ((buf + " " + s).trim().length > limit) {
      if (buf) chunks.push(buf);
      buf = s;
    } else {
      buf = buf ? `${buf} ${s}` : s;
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

function pickBestVietnameseVoice(
  voices: SpeechSynthesisVoice[],
  gender?: "female" | "male",
): SpeechSynthesisVoice | undefined {
  const viVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith("vi"),
  );
  if (viVoices.length === 0) return undefined;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    let s = 0;
    if (name.includes("natural") || name.includes("online")) s += 35;
    if (name.includes("google")) s += 25;
    if (name.includes("hoaimy") || name.includes("namminh")) s += 20;
    if (gender === "male" && (name.includes("namminh") || name.includes("male"))) {
      s += 22;
    }
    if (gender === "female" && (name.includes("hoaimy") || name.includes("female"))) {
      s += 22;
    }
    return s;
  };

  return [...viVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

function pickBestJapaneseVoice(
  voices: SpeechSynthesisVoice[],
  gender?: "female" | "male",
): SpeechSynthesisVoice | undefined {
  const jaVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith("ja"),
  );
  if (jaVoices.length === 0) return undefined;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    let s = 0;
    if (name.includes("natural") || name.includes("online")) s += 30;
    if (name.includes("google")) s += 25;
    if (name.includes("nanami") || name.includes("kyoko")) s += 15;
    if (name.includes("keita") || name.includes("otoya")) s += 15;
    if (gender === "female" && (name.includes("nanami") || name.includes("haruka") || name.includes("kyoko"))) {
      s += 20;
    }
    if (gender === "male" && (name.includes("keita") || name.includes("ichiro") || name.includes("otoya"))) {
      s += 20;
    }
    return s;
  };

  return [...jaVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

function speakWithBrowserSpeech(
  text: string,
  rate: number,
  generation: number,
  options?: SpeakOptions,
): Promise<void> {
  return new Promise((resolve) => {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      generation !== playbackGeneration
    ) {
      resolve();
      return;
    }

    const targetLang = options?.lang === "vi" ? "vi-VN" : "ja-JP";
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = targetLang;
    utterance.rate = Math.max(0.75, Math.min(1.3, rate));
    if (options?.style === "sensei") {
      utterance.pitch = options?.gender === "male" ? 1.06 : 1.12;
    } else if (options?.gender === "male") {
      utterance.pitch = 0.92;
    } else if (options?.gender === "female") {
      utterance.pitch = 1.08;
    }

    const voices = window.speechSynthesis.getVoices();
    const best =
      options?.lang === "vi"
        ? pickBestVietnameseVoice(voices, options?.gender)
        : pickBestJapaneseVoice(voices, options?.gender);
    if (best) {
      utterance.voice = best;
    }

    const finish = () => {
      if (activePlaybackResolver === finish) activePlaybackResolver = null;
      resolve();
    };
    activePlaybackResolver = finish;
    utterance.onend = finish;
    utterance.onerror = finish;
    window.speechSynthesis.speak(utterance);
  });
}

async function fetchTtsBlobUrl(
  chunk: string,
  options?: SpeakOptions,
): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const lang = options?.lang === "vi" ? "vi" : "ja";
  const gender = options?.gender === "male" ? "male" : "female";
  const style = options?.style === "sensei" ? "sensei" : "neutral";
  const cacheKey = `${lang}:${gender}:${style}:${chunk}`;

  const existing = audioBlobUrlCache.get(cacheKey);
  if (existing) return existing;

  try {
    const res = await fetch(
      `${getApiBaseUrlForPath("/audio/tts")}/audio/tts?text=${encodeURIComponent(chunk)}&lang=${lang}&gender=${gender}&style=${style}&v=5`,
      speechAuthToken
        ? { headers: { Authorization: `Bearer ${speechAuthToken}` } }
        : undefined,
    );
    if (!res.ok) return null;
    const blob = await res.blob();
    if (blob.size < 256) return null;
    const blobUrl = URL.createObjectURL(blob);
    if (audioBlobUrlCache.size > 200) {
      const firstKey = audioBlobUrlCache.keys().next().value;
      if (firstKey) {
        const oldUrl = audioBlobUrlCache.get(firstKey);
        if (oldUrl) URL.revokeObjectURL(oldUrl);
        audioBlobUrlCache.delete(firstKey);
      }
    }
    audioBlobUrlCache.set(cacheKey, blobUrl);
    return blobUrl;
  } catch {
    return null;
  }
}

async function playSingleNeuralChunk(
  chunk: string,
  rate: number,
  generation: number,
  options?: SpeakOptions,
): Promise<void> {
  if (typeof window === "undefined" || generation !== playbackGeneration) return;

  try {
    const blobUrl = await fetchTtsBlobUrl(chunk, options);
    if (!blobUrl) throw new Error("TTS fallback");

    if (generation !== playbackGeneration) return;

    await new Promise<void>((resolve, reject) => {
      const audio = getPersistentAudio() ?? new Audio(blobUrl);
      activeAudio = audio;
      const done = () => {
        if (activeAudio === audio) activeAudio = null;
        if (activePlaybackResolver === done) activePlaybackResolver = null;
        resolve();
      };
      activePlaybackResolver = done;
      audio.onended = null;
      audio.onerror = null;
      audio.muted = false;
      audio.src = blobUrl;
      audio.playbackRate = Math.max(0.65, Math.min(1.5, rate));
      audio.preservesPitch = true;

      audio.onended = done;
      audio.onerror = () => {
        if (activeAudio === audio) activeAudio = null;
        if (activePlaybackResolver === done) activePlaybackResolver = null;
        reject(new Error("Audio play error"));
      };
      const playPromise = audio.play();
      if (playPromise) {
        playPromise.catch((err) => {
          if (activePlaybackResolver === done) activePlaybackResolver = null;
          reject(err);
        });
      }
    });
  } catch {
    if (generation === playbackGeneration) {
      await speakWithBrowserSpeech(chunk, rate, generation, options);
    }
  }
}

/**
 * Plays natural human-like Japanese speech (via backend Neural MP3 TTS with caching
 * and smart multi-voice Web Speech API fallback), supporting long passages via auto-chunking.
 */
export async function speakJapanese(
  text: string,
  rate = 0.98,
  options?: SpeakOptions,
): Promise<void> {
  if (typeof window === "undefined") return;
  stopJapaneseAudio();
  const myGen = playbackGeneration;
  const chunks = splitSpeechChunks(text, options);

  for (let i = 0; i < chunks.length; i++) {
    if (myGen !== playbackGeneration) break;
    if (i + 1 < chunks.length) {
      void fetchTtsBlobUrl(chunks[i + 1], options);
    }
    if (i + 2 < chunks.length) {
      void fetchTtsBlobUrl(chunks[i + 2], options);
    }
    await playSingleNeuralChunk(chunks[i], rate, myGen, options);
  }
}

export async function speakVietnamese(
  text: string,
  rate = 1.0,
  options?: Omit<SpeakOptions, "lang">,
): Promise<void> {
  return speakJapanese(text, rate, {
    gender: "male",
    style: "sensei",
    ...options,
    lang: "vi",
  });
}

export async function prefetchJapaneseSpeech(
  text: string,
  options?: SpeakOptions,
): Promise<void> {
  if (typeof window === "undefined") return;
  const chunks = splitSpeechChunks(text, options);
  for (const chunk of chunks.slice(0, 2)) {
    await fetchTtsBlobUrl(chunk, options);
  }
}

export const BASIC_HIRAGANA = [
  ["あ a", "い i", "う u", "え e", "お o"],
  ["か ka", "き ki", "く ku", "け ke", "こ ko"],
  ["さ sa", "し shi", "す su", "せ se", "そ so"],
  ["た ta", "ち chi", "つ tsu", "て te", "と to"],
  ["な na", "に ni", "ぬ nu", "ね ne", "の no"],
];
