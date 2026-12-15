import { Module } from '@nestjs/common';
import { AiQuotaService } from './ai-quota.service';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';
import { VoiceSessionService } from './voice-session.service';
import { VoiceTutorService } from './voice-tutor.service';

@Module({
  controllers: [AiController],
  providers: [
    AiService,
    AiQuotaService,
    VoiceSessionService,
    VoiceTutorService,
  ],
  exports: [AiService, AiQuotaService, VoiceTutorService],
})
export class AiModule {}
