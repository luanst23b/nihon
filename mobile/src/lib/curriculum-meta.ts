import type { JlptLevel } from '@/src/types';

export type { JlptLevel };

export const HARU_STATS = {
  lessons: 80,
  vocabulary: 7871,
  vocabularyFormatted: '7.871',
  grammar: 828,
  grammarFormatted: '828',
  exercises: 2630,
  exercisesFormatted: '2.630',
  kanji: 2161,
  kanjiFormatted: '2.161',
  radicals: 58,
  tests: 95,
  readingPassages: 50,
  translationSets: 75,
  translationItems: 1050,
  translationItemsFormatted: '1.050+',
} as const;

export const ALL_JLPT_LEVELS: JlptLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];

export const JLPT_LEVEL_FIRST_LESSON: Record<JlptLevel, number> = {
  N5: 1,
  N4: 26,
  N3: 51,
  N2: 61,
  N1: 71,
};

export const JLPT_LEVEL_INFO: Record<
  JlptLevel,
  {
    label: string;
    shortDesc: string;
    badgeLabel: string;
    lessonRange: string;
    examQuestions: number;
    kanjiChar: string;
  }
> = {
  N5: {
    label: 'Sơ cấp N5',
    shortDesc: 'Nền tảng nhập môn (Bài 01–25)',
    badgeLabel: 'SƠ CẤP 1 · JLPT N5',
    lessonRange: 'Bài 01–25',
    examQuestions: 50,
    kanjiChar: '初',
  },
  N4: {
    label: 'Sơ cấp N4',
    shortDesc: 'Sơ cấp nâng cao (Bài 26–50)',
    badgeLabel: 'SƠ CẤP 2 · JLPT N4',
    lessonRange: 'Bài 26–50',
    examQuestions: 50,
    kanjiChar: '基',
  },
  N3: {
    label: 'Trung cấp N3',
    shortDesc: 'Giao tiếp & đọc hiểu Trung cấp (Bài 51–60)',
    badgeLabel: 'TRUNG CẤP · JLPT N3',
    lessonRange: 'Bài 51–60',
    examQuestions: 40,
    kanjiChar: '中',
  },
  N2: {
    label: 'Trung cao cấp N2',
    shortDesc: 'Báo chí, công sở & lập luận (Bài 61–70)',
    badgeLabel: 'TRUNG CAO CẤP · JLPT N2',
    lessonRange: 'Bài 61–70',
    examQuestions: 40,
    kanjiChar: '上',
  },
  N1: {
    label: 'Cao cấp N1',
    shortDesc: 'Văn phong học thuật & thực chiến đỉnh cao (Bài 71–80)',
    badgeLabel: 'CAO CẤP · JLPT N1',
    lessonRange: 'Bài 71–80',
    examQuestions: 40,
    kanjiChar: '極',
  },
};

