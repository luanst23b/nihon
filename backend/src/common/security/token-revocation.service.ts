import { Injectable, OnModuleInit, Optional } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';

const REVOKED_TTL_MS = 31 * 24 * 60 * 60 * 1000;
const MAX_LOCAL_REVOCATIONS = 10_000;
const AUTH_REVOKE_CHANNEL = 'haru:auth:revoke';

/**
 * Tracks per-user token revocation timestamps (triggered on password change or account deletion)
 * across local memory and Redis Pub/Sub so stolen tokens stop working immediately.
 */
@Injectable()
export class TokenRevocationService implements OnModuleInit {
  private readonly revokedAfterMs = new Map<string, number>();

  constructor(@Optional() private readonly redis?: RedisService) {}

  async onModuleInit(): Promise<void> {
    if (typeof this.redis?.subscribe !== 'function') return;
    await this.redis.subscribe(AUTH_REVOKE_CHANNEL, (raw) => {
      try {
        const parsed = JSON.parse(raw) as {
          userId: string;
          revokedAtMs: number;
        };
        if (parsed?.userId && Number.isFinite(parsed.revokedAtMs)) {
          this.setLocal(parsed.userId, parsed.revokedAtMs);
        }
      } catch {
        // Ignore malformed auth revocation event
      }
    });
  }

  async revokeAllForUser(
    userId: string,
    revokedAtMs = Date.now(),
  ): Promise<void> {
    this.setLocal(userId, revokedAtMs);
    if (this.redis?.isConnected()) {
      await this.redis.set(
        this.redisKey(userId),
        String(revokedAtMs),
        REVOKED_TTL_MS,
      );
      if (typeof this.redis.publish === 'function') {
        await this.redis.publish(
          AUTH_REVOKE_CHANNEL,
          JSON.stringify({ userId, revokedAtMs }),
        );
      }
    }
  }

  async isTokenRevoked(
    userId: string,
    tokenIssuedAtMs: number,
  ): Promise<boolean> {
    let threshold = this.revokedAfterMs.get(userId);
    if (threshold === undefined && this.redis?.isConnected()) {
      const raw = await this.redis.get(this.redisKey(userId));
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) {
        threshold = parsed;
        this.setLocal(userId, parsed);
      }
    }
    if (threshold === undefined) {
      return false;
    }
    return tokenIssuedAtMs < threshold;
  }

  private setLocal(userId: string, revokedAtMs: number): void {
    if (this.revokedAfterMs.size >= MAX_LOCAL_REVOCATIONS) {
      const firstKey = this.revokedAfterMs.keys().next().value as
        string | undefined;
      if (firstKey !== undefined) {
        this.revokedAfterMs.delete(firstKey);
      }
    }
    const prev = this.revokedAfterMs.get(userId) ?? 0;
    this.revokedAfterMs.set(userId, Math.max(prev, revokedAtMs));
  }

  private redisKey(userId: string): string {
    return `auth:revoked_after:${userId}`;
  }
}
