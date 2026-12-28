/// <reference types="jest" />
import {
  buildTieredLessonExercises,
  buildVocabCheckpointQuestions,
} from '@/src/lib/lesson-exercises';
import type { LessonDetail } from '@/src/types';

const MOCK_LESSON: LessonDetail = {
  id: 'lesson-1',
  slug: 'n5-bai-01',
  title: 'Bài 01: Chào hỏi',
  summary: 'Giới thiệu bản thân',
  audioUrl: null,
  comments: [],
  isPro: false,
  order: 1,
  locked: false,
  content: {},
  course: { id: 'c-1', level: 'N5', title: 'N5', slug: 'n5' },
  vocabulary: [
    {
      id: 'v1',
      word: '学生',
      reading: 'がくせい',
      romaji: 'gakusei',
      sinoVi: 'HỌC SINH',
      meaningVi: 'Học sinh / Sinh viên',
      exampleJp: 'わたしは学生です。',
      exampleVi: 'Tôi là sinh viên.',
      audioUrl: null,
      level: 'N5',
      lessonId: 'lesson-1',
    },
    {
      id: 'v2',
      word: '先生',
      reading: 'せんせい',
      romaji: 'sensei',
      sinoVi: 'TIÊN SINH',
      meaningVi: 'Giáo viên',
      exampleJp: '田中さんは先生です。',
      exampleVi: 'Anh Tanaka là giáo viên.',
      audioUrl: null,
      level: 'N5',
      lessonId: 'lesson-1',
    },
    {
      id: 'v3',
      word: '会社員',
      reading: 'かいしゃいん',
      romaji: 'kaishain',
      sinoVi: 'HỘI XÃ VIÊN',
      meaningVi: 'Nhân viên công ty',
      exampleJp: 'ミラーさんは会社員です。',
      exampleVi: 'Anh Miller là nhân viên công ty.',
      audioUrl: null,
      level: 'N5',
      lessonId: 'lesson-1',
    },
    {
      id: 'v4',
      word: '銀行員',
      reading: 'ぎんこういん',
      romaji: 'ginkouin',
      sinoVi: 'NGÂN HÀNG VIÊN',
      meaningVi: 'Nhân viên ngân hàng',
      exampleJp: 'あの方は銀行員です。',
      exampleVi: 'Vị kia là nhân viên ngân hàng.',
      audioUrl: null,
      level: 'N5',
      lessonId: 'lesson-1',
    },
  ],
  grammar: [
    {
      id: 'g1',
      pattern: 'N1 は N2 です',
      meaningVi: 'N1 là N2',
      structure: 'N1 + は + N2 + です',
      explanation: 'Câu khẳng định danh từ.',
      examples: [{ jp: 'わたしは学生です。', vi: 'Tôi là sinh viên.' }],
      level: 'N5',
      isPro: false,
      difficulty: 2,
      lessonId: 'lesson-1',
      exercises: [
        {
          id: 'ex-db-1',
          type: 'CHOICE',
          prompt: 'わたし（　）ミンです。',
          hint: 'Trợ từ chủ đề',
          options: ['は', 'を', 'で', 'へ'],
          order: 1,
        },
      ],
    },
  ],
};

describe('buildTieredLessonExercises', () => {
  it('generates sorted Easy (1), Medium (2), and Hard (3) exercises including DB grammar drills', () => {
    const items = buildTieredLessonExercises(MOCK_LESSON);
    expect(items.length).toBeGreaterThanOrEqual(8);

    const difficulties = items.map((i) => i.difficulty);
    expect(difficulties).toEqual([...difficulties].sort((a, b) => a - b));
    expect(items.some((i) => i.difficulty === 1)).toBe(true);
    expect(items.some((i) => i.difficulty === 2 && i.backendExerciseId === 'ex-db-1')).toBe(true);
    expect(items.some((i) => i.difficulty === 3)).toBe(true);

    for (const item of items) {
      expect(item.options.length).toBeGreaterThanOrEqual(2);
      if (item.correctAnswer) {
        expect(item.options).toContain(item.correctAnswer);
      }
    }
  });

  it('builds mixed meaning and sentence-cloze checkpoint questions per 20-word batch', () => {
    const vocabBatch = Array.from({ length: 20 }, (_, i) => ({
      ...MOCK_LESSON.vocabulary[i % MOCK_LESSON.vocabulary.length],
      id: `v-batch-${i + 1}`,
    }));
    const qs = buildVocabCheckpointQuestions(vocabBatch, vocabBatch, 0);
    expect(qs.length).toBeGreaterThanOrEqual(4);
    expect(qs.some((q) => q.kind === 'meaning')).toBe(true);
    expect(qs.some((q) => q.kind === 'cloze')).toBe(true);
    for (const q of qs) {
      expect(q.options).toHaveLength(4);
      expect(q.options).toContain(q.correctAnswer);
      expect(q.audioText.length).toBeGreaterThan(0);
    }
  });
});
