import { CacheService } from './cache.service';
import type { RedisService } from '../redis/redis.service';

describe('CacheService', () => {
  it('stores and retrieves cached values within TTL (RAM fallback)', async () => {
    const cache = new CacheService();
    let calls = 0;
    const first = await cache.getOrSet('courses:ALL', () => {
      calls += 1;
      return Promise.resolve(['N5', 'N4']);
    });
    const second = await cache.getOrSet('courses:ALL', () => {
      calls += 1;
      return Promise.resolve(['changed']);
    });
    expect(first).toEqual(['N5', 'N4']);
    expect(second).toEqual(['N5', 'N4']);
    expect(calls).toBe(1);
    expect(cache.stats().backend).toBe('memory');
  });

  it('invalidates entries matching prefix', () => {
    const cache = new CacheService();
    cache.set('vocab:1', 'a');
    cache.set('vocab:2', 'b');
    cache.set('grammar:1', 'c');
    cache.invalidatePrefix('vocab:');
    expect(cache.get('vocab:1')).toBeUndefined();
    expect(cache.get('vocab:2')).toBeUndefined();
    expect(cache.get('grammar:1')).toBe('c');
  });

  it('reads and writes through Redis when RedisService is connected', async () => {
    const store = new Map<string, string>();
    const mockRedis = {
      isConnected: jest.fn().mockReturnValue(true),
      get: jest.fn((key: string) => Promise.resolve(store.get(key) ?? null)),
      set: jest.fn((key: string, val: string) => {
        store.set(key, val);
        return Promise.resolve(true);
      }),
      del: jest.fn((key: string) => {
        store.delete(key);
        return Promise.resolve();
      }),
      delByPrefix: jest.fn((prefix: string) => {
        for (const key of store.keys()) {
          if (key.startsWith(prefix)) {
            store.delete(key);
          }
        }
        return Promise.resolve();
      }),
    } as unknown as RedisService;

    const cache = new CacheService(mockRedis);
    expect(cache.stats().backend).toBe('redis');

    let factoryCalls = 0;
    const first = await cache.getOrSet(
      'lessons:list',
      () => {
        factoryCalls += 1;
        return Promise.resolve([{ slug: 'bai-01' }]);
      },
      10_000,
    );
    const second = await cache.getOrSet(
      'lessons:list',
      () => {
        factoryCalls += 1;
        return Promise.resolve([{ slug: 'bai-02' }]);
      },
      10_000,
    );

    expect(first).toEqual([{ slug: 'bai-01' }]);
    expect(second).toEqual([{ slug: 'bai-01' }]);
    expect(factoryCalls).toBe(1);
    expect(store.get('cache:lessons:list')).toBe(
      JSON.stringify([{ slug: 'bai-01' }]),
    );

    await cache.invalidatePrefixAsync('lessons:');
    expect(store.has('cache:lessons:list')).toBe(false);
    expect(await cache.getAsync('lessons:list')).toBeUndefined();
  });

  it('falls back seamlessly to RAM if Redis disconnects', async () => {
    let online = true;
    const mockRedis = {
      isConnected: jest.fn(() => online),
      get: jest.fn(() => {
        online = false;
        return Promise.resolve(null);
      }),
      set: jest.fn().mockResolvedValue(true),
      del: jest.fn().mockResolvedValue(undefined),
      delByPrefix: jest.fn().mockResolvedValue(undefined),
    } as unknown as RedisService;

    const cache = new CacheService(mockRedis);
    await cache.setAsync('adaptive:s1', { theta: 55 }, 10_000);
    // Simulate Redis error returning null and marking disconnected
    expect(await cache.getAsync('adaptive:s1')).toEqual({ theta: 55 });
    expect(cache.stats().backend).toBe('memory');
  });

  it('coalesces concurrent cold cache misses (single-flight stampede guard) and cleans up failures', async () => {
    const cache = new CacheService();
    let factoryCalls = 0;

    const results = await Promise.all(
      Array.from({ length: 25 }, () =>
        cache.getOrSet('search:taberu', async () => {
          factoryCalls += 1;
          await new Promise<void>((resolve) => setTimeout(resolve, 15));
          return { count: 1, callNo: factoryCalls };
        }),
      ),
    );

    expect(factoryCalls).toBe(1);
    for (const item of results) {
      expect(item).toEqual({ count: 1, callNo: 1 });
    }

    // Rejections clear inflight map cleanly so subsequent requests can recover
    await expect(
      cache.getOrSet('search:err', () =>
        Promise.reject(new Error('DB transient')),
      ),
    ).rejects.toThrow('DB transient');

    const recovered = await cache.getOrSet('search:err', () =>
      Promise.resolve('recovered'),
    );
    expect(recovered).toBe('recovered');
  });
});
