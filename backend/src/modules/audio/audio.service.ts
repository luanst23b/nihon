import {
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  OnModuleDestroy,
  Optional,
} from '@nestjs/common';
import { createHash } from 'node:crypto';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { RedisService } from '../../common/redis/redis.service';

export const TTS_REDIS_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const TTS_REDIS_MAX_BYTES = 180 * 1024;
const TTS_UTC_PLUS_7_MS = 7 * 60 * 60 * 1000;
const TTS_DAY_MS = 24 * 60 * 60 * 1000;
const MAX_TTS_QUOTA_MEMORY_KEYS = 8000;

export interface TtsQuotaActor {
  userId?: string;
  guestIp?: string;
  isPro?: boolean;
}

function parseTtsLimit(raw: string | undefined, fallback: number): number {
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

function getTtsDateWindow(nowMs = Date.now()): {
  dateKey: string;
  secondsUntilMidnight: number;
} {
  const vnMs = nowMs + TTS_UTC_PLUS_7_MS;
  const dateKey = new Date(vnMs).toISOString().slice(0, 10);
  const remainingMs = TTS_DAY_MS - (vnMs % TTS_DAY_MS);
  return {
    dateKey,
    secondsUntilMidnight: Math.max(1, Math.ceil(remainingMs / 1000)),
  };
}

export interface SynthesizedAudio {
  buffer: Buffer;
  contentType: 'audio/wav' | 'audio/mpeg';
}

export type TtsStyle = 'neutral' | 'sensei';

function wrapPcm16AsWav(pcm: Buffer, sampleRate = 24000): Buffer {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8, 'ascii');
  header.write('fmt ', 12, 'ascii');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36, 'ascii');
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function sanitizeTtsText(rawText: string): string {
  return rawText
    .replace(/\p{Extended_Pictographic}/gu, ' ')
    .replace(/[「」『』]/g, ' ')
    .replace(/[*_`~#|]/g, ' ')
    .replace(/[→↔⇒]/g, ', ')
    .replace(/\b(?:ha){2,}\b/gi, 'Khà khà')
    .replace(/\b(?:hi){2,}\b/gi, 'Hì hì')
    .replace(/\b(?:he){2,}\b/gi, 'Hê hê')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 380);
}

@Injectable()
export class AudioService implements OnModuleDestroy {
  private readonly logger = new Logger(AudioService.name);
  private readonly cache = new Map<string, SynthesizedAudio>();
  private readonly inflight = new Map<
    string,
    Promise<SynthesizedAudio | null>
  >();
  private readonly maxCacheEntries: number;
  private edgeCooldownByLang: Record<'ja' | 'vi', number> = { ja: 0, vi: 0 };
  private readonly geminiCooldownByModel = new Map<string, number>();
  private readonly edgeClients = new Map<string, MsEdgeTTS>();
  private readonly edgeQueues = new Map<string, Promise<unknown>>();
  private readonly ttsQuotaCounters = new Map<
    string,
    { count: number; expiresAt: number }
  >();

  constructor(@Optional() private readonly redis?: RedisService) {
    const rawMax = Number(process.env.AUDIO_CACHE_MAX_ENTRIES);
    const defaultMax = process.env.NODE_ENV === 'production' ? 40 : 800;
    this.maxCacheEntries =
      Number.isFinite(rawMax) && rawMax >= 0 ? Math.floor(rawMax) : defaultMax;
  }

  onModuleDestroy(): void {
    for (const client of this.edgeClients.values()) {
      try {
        client.close();
      } catch {
        // ignore close error on shutdown
      }
    }
    this.edgeClients.clear();
  }

  async synthesizeJapanese(rawText: string): Promise<Buffer | null> {
    const res = await this.synthesizeSpeech(rawText, 'ja');
    return res?.buffer ?? null;
  }

  async synthesizeSpeech(
    rawText: string,
    lang: 'ja' | 'vi' = 'ja',
    gender: 'female' | 'male' = 'female',
    style: TtsStyle = 'neutral',
    actor?: TtsQuotaActor,
    jlptLevel?: 'N5' | 'N4' | 'N3' | 'N2' | 'N1',
  ): Promise<SynthesizedAudio | null> {
    const clean = sanitizeTtsText(rawText);
    if (!clean) return null;

    const isAdvancedListening =
      lang === 'ja' &&
      (jlptLevel === 'N3' || jlptLevel === 'N2' || jlptLevel === 'N1');
    const levelTag = isAdvancedListening ? `:${jlptLevel}` : '';
    const cacheKey = `${lang}:${gender}:${style}${levelTag}:${clean}`;
    const cached = this.cache.get(cacheKey);
    if (cached) {
      this.cache.delete(cacheKey);
      this.cache.set(cacheKey, cached);
      return cached;
    }

    const redisHit = await this.readRedisCache(cacheKey);
    if (redisHit) {
      this.storeCacheLocal(cacheKey, redisHit);
      return redisHit;
    }

    const existing = this.inflight.get(cacheKey);
    if (existing) return existing;

    if (actor) {
      await this.consumeUncachedTtsQuota(actor);
    }

    const promise = this.performSynthesis(
      clean,
      lang,
      gender,
      style,
      cacheKey,
      isAdvancedListening,
    ).finally(() => {
      this.inflight.delete(cacheKey);
    });
    this.inflight.set(cacheKey, promise);
    return promise;
  }

  private async performSynthesis(
    clean: string,
    lang: 'ja' | 'vi',
    gender: 'female' | 'male',
    style: TtsStyle,
    cacheKey: string,
    naturalCadence = false,
  ): Promise<SynthesizedAudio | null> {
    // Sensei Vietnamese & bilingual expressive lines shine with Gemini Native Audio TTS:
    // it laughs naturally at "Khà khà!", teases with human intonation, and handles mixed JP words.
    if (style === 'sensei' && lang === 'vi') {
      const geminiResult = await this.tryGeminiTts(clean, gender, 'sensei');
      if (geminiResult) {
        this.storeCache(cacheKey, geminiResult);
        return geminiResult;
      }
    }

    // For Japanese (and non-sensei Vietnamese), Edge Neural gives crisp sub-second Tokyo audio.
    const edgeResult = await this.tryEdgeNeuralTts(
      clean,
      lang,
      gender,
      style,
      naturalCadence,
    );
    if (edgeResult) {
      this.storeCache(cacheKey, edgeResult);
      return edgeResult;
    }

    // Backup Gemini TTS when Edge Neural fails or when Vietnamese fell through
    if (!(style === 'sensei' && lang === 'vi')) {
      const geminiBackup = await this.tryGeminiTts(clean, gender, style);
      if (geminiBackup) {
        this.storeCache(cacheKey, geminiBackup);
        return geminiBackup;
      }
    }

    const googleResult = await this.tryGoogleTranslateTts(clean, lang);
    if (googleResult) {
      this.storeCache(cacheKey, googleResult);
      return googleResult;
    }

    return null;
  }

  private enqueueEdgeTask<T>(
    voice: string,
    task: () => Promise<T>,
  ): Promise<T> {
    const prev = this.edgeQueues.get(voice) ?? Promise.resolve();
    const run = prev.catch(() => undefined).then(task);
    const tail = run.finally(() => {
      if (this.edgeQueues.get(voice) === tail) {
        this.edgeQueues.delete(voice);
      }
    });
    this.edgeQueues.set(voice, tail);
    return run;
  }

  private resetEdgeClient(voice: string): void {
    const old = this.edgeClients.get(voice);
    if (old) {
      try {
        old.close();
      } catch {
        // ignore close failure
      }
      this.edgeClients.delete(voice);
    }
  }

  private async tryEdgeNeuralTts(
    clean: string,
    lang: 'ja' | 'vi',
    gender: 'female' | 'male',
    style: TtsStyle,
    naturalCadence = false,
  ): Promise<SynthesizedAudio | null> {
    if (Date.now() < this.edgeCooldownByLang[lang]) {
      return null;
    }

    const voice =
      lang === 'vi'
        ? gender === 'male'
          ? 'vi-VN-NamMinhNeural'
          : 'vi-VN-HoaiMyNeural'
        : gender === 'male'
          ? 'ja-JP-KeitaNeural'
          : 'ja-JP-NanamiNeural';

    const prosody =
      lang === 'ja'
        ? style === 'sensei'
          ? { pitch: '+8%', rate: naturalCadence ? '+7%' : '+3%' }
          : { pitch: '+2%', rate: naturalCadence ? '+6%' : '0%' }
        : style === 'sensei'
          ? { pitch: '+8%', rate: '+6%' }
          : { pitch: '+4%', rate: '+4%' };

    return this.enqueueEdgeTask(voice, async () => {
      for (let attempt = 1; attempt <= 2; attempt++) {
        let client = this.edgeClients.get(voice);
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
          if (!client) {
            client = new MsEdgeTTS({
              enableLogger: false,
              connectionTimeoutMs: 3_500,
              synthesisTimeoutMs: 4_000,
            });
            this.edgeClients.set(voice, client);
          }

          const activeClient = client;
          const streamBuf = await Promise.race([
            (async () => {
              await activeClient.setMetadata(
                voice,
                OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3,
              );
              const safeText = clean.replace(/[<>&]/g, ' ');
              const { audioStream } = activeClient.toStream(safeText, prosody);
              const chunks: Buffer[] = [];
              for await (const rawChunk of audioStream as AsyncIterable<Uint8Array>) {
                chunks.push(Buffer.from(rawChunk));
              }
              return Buffer.concat(chunks);
            })(),
            new Promise<null>((resolve) => {
              timer = setTimeout(() => resolve(null), 4_200);
            }),
          ]);

          if (streamBuf && streamBuf.byteLength >= 256) {
            return { buffer: streamBuf, contentType: 'audio/mpeg' };
          }
          this.resetEdgeClient(voice);
          if (lang === 'vi') break;
        } catch (err) {
          this.resetEdgeClient(voice);
          if (attempt === 2 || lang === 'vi') {
            const cooldownMs = lang === 'vi' ? 180_000 : 12_000;
            this.edgeCooldownByLang[lang] = Date.now() + cooldownMs;
            this.logger.warn(
              `Edge Neural TTS (${voice}) fallback: ${String(err)}`,
            );
            if (lang === 'vi') break;
          }
        } finally {
          if (timer) clearTimeout(timer);
        }
      }
      this.edgeCooldownByLang[lang] =
        Date.now() + (lang === 'vi' ? 180_000 : 12_000);
      return null;
    });
  }

  private async tryGoogleTranslateTts(
    clean: string,
    lang: 'ja' | 'vi',
  ): Promise<SynthesizedAudio | null> {
    const segments = splitTtsTextSegments(clean, 180);
    if (segments.length === 0) return null;

    const buffers: Buffer[] = [];
    for (const seg of segments) {
      try {
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${lang}&client=tw-ob&q=${encodeURIComponent(seg)}`;
        const res = await fetch(url, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
            Referer: 'https://translate.google.com/',
          },
          signal: AbortSignal.timeout(4_000),
        });

        if (!res.ok) {
          this.logger.warn(`Upstream ${lang} Google TTS HTTP ${res.status}`);
          return null;
        }
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.byteLength < 256) return null;
        buffers.push(buf);
      } catch (err) {
        this.logger.warn(`Google TTS (${lang}) fetch error: ${String(err)}`);
        return null;
      }
    }

    return buffers.length > 0
      ? { buffer: Buffer.concat(buffers), contentType: 'audio/mpeg' }
      : null;
  }

  private async tryGeminiTts(
    clean: string,
    gender: 'female' | 'male',
    style: TtsStyle,
  ): Promise<SynthesizedAudio | null> {
    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey) return null;

    const configuredModel = process.env.GEMINI_TTS_MODEL?.trim();
    const candidateModels = Array.from(
      new Set([
        ...(configuredModel ? [configuredModel] : []),
        'gemini-3.8-flash-tts',
        'gemini-3.8-flash-lite-tts',
        'gemini-3.1-flash-tts-preview',
      ]),
    );

    // Puck = upbeat, lively cheeky young male (fits Chibi Haru Sensei).
    // Aoede / Kore = bright expressive female sensei.
    const voiceName =
      gender === 'male' ? 'Puck' : style === 'sensei' ? 'Aoede' : 'Kore';

    for (const model of candidateModels) {
      const cooldownUntil = this.geminiCooldownByModel.get(model) ?? 0;
      if (Date.now() < cooldownUntil) continue;

      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(geminiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: clean }] }],
              generationConfig: {
                responseModalities: ['AUDIO'],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName },
                  },
                },
              },
            }),
            signal: AbortSignal.timeout(7_500),
          },
        );

        if (res.status === 429 || res.status === 402 || res.status === 403) {
          this.geminiCooldownByModel.set(model, Date.now() + 45_000);
          continue;
        }
        if (!res.ok) {
          // Cooldown 400/404 model mismatch errors longer so fallback to fast Edge Neural TTS is instant.
          const cooldownMs =
            res.status === 404 || res.status === 400 ? 300_000 : 45_000;
          this.geminiCooldownByModel.set(model, Date.now() + cooldownMs);
          continue;
        }

        const json = (await res.json()) as {
          candidates?: {
            content?: {
              parts?: {
                inlineData?: { mimeType?: string; data?: string };
              }[];
            };
          }[];
        };
        const inline = json.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (!inline?.data) continue;

        const rawBuf = Buffer.from(inline.data, 'base64');
        if (rawBuf.byteLength < 256) continue;

        const isRiff =
          rawBuf.byteLength >= 12 &&
          rawBuf.subarray(0, 4).toString('ascii') === 'RIFF';
        const wavBuf = isRiff ? rawBuf : wrapPcm16AsWav(rawBuf, 24000);
        return { buffer: wavBuf, contentType: 'audio/wav' };
      } catch (err) {
        this.geminiCooldownByModel.set(model, Date.now() + 20_000);
        this.logger.warn(`Gemini TTS (${model}) fallback: ${String(err)}`);
      }
    }

    return null;
  }

  getMaxCacheEntries(): number {
    return this.maxCacheEntries;
  }

  /** Redis key theo hash của (lang, gender, style, text) — không lộ nội dung trong key. */
  buildRedisCacheKey(cacheKey: string): string {
    return `tts:v1:${createHash('sha256').update(cacheKey).digest('hex')}`;
  }

  private async readRedisCache(
    cacheKey: string,
  ): Promise<SynthesizedAudio | null> {
    if (!this.redis?.isConnected()) return null;
    try {
      const raw = await this.redis.get(this.buildRedisCacheKey(cacheKey));
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { ct?: string; b64?: string };
      if (
        (parsed.ct !== 'audio/wav' && parsed.ct !== 'audio/mpeg') ||
        !parsed.b64
      ) {
        return null;
      }
      return {
        buffer: Buffer.from(parsed.b64, 'base64'),
        contentType: parsed.ct,
      };
    } catch {
      return null;
    }
  }

  private writeRedisCache(cacheKey: string, audio: SynthesizedAudio): void {
    if (!this.redis?.isConnected()) return;
    if (audio.buffer.byteLength > TTS_REDIS_MAX_BYTES) return;
    void this.redis
      .set(
        this.buildRedisCacheKey(cacheKey),
        JSON.stringify({
          ct: audio.contentType,
          b64: audio.buffer.toString('base64'),
        }),
        TTS_REDIS_TTL_MS,
      )
      .catch(() => undefined);
  }

  private storeCache(key: string, audio: SynthesizedAudio): void {
    this.writeRedisCache(key, audio);
    this.storeCacheLocal(key, audio);
  }

  private storeCacheLocal(key: string, audio: SynthesizedAudio): void {
    if (this.maxCacheEntries <= 0) return;
    while (this.cache.size >= this.maxCacheEntries) {
      const oldestKey = this.cache.keys().next().value as string | undefined;
      if (!oldestKey) break;
      this.cache.delete(oldestKey);
    }
    this.cache.set(key, audio);
  }

  private async consumeUncachedTtsQuota(actor: TtsQuotaActor): Promise<void> {
    const nowMs = Date.now();
    const { dateKey, secondsUntilMidnight } = getTtsDateWindow(nowMs);
    const limit = actor.userId
      ? actor.isPro
        ? parseTtsLimit(process.env.TTS_PRO_DAILY_LIMIT, 800)
        : parseTtsLimit(process.env.TTS_FREE_DAILY_LIMIT, 120)
      : parseTtsLimit(process.env.TTS_GUEST_DAILY_LIMIT, 40);

    const subject = actor.userId
      ? `user:${actor.userId}`
      : `guest:${actor.guestIp?.trim() || 'unknown'}`;
    const quotaKey = `tts:quota:${dateKey}:${subject}`;

    let used: number | null = null;
    if (
      this.redis?.isConnected() &&
      typeof this.redis.incrWithTtl === 'function'
    ) {
      used = await this.redis.incrWithTtl(quotaKey, secondsUntilMidnight);
    }
    if (used === null) {
      used = this.incrementTtsMemoryQuota(
        quotaKey,
        secondsUntilMidnight,
        nowMs,
      );
    }

    if (used > limit) {
      throw new HttpException(
        {
          code: 'TTS_DAILY_QUOTA_EXCEEDED',
          message: actor.userId
            ? `Bạn đã đạt giới hạn ${limit} lượt phát âm AI mới hôm nay, đang chuyển sang giọng thiết bị.`
            : 'Khách vãng lai đã hết lượt phát âm AI miễn phí hôm nay. Đăng nhập để nghe thêm nhé!',
          retryAfterSeconds: secondsUntilMidnight,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
  }

  private incrementTtsMemoryQuota(
    key: string,
    ttlSeconds: number,
    nowMs: number,
  ): number {
    if (this.ttsQuotaCounters.size >= MAX_TTS_QUOTA_MEMORY_KEYS) {
      for (const [k, v] of this.ttsQuotaCounters) {
        if (v.expiresAt <= nowMs) this.ttsQuotaCounters.delete(k);
      }
      if (this.ttsQuotaCounters.size >= MAX_TTS_QUOTA_MEMORY_KEYS) {
        const firstKey = this.ttsQuotaCounters.keys().next().value as
          string | undefined;
        if (firstKey !== undefined) this.ttsQuotaCounters.delete(firstKey);
      }
    }

    const existing = this.ttsQuotaCounters.get(key);
    const expiresAt = nowMs + ttlSeconds * 1000;
    if (!existing || existing.expiresAt <= nowMs) {
      this.ttsQuotaCounters.set(key, { count: 1, expiresAt });
      return 1;
    }
    existing.count += 1;
    return existing.count;
  }
}

function splitTtsTextSegments(text: string, maxLen: number): string[] {
  const clean = text.trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const out: string[] = [];
  let remaining = clean;
  while (remaining.length > maxLen) {
    let splitAt = -1;
    const minBreak = Math.floor(maxLen * 0.4);
    for (const sep of ['. ', '! ', '? ', '。', ', ', ' ']) {
      const idx = remaining.lastIndexOf(sep, maxLen);
      if (idx >= minBreak) {
        splitAt = idx + (sep === ' ' ? 0 : sep.length);
        break;
      }
    }
    if (splitAt <= 0) {
      splitAt = maxLen;
    }
    const piece = remaining.slice(0, splitAt).trim();
    if (piece) out.push(piece);
    remaining = remaining.slice(splitAt).trim();
  }
  if (remaining) out.push(remaining);
  return out;
}
