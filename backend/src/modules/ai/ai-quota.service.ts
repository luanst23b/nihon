import {
  HttpException,
  HttpStatus,
  Injectable,
  Optional,
} from '@nestjs/common';
import { RedisService } from '../../common/redis/redis.service';
import {
  hasProAccess,
  isProBillingEnabled,
  resolveAccessTier,
  type AccessActor,
  type AccessTier,
} from '../../common/utils/access';

const UTC_PLUS_7_MS = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_MEMORY_COUNTERS = 10_000;

interface MemoryCounter {
  count: number;
  expiresAt: number;
}

export interface AiQuotaStatus {
  used: number;
  limit: number;
  remaining: number;
  plan: AccessTier;
  resetAfterSeconds: number;
  proBillingEnabled: boolean;
}

export interface VoiceQuotaStatus {
  used: number;
  limit: number;
  remaining: number;
  plan: AccessTier;
  resetAfterSeconds: number;
  proBillingEnabled: boolean;
  upgradeSuggested: boolean;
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

  private resolveLimits() {
    return {
      freeLimit: parsePositiveInt(process.env.AI_DAILY_LIMIT_FREE, 30),
      proLimit: parsePositiveInt(process.env.AI_DAILY_LIMIT_PRO, 300),
      globalLimit: parsePositiveInt(process.env.AI_GLOBAL_DAILY_LIMIT, 5000),
    };
  }

  private resolveVoiceLimits() {
    return {
      freeLimit: parsePositiveInt(process.env.VOICE_DAILY_LIMIT_FREE, 5),
      proLimit: parsePositiveInt(process.env.VOICE_DAILY_LIMIT_PRO, 60),
      globalLimit: parsePositiveInt(process.env.VOICE_GLOBAL_DAILY_LIMIT, 1500),
    };
  }

  /** Trạng thái lượt hội thoại giọng nói còn lại trong ngày (UTC+7). */
  async getVoiceStatus(
    user: AccessActor & { id: string },
  ): Promise<VoiceQuotaStatus> {
    const nowMs = Date.now();
    const { dateKey, secondsUntilMidnight } = getVietnamDateWindow(nowMs);
    const { freeLimit, proLimit } = this.resolveVoiceLimits();
    const isPro = hasProAccess(user);
    const limit = isPro ? proLimit : freeLimit;
    const used = Math.min(
      limit,
      await this.readCounter(`voice:quota:user:${dateKey}:${user.id}`, nowMs),
    );
    const remaining = Math.max(0, limit - used);
    return {
      used,
      limit,
      remaining,
      plan: resolveAccessTier(user),
      resetAfterSeconds: secondsUntilMidnight,
      proBillingEnabled: isProBillingEnabled(),
      upgradeSuggested: !isPro && isProBillingEnabled() && remaining <= 1,
    };
  }

