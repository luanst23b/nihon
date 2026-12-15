import { ExerciseType, JlptLevel } from '@prisma/client';

export interface VocabSeedItem {
  word: string;
  reading: string;
  romaji: string;
  sinoVi: string;
  meaningVi: string;
  exampleJp: string;
  exampleVi: string;
  /** Optional Kanji-form lookup key attached when B01–B10/progressive Kana masking changes surface `word` */
  pitchLookupWord?: string;
}

export interface GrammarExerciseSeedItem {
  type: ExerciseType;
  prompt: string;
  hint?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface GrammarSeedItem {
  pattern: string;
  meaningVi: string;
  structure: string;
  explanation: string;
  examples: { jp: string; reading?: string; vi: string }[];
  exercises: GrammarExerciseSeedItem[];
  orderIndex?: number;
  difficulty?: number;
}

export interface DialogueLineItem {
  speaker: string;
  gender?: 'female' | 'male';
  segments: { text: string; reading?: string }[];
  romaji: string;
  meaningVi: string;
}

export interface DialogueScene {
  id: string;
  title: string;
  context: string;
  lines: DialogueLineItem[];
}

export interface LessonPassage {
  titleJp: string;
  titleVi: string;
  topicTag: string;
  paragraphs: {
    jp: string;
    vi: string;
  }[];
}

export interface CurriculumLessonSeed {
  level: JlptLevel;
  order: number;
  slug: string;
  title: string;
  summary: string;
  isPro: boolean;
  objectives: string[];
  cultureTip: string;
  dialogue: DialogueLineItem[];
  dialogues?: DialogueScene[];
  passage?: LessonPassage;
  vocabulary: VocabSeedItem[];
  grammar: GrammarSeedItem[];
}

