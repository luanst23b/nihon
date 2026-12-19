import { z } from 'zod';

const lessonBaseFields = {
  courseId: z.string().min(1),
  slug: z.string().min(2),
  title: z.string().min(2),
  summary: z.string().optional(),
  content: z.any(),
  audioUrl: z.string().optional(),
  isPro: z.boolean().optional(),
  order: z.number().int().min(1),
};

export const createLessonSchema = z.object({
  ...lessonBaseFields,
  content: z.any().default({ objectives: [], dialogue: [] }),
  isPro: z.boolean().optional().default(false),
  order: z.number().int().min(1).default(1),
});

export const updateLessonSchema = z.object(lessonBaseFields).partial();

export const createCommentSchema = z.object({
  body: z.string().min(1, 'Nội dung bình luận không được trống').max(1000),
  parentId: z.string().optional(),
});

export type CreateLessonDto = z.infer<typeof createLessonSchema>;
export type UpdateLessonDto = z.infer<typeof updateLessonSchema>;
export type CreateCommentDto = z.infer<typeof createCommentSchema>;
