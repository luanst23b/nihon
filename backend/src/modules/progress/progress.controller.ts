import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { JlptLevel, ProgressStatus } from '@prisma/client';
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

const activitySchema = z.object({
  type: z.enum([
    'GAME_OMIKUJI',
    'GAME_BACCARAT',
    'GAME_CHOHAN',
    'GAME_LANTERN',
    'GAME_TOWER',
    'GAME_GATE',
    'VOCAB_CHECKPOINT',
  ]),
  level: z.nativeEnum(JlptLevel).default(JlptLevel.N5),
  targetId: z.string().min(1).max(120),
  score: z.number().int().min(0).max(100),
  passed: z.boolean(),
  avgResponseMs: z.number().int().min(0).max(600_000).optional(),
  weakItems: z.array(z.string().max(120)).max(20).optional(),
  strongItems: z.array(z.string().max(120)).max(20).optional(),
  difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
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

  @UseGuards(JwtAuthGuard)
  @Post('activity')
  recordActivity(
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(activitySchema))
    body: z.infer<typeof activitySchema>,
  ) {
    return this.progressService.recordPracticeActivity(user.id, body);
  }
}
