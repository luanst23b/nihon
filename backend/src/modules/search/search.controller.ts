import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import {
  CurrentUser,
  type AuthUser,
} from '../../common/decorators/current-user.decorator';
import { OptionalJwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SearchService } from './search.service';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get('universal')
  universal(@Query('q') q = '', @Query('type') type = 'all') {
    return this.searchService.universalLookup(q, type);
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get()
  search(
    @Query('q') q = '',
    @Query('type') type = 'all',
    @CurrentUser() user?: AuthUser | null,
  ) {
    return this.searchService.search(q, type, user);
  }
}
