import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JlptLevel } from '@prisma/client';
import type { Request } from 'express';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { extractClientIp } from '../../common/security/security.middleware';
import {
  checkTranslationSchema,
  submitReadingSchema,
  type CheckTranslationDto,
  type SubmitReadingDto,
} from './reading.dto';
import { ReadingService } from './reading.service';

const VALID_LEVELS = new Set<JlptLevel>(['N5', 'N4', 'N3', 'N2', 'N1']);

function parseJlptLevel(raw?: string): JlptLevel | undefined {
  if (!raw) return undefined;
  const upper = raw.trim().toUpperCase() as JlptLevel;
  return VALID_LEVELS.has(upper) ? upper : undefined;
}

function parseDifficulty(raw?: string): number | undefined {
  if (!raw) return undefined;
  const parsed = Number(raw);
  return Number.isInteger(parsed) && parsed >= 1 && parsed <= 3
    ? parsed
    : undefined;
}

@Controller('reading')
export class ReadingController {
  constructor(private readonly readingService: ReadingService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get('passages')
  listPassages(
    @Query('level') level?: string,
    @Query('topic') topic?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.readingService.listPassages({
      level: parseJlptLevel(level),
      topic,
      page,
      limit,
      userId: user?.id,
      actor: user,
    });
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get('passages/:slug')
  getPassage(
    @Param('slug') slug: string,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.readingService.getPassageBySlug(slug, user);
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Post('passages/:slug/submit')
  submitPassage(
    @Param('slug') slug: string,
    @Body(new ZodValidationPipe(submitReadingSchema)) dto: SubmitReadingDto,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.readingService.submitPassageAnswers(slug, dto, user);
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get('translation-sets')
  listTranslationSets(
    @Query('level') level?: string,
    @Query('difficulty') difficulty?: string,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.readingService.listTranslationSets({
      level: parseJlptLevel(level),
      difficulty: parseDifficulty(difficulty),
      userId: user?.id,
      actor: user,
    });
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get('translation-sets/:slug')
  getTranslationSet(
    @Param('slug') slug: string,
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.readingService.getTranslationSetBySlug(slug, user);
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Post('translation-items/:id/check')
  checkTranslationItem(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(checkTranslationSchema))
    dto: CheckTranslationDto,
    @CurrentUser() user?: AuthUser | null,
    @Req() req?: Request,
  ) {
    return this.readingService.checkTranslationItem(
      id,
      dto,
      user,
      req ? extractClientIp(req) : undefined,
    );
  }
}
