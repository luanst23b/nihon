import { Injectable, Optional, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { PlanTier, Role } from '@prisma/client';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { CacheService } from '../../common/cache/cache.service';
import { PrismaService } from '../../prisma/prisma.service';

export interface JwtPayload {
  sub: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
}

interface CachedAuthUser {
  id: string;
  email: string;
  role: Role;
  plan: PlanTier;
  proExpiresAtMs: number | null;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {
    const jwtSecret = config.get<string>('JWT_SECRET');
    if (process.env.NODE_ENV === 'production' && !jwtSecret) {
      throw new Error(
        'JWT_SECRET must be set in production environment variables',
      );
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret || 'nihon-dev-jwt-secret-fallback',
    });
  }

  async validate(payload: JwtPayload) {
    const cacheKey = `auth:user:${payload.sub}`;
    let user = (await this.cache?.getAsync<CachedAuthUser>(cacheKey)) ?? null;

    if (!user) {
      const dbUser = await this.prisma.user.findUnique({
        where: { id: payload.sub },
        select: {
          id: true,
          email: true,
          role: true,
          plan: true,
          proExpiresAt: true,
        },
      });
      if (!dbUser) {
        throw new UnauthorizedException('Phiên đăng nhập không hợp lệ');
      }
      user = {
        id: dbUser.id,
        email: dbUser.email,
        role: dbUser.role,
        plan: dbUser.plan,
        proExpiresAtMs: dbUser.proExpiresAt
          ? dbUser.proExpiresAt.getTime()
          : null,
      };
      await this.cache?.setAsync(cacheKey, user, 15_000);
    }

    const isExpired =
      user.plan === PlanTier.PRO &&
      user.proExpiresAtMs !== null &&
      user.proExpiresAtMs < Date.now();

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      plan: isExpired ? PlanTier.FREE : user.plan,
    };
  }
}
