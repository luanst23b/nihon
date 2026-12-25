import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import Redis, { type RedisOptions } from 'ioredis';

export type RedisConnectionStatus = 'connected' | 'fallback_memory';

/**
 * Shared Redis client provider with bounded startup retry and automatic
 * fallback to in-memory storage when Redis is unavailable.
 */
@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private client: Redis | null = null;
  private subClient: Redis | null = null;
  private connected = false;
  private startupWarned = false;
  private destroyed = false;

  async onModuleInit(): Promise<void> {
    if (this.destroyed) return;
    const redisUrl = process.env.REDIS_URL?.trim();
    if (!redisUrl || redisUrl.toLowerCase() === 'off') {
      this.warnStartupOnce(
        'REDIS_URL is not configured; using local RAM fallback (fallback_memory).',
      );
      return;
    }

    const options: RedisOptions = {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      connectTimeout: 1200,
      enableOfflineQueue: false,
      retryStrategy: (times: number) => {
        if (this.destroyed || times > 2) {
          return null;
        }
        return Math.min(times * 250, 1000);
      },
    };

    const client = new Redis(redisUrl, options);
    this.client = client;

    client.on('ready', () => {
      this.connected = true;
      this.startupWarned = false;
      this.logger.log('Redis connected successfully.');
    });

    client.on('error', (err: Error) => {
      this.connected = false;
      this.warnStartupOnce(
        `Redis unavailable (${err?.message || 'connection error'}); switching to local RAM fallback (fallback_memory).`,
      );
    });

    client.on('close', () => {
      this.connected = false;
    });

    client.on('end', () => {
      this.connected = false;
    });

    const connectPromise = client.connect().catch((err: unknown) => {
      this.connected = false;
      const reason = err instanceof Error ? err.message : String(err);
      this.warnStartupOnce(
        `Redis startup connect failed (${reason}); switching to local RAM fallback (fallback_memory).`,
      );
    });

    let timeoutHandle: NodeJS.Timeout | undefined;
    const timeoutPromise = new Promise<void>((resolve) => {
      timeoutHandle = setTimeout(() => {
        if (!this.isConnected()) {
          this.warnStartupOnce(
            'Redis startup connect timed out; switching to local RAM fallback (fallback_memory).',
          );
        }
        resolve();
      }, 1300);
      timeoutHandle.unref?.();
    });

    await Promise.race([connectPromise, timeoutPromise]);
    if (timeoutHandle) clearTimeout(timeoutHandle);
  }

  async onModuleDestroy(): Promise<void> {
    this.destroyed = true;
    this.connected = false;
    const subClient = this.subClient;
    this.subClient = null;
    if (subClient) {
      try {
        subClient.disconnect(false);
      } catch {
        // ignore subscriber cleanup failure
      }
    }
    const client = this.client;
    this.client = null;
    if (!client) return;

    try {
      if (client.status === 'ready') {
        await client.quit();
      } else {
        client.disconnect(false);
      }
    } catch {
      client.disconnect(false);
    }
  }

  isConnected(): boolean {
    return Boolean(
      this.client && this.connected && this.client.status === 'ready',
    );
  }

  getStatus(): RedisConnectionStatus {
    return this.isConnected() ? 'connected' : 'fallback_memory';
  }

  async get(key: string): Promise<string | null> {
    if (!this.isConnected() || !this.client) return null;
    try {
      return await this.client.get(key);
    } catch (err) {
      this.handleRuntimeFailure(err);
      return null;
    }
  }

  async set(key: string, value: string, ttlMs?: number): Promise<boolean> {
    if (!this.isConnected() || !this.client) return false;
    try {
      if (ttlMs && ttlMs > 0) {
        await this.client.set(key, value, 'PX', Math.max(1, Math.ceil(ttlMs)));
      } else {
        await this.client.set(key, value);
      }
      return true;
    } catch (err) {
      this.handleRuntimeFailure(err);
      return false;
    }
  }

  async del(key: string): Promise<void> {
    if (!this.isConnected() || !this.client) return;
    try {
      await this.client.del(key);
    } catch (err) {
      this.handleRuntimeFailure(err);
    }
  }

  async delByPrefix(prefix: string): Promise<void> {
    if (!this.isConnected() || !this.client || !prefix) return;
    try {
      let cursor = '0';
      do {
        const [nextCursor, keys] = await this.client.scan(
          cursor,
          'MATCH',
          `${prefix}*`,
          'COUNT',
          100,
        );
        cursor = nextCursor;
        if (keys.length > 0) {
          await this.client.del(...keys);
        }
      } while (cursor !== '0');
    } catch (err) {
      this.handleRuntimeFailure(err);
    }
  }

  async incrWithTtl(key: string, ttlSeconds: number): Promise<number | null> {
    if (!this.isConnected() || !this.client) return null;
    try {
      const safeTtl = Math.max(1, Math.ceil(ttlSeconds));
      if (typeof this.client.eval === 'function') {
        const lua = `
          local c = redis.call('INCR', KEYS[1])
          if c == 1 or redis.call('TTL', KEYS[1]) < 0 then
            redis.call('EXPIRE', KEYS[1], tonumber(ARGV[1]))
          end
          return c
        `;
        const res = await this.client.eval(lua, 1, key, String(safeTtl));
        return Number(res);
      }
      const count = await this.client.incr(key);
      if (count === 1) {
        await this.client.expire(key, safeTtl);
      }
      return count;
    } catch (err) {
      this.handleRuntimeFailure(err);
      return null;
    }
  }

  async decrFloorZero(key: string): Promise<number | null> {
    if (!this.isConnected() || !this.client) return null;
    try {
      if (typeof this.client.eval === 'function') {
        const lua = `
          local c = tonumber(redis.call('GET', KEYS[1]) or '0')
          if not c or c <= 1 then
            redis.call('DEL', KEYS[1])
            return 0
          end
          return redis.call('DECR', KEYS[1])
        `;
        const res = await this.client.eval(lua, 1, key);
        return Number(res);
      }
      const next = await this.client.decr(key);
      if (next <= 0) {
        await this.client.del(key);
        return 0;
      }
      return next;
    } catch (err) {
      this.handleRuntimeFailure(err);
      return null;
    }
  }

  async publish(channel: string, message: string): Promise<void> {
    if (!this.isConnected() || !this.client) return;
    try {
      await this.client.publish(channel, message);
    } catch (err) {
      this.handleRuntimeFailure(err);
    }
  }

  async subscribe(
    channel: string,
    handler: (message: string) => void,
  ): Promise<void> {
    if (!this.isConnected() || !this.client || this.destroyed) return;
    try {
      if (!this.subClient) {
        const sub = this.client.duplicate({
          enableOfflineQueue: false,
          maxRetriesPerRequest: 1,
        });
        sub.on('error', () => {
          // Keep main thread safe if Pub/Sub reconnects fail
        });
        await sub.connect();
        this.subClient = sub;
      }
      this.subClient.on('message', (incomingChannel, payload) => {
        if (incomingChannel === channel) {
          handler(payload);
        }
      });
      await this.subClient.subscribe(channel);
    } catch (err) {
      this.handleRuntimeFailure(err);
    }
  }

  private warnStartupOnce(message: string): void {
    if (this.startupWarned || this.destroyed) return;
    this.startupWarned = true;
    this.logger.warn(message);
  }

  private handleRuntimeFailure(err: unknown): void {
    this.connected = false;
    const reason = err instanceof Error ? err.message : String(err);
    this.warnStartupOnce(
      `Redis operation failed (${reason}); falling back to local RAM (fallback_memory).`,
    );
  }
}
