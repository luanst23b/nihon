import { Injectable, Optional } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

@Injectable()
export class CacheService {
  private readonly store = new Map<string, CacheEntry<unknown>>();
  private readonly inflight = new Map<string, Promise<unknown>>();
  private readonly maxEntries = 2000;

  constructor(@Optional() private readonly redis?: RedisService) {}

  get<T>(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value as T;
  }

  set<T>(key: string, value: T, ttlMs = 300_000): void {
    this.setLocal(key, value, ttlMs);
    if (this.redis?.isConnected()) {
      const serialized = this.serialize(value);
      if (serialized !== null) {
        void this.redis.set(this.toRedisKey(key), serialized, ttlMs);
      }
    }
  }

  async getAsync<T>(key: string): Promise<T | undefined> {
    if (this.redis?.isConnected()) {
      const raw = await this.redis.get(this.toRedisKey(key));
      if (raw !== null) {
        try {
          const parsed = JSON.parse(raw) as T;
          this.setLocal(key, parsed, 60_000);
          return parsed;
        } catch {
          return undefined;
        }
      }
      // If Redis stayed connected and missed, avoid returning stale local L1 across nodes.
      if (this.redis.isConnected()) {
        return undefined;
      }
    }

    return this.get<T>(key);
  }

  async setAsync<T>(key: string, value: T, ttlMs = 300_000): Promise<void> {
    this.setLocal(key, value, ttlMs);
    if (this.redis?.isConnected()) {
      const serialized = this.serialize(value);
      if (serialized !== null) {
        await this.redis.set(this.toRedisKey(key), serialized, ttlMs);
      }
    }
  }

  async delAsync(key: string): Promise<void> {
    this.store.delete(key);
    this.inflight.delete(key);
    if (this.redis?.isConnected()) {
      await this.redis.del(this.toRedisKey(key));
    }
  }

  async getOrSet<T>(
    key: string,
    factory: () => Promise<T>,
    ttlMs = 300_000,
  ): Promise<T> {
    const cached = await this.getAsync<T>(key);
    if (cached !== undefined) {
      return cached;
    }

    const existing = this.inflight.get(key) as Promise<T> | undefined;
    if (existing) {
      return existing;
    }

    const pending = (async () => {
      try {
        const fresh = await factory();
        await this.setAsync(key, fresh, ttlMs);
        return fresh;
      } finally {
        this.inflight.delete(key);
      }
    })();

    this.inflight.set(key, pending);
    return pending;
  }

  invalidatePrefix(prefix: string): void {
    this.deleteLocalPrefix(prefix);
    if (this.redis?.isConnected()) {
      void this.redis.delByPrefix(this.toRedisKey(prefix));
    }
  }

  async invalidatePrefixAsync(prefix: string): Promise<void> {
    this.deleteLocalPrefix(prefix);
    if (this.redis?.isConnected()) {
      await this.redis.delByPrefix(this.toRedisKey(prefix));
    }
  }

  async invalidatePrefixesAsync(...prefixes: string[]): Promise<void> {
    await Promise.all(
      prefixes.map((prefix) => this.invalidatePrefixAsync(prefix)),
    );
  }

  stats() {
    return {
      entries: this.store.size,
      maxEntries: this.maxEntries,
      backend: this.redis?.isConnected() ? 'redis' : 'memory',
    };
  }

  private toRedisKey(key: string): string {
    return `cache:${key}`;
  }

  private setLocal<T>(key: string, value: T, ttlMs: number): void {
    if (this.store.size >= this.maxEntries) {
      // Evict oldest key to keep memory bounded under heavy load
      const firstKey = this.store.keys().next().value as string | undefined;
      if (firstKey !== undefined) {
        this.store.delete(firstKey);
      }
    }
    this.store.set(key, {
      value,
      expiresAt: Date.now() + ttlMs,
    });
  }

  private deleteLocalPrefix(prefix: string): void {
    for (const key of this.store.keys()) {
      if (key.startsWith(prefix)) {
        this.store.delete(key);
      }
    }
    for (const key of this.inflight.keys()) {
      if (key.startsWith(prefix)) {
        this.inflight.delete(key);
      }
    }
  }

  private serialize(value: unknown): string | null {
    if (value === undefined) return null;
    try {
      return JSON.stringify(value);
    } catch {
      return null;
    }
  }
}
