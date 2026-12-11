import { z } from 'zod';

export const submitReadingSchema = z.object({
  answers: z
    .record(z.string(), z.number().int().min(0).max(10))
    .default({}),
});

export type SubmitReadingDto = z.infer<typeof submitReadingSchema>;

export const checkTranslationSchema = z.object({
  userAnswer: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập câu dịch tiếng Nhật trước khi kiểm tra.')
    .max(1000, 'Câu dịch quá dài (tối đa 1000 ký tự).'),
  useAiReview: z.boolean().optional().default(false),
});

export type CheckTranslationDto = z.infer<typeof checkTranslationSchema>;

