import { Global, Module } from '@nestjs/common';
import { TokenRevocationService } from '../security/token-revocation.service';
import { RedisService } from './redis.service';

@Global()
@Module({
  providers: [RedisService, TokenRevocationService],
  exports: [RedisService, TokenRevocationService],
})
export class RedisModule {}
