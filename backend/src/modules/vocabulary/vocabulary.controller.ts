import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JlptLevel } from '@prisma/client';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { hasProAccess } from '../../common/utils/access';
import { VocabularyService } from './vocabulary.service';

@Controller('vocabulary')
export class VocabularyController {
  constructor(private readonly vocabService: VocabularyService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get('filters')
  filters(
    @Query('level') level?: JlptLevel,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.vocabService.getLessonFilters(level, hasProAccess(user));
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get()
  list(
    @Query('level') level?: JlptLevel,
    @Query('lessonId') lessonId?: string,
    @Query('lessonOrder') lessonOrder?: string,
    @Query('q') q?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.vocabService.findAll({
      level,
      lessonId,
      lessonOrder,
      q,
      page,
      limit,
      hasPro: hasProAccess(user),
    });
  }
}
