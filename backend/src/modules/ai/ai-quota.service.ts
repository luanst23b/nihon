import {
  HttpException,
  HttpStatus,
  Injectable,
  Optional,
} from '@nestjs/common';
import { RedisService } from '../../common/redis/redis.service';
import { hasProAccess, type AccessActor } from '../../common/utils/access';

const UTC_PLUS_7_MS = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_MEMORY_COUNTERS = 10_000;

interface MemoryCounter {
  count: number;
  expiresAt: number;
}

export function getVietnamDateWindow(nowMs = Date.now()): {
  dateKey: string;
  secondsUntilMidnight: number;
} {
  const vnMs = nowMs + UTC_PLUS_7_MS;
  const dateKey = new Date(vnMs).toISOString().slice(0, 10);
  const msIntoDay = vnMs % DAY_MS;
  const remainingMs = DAY_MS - msIntoDay;
  return {
    dateKey,
    secondsUntilMidnight: Math.max(1, Math.ceil(remainingMs / 1000)),
  };
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return Math.floor(parsed);
}

/**
 * Enforces per-user daily AI quotas and a global daily circuit breaker (UTC+7)
 * using Redis atomic counters with an automatic in-memory fallback.
 */
@Injectable()
export class AiQuotaService {
  private readonly memoryCounters = new Map<string, MemoryCounter>();

  constructor(@Optional() private readonly redis?: RedisService) {}

  async consumeOrThrow(
    user?: (AccessActor & { id?: string }) | null,
    guestIp?: string,
  ): Promise<{
    userUsed: number;
    userLimit: number;
    globalUsed: number;
    globalLimit: number;
  }> {
    const nowMs = Date.now();
    const { dateKey, secondsUntilMidnight } = getVietnamDateWindow(nowMs);
    const freeLimit = parsePositiveInt(process.env.AI_DAILY_LIMIT_FREE, 30);
    const proLimit = parsePositiveInt(process.env.AI_DAILY_LIMIT_PRO, 300);
    const globalLimit = parsePositiveInt(
      process.env.AI_GLOBAL_DAILY_LIMIT,
      5000,
    );

    const isPro = hasProAccess(user);
    const userLimit = isPro ? proLimit : freeLimit;
    const actorKey = user?.id
      ? `user:${user.id}`
      : `guest:${guestIp?.trim() || 'unknown'}`;

    const userRedisKey = `ai:quota:user:${dateKey}:${actorKey}`;
    const userUsed = await this.incrementCounter(
      userRedisKey,
      secondsUntilMidnight,
      nowMs,
    );

    if (userUsed > userLimit) {
      const message = isPro
        ? `Bạn đã đạt giới hạn ${userLimit} lượt gọi Haru AI hôm nay để bảo vệ hệ thống ổn định (tự động làm mới lúc 00:00 giờ Việt Nam). Các tính năng học liệu, Kanji, Ngữ pháp và SRS vẫn hoạt động bình thường!`
        : `Bạn đã dùng hết ${userLimit} lượt hỏi đáp Haru AI miễn phí hôm nay (tự động làm mới lúc 00:00 giờ Việt Nam). Nâng cấp Haru Pro để mở khóa ${proLimit} lượt/ngày hoặc tiếp tục học Từ vựng, Kanji, Ngữ pháp và SRS nhé!`;

      throw new HttpException(
        {
          code: 'AI_DAILY_QUOTA_EXCEEDED',
          message,
          retryAfterSeconds: secondsUntilMidnight,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const globalRedisKey = `ai:quota:global:${dateKey}`;
    const globalUsed = await this.incrementCounter(
      globalRedisKey,
      secondsUntilMidnight,
      nowMs,
    );

    if (globalUsed > globalLimit) {
      throw new HttpException(
        {
          code: 'AI_GLOBAL_CIRCUIT_BREAKER',
          message: `Hệ thống Haru AI đã chạm ngưỡng bảo vệ ${globalLimit} lượt trong ngày để chống quá tải (tự động mở lại lúc 00:00 giờ Việt Nam). Các tính năng Từ vựng, Kanji, Ngữ pháp và SRS vẫn hoạt động bình thường!`,
          retryAfterSeconds: secondsUntilMidnight,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    return {
      userUsed,
      userLimit,
      globalUsed,
      globalLimit,
    };
  }

  private async incrementCounter(
    key: string,
    ttlSeconds: number,
    nowMs: number,
  ): Promise<number> {
    if (this.redis?.isConnected()) {
      const redisCount = await this.redis.incrWithTtl(key, ttlSeconds);
      if (redisCount !== null) {
        return redisCount;
      }
    }

    return this.incrementMemory(key, ttlSeconds, nowMs);
  }

  private incrementMemory(
    key: string,
    ttlSeconds: number,
    nowMs: number,
  ): number {
    if (this.memoryCounters.size >= MAX_MEMORY_COUNTERS) {
      for (const [k, v] of this.memoryCounters) {
        if (v.expiresAt <= nowMs) {
          this.memoryCounters.delete(k);
        }
      }
      if (this.memoryCounters.size >= MAX_MEMORY_COUNTERS) {
        const firstKey = this.memoryCounters.keys().next().value as
          string | undefined;
        if (firstKey !== undefined) {
          this.memoryCounters.delete(firstKey);
        }
      }
    }

    const existing = this.memoryCounters.get(key);
    const expiresAt = nowMs + ttlSeconds * 1000;
    if (!existing || existing.expiresAt <= nowMs) {
      this.memoryCounters.set(key, { count: 1, expiresAt });
      return 1;
    }
    existing.count += 1;
    return existing.count;
  }
}
