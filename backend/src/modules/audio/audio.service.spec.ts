jest.mock('../../common/guards/jwt-auth.guard', () => ({
  JwtAuthGuard: class {},
  OptionalJwtAuthGuard: class {},
}));

import { HttpException, UnauthorizedException } from '@nestjs/common';
import type { Response } from 'express';
import { AudioController } from './audio.controller';
import { AudioService, TTS_REDIS_TTL_MS } from './audio.service';

describe('AudioService & AudioController cache policy', () => {
  const savedEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...savedEnv };
  });

  it('defaults MAX_CACHE_ENTRIES to 40 in production and 800 in non-production', () => {
    delete process.env.AUDIO_CACHE_MAX_ENTRIES;
    process.env.NODE_ENV = 'production';
    expect(new AudioService().getMaxCacheEntries()).toBe(40);

    process.env.NODE_ENV = 'development';
    expect(new AudioService().getMaxCacheEntries()).toBe(800);
  });

  it('respects AUDIO_CACHE_MAX_ENTRIES and evicts oldest buffered audio', () => {
    process.env.AUDIO_CACHE_MAX_ENTRIES = '2';
    const svc = new AudioService();
    expect(svc.getMaxCacheEntries()).toBe(2);

    const internal = svc as unknown as {
      cache: Map<string, { buffer: Buffer; contentType: string }>;
      storeCache: (
        key: string,
        audio: { buffer: Buffer; contentType: string },
      ) => void;
    };

    const sample = { buffer: Buffer.from('audio'), contentType: 'audio/mpeg' };
    internal.storeCache('k1', sample);
    internal.storeCache('k2', sample);
    internal.storeCache('k3', sample);

    expect(internal.cache.size).toBe(2);
    expect(internal.cache.has('k1')).toBe(false);
    expect(internal.cache.has('k2')).toBe(true);
    expect(internal.cache.has('k3')).toBe(true);
  });

  it('sets immutable 30-day Cache-Control on TTS audio response', async () => {
    const synthesizeSpeech = jest.fn().mockResolvedValue({
      buffer: Buffer.alloc(300, 1),
      contentType: 'audio/mpeg',
    });
    const controller = new AudioController({
      synthesizeSpeech,
    } as unknown as AudioService);

    const headers: Record<string, string> = {};
    const send = jest.fn();
    const res = {
      setHeader: jest.fn((k: string, v: string) => {
        headers[k] = v;
      }),
      send,
    } as unknown as Response;

    await controller.tts('こんにちは', 'ja', 'female', 'neutral', res);

    expect(headers['Cache-Control']).toBe('public, max-age=2592000, immutable');
    expect(headers['Cross-Origin-Resource-Policy']).toBe('cross-origin');
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('caches and reads TTS audio from Redis using hashed key and 7-day TTL', async () => {
    const store = new Map<string, string>();
    const set = jest.fn((k: string, v: string) => {
      store.set(k, v);
      return Promise.resolve(true);
    });
    const get = jest.fn((k: string) => Promise.resolve(store.get(k) ?? null));
    const redis = { isConnected: () => true, get, set };

    const svc = new AudioService(redis as never);
    const internal = svc as unknown as {
      storeCache: (
        key: string,
        audio: { buffer: Buffer; contentType: 'audio/mpeg' | 'audio/wav' },
      ) => void;
    };

    const rawKey = 'ja:female:neutral:こんにちは';
    const sample = {
      buffer: Buffer.from('mp3bytes'),
      contentType: 'audio/mpeg' as const,
    };
    internal.storeCache(rawKey, sample);
    await new Promise((r) => setTimeout(r, 10));

    const expectedRedisKey = svc.buildRedisCacheKey(rawKey);
    expect(expectedRedisKey).toMatch(/^tts:v1:[a-f0-9]{64}$/);
    expect(set).toHaveBeenCalledWith(
      expectedRedisKey,
      expect.any(String),
      TTS_REDIS_TTL_MS,
    );
    expect(TTS_REDIS_TTL_MS).toBe(7 * 24 * 60 * 60 * 1000);

    // Cold instance reads back from Redis without touching Edge/Gemini TTS
    const coldSvc = new AudioService(redis as never);
    const hit = await coldSvc.synthesizeSpeech(
      'こんにちは',
      'ja',
      'female',
      'neutral',
    );
    expect(hit?.contentType).toBe('audio/mpeg');
    expect(hit?.buffer.toString()).toBe('mp3bytes');
    expect(get).toHaveBeenCalledWith(expectedRedisKey);
  });

  it('requires login for sensei/vi TTS and enforces guest uncached daily quota', async () => {
    process.env.TTS_GUEST_DAILY_LIMIT = '1';
    const controller = new AudioController(new AudioService());
    const res = {
      setHeader: jest.fn(),
      send: jest.fn(),
    } as unknown as Response;

    await expect(
      controller.tts('Xin chào', 'vi', 'male', 'sensei', res, null),
    ).rejects.toThrow(UnauthorizedException);

    process.env.AUDIO_CACHE_MAX_ENTRIES = '10';
    const svc = new AudioService();
    const internal = svc as unknown as {
      tryEdgeNeuralTts: () => Promise<{
        buffer: Buffer;
        contentType: 'audio/mpeg';
      }>;
    };
    const synthMock = jest.fn(() =>
      Promise.resolve({
        buffer: Buffer.alloc(300, 1),
        contentType: 'audio/mpeg' as const,
      }),
    );
    internal.tryEdgeNeuralTts = synthMock;

    await svc.synthesizeSpeech('みず', 'ja', 'female', 'neutral', {
      guestIp: '1.2.3.4',
    });
    // Cached text does not hit daily quota limit or synthesize again
    await svc.synthesizeSpeech('みず', 'ja', 'female', 'neutral', {
      guestIp: '1.2.3.4',
    });
    expect(synthMock).toHaveBeenCalledTimes(1);
    // Second uncached distinct text exceeds limit=1
    await expect(
      svc.synthesizeSpeech('おちゃ', 'ja', 'female', 'neutral', {
        guestIp: '1.2.3.4',
      }),
    ).rejects.toThrow(HttpException);
  });

  it('cools down 404/400 Gemini TTS models so Vietnamese sensei falls back to Edge Neural fast', async () => {
    process.env.GEMINI_API_KEY = 'test-gemini-key';
    const originalFetch = global.fetch;
    const fetchMock = jest.fn().mockResolvedValue({
      ok: false,
      status: 404,
      text: jest.fn().mockResolvedValue('not found'),
    });
    global.fetch = fetchMock;

    try {
      const svc = new AudioService();
      const internal = svc as unknown as {
        tryEdgeNeuralTts: () => Promise<{
          buffer: Buffer;
          contentType: 'audio/mpeg';
        }>;
      };
      const edgeMock = jest.fn().mockResolvedValue({
        buffer: Buffer.alloc(300, 2),
        contentType: 'audio/mpeg' as const,
      });
      internal.tryEdgeNeuralTts = edgeMock;

      const first = await svc.synthesizeSpeech(
        'Sửa lỗi lần một',
        'vi',
        'female',
        'sensei',
      );
      expect(first?.contentType).toBe('audio/mpeg');
      const callsAfterFirst = fetchMock.mock.calls.length;
      expect(callsAfterFirst).toBeGreaterThan(0);

      // Next uncached sensei Vietnamese phrase skips cooled-down 404 models completely
      const second = await svc.synthesizeSpeech(
        'Sửa lỗi lần hai',
        'vi',
        'female',
        'sensei',
      );
      expect(second?.contentType).toBe('audio/mpeg');
      expect(fetchMock.mock.calls.length).toBe(callsAfterFirst);
      expect(edgeMock).toHaveBeenCalledTimes(2);
    } finally {
      global.fetch = originalFetch;
    }
  });

  it('cools down timed-out Gemini models and skips slow retries before falling back', async () => {
    process.env.GEMINI_API_KEY = 'test-gemini-key';
    const originalFetch = global.fetch;
    const timeoutErr = Object.assign(new Error('Aborted'), {
      name: 'TimeoutError',
    });
    const fetchMock = jest.fn().mockRejectedValue(timeoutErr);
    global.fetch = fetchMock;

    try {
      const svc = new AudioService();
      const internal = svc as unknown as {
        tryEdgeNeuralTts: () => Promise<null>;
        tryGoogleTranslateTts: () => Promise<{
          buffer: Buffer;
          contentType: 'audio/mpeg';
        }>;
      };
      internal.tryEdgeNeuralTts = jest.fn().mockResolvedValue(null);
      internal.tryGoogleTranslateTts = jest.fn().mockResolvedValue({
        buffer: Buffer.alloc(300, 3),
        contentType: 'audio/mpeg',
      });

      const first = await svc.synthesizeSpeech(
        'Chấm câu timeout một',
        'vi',
        'female',
        'sensei',
      );
      expect(first?.contentType).toBe('audio/mpeg');
      const callsAfterFirst = fetchMock.mock.calls.length;

      const second = await svc.synthesizeSpeech(
        'Chấm câu timeout hai',
        'vi',
        'female',
        'sensei',
      );
      expect(second?.contentType).toBe('audio/mpeg');
      expect(fetchMock.mock.calls.length).toBe(callsAfterFirst);
    } finally {
      global.fetch = originalFetch;
    }
  });
});
