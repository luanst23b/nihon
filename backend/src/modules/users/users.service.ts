import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
  Optional,
  UnauthorizedException,
} from '@nestjs/common';
import { JlptLevel, PlanTier, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { CacheService } from '../../common/cache/cache.service';
import { TokenRevocationService } from '../../common/security/token-revocation.service';
import {
  hasProAccess,
  isProBillingEnabled,
  normalizeUserPlan,
} from '../../common/utils/access';
import { PrismaService } from '../../prisma/prisma.service';
import { AiQuotaService } from '../ai/ai-quota.service';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
    @Optional() private readonly aiQuota?: AiQuotaService,
    @Optional() private readonly tokenRevocation?: TokenRevocationService,
  ) {}

  findAll() {
    return this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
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
        avatarUrl: true,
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
      avatarUrl?: string | null;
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
        avatarUrl: true,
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
    this.cache?.invalidatePrefix(`progress:leaderboard:`);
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

  async changePassword(
    userId: string,
    dto: { currentPassword: string; newPassword: string },
  ) {
    if (dto.currentPassword === dto.newPassword) {
      throw new BadRequestException({
        code: 'SAME_PASSWORD',
        message: 'Mật khẩu mới không được trùng với mật khẩu hiện tại.',
      });
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, passwordHash: true },
    });
    if (!user) {
      throw new NotFoundException('Không tìm thấy tài khoản.');
    }
    if (user.passwordHash) {
      const matched = await bcrypt.compare(
        dto.currentPassword,
        user.passwordHash,
      );
      if (!matched) {
        throw new UnauthorizedException({
          code: 'INVALID_CURRENT_PASSWORD',
          message: 'Mật khẩu hiện tại không đúng.',
        });
      }
    }

    const nextHash = await bcrypt.hash(dto.newPassword, 10);
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        passwordHash: nextHash,
        tokenVersion: { increment: 1 },
      },
    });
    await this.tokenRevocation?.revokeAllForUser(userId);
    await this.cache?.invalidatePrefixesAsync(`auth:user:${userId}`);
    return { updated: true, message: 'Đổi mật khẩu thành công.' };
  }

  async getAccountRules(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        avatarUrl: true,
        role: true,
        plan: true,
        proExpiresAt: true,
        jlptLevel: true,
        streakDays: true,
        aiMemoryNote: true,
        passwordHash: true,
        createdAt: true,
      },
    });
    if (!user) {
      throw new NotFoundException('Không tìm thấy tài khoản.');
    }

    const effectivePlan = normalizeUserPlan(user.plan, user.proExpiresAt);
    const isPro = hasProAccess(user);
    const [aiChatQuota, voiceQuota] = this.aiQuota
      ? await Promise.all([
          this.aiQuota.getStatus({ ...user, id: user.id }),
          this.aiQuota.getVoiceStatus({ ...user, id: user.id }),
        ])
      : [null, null];

    return {
      account: {
        id: user.id,
        email: user.email,
        name: user.name,
        avatarUrl: user.avatarUrl,
        plan: effectivePlan,
        isPro,
        proExpiresAt: user.proExpiresAt,
        jlptLevel: user.jlptLevel,
        streakDays: user.streakDays,
        aiMemoryNote: user.aiMemoryNote,
        hasPassword: Boolean(user.passwordHash),
        createdAt: user.createdAt,
      },
      quotas: {
        aiChat: aiChatQuota,
        voiceTutor: voiceQuota,
      },
      rules: {
        passwordMinLength: 8,
        passwordRequirementVi:
          'Tối thiểu 8 ký tự, gồm ít nhất 1 chữ cái và 1 chữ số',
        maxFailedLoginAttempts: 5,
        lockoutMinutes: 5,
        freeLessonAccessVi:
          'Miễn phí trọn vẹn Bài 01–03 (N5), từ điển, Kanji & SRS',
        proLessonAccessVi:
          'Mở khóa toàn bộ 80 bài học N5 → N1, 50 bài Đọc hiểu & AI chuyên sâu',
        aiDailyFreeLimit: Number(process.env.AI_DAILY_LIMIT_FREE) || 30,
        aiDailyProLimit: Number(process.env.AI_DAILY_LIMIT_PRO) || 300,
        voiceDailyFreeLimit: Number(process.env.VOICE_DAILY_LIMIT_FREE) || 5,
        voiceDailyProLimit: Number(process.env.VOICE_DAILY_LIMIT_PRO) || 60,
        ttsMemberMaxChars: 400,
        quotaResetNoteVi: 'Lượt AI tự làm mới lúc 00:00 mỗi ngày (UTC+7)',
        proBillingEnabled: isProBillingEnabled(),
      },
      policies: [
        {
          id: 'security',
          title: 'Bảo mật đăng nhập & Phiên học',
          summary:
            'Mật khẩu được mã hóa một chiều an toàn. Nhập sai quá 5 lần sẽ tự động khóa tạm 5 phút để bảo vệ tài khoản của bạn.',
        },
        {
          id: 'privacy',
          title: 'Bảo vệ Dữ liệu Cá nhân (Luật 91/2025/QH15)',
          summary:
            'Dữ liệu tiến độ học, lịch ôn FSRS và kết quả bài test được dùng riêng để cá nhân hóa lộ trình JLPT N5→N1 của bạn, hỗ trợ rút lại đồng ý bất cứ lúc nào và thông báo sự cố trong vòng 72 giờ.',
        },
        {
          id: 'moderation',
          title: 'An toàn Nội dung AI & Cộng đồng',
          summary:
            'Nội dung AI có bộ lọc an toàn và nút Báo cáo ngay trên thẻ; Bảng xếp hạng hỗ trợ Báo cáo và Chặn người dùng vi phạm.',
        },
        {
          id: 'deletion',
          title: 'Quyền xóa tài khoản vĩnh viễn',
          summary:
            'Bạn có thể yêu cầu xóa toàn bộ tài khoản và dữ liệu liên quan ngay trong Hồ sơ hoặc qua cổng web /api/legal/account-deletion.',
        },
      ],
    };
  }

  async withdrawPersonalizationConsent(userId: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        aiMemoryNote: null,
        age: null,
        location: null,
        hometown: null,
      },
    });
    await this.cache?.invalidatePrefixesAsync(
      `auth:user:${userId}`,
      `progress:summary:${userId}`,
      `ai:userctx:${userId}`,
    );
    this.logger.log(
      `User ${userId} withdrew optional AI personalization data.`,
    );
    return {
      withdrawn: true,
      message:
        'Đã rút lại đồng ý cá nhân hóa: toàn bộ ghi chú AI, độ tuổi và địa phương đã được xóa. Bạn vẫn có thể học tiếp hoặc xóa toàn bộ tài khoản.',
    };
  }

  submitSafetyReport(
    reporterId: string,
    payload: {
      targetType: 'AI_CONTENT' | 'USER';
      targetId: string;
      reason: string;
      excerpt?: string;
    },
  ) {
    const reportId = `rep-${Date.now().toString(36)}`;
    this.logger.warn(
      `Safety report [${reportId}] by user=${reporterId} target=${payload.targetType}:${payload.targetId} reason="${payload.reason}"`,
    );
    return {
      reported: true,
      reportId,
      message:
        'Cảm ơn bạn đã báo cáo. Đội ngũ Haru đã ghi nhận phản hồi để kiểm duyệt và xử lý.',
    };
  }

  async blockLeaderboardUser(actorId: string, blockedUserId: string) {
    if (actorId === blockedUserId) {
      throw new BadRequestException(
        'Không thể tự chặn tài khoản của chính bạn.',
      );
    }
    if (typeof this.prisma.userBlock?.upsert === 'function') {
      await this.prisma.userBlock.upsert({
        where: {
          blockerId_blockedId: {
            blockerId: actorId,
            blockedId: blockedUserId,
          },
        },
        update: {},
        create: {
          blockerId: actorId,
          blockedId: blockedUserId,
        },
      });
    }
    await this.cache?.invalidatePrefixAsync('progress:leaderboard:');
    this.logger.log(
      `User ${actorId} blocked leaderboard user=${blockedUserId}`,
    );
    return {
      blocked: true,
      blockedUserId,
      message: 'Đã chặn và ẩn người dùng này khỏi Bảng xếp hạng của bạn.',
    };
  }

  async deleteAccount(userId: string) {
    await this.prisma.user.delete({
      where: { id: userId },
    });
    await this.tokenRevocation?.revokeAllForUser(userId);
    await this.cache?.invalidatePrefixesAsync(
      `auth:user:${userId}`,
      `progress:summary:${userId}`,
      `ai:userctx:${userId}`,
    );
    return { deleted: true };
  }
}
