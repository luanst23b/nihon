import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { isProBillingEnabled } from '../../common/utils/access';
import {
  bankWebhookSchema,
  BillingService,
  checkoutSchema,
  reportTransferSchema,
  sepayWebhookSchema,
} from './billing.service';
import type {
  BankWebhookDto,
  CheckoutDto,
  ReportTransferDto,
  SepayWebhookDto,
} from './billing.service';

@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Get('config')
  config() {
    const proPaymentsEnabled = isProBillingEnabled();
    return {
      proPaymentsEnabled,
      freeAccessOpen: !proPaymentsEnabled,
      paymentBank: this.billingService.getBankConfig(),
    };
  }

  @Get('plans')
  plans() {
    return this.billingService.getPlans();
  }

  @UseGuards(JwtAuthGuard)
  @Get('status')
  status(@CurrentUser() user: AuthUser) {
    return this.billingService.getUserBillingStatus(user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('entitlement')
  entitlement(@CurrentUser() user: AuthUser) {
    return this.billingService.getMobileEntitlement(user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('revenuecat/sync')
  @HttpCode(HttpStatus.OK)
  syncRevenueCat(@CurrentUser() user: AuthUser) {
    return this.billingService.syncRevenueCatEntitlement(user.id);
  }

  @Post('webhooks/revenuecat')
  @HttpCode(HttpStatus.OK)
  revenueCatWebhook(
    @Headers('authorization') authHeader: string | undefined,
    @Body() payload: unknown,
  ) {
    return this.billingService.handleRevenueCatWebhook(authHeader, payload);
  }

  @UseGuards(JwtAuthGuard)
  @Post('checkout')
  checkout(
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(checkoutSchema)) dto: CheckoutDto,
  ) {
    if (!isProBillingEnabled()) {
      throw new ForbiddenException({
        message: 'Cổng thanh toán Haru Pro hiện đang bảo trì tạm thời.',
        code: 'BILLING_PAUSED',
      });
    }
    return this.billingService.createCheckoutOrder(user.id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Post('orders/:id/report-transfer')
  reportTransfer(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(reportTransferSchema)) dto: ReportTransferDto,
  ) {
    return this.billingService.reportTransfer(user.id, id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Post('orders/:id/cancel')
  cancelOrder(@Param('id') id: string, @CurrentUser() user: AuthUser) {
    return this.billingService.cancelPendingOrder(user.id, id);
  }

  // Disabled self-activation: Pro is ONLY granted after Admin verifies receipt or signed bank webhook confirms transfer
  @UseGuards(JwtAuthGuard)
  @Post('orders/:id/confirm')
  confirm() {
    throw new ForbiddenException({
      message:
        'Không thể tự kích hoạt Pro khi chưa nhận được tiền. Vui lòng chuyển khoản đúng mã QR đơn hàng để hệ thống SePay hoặc Admin xác nhận.',
      code: 'ADMIN_VERIFICATION_REQUIRED',
    });
  }

  @Post('webhook/bank')
  bankWebhook(
    @Headers('authorization') authHeader: string | undefined,
    @Headers('x-webhook-secret') secretHeader: string | undefined,
    @Body(new ZodValidationPipe(bankWebhookSchema)) dto: BankWebhookDto,
  ) {
    return this.billingService.handleBankWebhook(
      secretHeader || authHeader,
      dto,
    );
  }

  @Post('webhooks/sepay')
  @HttpCode(HttpStatus.OK)
  sepayWebhook(
    @Headers('authorization') authHeader: string | undefined,
    @Body(new ZodValidationPipe(sepayWebhookSchema)) dto: SepayWebhookDto,
  ) {
    return this.billingService.handleSepayWebhook(authHeader, dto);
  }
}
