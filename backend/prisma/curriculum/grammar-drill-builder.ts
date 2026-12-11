import { ExerciseType } from '@prisma/client';
import type { CurriculumLessonSeed, GrammarExerciseSeedItem, GrammarSeedItem } from './types';
import { getN5Enrichment } from './n5-extra-1-25';
import { getN4ExtraVocab } from './n4-extra-26-50';
import { EXTRA_FULL_N5_VOCAB } from './n5-full-vocab-1-25';
import { EXTRA_FULL_N4_VOCAB } from './n4-full-vocab-26-50';
import { EXTRA_FULL_N5_GRAMMAR } from './n5-full-grammar-1-25';
import { EXTRA_FULL_N4_GRAMMAR } from './n4-full-grammar-26-50';
import {
  EXTRA_FULL_N3_GRAMMAR,
  EXTRA_FULL_N3_VOCAB,
} from './n3-full-extra-51-60';
import {
  EXTRA_FULL_N2_GRAMMAR,
  EXTRA_FULL_N2_VOCAB,
} from './n2-full-extra-61-70';
import {
  EXTRA_FULL_N1_GRAMMAR,
  EXTRA_FULL_N1_VOCAB,
} from './n1-full-extra-71-80';
import { buildDeepGrammarExplanation } from './grammar-deep-guide';
import { resolveLessonGrammarOrder } from './grammar-progression-order';
import { buildExpandedDialogues } from './lesson-media-pack';

const JAPANESE_PARTICLES = ['は', 'を', 'が', 'に', 'で', 'へ', 'と', 'の', 'から', 'まで'];

