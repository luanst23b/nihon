import type { StickerId } from "@/components/japanese/HaruStickers";
import type { JlptLevel } from "@/types";

export const HARU_STATS = {
  lessons: 80,
  vocabulary: 7460,
  vocabularyFormatted: "7.460",
  grammar: 876,
  grammarFormatted: "876",
  exercises: 2305,
  exercisesFormatted: "2.305",
  kanji: 2161,
  kanjiFormatted: "2.161",
  radicals: 58,
  tests: 95,
  readingPassages: 50,
  translationSets: 50,
  translationItems: 350,
} as const;

export const ALL_JLPT_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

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
    sticker: StickerId;
    badgeBg: string;
    badgeText: string;
  }
> = {
  N5: {
    label: "Sơ cấp N5",
    shortDesc: "Nền tảng nhập môn (Bài 01–25)",
    badgeLabel: "SƠ CẤP 1 · JLPT N5",
    lessonRange: "Bài 01–25",
    examQuestions: 50,
    sticker: "sakura",
    badgeBg: "bg-[#e9f0e7]",
    badgeText: "text-[#26563e]",
  },
  N4: {
    label: "Sơ cấp N4",
    shortDesc: "Sơ cấp nâng cao (Bài 26–50)",
    badgeLabel: "SƠ CẤP 2 · JLPT N4",
    lessonRange: "Bài 26–50",
    examQuestions: 50,
    sticker: "fuji",
    badgeBg: "bg-[#faf5e8]",
    badgeText: "text-[#8a631b]",
  },
  N3: {
    label: "Trung cấp N3",
    shortDesc: "Giao tiếp & đọc hiểu Trung cấp (Bài 51–60)",
    badgeLabel: "TRUNG CẤP · JLPT N3",
    lessonRange: "Bài 51–60",
    examQuestions: 40,
    sticker: "matcha",
    badgeBg: "bg-[#e6f1ee]",
    badgeText: "text-[#1f5c52]",
  },
  N2: {
    label: "Trung cao cấp N2",
    shortDesc: "Báo chí, công sở & lập luận (Bài 61–70)",
    badgeLabel: "TRUNG CAO CẤP · JLPT N2",
    lessonRange: "Bài 61–70",
    examQuestions: 40,
    sticker: "torii",
    badgeBg: "bg-[#e8edf6]",
    badgeText: "text-[#2e4870]",
  },
  N1: {
    label: "Cao cấp N1",
    shortDesc: "Văn phong học thuật & thực chiến đỉnh cao (Bài 71–80)",
    badgeLabel: "CAO CẤP · JLPT N1",
    lessonRange: "Bài 71–80",
    examQuestions: 40,
    sticker: "daruma",
    badgeBg: "bg-[#f6eaec]",
    badgeText: "text-[#7c2939]",
  },
};

