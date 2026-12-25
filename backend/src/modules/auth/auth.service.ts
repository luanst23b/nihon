import {
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  Optional,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PlanTier } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { RedisService } from '../../common/redis/redis.service';
import { TokenRevocationService } from '../../common/security/token-revocation.service';
import { normalizeUserPlan } from '../../common/utils/access';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto, OAuthSyncDto, RegisterDto } from './auth.schemas';

const MAX_FAILED_LOGINS = 5;
const LOCK_DURATION_MS = 5 * 60_000;
const LOCK_WINDOW_SEC = Math.ceil(LOCK_DURATION_MS / 1000);
const MAX_MEMORY_FAILED_RECORDS = 10_000;
const REFRESH_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_MEMORY_REFRESH_RECORDS = 20_000;

interface RefreshTokenPayload {
  sub: string;
  email: string;
  role: string;
  jti: string;
  typ: string;
  iat?: number;
  iatMs?: number;
  tv?: number;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly failedAttempts = new Map<
    string,
    { count: number; lockedUntil?: number }
  >();
  private readonly memoryRefreshTokens = new Map<
    string,
    { userId: string; expiresAt: number }
  >();

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    @Optional() private readonly redis?: RedisService,
    @Optional() private readonly tokenRevocation?: TokenRevocationService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });
    if (existing) {
      throw new ConflictException({
        message: 'Email đã được đăng ký',
        code: 'EMAIL_EXISTS',
      });
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email.toLowerCase(),
        passwordHash,
        name: dto.name ?? dto.email.split('@')[0],
        jlptLevel: dto.jlptLevel,
      },
      select: this.userSelect(),
    });

    const tokens = await this.issueTokenPair(
      user.id,
      user.email,
      user.role,
      user.tokenVersion,
    );

    return {
      ...tokens,
      user: this.formatSafeUser(user),
    };
  }

  async login(dto: LoginDto) {
    const email = dto.email.toLowerCase();
    const now = Date.now();
    await this.assertNotLocked(email, now);

    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    const valid =
      user && user.passwordHash
        ? await bcrypt.compare(dto.password, user.passwordHash)
        : false;

    if (!user || !valid) {
      await this.recordFailedLogin(email, now);
      throw new UnauthorizedException({
        message: 'Email hoặc mật khẩu không đúng',
        code: 'INVALID_CREDENTIALS',
      });
    }

    await this.clearFailedLogin(email);

    const safeUser = this.formatSafeUser({
      id: user.id,
      email: user.email,
      name: user.name,
      avatarUrl: user.avatarUrl,
      role: user.role,
      plan: user.plan,
      proExpiresAt: user.proExpiresAt,
      jlptLevel: user.jlptLevel,
      streakDays: user.streakDays,
      createdAt: user.createdAt,
    });

    const tokens = await this.issueTokenPair(
      user.id,
      user.email,
      user.role,
      user.tokenVersion ?? 1,
    );

    return {
      ...tokens,
      user: safeUser,
    };
  }

  async syncOAuth(dto: OAuthSyncDto) {
    const email = dto.email.toLowerCase();
    const user = await this.prisma.user.upsert({
      where: { email },
      update: {
        name: dto.name || undefined,
        avatarUrl: dto.avatarUrl || undefined,
      },
      create: {
        email,
        name: dto.name || email.split('@')[0],
        avatarUrl: dto.avatarUrl || null,
      },
      select: this.userSelect(),
    });

    const tokens = await this.issueTokenPair(
      user.id,
      user.email,
      user.role,
      user.tokenVersion,
    );

    return {
      ...tokens,
      user: this.formatSafeUser(user),
    };
  }

  async refreshSession(rawRefreshToken: string) {
    let payload: RefreshTokenPayload;
    try {
      payload = this.jwt.verify<RefreshTokenPayload>(rawRefreshToken);
    } catch {
      throw new UnauthorizedException({
        message: 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại',
        code: 'INVALID_REFRESH_TOKEN',
      });
    }

    if (!payload?.sub || !payload?.jti || payload?.typ !== 'refresh') {
      throw new UnauthorizedException({
        message: 'Refresh token không hợp lệ',
        code: 'INVALID_REFRESH_TOKEN',
      });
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
      throw new UnauthorizedException({
        message: 'Phiên đăng nhập đã bị thu hồi sau thay đổi bảo mật',
        code: 'REFRESH_TOKEN_REVOKED',
      });
    }

    const activeUserId = await this.consumeRefreshJti(payload.jti);
    if (!activeUserId || activeUserId !== payload.sub) {
      throw new UnauthorizedException({
        message: 'Refresh token đã bị thu hồi hoặc đã sử dụng',
        code: 'REFRESH_TOKEN_REVOKED',
      });
    }

    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      select: this.userSelect(),
    });
    if (!user) {
      throw new UnauthorizedException('Tài khoản không còn tồn tại');
    }
    if (
      typeof user.tokenVersion === 'number' &&
      (payload.tv ?? 1) !== user.tokenVersion
    ) {
      throw new UnauthorizedException({
        message: 'Phiên đăng nhập đã bị thu hồi sau thay đổi bảo mật',
        code: 'REFRESH_TOKEN_REVOKED',
      });
    }

    const tokens = await this.issueTokenPair(
      user.id,
      user.email,
      user.role,
      user.tokenVersion,
    );
    return {
      ...tokens,
      user: this.formatSafeUser(user),
    };
  }

  async logout(rawRefreshToken?: string) {
    if (!rawRefreshToken) {
      return { loggedOut: true };
    }
    try {
      const payload = this.jwt.verify<RefreshTokenPayload>(rawRefreshToken);
      if (payload?.jti && payload?.typ === 'refresh') {
        await this.consumeRefreshJti(payload.jti);
      }
    } catch {
      // Ignore expired/invalid refresh tokens on logout
    }
    return { loggedOut: true };
  }

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: this.userSelect(),
    });
    if (!user) {
      throw new UnauthorizedException('Không tìm thấy tài khoản');
    }
    return this.formatSafeUser(user);
  }

  private formatSafeUser<
    T extends {
      plan: PlanTier;
      proExpiresAt: Date | null;
      tokenVersion?: number;
    },
  >(user: T): Omit<T, 'tokenVersion'> {
    const { tokenVersion: _tv, ...rest } = user;
    void _tv;
    return {
      ...rest,
      plan: normalizeUserPlan(user.plan, user.proExpiresAt),
    };
  }

  private failKey(email: string): string {
    return `auth:fail:${email}`;
  }

  private lockKey(email: string): string {
    return `auth:lock:${email}`;
  }

  private throwIfLocked(lockedUntil: number, now: number): void {
    if (Number.isFinite(lockedUntil) && lockedUntil > now) {
      const waitMinutes = Math.ceil((lockedUntil - now) / 60_000);
      throw new HttpException(
        {
          message: `Tài khoản tạm khóa bảo mật do nhập sai nhiều lần. Vui lòng thử lại sau ${waitMinutes} phút.`,
          code: 'ACCOUNT_LOCKED',
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
  }

  private async assertNotLocked(email: string, now: number): Promise<void> {
    if (this.redis?.isConnected()) {
      const rawLock = await this.redis.get(this.lockKey(email));
      this.throwIfLocked(Number(rawLock || 0), now);
    }

    const record = this.failedAttempts.get(email);
    this.throwIfLocked(record?.lockedUntil ?? 0, now);
  }

  private async recordFailedLogin(email: string, now: number): Promise<void> {
    if (this.redis?.isConnected()) {
      const redisCount = await this.redis.incrWithTtl(
        this.failKey(email),
        LOCK_WINDOW_SEC,
      );
      if (redisCount !== null) {
        if (redisCount >= MAX_FAILED_LOGINS) {
          await this.redis.set(
            this.lockKey(email),
            String(now + LOCK_DURATION_MS),
            LOCK_DURATION_MS,
          );
          this.logger.warn(
            `Locked account ${email} in Redis after ${redisCount} failed attempts`,
          );
        }
        return;
      }
    }

    if (this.failedAttempts.size >= MAX_MEMORY_FAILED_RECORDS) {
      for (const [k, v] of this.failedAttempts) {
        if (v.lockedUntil && v.lockedUntil <= now) {
          this.failedAttempts.delete(k);
        }
      }
      if (this.failedAttempts.size >= MAX_MEMORY_FAILED_RECORDS) {
        const firstKey = this.failedAttempts.keys().next().value as
          string | undefined;
        if (firstKey !== undefined) {
          this.failedAttempts.delete(firstKey);
        }
      }
    }

    const prev = this.failedAttempts.get(email);
    const nextCount = (prev?.count ?? 0) + 1;
    if (nextCount >= MAX_FAILED_LOGINS) {
      this.failedAttempts.set(email, {
        count: nextCount,
        lockedUntil: now + LOCK_DURATION_MS,
      });
      this.logger.warn(
        `Locked account ${email} after ${nextCount} failed attempts`,
      );
    } else {
      this.failedAttempts.set(email, { count: nextCount });
    }
  }

  private async clearFailedLogin(email: string): Promise<void> {
    this.failedAttempts.delete(email);
    if (this.redis?.isConnected()) {
      await Promise.all([
        this.redis.del(this.failKey(email)),
        this.redis.del(this.lockKey(email)),
      ]);
    }
  }

  private async issueTokenPair(
    id: string,
    email: string,
    role: string,
    tokenVersion = 1,
  ) {
    const iatMs = Date.now();
    const accessToken = this.jwt.sign({
      sub: id,
      email,
      role,
      iatMs,
      tv: tokenVersion,
    });
    const jti = randomUUID();
    const refreshToken = this.jwt.sign(
      { sub: id, email, role, jti, typ: 'refresh', iatMs, tv: tokenVersion },
      { expiresIn: '30d' },
    );

    const redisKey = `auth:rt:${jti}`;
    if (this.redis?.isConnected()) {
      await this.redis.set(redisKey, id, REFRESH_TTL_MS);
    } else {
      if (this.memoryRefreshTokens.size >= MAX_MEMORY_REFRESH_RECORDS) {
        const now = Date.now();
        for (const [k, v] of this.memoryRefreshTokens) {
          if (v.expiresAt <= now) {
            this.memoryRefreshTokens.delete(k);
          }
        }
      }
      this.memoryRefreshTokens.set(jti, {
        userId: id,
        expiresAt: Date.now() + REFRESH_TTL_MS,
      });
    }

    return { accessToken, refreshToken };
  }

  private async consumeRefreshJti(jti: string): Promise<string | null> {
    const redisKey = `auth:rt:${jti}`;
    if (this.redis?.isConnected()) {
      const userId = await this.redis.get(redisKey);
      if (userId) {
        await this.redis.del(redisKey);
        return userId;
      }
      return null;
    }

    const record = this.memoryRefreshTokens.get(jti);
    if (!record) return null;
    this.memoryRefreshTokens.delete(jti);
    if (record.expiresAt <= Date.now()) return null;
    return record.userId;
  }

  private userSelect() {
    return {
      id: true,
      email: true,
      name: true,
      avatarUrl: true,
      role: true,
      tokenVersion: true,
      plan: true,
      proExpiresAt: true,
      jlptLevel: true,
      streakDays: true,
      createdAt: true,
    } as const;
  }
}
