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
import { RedisService } from '../../common/redis/redis.service';
import { normalizeUserPlan } from '../../common/utils/access';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto, OAuthSyncDto, RegisterDto } from './auth.schemas';

const MAX_FAILED_LOGINS = 5;
const LOCK_DURATION_MS = 5 * 60_000;
const LOCK_WINDOW_SEC = Math.ceil(LOCK_DURATION_MS / 1000);
const MAX_MEMORY_FAILED_RECORDS = 10_000;

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly failedAttempts = new Map<
    string,
    { count: number; lockedUntil?: number }
  >();

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    @Optional() private readonly redis?: RedisService,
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

    return {
      accessToken: this.signUser(user.id, user.email, user.role),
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

    return {
      accessToken: this.signUser(user.id, user.email, user.role),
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

    return {
      accessToken: this.signUser(user.id, user.email, user.role),
      user: this.formatSafeUser(user),
    };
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
    T extends { plan: PlanTier; proExpiresAt: Date | null },
  >(user: T): T {
    return {
      ...user,
      plan: normalizeUserPlan(user.plan, user.proExpiresAt) as PlanTier,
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

  private signUser(id: string, email: string, role: string) {
    return this.jwt.sign({ sub: id, email, role });
  }

  private userSelect() {
    return {
      id: true,
      email: true,
      name: true,
      avatarUrl: true,
      role: true,
      plan: true,
      proExpiresAt: true,
      jlptLevel: true,
      streakDays: true,
      createdAt: true,
    } as const;
  }
}
