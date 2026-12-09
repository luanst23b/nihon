import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  Optional,
  UnauthorizedException,
} from '@nestjs/common';
import { PlanTier, SubscriptionStatus } from '@prisma/client';
import { z } from 'zod';
import { CacheService } from '../../common/cache/cache.service';
import { timingSafeCompare } from '../../common/security/security.util';
import { PrismaService } from '../../prisma/prisma.service';

export interface ProPlanOption {
  code: 'PRO_MONTHLY' | 'PRO_YEARLY' | 'PRO_LIFETIME';
  name: string;
  priceVnd: number;
  durationDays: number | null;
  badge?: string;
  features: string[];
}

export const PRO_PLANS: ProPlanOption[] = [
  {
    code: 'PRO_MONTHLY',
    name: 'Pro 1 Tháng',
    priceVnd: 99000,
    durationDays: 30,
    features: [
      'Mở khóa toàn bộ 80 bài học N5 → N1 (2.190+ từ vựng & 400 mẫu ngữ pháp)',
      'Mở khóa 1.595+ bài tập tương tác & giải thích chi tiết',
      'Làm không giới hạn 89 bộ đề kiểm tra & thi thử JLPT N5–N1',
      'Ôn tập SRS & đối thoại giọng nói Haru AI không giới hạn',
    ],
  },
  {
    code: 'PRO_YEARLY',
    name: 'Pro 1 Năm',
    priceVnd: 799000,
    durationDays: 365,
    badge: 'Tiết kiệm 33%',
    features: [
      'Toàn bộ quyền lợi gói Pro trong 365 ngày (trọn bộ N5 → N1)',
      'Không giới hạn luyện viết 1.116 Kanji theo Bài & Bộ thủ',
      'Ưu tiên hỗ trợ giải đáp ngữ pháp & luyện nói AI 1–1',
    ],
  },
  {
    code: 'PRO_LIFETIME',
    name: 'Pro Trọn Đời',
    priceVnd: 1490000,
    durationDays: null,
    badge: 'Giá trị nhất',
    features: [
      'Thanh toán 1 lần, sử dụng vĩnh viễn không gia hạn',
      'Sở hữu trọn đời toàn bộ lộ trình 80 bài JLPT N5 → N1 & cập nhật mới',
      'Huy hiệu thành viên trọn đời trên hồ sơ',
    ],
  },
];

export const checkoutSchema = z.object({
  planCode: z.enum(['PRO_MONTHLY', 'PRO_YEARLY', 'PRO_LIFETIME']),
  paymentMethod: z.enum(['VIETQR', 'MOMO', 'CARD']).default('VIETQR'),
  acceptedTerms: z.boolean().optional(),
  termsVersion: z.string().max(40).optional(),
  note: z.string().max(200).optional(),
});

export const reportTransferSchema = z.object({
  senderNote: z.string().max(200).optional(),
});

export const bankWebhookSchema = z.object({
  content: z.string().min(1),
  transferAmount: z.number().positive(),
  transferType: z.enum(['in', 'out']).default('in'),
  referenceCode: z.string().optional(),
});

export type CheckoutDto = z.infer<typeof checkoutSchema>;
export type ReportTransferDto = z.infer<typeof reportTransferSchema>;
export type BankWebhookDto = z.infer<typeof bankWebhookSchema>;

const BANK_CODE = process.env.BANK_CODE || 'MB';
const BANK_NAME = process.env.BANK_NAME || 'MB Bank (Ngân hàng Quân Đội)';
const BANK_ACCOUNT_NO = process.env.BANK_ACCOUNT_NO || '0000000000';
const BANK_ACCOUNT_NAME =
  process.env.BANK_ACCOUNT_NAME || 'HARU PRO ACCOUNT';

@Injectable()
export class BillingService {
  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {}

  getPlans() {
    return PRO_PLANS;
  }

