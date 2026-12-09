import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ProgressStatus } from '@prisma/client';
import { z } from 'zod';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { ProgressService } from './progress.service';

const completeSchema = z.object({
  lessonId: z.string().min(1),
  status: z.nativeEnum(ProgressStatus).default(ProgressStatus.COMPLETED),
});

@UseGuards(JwtAuthGuard)
@Controller('progress')
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @Get('summary')
  summary(@CurrentUser() user: AuthUser) {
    return this.progressService.getSummary(user.id);
  }

  @Get('daily-plan')
  dailyPlan(@CurrentUser() user: AuthUser) {
    return this.progressService.getDailyPlan(user.id);
  }

  @Post('complete')
  complete(
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(completeSchema))
    body: z.infer<typeof completeSchema>,
  ) {
    return this.progressService.markLessonStatus(
      user.id,
      body.lessonId,
      body.status,
    );
  }
}