export function enrichLesson(lesson: CurriculumLessonSeed): CurriculumLessonSeed {
  const n5Extra = lesson.order <= 25 ? getN5Enrichment(lesson.order) : null;
  const n4Vocab =
    lesson.order >= 26 && lesson.order <= 50 ? getN4ExtraVocab(lesson.order) : [];
  const fullVocab =
    lesson.order <= 25
      ? (EXTRA_FULL_N5_VOCAB[lesson.order] ?? [])
      : lesson.order <= 50
        ? (EXTRA_FULL_N4_VOCAB[lesson.order] ?? [])
        : lesson.order <= 60
          ? (EXTRA_FULL_N3_VOCAB[lesson.order] ?? [])
          : lesson.order <= 70
            ? (EXTRA_FULL_N2_VOCAB[lesson.order] ?? [])
            : (EXTRA_FULL_N1_VOCAB[lesson.order] ?? []);
  const fullGrammar =
    lesson.order <= 25
      ? (EXTRA_FULL_N5_GRAMMAR[lesson.order] ?? [])
      : lesson.order <= 50
        ? (EXTRA_FULL_N4_GRAMMAR[lesson.order] ?? [])
        : lesson.order <= 60
          ? (EXTRA_FULL_N3_GRAMMAR[lesson.order] ?? [])
          : lesson.order <= 70
            ? (EXTRA_FULL_N2_GRAMMAR[lesson.order] ?? [])
            : (EXTRA_FULL_N1_GRAMMAR[lesson.order] ?? []);

  const mergedVocab = [
    ...lesson.vocabulary,
    ...(n5Extra?.extraVocab ?? []),
    ...n4Vocab,
    ...fullVocab,
  ];

  // Deduplicate vocab by word
  const seenWords = new Set<string>();
  const uniqueVocab = mergedVocab.filter((v) => {
    if (seenWords.has(v.word)) return false;
    seenWords.add(v.word);
    return true;
  });

  // Merge base + full grammar and deduplicate by pattern
  const mergedGrammarRaw = [...lesson.grammar, ...fullGrammar];
  const seenPatterns = new Set<string>();
  const uniqueGrammar = mergedGrammarRaw.filter((g) => {
    if (seenPatterns.has(g.pattern)) return false;
    seenPatterns.add(g.pattern);
    return true;
  });

  const enrichedGrammar: GrammarSeedItem[] = uniqueGrammar.map((g, gIdx) => {
    const detail = n5Extra?.grammarDetails?.[gIdx];

    const extraExs: GrammarExerciseSeedItem[] = [
      ...(detail?.extraExercises ?? []),
    ];

    // Add real example translation / pattern recognition drill if < 4 exercises
    if (g.exercises.length + extraExs.length < 4 && g.examples.length > 0) {
      const ex0 = g.examples[0];
      const siblingVi = uniqueGrammar
        .filter((other) => other.pattern !== g.pattern)
        .map((other) => other.examples[0]?.vi || other.meaningVi)
        .filter((v) => v && v !== ex0.vi);
      const fallbackVi = [
        'Không thể thực hiện hành động đó vào lúc này.',
        'Xin phép được xác nhận lại kế hoạch với cấp trên.',
        'Dù thế nào đi nữa cũng cần giữ đúng hẹn.',
      ];
      const distractors = [...siblingVi, ...fallbackVi]
        .filter((v, idx, arr) => v !== ex0.vi && arr.indexOf(v) === idx)
        .slice(0, 3);
      const opts = [ex0.vi, ...distractors];
      const shift = gIdx % opts.length;
      const rotated = [...opts.slice(shift), ...opts.slice(0, shift)];

      extraExs.push({
        type: ExerciseType.CHOICE,
        prompt: `Chọn nghĩa tiếng Việt chính xác của câu: 「${ex0.jp}」`,
        hint: `Áp dụng mẫu ${g.pattern}`,
        options: rotated,
        correctAnswer: ex0.vi,
        explanation: `Câu 「${ex0.jp}」 áp dụng mẫu「${g.pattern}」(${g.meaningVi}), có nghĩa là: "${ex0.vi}".`,
      });
    }

    // Add particle / structure fill-in-the-blank drill from real Japanese example if < 4 exercises
    if (g.exercises.length + extraExs.length < 4 && g.examples.length > 0) {
      const targetEx = g.examples[g.examples.length - 1];
      const foundParticle = JAPANESE_PARTICLES.find((p) =>
        targetEx.jp.includes(p),
      );
      if (foundParticle) {
        const blanked = targetEx.jp.replace(foundParticle, '（　）');
        const otherParticles = JAPANESE_PARTICLES.filter(
          (p) => p !== foundParticle,
        ).slice(0, 3);
        const opts = [foundParticle, ...otherParticles];
        const shift = (lesson.order + gIdx) % opts.length;
        const rotated = [...opts.slice(shift), ...opts.slice(0, shift)];

        extraExs.push({
          type: ExerciseType.CHOICE,
          prompt: `Chọn trợ từ thích hợp điền vào chỗ trống: ${blanked}`,
          hint: `Nghĩa câu: "${targetEx.vi}"`,
          options: rotated,
          correctAnswer: foundParticle,
          explanation: `Trong câu「${targetEx.jp}」(${targetEx.vi}), vị trí này sử dụng trợ từ「${foundParticle}」theo cấu trúc ${g.structure}.`,
        });
      }
    }

    // Add active recall Japanese sentence selection if still < 4 exercises
    if (g.exercises.length + extraExs.length < 4 && g.examples.length > 0) {
      const ex0 = g.examples[0];
      const wrongSentences = uniqueGrammar
        .filter((other) => other.pattern !== g.pattern && other.examples.length > 0)
        .map((other) => other.examples[0].jp)
        .filter((s, idx, arr) => s && s !== ex0.jp && arr.indexOf(s) === idx);
      const fallbackJp = [
        '明日の会議について、もう一度確認しておきます。',
        '時間がありませんから、急いで準備しましょう。',
        'その件については、後ほどご連絡いたします。',
      ].filter((s) => s !== ex0.jp);
      const distractorsJp = [...wrongSentences, ...fallbackJp].slice(0, 3);
      if (distractorsJp.length >= 3) {
        const opts = [ex0.jp, ...distractorsJp];
        const shift = (lesson.order + 1) % opts.length;
        const rotated = [...opts.slice(shift), ...opts.slice(0, shift)];
        extraExs.push({
          type: ExerciseType.CHOICE,
          prompt: `Chọn câu tiếng Nhật diễn đạt đúng nghĩa: "${ex0.vi}"`,
          options: rotated,
          correctAnswer: ex0.jp,
          explanation: `Mẫu「${g.pattern}」(${g.structure}) tạo thành câu chuẩn:「${ex0.jp}」.`,
        });
      }
    }

    const combinedExamples = [...g.examples, ...(detail?.extraExamples ?? [])];
    const combinedExplanation = buildDeepGrammarExplanation(
      lesson.order,
      g,
      detail?.extraExplanation,
      combinedExamples,
    );
    const progression = resolveLessonGrammarOrder(lesson.order, g.pattern, gIdx);

    return {
      ...g,
      explanation: combinedExplanation,
      examples: combinedExamples,
      exercises: [...g.exercises, ...extraExs],
      orderIndex: progression.orderIndex,
      difficulty: progression.difficulty,
    };
  });

  enrichedGrammar.sort(
    (a, b) => (a.orderIndex ?? 999) - (b.orderIndex ?? 999),
  );

  const enrichedLessonBase: CurriculumLessonSeed = {
    ...lesson,
    vocabulary: uniqueVocab,
    grammar: enrichedGrammar,
  };

  const mediaPack = buildExpandedDialogues(enrichedLessonBase);

  return {
    ...enrichedLessonBase,
    dialogue: mediaPack.primaryDialogue,
    dialogues: mediaPack.scenes,
    passage: mediaPack.passage,
  };
}

