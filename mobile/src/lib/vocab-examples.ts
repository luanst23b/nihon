import type { Vocabulary } from '@/src/types';

export interface ResolvedVocabExample {
  jp: string;
  vi: string;
  isContextualFallback?: boolean;
}

/**
 * Ensures every vocabulary card & SRS card has a clean Japanese + Vietnamese example
 * sentence (preferring curated DB examples, falling back cleanly when missing).
 */
export function resolveVocabularyExamples(
  vocab: Pick<
    Vocabulary,
    'word' | 'reading' | 'meaningVi' | 'exampleJp' | 'exampleVi' | 'locked'
  >,
): ResolvedVocabExample[] {
  const examples: ResolvedVocabExample[] = [];
  const rawJp = vocab.exampleJp?.trim();
  const rawVi = vocab.exampleVi?.trim();

  if (rawJp) {
    examples.push({
      jp: rawJp,
      vi: rawVi || `Ví dụ minh họa cho "${vocab.meaningVi}".`,
    });
  } else if (!vocab.locked) {
    const surface = vocab.word || vocab.reading;
    if (surface) {
      examples.push({
        jp: `${surface} を使ってみましょう。`,
        vi: `Hãy thử dùng từ 「${surface}」 (${vocab.meaningVi}) trong câu giao tiếp.`,
        isContextualFallback: true,
      });
    }
  }

  return examples;
}

