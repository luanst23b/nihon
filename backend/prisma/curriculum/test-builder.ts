import type { CurriculumLessonSeed } from './types';
import {
  buildHardQuestionPoolForCourse,
  buildHardQuestionsForLesson,
} from './hard-questions';

export interface GeneratedTestQuestion {
  order: number;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

function deterministicShuffle<T>(items: T[], salt: number): T[] {
  const arr = [...items];
  let s = salt + 1337;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function buildVocabQuestionPool(
  lessons: CurriculumLessonSeed[],
  salt: number,
): Omit<GeneratedTestQuestion, 'order'>[] {
  const allVocab = lessons.flatMap((l) =>
    l.vocabulary.map((v) => ({ ...v, lessonOrder: l.order })),
  );
  const questions: Omit<GeneratedTestQuestion, 'order'>[] = [];

  for (let i = 0; i < allVocab.length; i++) {
    const target = allVocab[i];
    const mode = (i + salt) % 3;

    if (mode === 0) {
      // Type 1: Japanese -> Vietnamese meaning
      const distractors: string[] = [];
      for (let k = 1; k < allVocab.length && distractors.length < 3; k++) {
        const cand = allVocab[(i + k * 7) % allVocab.length].meaningVi;
        if (cand !== target.meaningVi && !distractors.includes(cand)) {
          distractors.push(cand);
        }
      }
      if (distractors.length < 3) continue;
      const options = deterministicShuffle(
        [target.meaningVi, ...distractors],
        i + salt,
      );
      questions.push({
        prompt: `[Từ vựng · Bài ${String(target.lessonOrder).padStart(2, '0')}] Nghĩa tiếng Việt của từ 「${target.word}」 (${target.reading}) là gì?`,
        options,
        correctAnswer: target.meaningVi,
        explanation: `「${target.word}」 đọc là ${target.reading} (${target.romaji}), nghĩa là "${target.meaningVi}". Ví dụ: ${target.exampleJp} (${target.exampleVi})`,
      });
    } else if (mode === 1) {
      // Type 2: Vietnamese meaning -> Japanese word
      const distractors: string[] = [];
      for (let k = 1; k < allVocab.length && distractors.length < 3; k++) {
        const cand = allVocab[(i + k * 11) % allVocab.length].word;
        if (cand !== target.word && !distractors.includes(cand)) {
          distractors.push(cand);
        }
      }
      if (distractors.length < 3) continue;
      const options = deterministicShuffle(
        [target.word, ...distractors],
        i + salt + 3,
      );
      questions.push({
        prompt: `[Từ vựng · Bài ${String(target.lessonOrder).padStart(2, '0')}] Từ tiếng Nhật nào có nghĩa là "${target.meaningVi}"?`,
        options,
        correctAnswer: target.word,
        explanation: `"${target.meaningVi}" trong tiếng Nhật là 「${target.word}」 (${target.reading} / ${target.romaji}).`,
      });
    } else {
      // Type 3: Reading / Kanji recognition
      const hasKanji = /[\u4E00-\u9FAF\u3400-\u4DBF]/.test(target.word);
      const distractors: string[] = [];
      for (let k = 1; k < allVocab.length && distractors.length < 3; k++) {
        const cand = hasKanji
          ? allVocab[(i + k * 5) % allVocab.length].reading
          : allVocab[(i + k * 5) % allVocab.length].meaningVi;
        const ans = hasKanji ? target.reading : target.meaningVi;
        if (cand !== ans && !distractors.includes(cand)) {
          distractors.push(cand);
        }
      }
      if (distractors.length < 3) continue;
      const correct = hasKanji ? target.reading : target.meaningVi;
      const options = deterministicShuffle([correct, ...distractors], i + salt + 7);
      questions.push({
        prompt: hasKanji
          ? `[Từ vựng · Bài ${String(target.lessonOrder).padStart(2, '0')}] Cách đọc Hiragana đúng của từ 「${target.word}」 là gì?`
          : `[Từ vựng · Bài ${String(target.lessonOrder).padStart(2, '0')}] Chọn nghĩa đúng của từ 「${target.word}」:`,
        options,
        correctAnswer: correct,
        explanation: `「${target.word}」 đọc là ${target.reading}, nghĩa là "${target.meaningVi}".`,
      });
    }
  }

  return questions;
}

function buildGrammarQuestionPool(
  lessons: CurriculumLessonSeed[],
): Omit<GeneratedTestQuestion, 'order'>[] {
  const pool: Omit<GeneratedTestQuestion, 'order'>[] = [];
  for (const lesson of lessons) {
    for (const g of lesson.grammar) {
      for (const ex of g.exercises) {
        const uniqueOpts = Array.from(new Set(ex.options)).filter(Boolean);
        if (!uniqueOpts.includes(ex.correctAnswer) || uniqueOpts.length < 2) {
          continue;
        }
        pool.push({
          prompt: `[Ngữ pháp · Bài ${String(lesson.order).padStart(2, '0')} · ${g.pattern}] ${ex.prompt}`,
          options: uniqueOpts,
          correctAnswer: ex.correctAnswer,
          explanation: ex.explanation,
        });
      }
    }
  }
  return pool;
}

/**
 * Generates an interleaved, mixed Vocab + Grammar + Critical-Thinking quiz for a single lesson (20 questions).
 */
export function buildMixedQuestionsForLesson(
  lesson: CurriculumLessonSeed,
): GeneratedTestQuestion[] {
  const vocabPool = deterministicShuffle(
    buildVocabQuestionPool([lesson], lesson.order * 13),
    lesson.order * 17,
  ).slice(0, 8);

  const grammarPool = deterministicShuffle(
    buildGrammarQuestionPool([lesson]),
    lesson.order * 29,
  ).slice(0, 8);

  const hardPool = buildHardQuestionsForLesson(lesson, 4);

  const combined = deterministicShuffle(
    [...vocabPool, ...grammarPool, ...hardPool],
    lesson.order * 41,
  ).slice(0, 20);

  return combined.map((q, idx) => ({
    order: idx + 1,
    ...q,
  }));
}

/**
 * Generates a balanced, thoroughly shuffled multi-lesson test (default 50 questions: 20 Vocab + 20 Grammar + 10 Hard Challenges).
 */
export function buildMixedComprehensiveTest(
  lessons: CurriculumLessonSeed[],
  totalQuestions = 50,
  salt = 101,
): GeneratedTestQuestion[] {
  const hardCount = Math.max(4, Math.round(totalQuestions * 0.2));
  const hardPool = buildHardQuestionPoolForCourse(lessons, hardCount, salt + 99);
  const actualHardCount = hardPool.length;

  const remaining = totalQuestions - actualHardCount;
  const halfVocab = Math.floor(remaining / 2);
  const halfGrammar = remaining - halfVocab;

  const vocabPool = deterministicShuffle(
    buildVocabQuestionPool(lessons, salt),
    salt + 19,
  ).slice(0, halfVocab);

  const grammarPool = deterministicShuffle(
    buildGrammarQuestionPool(lessons),
    salt + 37,
  ).slice(0, halfGrammar);

  const mixed = deterministicShuffle(
    [...vocabPool, ...grammarPool, ...hardPool],
    salt + 73,
  );
  return mixed.map((q, idx) => ({
    order: idx + 1,
    ...q,
  }));
}

