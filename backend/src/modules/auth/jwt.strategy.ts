import { Injectable, Optional, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { PlanTier, Role } from '@prisma/client';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { CacheService } from '../../common/cache/cache.service';
import { resolveJwtSecret } from '../../common/security/security.util';
import { TokenRevocationService } from '../../common/security/token-revocation.service';
import { PrismaService } from '../../prisma/prisma.service';

export interface JwtPayload {
  sub: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
  typ?: string;
  iat?: number;
  iatMs?: number;
  tv?: number;
}

interface CachedAuthUser {
  id: string;
  email: string;
  role: Role;
  plan: PlanTier;
  proExpiresAtMs: number | null;
  tokenVersion?: number;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
    @Optional() private readonly tokenRevocation?: TokenRevocationService,
  ) {
    const secretOrKey = resolveJwtSecret(config.get<string>('JWT_SECRET'));
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey,
    });
  }

  async validate(payload: JwtPayload) {
    if (
      payload.typ === 'refresh' ||
      (payload.typ && payload.typ !== 'access')
    ) {
      throw new UnauthorizedException(
        'Refresh token không thể dùng trực tiếp làm token truy cập',
      );
    }

    const tokenIssuedAtMs =
      typeof payload.iatMs === 'number'
        ? payload.iatMs
        : typeof payload.iat === 'number'
          ? payload.iat * 1000
          : 0;
    if (
      await this.tokenRevocation?.isTokenRevoked(payload.sub, tokenIssuedAtMs)
    ) {
      throw new UnauthorizedException(
        'Phiên đăng nhập đã bị thu hồi sau khi thay đổi mật khẩu hoặc xóa tài khoản',
      );
    }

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
          tokenVersion: true,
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
        tokenVersion: dbUser.tokenVersion,
      };
      await this.cache?.setAsync(cacheKey, user, 15_000);
    }

    if (
      typeof user.tokenVersion === 'number' &&
      (payload.tv ?? 1) !== user.tokenVersion
    ) {
      throw new UnauthorizedException(
        'Phiên đăng nhập đã bị thu hồi sau khi thay đổi mật khẩu hoặc bảo mật tài khoản',
      );
    }

    const isExpired =
      user.plan === PlanTier.PRO &&
      user.proExpiresAtMs !== null &&
      user.proExpiresAtMs <= Date.now();

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      plan: isExpired ? PlanTier.FREE : user.plan,
    };
  }
}
