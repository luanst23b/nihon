import { Module } from '@nestjs/common';
import { BillingController } from './billing.controller';
import { BillingService } from './billing.service';
import { RevenueCatIapProvider } from './revenuecat.provider';

@Module({
  controllers: [BillingController],
  providers: [BillingService, RevenueCatIapProvider],
  exports: [BillingService, RevenueCatIapProvider],
})
export class BillingModule {}
