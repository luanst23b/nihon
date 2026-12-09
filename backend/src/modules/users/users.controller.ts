import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { JlptLevel } from '@prisma/client';
import { z } from 'zod';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import { sanitizePlainText } from '../../common/security/security.util';
import { UsersService } from './users.service';

const updateProfileSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(80)
    .transform((v) => sanitizePlainText(v))
    .optional(),
  age: z.number().int().min(5).max(120).nullable().optional(),
  location: z
    .string()
    .max(120)
    .transform((v) => sanitizePlainText(v))
    .nullable()
    .optional(),
  hometown: z
    .string()
    .max(120)
    .transform((v) => sanitizePlainText(v))
    .nullable()
    .optional(),
  aiMemoryNote: z
    .string()
    .max(400)
    .transform((v) => sanitizePlainText(v))
    .nullable()
    .optional(),
  jlptLevel: z.nativeEnum(JlptLevel).optional(),
});

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@CurrentUser() user: AuthUser) {
    return this.usersService.getProfile(user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me')
  updateMe(
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(updateProfileSchema))
    body: z.infer<typeof updateProfileSchema>,
  ) {
    return this.usersService.updateProfile(user.id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('me')
  deleteMe(@CurrentUser() user: AuthUser) {
    return this.usersService.deleteAccount(user.id);
  }
}
