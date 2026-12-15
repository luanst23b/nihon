import { Controller, Get, Param, Query } from '@nestjs/common';
import { JlptLevel } from '@prisma/client';
import { KanjiService } from './kanji.service';

@Controller('kanji')
export class KanjiController {
  constructor(private readonly kanjiService: KanjiService) {}

  @Get('filters')
  filters(@Query('level') level?: JlptLevel) {
    return this.kanjiService.getFilterMetadata(level);
  }

  @Get()
  list(
    @Query('level') level?: JlptLevel,
    @Query('q') q?: string,
    @Query('lessonId') lessonId?: string,
    @Query('radical') radical?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('lite') lite?: string,
  ) {
    return this.kanjiService.findAll({
      level,
      q,
      lessonId,
      radical,
      page,
      limit,
      lite,
    });
  }

  @Get(':id')
  detail(@Param('id') id: string) {
    return this.kanjiService.findOneById(id);
  }
}
