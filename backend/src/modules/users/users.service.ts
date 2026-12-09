import { ForbiddenException, Injectable, Optional } from '@nestjs/common';
import { JlptLevel, PlanTier, Role } from '@prisma/client';
import { CacheService } from '../../common/cache/cache.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {}

  findAll() {
    return this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        plan: true,
        proExpiresAt: true,
        jlptLevel: true,
        streakDays: true,
        createdAt: true,
      },
    });
  }

  getProfile(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        age: true,
        location: true,
        hometown: true,
        aiMemoryNote: true,
        role: true,
        plan: true,
        proExpiresAt: true,
        jlptLevel: true,
        streakDays: true,
      },
    });
  }

  async updateProfile(
    userId: string,
    data: {
      name?: string;
      age?: number | null;
      location?: string | null;
      hometown?: string | null;
      aiMemoryNote?: string | null;
      jlptLevel?: JlptLevel;
    },
  ) {
    const updated = await this.prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        age: true,
        location: true,
        hometown: true,
        aiMemoryNote: true,
        role: true,
        plan: true,
        proExpiresAt: true,
        jlptLevel: true,
        streakDays: true,
      },
    });
    this.cache?.invalidatePrefix(`auth:user:${userId}`);
    this.cache?.invalidatePrefix(`progress:summary:${userId}`);
    this.cache?.invalidatePrefix(`ai:userctx:${userId}`);
    return updated;
  }

  async updateRole(userId: string, role: Role, actorId?: string) {
    if (actorId && userId === actorId && role !== Role.ADMIN) {
      throw new ForbiddenException(
        'Không thể tự hạ quyền quản trị viên của chính bạn',
      );
    }
    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: { role },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        plan: true,
        proExpiresAt: true,
      },
    });
    this.cache?.invalidatePrefix(`auth:user:${userId}`);
    this.cache?.invalidatePrefix(`progress:summary:${userId}`);
    return updated;
  }

  async updatePlan(userId: string, plan: PlanTier, durationDays?: number) {
    const proExpiresAt =
      plan === PlanTier.PRO && durationDays && durationDays > 0
        ? new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000)
        : null;

    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: { plan, proExpiresAt },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        plan: true,
        proExpiresAt: true,
      },
    });
    this.cache?.invalidatePrefix(`auth:user:${userId}`);
    this.cache?.invalidatePrefix(`progress:summary:${userId}`);
    return updated;
  }

  async deleteAccount(userId: string) {
    await this.prisma.user.delete({
      where: { id: userId },
    });
    this.cache?.invalidatePrefix(`auth:user:${userId}`);
    this.cache?.invalidatePrefix(`progress:summary:${userId}`);
    this.cache?.invalidatePrefix(`ai:userctx:${userId}`);
    return { deleted: true };
  }
}
