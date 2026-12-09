import type { Response } from 'express';
import { AudioController } from './audio.controller';
import { AudioService } from './audio.service';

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
});
