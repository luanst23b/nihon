import { JlptLevel } from '@prisma/client';
import { z } from 'zod';
import { sanitizePlainText } from '../../common/security/security.util';

export const passwordRuleSchema = z
  .string()
  .min(8, 'Mật khẩu tối thiểu 8 ký tự')
  .max(128, 'Mật khẩu tối đa 128 ký tự')
  .refine((val) => /[a-zA-Z]/.test(val) && /\d/.test(val), {
    message: 'Mật khẩu phải chứa ít nhất 1 chữ cái và 1 chữ số',
  });

export const registerSchema = z.object({
  email: z.string().trim().email('Email không hợp lệ'),
  password: passwordRuleSchema,
  name: z
    .string()
    .min(1, 'Vui lòng nhập tên')
    .max(80)
    .transform((v) => sanitizePlainText(v))
    .optional(),
  jlptLevel: z.nativeEnum(JlptLevel).optional().default(JlptLevel.N5),
  acceptedPrivacy: z.literal(true, {
    message:
      'Bạn phải tự nguyện đánh dấu đồng ý Chính sách Bảo vệ Dữ liệu Cá nhân (Luật 91/2025/QH15) trước khi đăng ký.',
  }),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Email không hợp lệ'),
  password: z.string().min(1, 'Vui lòng nhập mật khẩu').max(128),
});

export const oauthSyncSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
  avatarUrl: z.string().url().optional().or(z.literal('')),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(16, 'Refresh token không hợp lệ'),
});

export const logoutSchema = z.object({
  refreshToken: z.string().min(1).optional(),
});

export type RegisterDto = z.infer<typeof registerSchema>;
export type LoginDto = z.infer<typeof loginSchema>;
export type OAuthSyncDto = z.infer<typeof oauthSyncSchema>;
export type RefreshTokenDto = z.infer<typeof refreshTokenSchema>;
export type LogoutDto = z.infer<typeof logoutSchema>;
