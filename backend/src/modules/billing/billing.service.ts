import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
  Optional,
  UnauthorizedException,
} from '@nestjs/common';
import { PlanTier, SubscriptionStatus } from '@prisma/client';
import { z } from 'zod';
import { CacheService } from '../../common/cache/cache.service';
import { timingSafeCompare } from '../../common/security/security.util';
import {
  isProBillingEnabled,
  normalizeUserPlan,
} from '../../common/utils/access';
import { PrismaService } from '../../prisma/prisma.service';
import { RevenueCatIapProvider } from './revenuecat.provider';

export interface ProPlanOption {
  code: 'PRO_MONTHLY' | 'PRO_YEARLY';
  name: string;
  priceVnd: number;
  durationDays: number;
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
      'Mở khóa toàn bộ 80 bài học N5 → N1 (7.871 từ vựng & 828 mẫu ngữ pháp)',
      'Mở khóa 50 bài Đọc hiểu (mở sẵn 5 bài N5) & 350 câu Luyện dịch Việt → Nhật',
      'Mở khóa 2.630+ bài tập tương tác & 95 bộ đề thi JLPT N5–N1',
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
      'Trọn bộ 50 bài Đọc hiểu Trường văn (mở sẵn 5 bài N5) & 350 câu Luyện dịch + AI Sensei',
      'Không giới hạn luyện viết 2.161 Kanji theo Bài & Bộ thủ',
      'Ưu tiên hỗ trợ giải đáp ngữ pháp & luyện nói AI 1–1',
    ],
  },
];

