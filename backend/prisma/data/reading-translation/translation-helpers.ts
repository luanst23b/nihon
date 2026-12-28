import {
  stripRubyAnnotations,
  type TranslationBreakdownChunk,
  type TranslationHintVocab,
  type TranslationItemSeed,
  type TranslationSampleAnswer,
} from './types';

export interface CompactTransItemInput {
  difficulty: 1 | 2 | 3;
  vi: string;
  context: string;
  grammar: string;
  hints: [string, string, string][];
  samples: [string, string][];
  tokens: string[];
  breakdown: [string, string, string, string][];
  explanationVi: string;
}

/**
 * Builds a validated TranslationItemSeed while guaranteeing `sa.ja === stripRubyAnnotations(sa.ruby)`
 * by construction so sample Japanese text and furigana markup can never diverge.
 */
export function buildTranslationItem(
  orderIndex: number,
  input: CompactTransItemInput,
): TranslationItemSeed {
  const hintVocab: TranslationHintVocab[] = input.hints.map(
    ([vi, ja, reading]) => ({ vi, ja, reading }),
  );
  const sampleAnswers: TranslationSampleAnswer[] = input.samples.map(
    ([ruby, note]) => ({
      ja: stripRubyAnnotations(ruby),
      ruby,
      note,
    }),
  );
  const breakdown: TranslationBreakdownChunk[] = input.breakdown.map(
    ([chunk, reading, role, explanationVi]) => ({
      chunk,
      reading,
      role,
      explanationVi,
    }),
  );

  return {
    orderIndex,
    difficulty: input.difficulty,
    vietnamesePrompt: input.vi,
    contextNote: input.context,
    focusGrammar: input.grammar,
    hintVocab,
    sampleAnswers,
    keyTokens: input.tokens,
    breakdown,
    explanationVi: input.explanationVi,
  };
}

