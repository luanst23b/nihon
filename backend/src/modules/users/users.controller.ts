import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JlptLevel } from '@prisma/client';
import { z } from 'zod';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import {
  isValidImageDataUri,
  sanitizePlainText,
} from '../../common/security/security.util';
import { passwordRuleSchema } from '../auth/auth.schemas';
import { UsersService } from './users.service';

const avatarUrlSchema = z
  .string()
  .max(
    100_000,
    'Ảnh đại diện vượt quá kích thước cho phép (tối đa ~75 KB sau nén)',
  )
  .refine(
    (val) =>
      (val.startsWith('haru-preset://') && val.length <= 256) ||
      (/^https:\/\/.+/.test(val) && val.length <= 1024) ||
      isValidImageDataUri(val),
    'Định dạng ảnh đại diện không hợp lệ hoặc tệp bị lỗi header',
  );

const updateProfileSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(80)
    .transform((v) => sanitizePlainText(v))
    .optional(),
  avatarUrl: avatarUrlSchema.nullable().optional(),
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

const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, 'Vui lòng nhập mật khẩu hiện tại')
    .max(128),
  newPassword: passwordRuleSchema,
});

const safetyReportSchema = z.object({
  targetType: z.enum(['AI_CONTENT', 'USER']),
  targetId: z.string().min(1).max(160),
  reason: z
    .string()
    .min(2)
    .max(300)
    .transform((v) => sanitizePlainText(v)),
  excerpt: z
    .string()
    .max(400)
    .transform((v) => sanitizePlainText(v))
    .optional(),
});

const safetyBlockSchema = z.object({
  blockedUserId: z.string().min(1).max(160),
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
  @Get('me/account-rules')
  getAccountRules(@CurrentUser() user: AuthUser) {
    return this.usersService.getAccountRules(user.id);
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
  @Patch('me/password')
  changePassword(
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(changePasswordSchema))
    body: z.infer<typeof changePasswordSchema>,
  ) {
    return this.usersService.changePassword(user.id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Post('me/withdraw-consent')
  withdrawConsent(@CurrentUser() user: AuthUser) {
    return this.usersService.withdrawPersonalizationConsent(user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('safety/report')
  reportSafety(
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(safetyReportSchema))
    body: z.infer<typeof safetyReportSchema>,
  ) {
    return this.usersService.submitSafetyReport(user.id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Post('safety/block')
  blockUser(
    @CurrentUser() user: AuthUser,
    @Body(new ZodValidationPipe(safetyBlockSchema))
    body: z.infer<typeof safetyBlockSchema>,
  ) {
    return this.usersService.blockLeaderboardUser(user.id, body.blockedUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('me')
  deleteMe(@CurrentUser() user: AuthUser) {
    return this.usersService.deleteAccount(user.id);
  }
}
