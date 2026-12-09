import { Module } from '@nestjs/common';
import { BillingModule } from '../billing/billing.module';
import { GrammarModule } from '../grammar/grammar.module';
import { KanjiModule } from '../kanji/kanji.module';
import { LessonsModule } from '../lessons/lessons.module';
import { UsersModule } from '../users/users.module';
import { VocabularyModule } from '../vocabulary/vocabulary.module';
import { AdminController } from './admin.controller';

@Module({
  imports: [
    LessonsModule,
    VocabularyModule,
    KanjiModule,
    GrammarModule,
    UsersModule,
    BillingModule,
  ],
  controllers: [AdminController],
})
export class AdminModule {}
