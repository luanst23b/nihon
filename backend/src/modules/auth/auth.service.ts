import {
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto, OAuthSyncDto, RegisterDto } from './auth.schemas';

const MAX_FAILED_LOGINS = 5;
const LOCK_DURATION_MS = 5 * 60_000;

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
      user,
    };
  }

  async login(dto: LoginDto) {
    const email = dto.email.toLowerCase();
    const now = Date.now();
    const record = this.failedAttempts.get(email);
    if (record?.lockedUntil && record.lockedUntil > now) {
      const waitMinutes = Math.ceil((record.lockedUntil - now) / 60_000);
      throw new HttpException(
        {
          message: `Tài khoản tạm khóa bảo mật do nhập sai nhiều lần. Vui lòng thử lại sau ${waitMinutes} phút.`,
          code: 'ACCOUNT_LOCKED',
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    const valid =
      user && user.passwordHash
        ? await bcrypt.compare(dto.password, user.passwordHash)
        : false;

    if (!user || !valid) {
      const nextCount = (record?.count ?? 0) + 1;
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
      throw new UnauthorizedException({
        message: 'Email hoặc mật khẩu không đúng',
        code: 'INVALID_CREDENTIALS',
      });
    }

    this.failedAttempts.delete(email);

    const safeUser = {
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
    };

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
      user,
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
    return user;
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
