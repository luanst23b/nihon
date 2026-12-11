import type { JlptLevel } from '@prisma/client';

export type ReadingLengthType = 'MEDIUM' | 'LONG';

export interface ReadingVocabNote {
  word: string;
  reading: string;
  meaning: string;
  jlpt: JlptLevel;
}

export interface ReadingGrammarNote {
  pattern: string;
  meaning: string;
  nuance: string;
}

export interface ReadingQuestionSeed {
  orderIndex: number;
  questionJa: string;
  questionVi: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationVi: string;
  /** Exact plain Japanese substring present inside stripRuby(contentRuby) */
  evidenceQuote: string;
}

export interface ReadingPassageSeed {
  slug: string;
  level: JlptLevel;
  orderIndex: number;
  lengthType: ReadingLengthType;
  title: string;
  titleVi: string;
  topic: string;
  estimatedMinutes: number;
  contentRuby: string;
  paragraphsVi: string[];
  vocabNotes: ReadingVocabNote[];
  grammarNotes: ReadingGrammarNote[];
  questions: ReadingQuestionSeed[];
}

export interface TranslationTargetGrammar {
  pattern: string;
  meaning: string;
  usageNote: string;
}

export interface TranslationCoreVocab {
  word: string;
  reading: string;
  meaning: string;
}

export interface TranslationHintVocab {
  vi: string;
  ja: string;
  reading: string;
}

export interface TranslationSampleAnswer {
  ja: string;
  ruby: string;
  note: string;
}

export interface TranslationBreakdownChunk {
  chunk: string;
  reading: string;
  role: string;
  explanationVi: string;
}

export interface TranslationItemSeed {
  orderIndex: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  difficulty: 1 | 2 | 3;
  vietnamesePrompt: string;
  contextNote: string;
  focusGrammar: string;
  hintVocab: TranslationHintVocab[];
  sampleAnswers: TranslationSampleAnswer[];
  keyTokens: string[];
  breakdown: TranslationBreakdownChunk[];
  explanationVi: string;
}

export interface TranslationSetSeed {
  slug: string;
  level: JlptLevel;
  orderIndex: number;
  difficulty: 1 | 2 | 3;
  title: string;
  topic: string;
  description: string;
  targetGrammar: TranslationTargetGrammar[];
  coreVocab: TranslationCoreVocab[];
  items: TranslationItemSeed[];
}

export const READING_LEVEL_CONSTRAINTS: Record<
  JlptLevel,
  {
    minChars: number;
    maxChars: number;
    minParagraphs: number;
    maxParagraphs: number;
    questionCount: number;
  }
> = {
  N5: { minChars: 250, maxChars: 400, minParagraphs: 3, maxParagraphs: 4, questionCount: 4 },
  N4: { minChars: 420, maxChars: 620, minParagraphs: 4, maxParagraphs: 4, questionCount: 4 },
  N3: { minChars: 650, maxChars: 900, minParagraphs: 4, maxParagraphs: 5, questionCount: 5 },
  N2: { minChars: 900, maxChars: 1200, minParagraphs: 5, maxParagraphs: 5, questionCount: 5 },
  N1: { minChars: 1100, maxChars: 1500, minParagraphs: 5, maxParagraphs: 6, questionCount: 5 },
};

/**
 * Strips furigana annotations (`漢字[かんじ]` -> `漢字`) so character counts and
 * evidence quotes align cleanly with visible plain Japanese text.
 */
export function stripRubyAnnotations(contentRuby: string): string {
  return contentRuby.replace(/\[[^\]\n]+\]/g, '');
}

/**
 * Counts plain Japanese content characters (excluding furigana `[...]` and whitespace).
 */
export function countPlainJapaneseChars(contentRuby: string): number {
  return stripRubyAnnotations(contentRuby).replace(/\s+/g, '').length;
}
