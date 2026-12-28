import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { z } from 'zod';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { hasProAccess } from '../../common/utils/access';
import { type FsrsRating } from './fsrs';
import { SrsService } from './srs.service';

const reviewSchema = z.object({
  vocabId: z.string().min(1),
  quality: z.number().refine((v): v is FsrsRating => [0, 3, 4, 5].includes(v), {
    message: 'quality phải là 0, 3, 4 hoặc 5',
  }),
});

@UseGuards(JwtAuthGuard)
@Controller('srs')
export class SrsController {
  constructor(private readonly srsService: SrsService) {}

  @Get('due')
  due(@CurrentUser() user: AuthUser, @Query('limit') limit?: string) {
    return this.srsService.getDueCards(user.id, Number(limit) || 20);
  }

  @Get('forecast')
  forecast(@CurrentUser() user: AuthUser) {
    return this.srsService.getMemoryForecast(user.id);
  }

  @Post('enroll/:lessonId')
  enroll(@CurrentUser() user: AuthUser, @Param('lessonId') lessonId: string) {
    return this.srsService.enrollLessonVocabulary(
      user.id,
      lessonId,
      hasProAccess(user),
    );
  }

  @Post('enroll-level/:level')
  enrollLevel(
    @CurrentUser() user: AuthUser,
    @Param('level') level: string,
    @Query('limit') limit?: string,
    @Query('includeLessons') includeLessons?: string,
  ) {
    return this.srsService.enrollLevelVocabulary(user.id, level, {
      hasPro: hasProAccess(user),
      limit: limit !== undefined ? Number(limit) : undefined,
      includeLessons: includeLessons === 'true',
    });
  }

  @Post('review')
  review(
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(reviewSchema))
    body: z.infer<typeof reviewSchema>,
  ) {
    return this.srsService.reviewCard(user.id, body.vocabId, body.quality);
  }
}
