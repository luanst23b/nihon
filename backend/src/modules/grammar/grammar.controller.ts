import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JlptLevel } from '@prisma/client';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { hasProAccess } from '../../common/utils/access';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { checkExerciseSchema, GrammarService } from './grammar.service';
import type { CheckExerciseDto } from './grammar.service';

@Controller('grammar')
export class GrammarController {
  constructor(private readonly grammarService: GrammarService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get('filters')
  filters(
    @Query('level') level?: JlptLevel,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.grammarService.getLessonFilters(level, hasProAccess(user));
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
    return this.grammarService.findAll({
      level,
      lessonId,
      lessonOrder,
      q,
      page,
      limit,
      hasPro: hasProAccess(user),
    });
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get('exercises/practice')
  practice(
    @Query('level') level?: JlptLevel,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.grammarService.getPracticeDrills(
      level,
      hasProAccess(user) ? 'PRO' : 'FREE',
    );
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Post('exercises/check')
  check(
    @Body(new ZodValidationPipe(checkExerciseSchema)) dto: CheckExerciseDto,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.grammarService.checkExercise(dto, hasProAccess(user));
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get(':id/exercises')
  byGrammar(@Param('id') id: string, @CurrentUser() user?: AuthUser | null) {
    return this.grammarService.getExercisesByGrammar(id, hasProAccess(user));
  }
}
