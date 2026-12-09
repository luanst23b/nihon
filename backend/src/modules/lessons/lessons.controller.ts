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
import {
  JwtAuthGuard,
  OptionalJwtAuthGuard,
} from '../../common/guards/jwt-auth.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { hasProAccess } from '../../common/utils/access';
import { createCommentSchema } from './lessons.schemas';
import type { CreateCommentDto } from './lessons.schemas';
import { LessonsService } from './lessons.service';

@Controller('courses')
export class CoursesController {
  constructor(private readonly lessonsService: LessonsService) {}

  @Get()
  list(@Query('level') level?: JlptLevel) {
    return this.lessonsService.getCourses(level);
  }
}

@Controller('lessons')
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get(':slug')
  findOne(@Param('slug') slug: string, @CurrentUser() user?: AuthUser | null) {
    return this.lessonsService.getLessonBySlug(
      slug,
      user?.id,
      hasProAccess(user) ? 'PRO' : 'FREE',
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post(':slug/comments')
  addComment(
    @Param('slug') slug: string,
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(createCommentSchema)) dto: CreateCommentDto,
  ) {
    return this.lessonsService.addComment(slug, user.id, dto);
  }
}