export const checkoutSchema = z.object({
  planCode: z.string().trim().min(1, 'Vui lòng chọn gói nâng cấp'),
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

export const sepayWebhookSchema = z.object({
  id: z
    .union([z.number(), z.string()])
    .transform((v) => String(v).trim())
    .refine((v) => v.length > 0, 'Mã giao dịch SePay không hợp lệ'),
  gateway: z.string().max(100).optional(),
  transactionDate: z.string().max(64).optional(),
  accountNumber: z.string().max(64).optional(),
  subAccount: z.string().max(64).nullable().optional(),
  code: z.string().max(128).nullable().optional(),
  content: z.string().max(2000).optional().default(''),
  transferType: z.string().max(16).optional().default('in'),
  description: z.string().max(2000).nullable().optional(),
  transferAmount: z.coerce.number().nonnegative(),
  referenceCode: z.string().max(128).nullable().optional(),
  accumulated: z.coerce.number().optional(),
});

export type CheckoutDto = z.infer<typeof checkoutSchema>;
export type ReportTransferDto = z.infer<typeof reportTransferSchema>;
export type BankWebhookDto = z.infer<typeof bankWebhookSchema>;
export type SepayWebhookDto = z.infer<typeof sepayWebhookSchema>;

export interface PublicBankInfo {
  bankCode: string;
  bankName: string;
  accountNo: string;
  accountName: string;
}

@Injectable()
export class BillingService {
  private readonly logger = new Logger(BillingService.name);

  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
    @Optional() private readonly revenueCat?: RevenueCatIapProvider,
  ) {}

  getBankConfig(): PublicBankInfo {
    const bankCode =
      process.env.SEPAY_BANK_CODE?.trim() ||
      process.env.BANK_CODE?.trim() ||
      'MB';
    const bankName =
      process.env.BANK_NAME?.trim() || 'MB Bank (Ngân hàng Quân Đội)';
    const accountNo =
      process.env.SEPAY_ACCOUNT_NUMBER?.trim() ||
      process.env.BANK_ACCOUNT_NO?.trim() ||
      '0000000000';
    const accountName =
      process.env.SEPAY_ACCOUNT_NAME?.trim() ||
      process.env.BANK_ACCOUNT_NAME?.trim() ||
      'HARU JAPANESE PRO';
    return { bankCode, bankName, accountNo, accountName };
  }

  private extractOrderTransferCode(rawText: string): string | null {
    const normalized = rawText.toUpperCase();
    const match = normalized.match(
      /(?:^|[^A-Z0-9])NIHON-?([A-Z0-9]{4,12})(?=$|[^A-Z0-9])/,
    );
    return match ? `NIHON-${match[1]}` : null;
  }

  private normalizeAccountNumber(raw?: string | null): string {
    return (raw || '').replace(/[^A-Z0-9]/gi, '').toUpperCase();
  }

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
      plan: normalizeUserPlan(user?.plan ?? PlanTier.FREE, user?.proExpiresAt),
      proExpiresAt: user?.proExpiresAt ?? null,
      orders,
    };
  }

  private resolveDurationDays(planCode: string): number | null {
    if (planCode === 'PRO_YEARLY') return 365;
    if (planCode === 'PRO_MONTHLY') return 30;
    const plan = PRO_PLANS.find((p) => p.code === planCode);
    if (plan) return plan.durationDays;
    if (planCode === 'PRO_LIFETIME' || planCode === 'LIFETIME') return null;
    return 30;
  }

  async createCheckoutOrder(userId: string, dto: CheckoutDto) {
    const normalizedPlanCode = dto.planCode.trim().toUpperCase();
    if (
      normalizedPlanCode === 'LIFETIME' ||
      normalizedPlanCode === 'PRO_LIFETIME'
    ) {
      throw new BadRequestException({
        message: 'Gói Pro Trọn Đời đã ngừng cung cấp',
        code: 'LIFETIME_PLAN_DISCONTINUED',
      });
    }

    const plan = PRO_PLANS.find((p) => p.code === normalizedPlanCode);
    if (!plan) {
      throw new BadRequestException({
        message: 'Gói nâng cấp không hợp lệ',
        code: 'INVALID_PLAN_CODE',
      });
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

    const bank = this.getBankConfig();
    return {
      order,
      paymentInfo: {
        bankName: bank.bankName,
        accountNo: bank.accountNo,
        accountName: bank.accountName,
        amountVnd: plan.priceVnd,
        transferContent: transferCode,
        qrImageUrl: `https://img.vietqr.io/image/${bank.bankCode}-${bank.accountNo}-compact2.png?amount=${plan.priceVnd}&addInfo=${encodeURIComponent(transferCode)}`,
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

    const bank = this.getBankConfig();
    const timestamp = new Date().toLocaleString('vi-VN');
    const detailNote = dto.senderNote?.trim()
      ? `Đã báo CK (${timestamp}): ${dto.senderNote.trim()}`
      : `Học viên đã báo chuyển khoản lúc ${timestamp} — Chờ Admin đối soát ${bank.bankName} ${bank.accountNo}`;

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

    if (
      order.status === SubscriptionStatus.CANCELLED ||
      order.status === SubscriptionStatus.EXPIRED
    ) {
      return {
        matched: false,
        reason: 'Đơn hàng đã bị hủy hoặc hết hạn',
      };
    }

    if (order.status === SubscriptionStatus.ACTIVE) {
      const user = await this.prisma.user.findUnique({
        where: { id: order.userId },
        select: { id: true, plan: true, proExpiresAt: true },
      });
      return { matched: true, duplicate: true, transferCode, order, user };
    }

    const txResult = await this.prisma.$transaction(async (tx) => {
      const claimed = await tx.subscriptionOrder.updateMany({
        where: {
          id: order.id,
          status: SubscriptionStatus.PENDING,
        },
        data: {
          status: SubscriptionStatus.ACTIVE,
          paidAt: new Date(),
          gateway: 'BANK_WEBHOOK',
          referenceCode: dto.referenceCode || null,
        },
      });

      if (claimed.count === 0) {
        const latestOrder = await tx.subscriptionOrder.findUnique({
          where: { id: order.id },
        });
        return { duplicate: true, order: latestOrder, user: null };
      }

      const currentUser = await tx.user.findUnique({
        where: { id: order.userId },
        select: { proExpiresAt: true },
      });
      const nextExpiry = this.calculateNextExpiry(
        currentUser?.proExpiresAt ?? null,
        this.resolveDurationDays(order.planCode),
      );

      const updatedUser = await tx.user.update({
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
      });
      const updatedOrder = await tx.subscriptionOrder.findUnique({
        where: { id: order.id },
      });
      return { duplicate: false, order: updatedOrder, user: updatedUser };
    });

    if (!txResult.duplicate) {
      await this.cache?.invalidatePrefixesAsync(
        `auth:user:${order.userId}`,
        `progress:summary:${order.userId}`,
      );
    }

    return {
      matched: true,
      transferCode,
      duplicate: txResult.duplicate,
      order: txResult.order,
      user: txResult.user,
    };
  }

  async handleSepayWebhook(
    authHeader: string | undefined,
    dto: SepayWebhookDto,
  ) {
    const expectedSecret = process.env.SEPAY_WEBHOOK_SECRET?.trim();
    if (!expectedSecret) {
      throw new UnauthorizedException({
        message: 'SePay webhook chưa được cấu hình khóa xác thực',
        code: 'SEPAY_WEBHOOK_UNAUTHORIZED',
      });
    }

    const headerMatch = (authHeader || '').trim().match(/^Apikey\s+(.+)$/i);
    const providedSecret = headerMatch?.[1]?.trim() || '';
    if (!providedSecret || !timingSafeCompare(providedSecret, expectedSecret)) {
      throw new UnauthorizedException({
        message: 'Sai khóa xác thực Apikey SePay Webhook',
        code: 'SEPAY_WEBHOOK_UNAUTHORIZED',
      });
    }

    if (dto.transferType.toLowerCase() !== 'in') {
      return {
        success: true,
        ignored: true,
        reason: 'Bỏ qua giao dịch tiền ra',
      };
    }

    const expectedAccount = this.normalizeAccountNumber(
      process.env.SEPAY_ACCOUNT_NUMBER,
    );
    if (expectedAccount) {
      const incomingAccount = this.normalizeAccountNumber(dto.accountNumber);
      if (incomingAccount !== expectedAccount) {
        this.logger.warn(
          `SePay webhook account mismatch: received=${dto.accountNumber ?? 'empty'}`,
        );
        return {
          success: true,
          ignored: true,
          reason: 'Số tài khoản nhận không khớp cấu hình',
        };
      }
    }

    const sepayTransactionId = dto.id;
    const existingByTx = await this.prisma.subscriptionOrder.findUnique({
      where: { sepayTransactionId },
    });
    if (existingByTx) {
      return {
        success: true,
        matched: true,
        duplicate: true,
        transferCode: existingByTx.transferCode,
        order: existingByTx,
      };
    }

    const combinedText = [dto.code, dto.content, dto.description]
      .filter(Boolean)
      .join(' ');
    const transferCode = this.extractOrderTransferCode(combinedText);
    if (!transferCode) {
      this.logger.warn(
        `SePay webhook tx=${sepayTransactionId} could not extract order code from content="${dto.content}"`,
      );
      return {
        success: true,
        matched: false,
        reason: 'Không tìm thấy mã đơn NIHON-...',
      };
    }

    const order = await this.prisma.subscriptionOrder.findUnique({
      where: { transferCode },
    });
    if (!order) {
      this.logger.warn(
        `SePay webhook tx=${sepayTransactionId} matched code=${transferCode} but order not found`,
      );
      return {
        success: true,
        matched: false,
        transferCode,
        reason: `Không tìm thấy đơn ${transferCode}`,
      };
    }

    if (order.status === SubscriptionStatus.ACTIVE) {
      return {
        success: true,
        matched: true,
        duplicate: true,
        transferCode,
        order,
      };
    }

    if (dto.transferAmount < order.amountVnd) {
      const shortfallNote = `Nhận thiếu tiền qua SePay (${sepayTransactionId}): ${dto.transferAmount.toLocaleString('vi-VN')}đ / ${order.amountVnd.toLocaleString('vi-VN')}đ`;
      await this.prisma.subscriptionOrder.update({
        where: { id: order.id },
        data: {
          gateway: dto.gateway || 'SEPAY',
          referenceCode: dto.referenceCode || null,
          note: shortfallNote,
        },
      });
      this.logger.warn(
        `SePay webhook shortfall order=${order.id} code=${transferCode} amount=${dto.transferAmount} expected=${order.amountVnd}`,
      );
      return {
        success: true,
        matched: false,
        underpaid: true,
        transferCode,
        reason: 'Số tiền chuyển khoản chưa đủ',
      };
    }

    const txResult = await this.prisma.$transaction(async (tx) => {
      const txExisting = await tx.subscriptionOrder.findUnique({
        where: { sepayTransactionId },
      });
      if (txExisting) {
        return { duplicate: true, order: txExisting, user: null };
      }

      const freshOrder = await tx.subscriptionOrder.findUnique({
        where: { id: order.id },
      });
      if (!freshOrder || freshOrder.status === SubscriptionStatus.ACTIVE) {
        return {
          duplicate: true,
          cancelledOrder: false,
          order: freshOrder,
          user: null,
        };
      }
      if (freshOrder.status !== SubscriptionStatus.PENDING) {
        return {
          duplicate: false,
          cancelledOrder: true,
          order: freshOrder,
          user: null,
        };
      }

      const claimed = await tx.subscriptionOrder.updateMany({
        where: {
          id: freshOrder.id,
          status: SubscriptionStatus.PENDING,
        },
        data: {
          status: SubscriptionStatus.ACTIVE,
          paidAt: new Date(),
          sepayTransactionId,
          gateway: dto.gateway || 'SEPAY',
          referenceCode: dto.referenceCode || null,
          note: `SePay xác nhận tự động (${sepayTransactionId}): +${dto.transferAmount.toLocaleString('vi-VN')}đ`,
        },
      });

      if (claimed.count === 0) {
        const latestOrder = await tx.subscriptionOrder.findUnique({
          where: { id: freshOrder.id },
        });
        return { duplicate: true, order: latestOrder, user: null };
      }

      const currentUser = await tx.user.findUnique({
        where: { id: freshOrder.userId },
        select: { proExpiresAt: true },
      });
      const nextExpiry = this.calculateNextExpiry(
        currentUser?.proExpiresAt ?? null,
        this.resolveDurationDays(freshOrder.planCode),
      );

      const updatedUser = await tx.user.update({
        where: { id: freshOrder.userId },
        data: { plan: PlanTier.PRO, proExpiresAt: nextExpiry },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          plan: true,
          proExpiresAt: true,
        },
      });

      const updatedOrder = await tx.subscriptionOrder.findUnique({
        where: { id: freshOrder.id },
      });

      return {
        duplicate: false,
        cancelledOrder: false,
        order: updatedOrder,
        user: updatedUser,
      };
    });

    if (txResult.cancelledOrder) {
      this.logger.warn(
        `SePay webhook skipped non-PENDING order=${order.id} code=${transferCode} status=${txResult.order?.status}`,
      );
      return {
        success: true,
        matched: false,
        cancelledOrder: true,
        transferCode,
        reason: 'Đơn hàng đã bị hủy hoặc hết hạn',
      };
    }

    if (!txResult.duplicate) {
      await this.cache?.invalidatePrefixesAsync(
        `auth:user:${order.userId}`,
        `progress:summary:${order.userId}`,
      );
    }

    return {
      success: true,
      matched: true,
      duplicate: txResult.duplicate,
      transferCode,
      order: txResult.order,
      user: txResult.user,
    };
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

    const user = await this.prisma.user.findUnique({
      where: { id: order.userId },
      select: { proExpiresAt: true },
    });

    const nextExpiry = this.calculateNextExpiry(
      user?.proExpiresAt ?? null,
      this.resolveDurationDays(order.planCode),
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

    await this.cache?.invalidatePrefixesAsync(
      `auth:user:${order.userId}`,
      `progress:summary:${order.userId}`,
    );

    return { order: updatedOrder, user: updatedUser };
  }

  async getMobileEntitlement(userId: string) {
    const gateway = this.revenueCat ?? new RevenueCatIapProvider();
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, plan: true, proExpiresAt: true },
    });
    const effectivePlan = normalizeUserPlan(
      user?.plan ?? PlanTier.FREE,
      user?.proExpiresAt ?? null,
    );
    const billingEnforced = isProBillingEnabled();
    const isPro = !billingEnforced || effectivePlan === PlanTier.PRO;

    return {
      plan: effectivePlan,
      isPro,
      billingEnforced,
      proExpiresAt: user?.proExpiresAt ?? null,
      provider: gateway.providerName,
      iapConfigured: gateway.isConfigured(),
      products: gateway.getProductCatalog(),
    };
  }

  async syncRevenueCatEntitlement(userId: string) {
    const secretKey = process.env.REVENUECAT_SECRET_API_KEY?.trim();
    if (!secretKey) {
      return this.getMobileEntitlement(userId);
    }

    try {
      const res = await fetch(
        `https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(userId)}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${secretKey}`,
            Accept: 'application/json',
          },
          signal: AbortSignal.timeout(6_000),
        },
      );
      if (!res.ok) {
        this.logger.warn(
          `RevenueCat subscriber sync HTTP ${res.status} for user=${userId}`,
        );
        return this.getMobileEntitlement(userId);
      }

      const body = (await res.json()) as {
        subscriber?: {
          entitlements?: Record<
            string,
            { expires_date?: string | null; product_identifier?: string }
          >;
        };
      };
      const entitlements = body.subscriber?.entitlements ?? {};
      const nowMs = Date.now();
      const activeEntries = Object.values(entitlements).filter((ent) => {
        if (!ent.expires_date) return true;
        const expMs = Date.parse(ent.expires_date);
        return Number.isFinite(expMs) && expMs > nowMs;
      });

      if (activeEntries.length > 0) {
        const latestExpMs = activeEntries.reduce<number | null>((best, ent) => {
          if (!ent.expires_date) return best;
          const ms = Date.parse(ent.expires_date);
          if (!Number.isFinite(ms)) return best;
          return best === null || ms > best ? ms : best;
        }, null);
        const nextExpiry =
          latestExpMs !== null
            ? new Date(latestExpMs)
            : this.calculateNextExpiry(null, 30);

        await this.prisma.user.update({
          where: { id: userId },
          data: {
            plan: PlanTier.PRO,
            proExpiresAt: nextExpiry,
          },
        });
        await this.cache?.invalidatePrefixesAsync(
          `auth:user:${userId}`,
          `progress:summary:${userId}`,
        );
      }
    } catch (err) {
      this.logger.warn(
        `RevenueCat sync failed for user=${userId}: ${String(err)}`,
      );
    }

    return this.getMobileEntitlement(userId);
  }

  async handleRevenueCatWebhook(
    authHeader: string | undefined,
    payload: unknown,
  ) {
    const gateway = this.revenueCat ?? new RevenueCatIapProvider();
    gateway.verifyWebhookAuth(authHeader);

    const ev = gateway.parseWebhookEvent(payload);
    const isRefundCancellation =
      ev?.kind === 'CANCELLATION' && ev.cancelReason === 'CUSTOMER_SUPPORT';
    if (
      !ev ||
      ev.kind === 'IGNORE' ||
      (ev.kind === 'CANCELLATION' && !isRefundCancellation) ||
      ev.kind === 'UNCANCELLATION'
    ) {
      return {
        success: true,
        ignored: true,
        kind: ev?.kind ?? 'IGNORE',
      };
    }

    if (
      process.env.NODE_ENV === 'production' &&
      process.env.ALLOW_IAP_SANDBOX_WEBHOOK !== 'true' &&
      ev.environment === 'SANDBOX'
    ) {
      this.logger.warn(
        `Rejected RevenueCat SANDBOX webhook in production for tx=${ev.transactionId} user=${ev.userId}`,
      );
      return {
        success: true,
        ignored: true,
        reason: 'SANDBOX_REJECTED_IN_PRODUCTION',
      };
    }

    const user = await this.prisma.user.findUnique({
      where: { id: ev.userId },
      select: { id: true, plan: true, proExpiresAt: true },
    });
    if (!user) {
      this.logger.warn(
        `RevenueCat webhook skipped: user ${ev.userId} not found`,
      );
      return {
        success: true,
        ignored: true,
        reason: 'USER_NOT_FOUND',
      };
    }

    if (ev.kind === 'EXPIRATION' || isRefundCancellation) {
      await this.prisma.user.update({
        where: { id: user.id },
        data: { plan: PlanTier.FREE },
      });
      await this.cache?.invalidatePrefixesAsync(
        `auth:user:${user.id}`,
        `progress:summary:${user.id}`,
      );
      return {
        success: true,
        expired: ev.kind === 'EXPIRATION',
        refunded: isRefundCancellation,
        userId: user.id,
      };
    }

    const idempotencyKey = `rc:${ev.transactionId}`;
    try {
      const txResult = await this.prisma.$transaction(async (tx) => {
        const existing = await tx.subscriptionOrder.findUnique({
          where: { sepayTransactionId: idempotencyKey },
        });
        if (existing) {
          return { duplicate: true, order: existing, user: null };
        }

        const freshUser = await tx.user.findUnique({
          where: { id: user.id },
          select: { proExpiresAt: true },
        });
        const calculatedExpiry = this.calculateNextExpiry(
          freshUser?.proExpiresAt ?? null,
          ev.durationDays,
        );
        const storeExpiry =
          ev.expiresAtMs && ev.expiresAtMs > Date.now()
            ? new Date(ev.expiresAtMs)
            : null;
        const nextExpiry =
          storeExpiry &&
          (!calculatedExpiry ||
            storeExpiry.getTime() > calculatedExpiry.getTime())
            ? storeExpiry
            : calculatedExpiry;

        const transferCode = `RC-${
          ev.transactionId
            .replace(/[^A-Za-z0-9]/g, '')
            .slice(0, 16)
            .toUpperCase() || Date.now().toString(36).toUpperCase()
        }`;

        const order = await tx.subscriptionOrder.create({
          data: {
            userId: user.id,
            planCode: ev.planCode,
            amountVnd: ev.amountVndEquivalent,
            paymentMethod: ev.store,
            status: SubscriptionStatus.ACTIVE,
            transferCode,
            sepayTransactionId: idempotencyKey,
            gateway: 'REVENUECAT',
            referenceCode: ev.productId,
            paidAt: new Date(),
            note: `IAP ${ev.kind} (${ev.store}) · ${ev.productId}`,
          },
        });

        const updatedUser = await tx.user.update({
          where: { id: user.id },
          data: { plan: PlanTier.PRO, proExpiresAt: nextExpiry },
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
            plan: true,
            proExpiresAt: true,
          },
        });

        return { duplicate: false, order, user: updatedUser };
      });

      if (!txResult.duplicate) {
        await this.cache?.invalidatePrefixesAsync(
          `auth:user:${user.id}`,
          `progress:summary:${user.id}`,
        );
      }

      return {
        success: true,
        duplicate: txResult.duplicate,
        order: txResult.order,
        user: txResult.user,
      };
    } catch (err) {
      if ((err as { code?: string })?.code === 'P2002') {
        const existing = await this.prisma.subscriptionOrder.findUnique({
          where: { sepayTransactionId: idempotencyKey },
        });
        return {
          success: true,
          duplicate: true,
          order: existing,
          user: null,
        };
      }
      throw err;
    }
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
