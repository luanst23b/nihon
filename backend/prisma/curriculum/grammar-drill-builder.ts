import { ExerciseType } from '@prisma/client';
import type { CurriculumLessonSeed, GrammarExerciseSeedItem, GrammarSeedItem } from './types';
import { getN5Enrichment } from './n5-extra-1-25';
import { CANONICAL_N5_VOCAB_1_13 } from './canonical-n5-vocab-1';
import { CANONICAL_N5_VOCAB_14_25 } from './canonical-n5-vocab-2';
import { CANONICAL_N4_VOCAB_26_38 } from './canonical-n4-vocab-1';
import { CANONICAL_N4_VOCAB_39_50 } from './canonical-n4-vocab-2';
import { EXTRA_N3N1_CANONICAL_VOCAB } from './canonical-n3n1-vocab';
import { CANONICAL_N5_GRAMMAR_TRANSFORMS, type LessonGrammarTransform } from './canonical-n5-grammar';
import { CANONICAL_N4_GRAMMAR_TRANSFORMS } from './canonical-n4-grammar';
import { CANONICAL_N3N1_GRAMMAR_TRANSFORMS } from './canonical-n3n1-grammar';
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
import {
  normalizeGrammarExactKey,
  resolveLessonGrammarOrder,
} from './grammar-progression-order';
import { buildExpandedDialogues } from './lesson-media-pack';

const JAPANESE_PARTICLES = ['は', 'を', 'が', 'に', 'で', 'へ', 'と', 'の', 'から', 'まで'];

export function enrichLesson(lesson: CurriculumLessonSeed): CurriculumLessonSeed {
  const n5Extra = lesson.order <= 25 ? getN5Enrichment(lesson.order) : null;
  const canonicalN5Vocab =
    lesson.order <= 13
      ? CANONICAL_N5_VOCAB_1_13[lesson.order]
      : lesson.order <= 25
        ? CANONICAL_N5_VOCAB_14_25[lesson.order]
        : undefined;
  const canonicalN4Vocab =
    lesson.order >= 26 && lesson.order <= 38
      ? CANONICAL_N4_VOCAB_26_38[lesson.order]
      : lesson.order >= 39 && lesson.order <= 50
        ? CANONICAL_N4_VOCAB_39_50[lesson.order]
        : undefined;

  const fullVocab =
    lesson.order >= 51 && lesson.order <= 60
      ? (EXTRA_FULL_N3_VOCAB[lesson.order] ?? [])
      : lesson.order >= 61 && lesson.order <= 70
        ? (EXTRA_FULL_N2_VOCAB[lesson.order] ?? [])
        : lesson.order >= 71
          ? (EXTRA_FULL_N1_VOCAB[lesson.order] ?? [])
          : [];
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

  const mergedVocab = canonicalN5Vocab
    ? canonicalN5Vocab
    : canonicalN4Vocab
      ? canonicalN4Vocab
      : [
          ...lesson.vocabulary,
          ...fullVocab,
          ...(EXTRA_N3N1_CANONICAL_VOCAB[lesson.order] ?? []),
        ];

  // Deduplicate vocab by word while keeping strict textbook order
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

  // Tag original N5 extra details BEFORE splitting/adding so indices remain aligned
  const taggedGrammar = uniqueGrammar.map((g, gIdx) => ({
    item: g,
    detail: n5Extra?.grammarDetails?.[gIdx],
  }));

  const grammarTransform: LessonGrammarTransform | undefined =
    lesson.order <= 25
      ? CANONICAL_N5_GRAMMAR_TRANSFORMS[lesson.order]
      : lesson.order <= 50
        ? CANONICAL_N4_GRAMMAR_TRANSFORMS[lesson.order]
        : CANONICAL_N3N1_GRAMMAR_TRANSFORMS[lesson.order];

  const transformedGrammar: typeof taggedGrammar = [];
  if (grammarTransform) {
    const usedRules = new Set<object>();
    for (const entry of taggedGrammar) {
      const rule =
        grammarTransform.replace?.find(
          (r) => !usedRules.has(r) && entry.item.pattern.includes(r.targetPatternIncludes),
        ) ??
        grammarTransform.replace?.find(
          (r) =>
            !usedRules.has(r) &&
            normalizeGrammarExactKey(entry.item.pattern).includes(
              normalizeGrammarExactKey(r.targetPatternIncludes),
            ),
        );
      if (rule) {
        usedRules.add(rule);
        for (const replacementItem of rule.items) {
          transformedGrammar.push({ item: replacementItem, detail: undefined });
        }
      } else {
        transformedGrammar.push(entry);
      }
    }
    for (const added of grammarTransform.add ?? []) {
      const alreadyExists = transformedGrammar.some(
        (e) =>
          normalizeGrammarExactKey(e.item.pattern) ===
          normalizeGrammarExactKey(added.pattern),
      );
      if (!alreadyExists) {
        transformedGrammar.push({ item: added, detail: undefined });
      }
    }
  } else {
    transformedGrammar.push(...taggedGrammar);
  }

  const enrichedGrammar: GrammarSeedItem[] = transformedGrammar.map(
    ({ item: g, detail }, gIdx) => {

    const extraExs: GrammarExerciseSeedItem[] = [
      ...(detail?.extraExercises ?? []),
    ];

    // Add real example translation / pattern recognition drill if < 4 exercises
    if (g.exercises.length + extraExs.length < 4 && g.examples.length > 0) {
      const ex0 = g.examples[0];
      const siblingVi = transformedGrammar
        .filter((other) => other.item.pattern !== g.pattern)
        .map((other) => other.item.examples[0]?.vi || other.item.meaningVi)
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
      const wrongSentences = transformedGrammar
        .filter((other) => other.item.pattern !== g.pattern && other.item.examples.length > 0)
        .map((other) => other.item.examples[0].jp)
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

    // Add second-example meaning comprehension drill if still < 4 exercises
    if (g.exercises.length + extraExs.length < 4 && g.examples.length > 0) {
      const targetEx = g.examples[g.examples.length - 1];
      const siblingVi = transformedGrammar
        .filter((other) => other.item.pattern !== g.pattern)
        .map((other) => other.item.examples[0]?.vi || other.item.meaningVi)
        .filter((v) => v && v !== targetEx.vi);
      const fallbackVi = [
        'Không thể thực hiện hành động đó vào lúc này.',
        'Xin phép được xác nhận lại kế hoạch với cấp trên.',
        'Hãy kiểm tra lại điều kiện áp dụng trước khi dùng.',
      ];
      const distractors = [...siblingVi, ...fallbackVi]
        .filter((v, idx, arr) => v !== targetEx.vi && arr.indexOf(v) === idx)
        .slice(0, 3);
      if (distractors.length >= 3) {
        const opts = [targetEx.vi, ...distractors];
        const shift = (lesson.order + gIdx + 2) % opts.length;
        const rotated = [...opts.slice(shift), ...opts.slice(0, shift)];
        extraExs.push({
          type: ExerciseType.CHOICE,
          prompt: `Ý nghĩa chính xác nhất của cấu trúc 「${g.pattern}」 trong câu「${targetEx.jp}」 là gì?`,
          hint: g.meaningVi,
          options: rotated,
          correctAnswer: targetEx.vi,
          explanation: `Câu「${targetEx.jp}」dùng mẫu「${g.pattern}」mang nghĩa: "${targetEx.vi}".`,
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

