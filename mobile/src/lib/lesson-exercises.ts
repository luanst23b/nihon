import type { LessonDetail } from '@/src/types';

export type ExerciseDifficulty = 1 | 2 | 3;

export interface TieredLessonExercise {
  id: string;
  difficulty: ExerciseDifficulty;
  tierLabel: 'Dễ · Nền tảng' | 'Trung bình · Vận dụng' | 'Khó · Thử thách JLPT';
  question: string;
  options: string[];
  correctAnswer?: string;
  explanation?: string;
  hint?: string | null;
  audioText?: string;
  backendExerciseId?: string;
}

function deterministicPickDistractors(
  correct: string,
  pool: string[],
  seed: number,
  count = 3,
): string[] {
  const unique = Array.from(
    new Set(pool.map((s) => s.trim()).filter((s) => s && s !== correct)),
  );
  if (unique.length === 0) return ['Phương án khác A', 'Phương án khác B', 'Phương án khác C'];
  const picked: string[] = [];
  for (let i = 0; i < unique.length && picked.length < count; i += 1) {
    picked.push(unique[(seed + i) % unique.length]);
  }
  return picked;
}

function deterministicOrderOptions(
  correct: string,
  distractors: string[],
  seed: number,
): string[] {
  const all = [correct, ...distractors.slice(0, 3)];
  const shift = seed % all.length;
  return [...all.slice(shift), ...all.slice(0, shift)];
}

/**
 * Generates and sorts rich Easy -> Medium -> Hard exercises combining DB grammar drills
 * with lesson-synced vocabulary, reading, particle, and sentence-comprehension questions.
 */
export function buildTieredLessonExercises(
  lesson: LessonDetail,
): TieredLessonExercise[] {
  const items: TieredLessonExercise[] = [];
  const vocab = lesson.vocabulary ?? [];
  const grammar = lesson.grammar ?? [];

  const allMeanings = vocab.map((v) => v.meaningVi);
  const allReadings = vocab.map((v) => v.reading || v.word);
  const allWords = vocab.map((v) => v.word);

  // TIER 1 (Dễ): Vocabulary meaning recognition & reading recognition
  vocab.slice(0, 5).forEach((v, idx) => {
    const distractors = deterministicPickDistractors(
      v.meaningVi,
      allMeanings,
      idx + 1,
    );
    items.push({
      id: `easy-meaning-${v.id}`,
      difficulty: 1,
      tierLabel: 'Dễ · Nền tảng',
      question: `Từ vựng 「${v.word}」 (${v.reading}) có nghĩa tiếng Việt là gì?`,
      options: deterministicOrderOptions(v.meaningVi, distractors, idx),
      correctAnswer: v.meaningVi,
      explanation: `${v.word} (${v.reading}) mang nghĩa "${v.meaningVi}".`,
      audioText: v.word,
    });
  });

  if (vocab.length >= 4) {
    vocab.slice(0, 3).forEach((v, idx) => {
      const targetReading = v.reading || v.word;
      const distractors = deterministicPickDistractors(
        targetReading,
        allReadings,
        idx + 2,
      );
      items.push({
        id: `easy-read-${v.id}`,
        difficulty: 1,
        tierLabel: 'Dễ · Nền tảng',
        question: `Cách đọc đúng của 「${v.word}」 (${v.meaningVi}) là gì?`,
        options: deterministicOrderOptions(targetReading, distractors, idx + 1),
        correctAnswer: targetReading,
        explanation: `${v.word} đọc là ${targetReading}.`,
        audioText: v.word,
      });
    });
  }

  // TIER 2 (Trung bình): Backend DB grammar exercises + Example cloze completion
  for (const g of grammar) {
    const diff = (g.difficulty === 1 || g.difficulty === 3 ? g.difficulty : 2) as ExerciseDifficulty;
    const tierLabel =
      diff === 1
        ? 'Dễ · Nền tảng'
        : diff === 3
          ? 'Khó · Thử thách JLPT'
          : 'Trung bình · Vận dụng';

    for (const ex of g.exercises ?? []) {
      const opts = Array.isArray(ex.options)
        ? ex.options.map((o) => String(o)).filter(Boolean)
        : [];
      if (opts.length === 0) continue;
      items.push({
        id: `db-ex-${ex.id}`,
        backendExerciseId: ex.id,
        difficulty: diff,
        tierLabel,
        question: ex.prompt,
        hint: ex.hint,
        options: opts,
      });
    }

    // Also add grammar pattern meaning recognition at Tier 2 if no DB exercise attached
    if ((g.exercises?.length ?? 0) === 0 && grammar.length >= 2) {
      const grammarMeanings = grammar.map((gr) => gr.meaningVi);
      const distractors = deterministicPickDistractors(
        g.meaningVi,
        [...grammarMeanings, ...allMeanings],
        items.length + 1,
      );
      items.push({
        id: `med-grammar-${g.id}`,
        difficulty: 2,
        tierLabel: 'Trung bình · Vận dụng',
        question: `Mẫu ngữ pháp 「${g.pattern}」 dùng để diễn đạt ý nào?`,
        options: deterministicOrderOptions(g.meaningVi, distractors, items.length),
        correctAnswer: g.meaningVi,
        explanation: `${g.pattern}: ${g.meaningVi}${g.structure ? ` (${g.structure})` : ''}.`,
        audioText: g.pattern,
      });
    }
  }

  // TIER 3 (Khó): Sentence contextual word insertion & tricky contrast
  vocab.forEach((v, idx) => {
    if (items.filter((i) => i.difficulty === 3).length >= 5) return;
    if (!v.exampleJp || !v.exampleVi || !v.exampleJp.includes(v.word)) return;
    const masked = v.exampleJp.replace(v.word, '（　　）');
    const distractors = deterministicPickDistractors(v.word, allWords, idx + 3);
    items.push({
      id: `hard-cloze-${v.id}`,
      difficulty: 3,
      tierLabel: 'Khó · Thử thách JLPT',
      question: `Chọn từ phù hợp hoàn thành câu:\n「${masked}」\nNghĩa: "${v.exampleVi}"`,
      options: deterministicOrderOptions(v.word, distractors, idx + 2),
      correctAnswer: v.word,
      explanation: `Câu hoàn chỉnh: ${v.exampleJp} — "${v.exampleVi}".`,
      audioText: v.exampleJp,
    });
  });

  grammar.forEach((g, idx) => {
    if (items.filter((i) => i.difficulty === 3).length >= 7) return;
    const firstEx = Array.isArray(g.examples) ? g.examples[0] : null;
    if (!firstEx?.jp || !firstEx?.vi) return;
    const distractors = deterministicPickDistractors(
      g.pattern,
      grammar.map((item) => item.pattern),
      idx + 1,
    );
    if (grammar.length >= 2) {
      items.push({
        id: `hard-pattern-${g.id}`,
        difficulty: 3,
        tierLabel: 'Khó · Thử thách JLPT',
        question: `Câu 「${firstEx.jp}」 ("${firstEx.vi}") sử dụng trọng tâm mẫu câu nào?`,
        options: deterministicOrderOptions(g.pattern, distractors, idx + 3),
        correctAnswer: g.pattern,
        explanation: `Câu dùng cấu trúc ${g.pattern} (${g.meaningVi}).`,
        audioText: firstEx.jp,
      });
    }
  });

  return items.sort((a, b) => a.difficulty - b.difficulty);
}
