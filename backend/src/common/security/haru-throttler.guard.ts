import { Inject, Injectable, Optional } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ThrottlerGuard } from '@nestjs/throttler';
import type { Request } from 'express';
import { extractClientIp } from './security.middleware';
import { TokenRevocationService } from './token-revocation.service';

interface ThrottlerJwtPayload {
  sub?: unknown;
  typ?: unknown;
  iat?: unknown;
  iatMs?: unknown;
}

/**
 * Tracks authenticated callers by verified userId so learners sharing a school/office NAT IP
 * do not starve each other's quota. Because APP_GUARD executes before route-level JwtAuthGuard,
 * the Bearer JWT is cryptographically verified here before deriving `u:<userId>`.
 */
@Injectable()
export class HaruThrottlerGuard extends ThrottlerGuard {
  @Optional()
  @Inject(JwtService)
  private readonly jwtService?: JwtService;

  @Optional()
  @Inject(TokenRevocationService)
  private readonly tokenRevocation?: TokenRevocationService;

  protected async getTracker(req: Record<string, any>): Promise<string> {
    const typedUser = req.user as { id?: string } | undefined;
    if (typedUser?.id) {
      return `u:${typedUser.id}`;
    }

    const rawAuth = (
      req.headers as Record<string, string | string[] | undefined> | undefined
    )?.authorization;
    const authHeader = Array.isArray(rawAuth) ? rawAuth[0] : rawAuth;
    const match =
      typeof authHeader === 'string'
        ? /^Bearer\s+(\S+)$/i.exec(authHeader.trim())
        : null;

    if (match?.[1] && this.jwtService) {
      try {
        const payload = this.jwtService.verify<ThrottlerJwtPayload>(match[1]);
        if (
          typeof payload?.sub === 'string' &&
          payload.sub.length > 0 &&
          payload.typ !== 'refresh'
        ) {
          const issuedAtMs =
            typeof payload.iatMs === 'number'
              ? payload.iatMs
              : typeof payload.iat === 'number'
                ? payload.iat * 1000
                : 0;
          const revoked = await this.tokenRevocation?.isTokenRevoked(
            payload.sub,
            issuedAtMs,
          );
          if (!revoked) {
            return `u:${payload.sub}`;
          }
        }
      } catch {
        // Forged or expired JWT must never earn a per-user bucket; fall back to IP tracking
      }
    }

    return `ip:${extractClientIp(req as unknown as Request)}`;
  }
}
