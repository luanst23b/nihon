import { Injectable, OnModuleInit, Optional } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { RedisService } from '../redis/redis.service';

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const CACHE_INVALIDATE_CHANNEL = 'haru:cache:invalidate';

@Injectable()
export class CacheService implements OnModuleInit {
  private readonly store = new Map<string, CacheEntry<unknown>>();
  private readonly inflight = new Map<string, Promise<unknown>>();
  private readonly maxEntries = 2000;
  private readonly instanceId = randomUUID();

  constructor(@Optional() private readonly redis?: RedisService) {}

  async onModuleInit(): Promise<void> {
    if (typeof this.redis?.subscribe !== 'function') return;
    await this.redis.subscribe(CACHE_INVALIDATE_CHANNEL, (raw) => {
      try {
        const evt = JSON.parse(raw) as {
          kind: 'key' | 'prefix';
          target: string;
          sender: string;
        };
        if (!evt || evt.sender === this.instanceId || !evt.target) return;
        if (evt.kind === 'key') {
          this.store.delete(evt.target);
          this.inflight.delete(evt.target);
        } else if (evt.kind === 'prefix') {
          this.deleteLocalPrefix(evt.target);
        }
      } catch {
        // Ignore malformed cache invalidation payloads
      }
    });
  }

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
          if (!this.shouldSkipLocalCache(key)) {
            this.setLocal(key, parsed, 60_000);
          }
          return parsed;
        } catch {
          return undefined;
        }
      }
      if (this.redis.isConnected()) {
        return undefined;
      }
    }

    return this.get<T>(key);
  }

  async setAsync<T>(key: string, value: T, ttlMs = 300_000): Promise<void> {
    if (!this.shouldSkipLocalCache(key)) {
      this.setLocal(key, value, ttlMs);
    }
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
      await this.publishInvalidation('key', key);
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
      void this.publishInvalidation('prefix', prefix);
    }
  }

  async invalidatePrefixAsync(prefix: string): Promise<void> {
    this.deleteLocalPrefix(prefix);
    if (this.redis?.isConnected()) {
      await this.redis.delByPrefix(this.toRedisKey(prefix));
      await this.publishInvalidation('prefix', prefix);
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

  private shouldSkipLocalCache(key: string): boolean {
    // Keep auth/mutable user state solely in shared Redis L2 when multi-node Redis is live
    return Boolean(this.redis?.isConnected() && key.startsWith('auth:'));
  }

  private async publishInvalidation(
    kind: 'key' | 'prefix',
    target: string,
  ): Promise<void> {
    if (typeof this.redis?.publish !== 'function') return;
    await this.redis.publish(
      CACHE_INVALIDATE_CHANNEL,
      JSON.stringify({ kind, target, sender: this.instanceId }),
    );
  }

  private toRedisKey(key: string): string {
    return `cache:${key}`;
  }

  private setLocal<T>(key: string, value: T, ttlMs: number): void {
    if (this.store.size >= this.maxEntries) {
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
