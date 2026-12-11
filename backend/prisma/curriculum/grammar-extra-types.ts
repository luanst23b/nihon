import { ExerciseType, JlptLevel } from '@prisma/client';

export interface StandaloneGrammarExample {
  jp: string;
  furigana: string;
  vi: string;
}

export interface StandaloneGrammarExerciseSpec {
  type: ExerciseType;
  prompt: string;
  hint?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface StandaloneGrammarCompact {
  level: JlptLevel;
  pattern: string;
  meaningVi: string;
  structure: string;
  isPro: boolean;
  nuance: string;
  rules: string[];
  trap: string;
  ex1: StandaloneGrammarExample;
  ex2: StandaloneGrammarExample;
  choicePrompt: string;
  choiceOptions: [string, string, string, string];
  choiceAnswer: string;
  choiceExplain: string;
  blankPrompt: string;
  blankHint: string;
  blankAnswer: string;
  blankExplain: string;
}

export interface StandaloneGrammarSeed {
  level: JlptLevel;
  pattern: string;
  meaningVi: string;
  structure: string;
  isPro: boolean;
  explanation: string;
  examples: StandaloneGrammarExample[];
  exercises: StandaloneGrammarExerciseSpec[];
  orderIndex?: number;
  difficulty?: number;
}

export function buildStandaloneGrammar(
  item: StandaloneGrammarCompact,
): StandaloneGrammarSeed {
  const examples: StandaloneGrammarExample[] = [item.ex1, item.ex2];
  const formulaLines = item.rules.map(
    (step, idx) => `Bước ${idx + 1}: ${step}`,
  );

  const explanation = [
    `【Bản chất & Khi nào dùng】\n${item.nuance}`,
    `【Cách ghép & Quy tắc chia】\nCông thức khung: ${item.structure}\n${formulaLines.join('\n')}`,
    `【Phân tích ví dụ từng phần】\n• Ví dụ 1: 「${item.ex1.jp}」\n  ↳ Đọc kana: ${item.ex1.furigana}\n  ↳ Dịch nghĩa: "${item.ex1.vi}"\n• Ví dụ 2: 「${item.ex2.jp}」\n  ↳ Đọc kana: ${item.ex2.furigana}\n  ↳ Dịch nghĩa: "${item.ex2.vi}"`,
    `【Bẫy thường gặp & Phân biệt】\n${item.trap}`,
  ].join('\n\n');

  const exercises: StandaloneGrammarExerciseSpec[] = [
    {
      type: ExerciseType.CHOICE,
      prompt: item.choicePrompt,
      options: [...item.choiceOptions],
      correctAnswer: item.choiceAnswer,
      explanation: item.choiceExplain,
    },
    {
      type: ExerciseType.FILL_BLANK,
      prompt: item.blankPrompt,
      hint: item.blankHint,
      options: [],
      correctAnswer: item.blankAnswer,
      explanation: item.blankExplain,
    },
  ];

  return {
    level: item.level,
    pattern: item.pattern,
    meaningVi: item.meaningVi,
    structure: item.structure,
    isPro: item.isPro,
    explanation,
    examples,
    exercises,
  };
}

