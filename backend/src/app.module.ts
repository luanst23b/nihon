import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import type { Request } from 'express';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppCacheModule } from './common/cache/cache.module';
import { RedisModule } from './common/redis/redis.module';
import { AdminModule } from './modules/admin/admin.module';
import { AiModule } from './modules/ai/ai.module';
import { AudioModule } from './modules/audio/audio.module';
import { AuthModule } from './modules/auth/auth.module';
import { BillingModule } from './modules/billing/billing.module';
import { GrammarModule } from './modules/grammar/grammar.module';
import { KanjiModule } from './modules/kanji/kanji.module';
import { LegalModule } from './modules/legal/legal.module';
import { ReadingModule } from './modules/reading/reading.module';
import { LessonsModule } from './modules/lessons/lessons.module';
import { ProgressModule } from './modules/progress/progress.module';
import { SearchModule } from './modules/search/search.module';
import { SrsModule } from './modules/srs/srs.module';
import { TestsModule } from './modules/tests/tests.module';
import { UploadsModule } from './modules/uploads/uploads.module';
import { UsersModule } from './modules/users/users.module';
import { VocabularyModule } from './modules/vocabulary/vocabulary.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          name: 'short',
          ttl: 1000,
          limit: process.env.NODE_ENV === 'test' ? 2000 : 25,
        },
        {
          name: 'medium',
          ttl: 60_000,
          limit: process.env.NODE_ENV === 'test' ? 10000 : 300,
        },
      ],
      skipIf: (context) => {
        const req = context.switchToHttp().getRequest<Request>();
        const path = req?.originalUrl || req?.url || '';
        return path.startsWith('/api/health') || path.startsWith('/api/ping');
      },
    }),
    RedisModule,
    AppCacheModule,
    PrismaModule,
    AuthModule,
    UsersModule,
    LessonsModule,
    VocabularyModule,
    KanjiModule,
    GrammarModule,
    ReadingModule,
    SearchModule,
    SrsModule,
    TestsModule,
    ProgressModule,
    UploadsModule,
    AdminModule,
    AiModule,
    AudioModule,
    BillingModule,
    LegalModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