  /**
   * Kiểm tra (chưa trừ) lượt nói trước khi tốn tài nguyên Gemini.
   * Chỉ trừ lượt khi lượt nói thành công qua `commitVoiceUse`.
   */
  async assertVoiceAvailable(
    user: AccessActor & { id: string },
  ): Promise<VoiceQuotaStatus> {
    const status = await this.getVoiceStatus(user);
    const { dateKey, secondsUntilMidnight } = getVietnamDateWindow();
    const { proLimit, globalLimit } = this.resolveVoiceLimits();

    if (status.remaining <= 0) {
      const isPro = status.plan !== 'FREE';
      throw new HttpException(
        {
          code: 'VOICE_DAILY_QUOTA_EXCEEDED',
          message: isPro
            ? `Bạn đã dùng hết ${status.limit} lượt hội thoại giọng nói hôm nay. Hạn mức tự làm mới lúc 00:00 giờ Việt Nam, bạn vẫn có thể luyện bằng nhập văn bản nhé!`
            : `Bạn đã dùng hết ${status.limit} lượt nói miễn phí hôm nay. Nâng cấp Haru Pro để có ${proLimit} lượt/ngày, hoặc quay lại vào ngày mai nhé!`,
          retryAfterSeconds: secondsUntilMidnight,
          voiceQuota: { ...status, remaining: 0, upgradeSuggested: !isPro },
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const globalUsed = await this.readCounter(
      `voice:quota:global:${dateKey}`,
      Date.now(),
    );
    if (globalUsed >= globalLimit) {
      throw new HttpException(
        {
          code: 'VOICE_GLOBAL_CIRCUIT_BREAKER',
          message: `Tính năng hội thoại giọng nói đã chạm ngưỡng bảo vệ ${globalLimit} lượt trong ngày để chống quá tải (mở lại lúc 00:00 giờ Việt Nam). Các tính năng học khác vẫn hoạt động bình thường!`,
          retryAfterSeconds: secondsUntilMidnight,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    return status;
  }

  /** Trừ 1 lượt nói (người dùng + toàn hệ thống) sau khi lượt nói thành công. */
  async commitVoiceUse(
    user: AccessActor & { id: string },
  ): Promise<VoiceQuotaStatus> {
    const nowMs = Date.now();
    const { dateKey, secondsUntilMidnight } = getVietnamDateWindow(nowMs);
    await this.incrementCounter(
      `voice:quota:user:${dateKey}:${user.id}`,
      secondsUntilMidnight,
      nowMs,
    );
    await this.incrementCounter(
      `voice:quota:global:${dateKey}`,
      secondsUntilMidnight,
      nowMs,
    );
    return this.getVoiceStatus(user);
  }

  /**
   * Đặt chỗ nguyên tử 1 lượt Voice qua Redis INCR trước khi gọi Gemini.
   * Nếu vượt hạn mức thì lập tức DECR rollback và trả 429, ngăn race condition ở lượt cuối.
   */
  async reserveVoiceSlotOrThrow(
    user: AccessActor & { id: string },
  ): Promise<{ voiceQuota: VoiceQuotaStatus; dateKey: string }> {
    const nowMs = Date.now();
    const { dateKey, secondsUntilMidnight } = getVietnamDateWindow(nowMs);
    const { freeLimit, proLimit, globalLimit } = this.resolveVoiceLimits();
    const isPro = hasProAccess(user);
    const limit = isPro ? proLimit : freeLimit;
    const userKey = `voice:quota:user:${dateKey}:${user.id}`;
    const globalKey = `voice:quota:global:${dateKey}`;

    const userUsed = await this.incrementCounter(
      userKey,
      secondsUntilMidnight,
      nowMs,
    );

    if (userUsed > limit) {
      await this.decrementCounter(userKey, nowMs);
      const voiceQuota: VoiceQuotaStatus = {
        used: limit,
        limit,
        remaining: 0,
        plan: resolveAccessTier(user),
        resetAfterSeconds: secondsUntilMidnight,
        proBillingEnabled: isProBillingEnabled(),
        upgradeSuggested: !isPro && isProBillingEnabled(),
      };
      throw new HttpException(
        {
          code: 'VOICE_DAILY_QUOTA_EXCEEDED',
          message: isPro
            ? `Bạn đã dùng hết ${limit} lượt hội thoại giọng nói hôm nay. Hạn mức tự làm mới lúc 00:00 giờ Việt Nam, bạn vẫn có thể luyện bằng nhập văn bản nhé!`
            : `Bạn đã dùng hết ${limit} lượt nói miễn phí hôm nay. Nâng cấp Haru Pro để có ${proLimit} lượt/ngày, hoặc quay lại vào ngày mai nhé!`,
          retryAfterSeconds: secondsUntilMidnight,
          voiceQuota,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const globalUsed = await this.incrementCounter(
      globalKey,
      secondsUntilMidnight,
      nowMs,
    );
    if (globalUsed > globalLimit) {
      await Promise.all([
        this.decrementCounter(globalKey, nowMs),
        this.decrementCounter(userKey, nowMs),
      ]);
      throw new HttpException(
        {
          code: 'VOICE_GLOBAL_CIRCUIT_BREAKER',
          message: `Tính năng hội thoại giọng nói đã chạm ngưỡng bảo vệ ${globalLimit} lượt trong ngày để chống quá tải (mở lại lúc 00:00 giờ Việt Nam). Các tính năng học khác vẫn hoạt động bình thường!`,
          retryAfterSeconds: secondsUntilMidnight,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const remaining = Math.max(0, limit - userUsed);
    return {
      dateKey,
      voiceQuota: {
        used: userUsed,
        limit,
        remaining,
        plan: resolveAccessTier(user),
        resetAfterSeconds: secondsUntilMidnight,
        proBillingEnabled: isProBillingEnabled(),
        upgradeSuggested: !isPro && isProBillingEnabled() && remaining <= 1,
      },
    };
  }

  /** Hoàn trả nguyên tử 1 lượt Voice nếu STT không nghe rõ hoặc Gemini lỗi. */
  async refundVoiceSlot(
    user: AccessActor & { id: string },
    dateKeyOverride?: string,
  ): Promise<void> {
    const nowMs = Date.now();
    const dateKey = dateKeyOverride || getVietnamDateWindow(nowMs).dateKey;
    await Promise.all([
      this.decrementCounter(`voice:quota:user:${dateKey}:${user.id}`, nowMs),
      this.decrementCounter(`voice:quota:global:${dateKey}`, nowMs),
    ]);
  }

  /** Hoàn trả nguyên tử 1 lượt AI chung khi tác vụ lỗi trước khi trả kết quả. */
  async refundAiUse(
    user?: (AccessActor & { id?: string }) | null,
    guestIp?: string,
    dateKeyOverride?: string,
  ): Promise<void> {
    const nowMs = Date.now();
    const dateKey = dateKeyOverride || getVietnamDateWindow(nowMs).dateKey;
    const userKey = this.buildUserQuotaKey(dateKey, user, guestIp);
    await Promise.all([
      this.decrementCounter(userKey, nowMs),
      this.decrementCounter(`ai:quota:global:${dateKey}`, nowMs),
    ]);
  }

  private buildUserQuotaKey(
    dateKey: string,
    user?: (AccessActor & { id?: string }) | null,
    guestIp?: string,
  ): string {
    const actorKey = user?.id
      ? `user:${user.id}`
      : `guest:${guestIp?.trim() || 'unknown'}`;
    return `ai:quota:user:${dateKey}:${actorKey}`;
  }

  async getStatus(
    user?: (AccessActor & { id?: string }) | null,
    guestIp?: string,
  ): Promise<AiQuotaStatus> {
    const nowMs = Date.now();
    const { dateKey, secondsUntilMidnight } = getVietnamDateWindow(nowMs);
    const { freeLimit, proLimit } = this.resolveLimits();
    const isPro = hasProAccess(user);
    const limit = isPro ? proLimit : freeLimit;
    const key = this.buildUserQuotaKey(dateKey, user, guestIp);
    const used = Math.min(limit, await this.readCounter(key, nowMs));

    return {
      used,
      limit,
      remaining: Math.max(0, limit - used),
      plan: resolveAccessTier(user),
      resetAfterSeconds: secondsUntilMidnight,
      proBillingEnabled: isProBillingEnabled(),
    };
  }

  async consumeOrThrow(
    user?: (AccessActor & { id?: string }) | null,
    guestIp?: string,
  ): Promise<{
    userUsed: number;
    userLimit: number;
    globalUsed: number;
    globalLimit: number;
    quota: AiQuotaStatus;
  }> {
    const nowMs = Date.now();
    const { dateKey, secondsUntilMidnight } = getVietnamDateWindow(nowMs);
    const { freeLimit, proLimit, globalLimit } = this.resolveLimits();

    const isPro = hasProAccess(user);
    const userLimit = isPro ? proLimit : freeLimit;
    const userRedisKey = this.buildUserQuotaKey(dateKey, user, guestIp);
    const userUsed = await this.incrementCounter(
      userRedisKey,
      secondsUntilMidnight,
      nowMs,
    );

    if (userUsed > userLimit) {
      await this.decrementCounter(userRedisKey, nowMs);
      const message = isPro
        ? `Bạn đã đạt giới hạn ${userLimit} lượt gọi Haru AI hôm nay để bảo vệ hệ thống ổn định (tự động làm mới lúc 00:00 giờ Việt Nam). Các tính năng học liệu, Kanji, Ngữ pháp và SRS vẫn hoạt động bình thường!`
        : `Bạn đã dùng hết ${userLimit} lượt hỏi đáp Haru AI miễn phí hôm nay (tự động làm mới lúc 00:00 giờ Việt Nam). Nâng cấp Haru Pro để mở khóa ${proLimit} lượt/ngày hoặc tiếp tục học Từ vựng, Kanji, Ngữ pháp và SRS nhé!`;

      throw new HttpException(
        {
          code: 'AI_DAILY_QUOTA_EXCEEDED',
          message,
          retryAfterSeconds: secondsUntilMidnight,
          quota: {
            used: userLimit,
            limit: userLimit,
            remaining: 0,
            plan: resolveAccessTier(user),
            resetAfterSeconds: secondsUntilMidnight,
            proBillingEnabled: isProBillingEnabled(),
          } satisfies AiQuotaStatus,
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
      await Promise.all([
        this.decrementCounter(globalRedisKey, nowMs),
        this.decrementCounter(userRedisKey, nowMs),
      ]);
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
      quota: {
        used: userUsed,
        limit: userLimit,
        remaining: Math.max(0, userLimit - userUsed),
        plan: resolveAccessTier(user),
        resetAfterSeconds: secondsUntilMidnight,
        proBillingEnabled: isProBillingEnabled(),
      },
    };
  }

  private async readCounter(key: string, nowMs: number): Promise<number> {
    if (this.redis?.isConnected()) {
      const raw = await this.redis.get(key);
      if (raw !== null) {
        const parsed = Number(raw);
        return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
      }
    }

    const existing = this.memoryCounters.get(key);
    if (!existing || existing.expiresAt <= nowMs) {
      return 0;
    }
    return existing.count;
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

  private async decrementCounter(key: string, nowMs: number): Promise<void> {
    if (
      this.redis?.isConnected() &&
      typeof this.redis.decrFloorZero === 'function'
    ) {
      const next = await this.redis.decrFloorZero(key);
      if (next !== null) {
        return;
      }
    }
    const existing = this.memoryCounters.get(key);
    if (!existing || existing.expiresAt <= nowMs) return;
    if (existing.count <= 1) {
      this.memoryCounters.delete(key);
    } else {
      existing.count -= 1;
    }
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
