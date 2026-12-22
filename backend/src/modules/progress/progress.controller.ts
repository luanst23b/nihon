import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ProgressStatus } from '@prisma/client';
import { z } from 'zod';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import {
  JwtAuthGuard,
  OptionalJwtAuthGuard,
} from '../../common/guards/jwt-auth.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { ProgressService } from './progress.service';

const completeSchema = z.object({
  lessonId: z.string().min(1),
  status: z.nativeEnum(ProgressStatus).default(ProgressStatus.COMPLETED),
});

@Controller('progress')
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  @UseGuards(JwtAuthGuard)
  @Get('summary')
  summary(@CurrentUser() user: AuthUser) {
    return this.progressService.getSummary(user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('daily-plan')
  dailyPlan(@CurrentUser() user: AuthUser) {
    return this.progressService.getDailyPlan(user.id);
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get('leaderboard')
  leaderboard(
    @Query('level') level?: string,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.progressService.getLeaderboard({
      level,
      currentUserId: user?.id,
    });
  }

  @UseGuards(JwtAuthGuard)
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