  async getUserBillingStatus(userId: string) {
    const [user, orders] = await Promise.all([
      this.prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, plan: true, proExpiresAt: true },
      }),
      this.prisma.subscriptionOrder.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
    ]);

    return {
      plan: user?.plan ?? PlanTier.FREE,
      proExpiresAt: user?.proExpiresAt ?? null,
      orders,
    };
  }

  async createCheckoutOrder(userId: string, dto: CheckoutDto) {
    const plan = PRO_PLANS.find((p) => p.code === dto.planCode);
    if (!plan) {
      throw new BadRequestException('Gói nâng cấp không hợp lệ');
    }

    if (dto.acceptedTerms === false) {
      throw new BadRequestException(
        'Vui lòng đồng ý với Điều khoản dịch vụ & Chính sách thanh toán trước khi đặt mua',
      );
    }

    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const transferCode = `NIHON-${randomCode}`;
    const consentTag = dto.acceptedTerms
      ? `[Đã đồng ý Điều khoản ${dto.termsVersion || 'VN-2026'} lúc ${new Date().toLocaleString('vi-VN')}]`
      : null;
    const mergedNote =
      [dto.note?.trim(), consentTag].filter(Boolean).join(' · ') || null;

    const order = await this.prisma.subscriptionOrder.create({
      data: {
        userId,
        planCode: plan.code,
        amountVnd: plan.priceVnd,
        paymentMethod: dto.paymentMethod,
        status: SubscriptionStatus.PENDING,
        transferCode,
        note: mergedNote,
      },
    });

    return {
      order,
      paymentInfo: {
        bankName: BANK_NAME,
        accountNo: BANK_ACCOUNT_NO,
        accountName: BANK_ACCOUNT_NAME,
        amountVnd: plan.priceVnd,
        transferContent: transferCode,
        qrImageUrl: `https://img.vietqr.io/image/${BANK_CODE}-${BANK_ACCOUNT_NO}-compact2.png?amount=${plan.priceVnd}&addInfo=${encodeURIComponent(transferCode)}`,
      },
    };
  }

  async reportTransfer(
    userId: string,
    orderId: string,
    dto: ReportTransferDto,
  ) {
    const order = await this.prisma.subscriptionOrder.findUnique({
      where: { id: orderId },
    });
    if (!order) {
      throw new NotFoundException('Không tìm thấy đơn hàng');
    }
    if (order.userId !== userId) {
      throw new ForbiddenException('Bạn không có quyền cập nhật đơn hàng này');
    }
    if (order.status === SubscriptionStatus.ACTIVE) {
      return { order, alreadyActive: true };
    }
    if (order.status === SubscriptionStatus.CANCELLED) {
      throw new BadRequestException('Đơn hàng đã bị hủy, vui lòng tạo đơn mới');
    }

    const timestamp = new Date().toLocaleString('vi-VN');
    const detailNote = dto.senderNote?.trim()
      ? `Đã báo CK (${timestamp}): ${dto.senderNote.trim()}`
      : `Học viên đã báo chuyển khoản lúc ${timestamp} — Chờ Admin đối soát MB Bank ${BANK_ACCOUNT_NO}`;

    const updated = await this.prisma.subscriptionOrder.update({
      where: { id: orderId },
      data: { note: detailNote },
    });

    return { order: updated, alreadyActive: false };
  }

  async cancelPendingOrder(userId: string, orderId: string) {
    const order = await this.prisma.subscriptionOrder.findUnique({
      where: { id: orderId },
    });
    if (!order) {
      throw new NotFoundException('Không tìm thấy đơn hàng');
    }
    if (order.userId !== userId) {
      throw new ForbiddenException('Bạn không có quyền hủy đơn hàng này');
    }
    if (order.status === SubscriptionStatus.ACTIVE) {
      throw new BadRequestException(
        'Đơn hàng đã kích hoạt, vui lòng liên hệ hỗ trợ nếu cần tra soát hoàn tiền',
      );
    }
    if (order.status === SubscriptionStatus.CANCELLED) {
      return { order };
    }
    const cancelled = await this.prisma.subscriptionOrder.update({
      where: { id: orderId },
      data: {
        status: SubscriptionStatus.CANCELLED,
        note: `Học viên chủ động hủy đơn lúc ${new Date().toLocaleString('vi-VN')}`,
      },
    });
    return { order: cancelled };
  }

  async rejectOrder(orderId: string, reason?: string) {
    const order = await this.prisma.subscriptionOrder.findUnique({
      where: { id: orderId },
    });
    if (!order) {
      throw new NotFoundException('Không tìm thấy đơn hàng');
    }
    if (order.status === SubscriptionStatus.ACTIVE) {
      throw new BadRequestException('Không thể hủy đơn hàng đã kích hoạt');
    }
    return this.prisma.subscriptionOrder.update({
      where: { id: orderId },
      data: {
        status: SubscriptionStatus.CANCELLED,
        note:
          reason?.trim() || 'Admin từ chối: chưa nhận được tiền chuyển khoản',
      },
    });
  }

  async handleBankWebhook(
    secretHeader: string | undefined,
    dto: BankWebhookDto,
  ) {
    const expectedSecret = process.env.BANK_WEBHOOK_SECRET;
    if (!expectedSecret) {
      throw new ForbiddenException({
        message: 'Webhook tự động chưa được cấu hình (BANK_WEBHOOK_SECRET)',
        code: 'WEBHOOK_NOT_CONFIGURED',
      });
    }
    const provided = (secretHeader || '').replace(/^Apikey\s+/i, '').trim();
    if (!timingSafeCompare(provided, expectedSecret)) {
      throw new UnauthorizedException('Sai chữ ký xác thực Webhook ngân hàng');
    }
    if (dto.transferType !== 'in') {
      return { matched: false, reason: 'Bỏ qua giao dịch tiền ra' };
    }

    const codeMatch = dto.content.toUpperCase().match(/NIHON-[A-Z0-9]{4,12}/);
    if (!codeMatch) {
      return { matched: false, reason: 'Không tìm thấy mã đơn NIHON-...' };
    }

    const transferCode = codeMatch[0];
    const order = await this.prisma.subscriptionOrder.findUnique({
      where: { transferCode },
    });
    if (!order) {
      return { matched: false, reason: `Không tìm thấy đơn ${transferCode}` };
    }
    if (dto.transferAmount < order.amountVnd) {
      await this.prisma.subscriptionOrder.update({
        where: { id: order.id },
        data: {
          note: `Nhận thiếu tiền qua webhook: ${dto.transferAmount}đ / ${order.amountVnd}đ`,
        },
      });
      return { matched: false, reason: 'Số tiền chuyển khoản chưa đủ' };
    }

    const activated = await this.activateOrder(order.id);
    return { matched: true, transferCode, ...activated };
  }

  calculateNextExpiry(
    currentExpiry: Date | null,
    durationDays: number | null,
    now: Date = new Date(),
  ): Date | null {
    if (durationDays === null) return null;
    const base =
      currentExpiry && currentExpiry.getTime() > now.getTime()
        ? currentExpiry
        : now;
    return new Date(base.getTime() + durationDays * 24 * 60 * 60 * 1000);
  }

  async activateOrder(orderId: string, actorUserId?: string) {
    const order = await this.prisma.subscriptionOrder.findUnique({
      where: { id: orderId },
    });
    if (!order) {
      throw new NotFoundException('Không tìm thấy đơn hàng');
    }
    if (actorUserId && order.userId !== actorUserId) {
      throw new ForbiddenException('Bạn không có quyền xác nhận đơn này');
    }
    if (order.status === SubscriptionStatus.ACTIVE) {
      const user = await this.prisma.user.findUnique({
        where: { id: order.userId },
        select: { id: true, plan: true, proExpiresAt: true },
      });
      return { order, user };
    }

    const plan = PRO_PLANS.find((p) => p.code === order.planCode);
    const user = await this.prisma.user.findUnique({
      where: { id: order.userId },
      select: { proExpiresAt: true },
    });

    const nextExpiry = this.calculateNextExpiry(
      user?.proExpiresAt ?? null,
      plan?.durationDays ?? 30,
    );

    const [updatedOrder, updatedUser] = await this.prisma.$transaction([
      this.prisma.subscriptionOrder.update({
        where: { id: order.id },
        data: { status: SubscriptionStatus.ACTIVE, paidAt: new Date() },
      }),
      this.prisma.user.update({
        where: { id: order.userId },
        data: { plan: PlanTier.PRO, proExpiresAt: nextExpiry },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          plan: true,
          proExpiresAt: true,
        },
      }),
    ]);

    this.cache?.invalidatePrefix(`auth:user:${order.userId}`);
    this.cache?.invalidatePrefix(`progress:summary:${order.userId}`);

    return { order: updatedOrder, user: updatedUser };
  }

  listAllOrdersAdmin() {
    return this.prisma.subscriptionOrder.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, email: true, name: true, plan: true } },
      },
    });
  }
}
