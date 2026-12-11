import { JlptLevel, Prisma, PrismaClient } from '@prisma/client';
import { N5_LESSONS_1_13 } from './curriculum/n5-lessons-1-13';
import { N5_LESSONS_14_25 } from './curriculum/n5-lessons-14-25';
import { N4_LESSONS_26_38 } from './curriculum/n4-lessons-26-38';
import { N4_LESSONS_39_50 } from './curriculum/n4-lessons-39-50';
import { N3_LESSONS_51_60 } from './curriculum/n3-lessons-51-60';
import { N2_LESSONS_61_70 } from './curriculum/n2-lessons-61-70';
import { N1_LESSONS_71_80 } from './curriculum/n1-lessons-71-80';
import { enrichLesson } from './curriculum/grammar-drill-builder';
import {
  normalizeGrammarExactKey,
  normalizeGrammarKey,
} from './curriculum/grammar-progression-order';
import { applyProgressiveCurriculum } from './curriculum/kana-kanji-progression';
import {
  buildMixedComprehensiveTest,
  buildMixedQuestionsForLesson,
  type GeneratedTestQuestion,
} from './curriculum/test-builder';
import { PITCH_ACCENT_LEXICON } from './curriculum/pitch-mnemonic-data';
import type { CurriculumLessonSeed } from './curriculum/types';

const prisma = new PrismaClient();
const KANJI_CHAR_RE = /[\u4E00-\u9FAF\u3400-\u4DBF]/;
const KATAKANA_RE = /[\u30A0-\u30FF]/;

function canonicalizeJson(val: unknown): unknown {
  if (val === undefined) return undefined;
  if (val === null || typeof val !== 'object') return val;
  if (Array.isArray(val)) return val.map(canonicalizeJson);
  const entries = Object.entries(val as Record<string, unknown>)
    .filter(([, v]) => v !== undefined)
    .sort(([a], [b]) => a.localeCompare(b));
  const out: Record<string, unknown> = {};
  for (const [k, v] of entries) {
    out[k] = canonicalizeJson(v);
  }
  return out;
}

function sameJson(a: unknown, b: unknown): boolean {
  return (
    JSON.stringify(canonicalizeJson(a)) === JSON.stringify(canonicalizeJson(b))
  );
}

async function syncTestQuestions(
  testId: string,
  testTitle: string,
  generated: GeneratedTestQuestion[],
): Promise<number> {
  const existing = await prisma.question.findMany({
    where: { testId },
    orderBy: { order: 'asc' },
  });
  const attemptCount = await prisma.testAttempt.count({
    where: { testId },
  });

  let updated = 0;
  const pairCount = Math.min(existing.length, generated.length);

  for (let i = 0; i < pairCount; i++) {
    const dbQ = existing[i];
    const gq = generated[i];
    if (
      dbQ.order !== gq.order ||
      dbQ.prompt !== gq.prompt ||
      dbQ.correctAnswer !== gq.correctAnswer ||
      (dbQ.explanation ?? '') !== gq.explanation ||
      !sameJson(dbQ.options, gq.options)
    ) {
      await prisma.question.update({
        where: { id: dbQ.id },
        data: {
          order: gq.order,
          prompt: gq.prompt,
          options: gq.options,
          correctAnswer: gq.correctAnswer,
          explanation: gq.explanation,
        },
      });
      updated += 1;
    }
  }

  if (existing.length < generated.length) {
    for (let i = existing.length; i < generated.length; i++) {
      const gq = generated[i];
      await prisma.question.create({
        data: {
          testId,
          order: gq.order,
          prompt: gq.prompt,
          options: gq.options,
          correctAnswer: gq.correctAnswer,
          explanation: gq.explanation,
        },
      });
      updated += 1;
    }
  } else if (existing.length > generated.length) {
    if (attemptCount === 0) {
      const extraIds = existing.slice(generated.length).map((q) => q.id);
      await prisma.question.deleteMany({
        where: { id: { in: extraIds } },
      });
      updated += extraIds.length;
    } else {
      console.warn(
        `[WARN] Test "${testTitle}" has ${attemptCount} attempts and ${existing.length} vs ${generated.length} questions — kept tail rows safely.`,
      );
    }
  }

  return updated;
}

async function main() {
  const enrichedLessons: CurriculumLessonSeed[] = [
    ...N5_LESSONS_1_13,
    ...N5_LESSONS_14_25,
    ...N4_LESSONS_26_38,
    ...N4_LESSONS_39_50,
    ...N3_LESSONS_51_60,
    ...N2_LESSONS_61_70,
    ...N1_LESSONS_71_80,
  ].map(enrichLesson);

  const allLessons = applyProgressiveCurriculum(enrichedLessons);

  let updatedLessons = 0;
  let updatedVocab = 0;
  let updatedGrammar = 0;
  let updatedExercises = 0;
  let updatedQuestions = 0;

  for (const seedLesson of allLessons) {
    const dbLesson = await prisma.lesson.findUnique({
      where: { slug: seedLesson.slug },
      include: {
        vocabulary: { orderBy: { id: 'asc' } },
        grammar: {
          orderBy: { id: 'asc' },
          include: { exercises: { orderBy: { order: 'asc' } } },
        },
        tests: { select: { id: true, title: true } },
      },
    });
    if (!dbLesson) continue;

    // 1. Sync Lesson title, summary & content (objectives, natural dialogues, passage, cultureTip)
    const targetContent = {
      objectives: seedLesson.objectives,
      dialogue: seedLesson.dialogue,
      dialogues: seedLesson.dialogues,
      passage: seedLesson.passage,
      cultureTip: seedLesson.cultureTip,
    };
    if (
      dbLesson.title !== seedLesson.title ||
      dbLesson.summary !== seedLesson.summary ||
      !sameJson(dbLesson.content, targetContent)
    ) {
      await prisma.lesson.update({
        where: { id: dbLesson.id },
        data: {
          title: seedLesson.title,
          summary: seedLesson.summary,
          content: targetContent as unknown as Prisma.InputJsonValue,
        },
      });
      updatedLessons += 1;
    }

    // 2. Sync Vocabulary for Lessons 1–25 (preserves Katakana while gating Kanji)
    if (seedLesson.order <= 25) {
      const matchedDbIds = new Set<string>();
      for (let idx = 0; idx < seedLesson.vocabulary.length; idx++) {
        const sv = seedLesson.vocabulary[idx];
        let dv = dbLesson.vocabulary.find(
          (v) =>
            !matchedDbIds.has(v.id) &&
            v.reading === sv.reading &&
            v.romaji === sv.romaji,
        );
        if (!dv) {
          dv = dbLesson.vocabulary.find(
            (v) => !matchedDbIds.has(v.id) && v.reading === sv.reading,
          );
        }
        if (
          !dv &&
          dbLesson.vocabulary[idx] &&
          !matchedDbIds.has(dbLesson.vocabulary[idx].id)
        ) {
          dv = dbLesson.vocabulary[idx];
        }
        if (!dv) continue;
        matchedDbIds.add(dv.id);

        const expectedPitch =
          dv.pitchPattern ??
          PITCH_ACCENT_LEXICON[sv.pitchLookupWord ?? sv.word] ??
          PITCH_ACCENT_LEXICON[sv.word] ??
          null;

        if (
          dv.word !== sv.word ||
          dv.reading !== sv.reading ||
          dv.sinoVi !== sv.sinoVi ||
          dv.exampleJp !== sv.exampleJp ||
          dv.pitchPattern !== expectedPitch
        ) {
          await prisma.vocabulary.update({
            where: { id: dv.id },
            data: {
              word: sv.word,
              reading: sv.reading,
              sinoVi: sv.sinoVi,
              exampleJp: sv.exampleJp,
              pitchPattern: expectedPitch,
            },
          });
          updatedVocab += 1;
        }
      }
    }

    // 3. Sync Grammar & GrammarExercises across all 80 lessons in-place (match by pattern, never overwrite IDs)
    const matchedGrammarIds = new Set<string>();
    for (let gi = 0; gi < seedLesson.grammar.length; gi++) {
      const sg = seedLesson.grammar[gi];
      const exactKey = normalizeGrammarExactKey(sg.pattern);
      const looseKey = normalizeGrammarKey(sg.pattern);
      let dg =
        dbLesson.grammar.find(
          (g) => !matchedGrammarIds.has(g.id) && normalizeGrammarExactKey(g.pattern) === exactKey,
        ) ??
        dbLesson.grammar.find(
          (g) => !matchedGrammarIds.has(g.id) && normalizeGrammarKey(g.pattern) === looseKey,
        ) ??
        (dbLesson.grammar[gi] && !matchedGrammarIds.has(dbLesson.grammar[gi].id)
          ? dbLesson.grammar[gi]
          : undefined);
      if (!dg) continue;
      matchedGrammarIds.add(dg.id);

      const targetOrderIndex = sg.orderIndex ?? gi + 1;
      const targetDifficulty = sg.difficulty ?? 1;

      if (
        dg.pattern !== sg.pattern ||
        (dg.structure ?? '') !== (sg.structure ?? '') ||
        dg.meaningVi !== sg.meaningVi ||
        dg.explanation !== sg.explanation ||
        dg.orderIndex !== targetOrderIndex ||
        dg.difficulty !== targetDifficulty ||
        !sameJson(dg.examples, sg.examples)
      ) {
        await prisma.grammar.update({
          where: { id: dg.id },
          data: {
            pattern: sg.pattern,
            structure: sg.structure,
            meaningVi: sg.meaningVi,
            explanation: sg.explanation,
            orderIndex: targetOrderIndex,
            difficulty: targetDifficulty,
            examples: sg.examples as unknown as Prisma.InputJsonValue,
          },
        });
        updatedGrammar += 1;
      }

      const exPairCount = Math.min(sg.exercises.length, dg.exercises.length);
      for (let ei = 0; ei < exPairCount; ei++) {
        const se = sg.exercises[ei];
        const de = dg.exercises[ei];
        const desiredOrder = ei + 1;
        if (
          de.order !== desiredOrder ||
          de.type !== se.type ||
          de.prompt !== se.prompt ||
          (de.hint ?? null) !== (se.hint ?? null) ||
          de.correctAnswer !== se.correctAnswer ||
          de.explanation !== se.explanation ||
          !sameJson(de.options, se.options)
        ) {
          await prisma.grammarExercise.update({
            where: { id: de.id },
            data: {
              order: desiredOrder,
              type: se.type,
              prompt: se.prompt,
              hint: se.hint ?? null,
              options: se.options,
              correctAnswer: se.correctAnswer,
              explanation: se.explanation,
            },
          });
          updatedExercises += 1;
        }
      }

      if (dg.exercises.length < sg.exercises.length) {
        for (let ei = dg.exercises.length; ei < sg.exercises.length; ei++) {
          const se = sg.exercises[ei];
          await prisma.grammarExercise.create({
            data: {
              grammarId: dg.id,
              order: ei + 1,
              type: se.type,
              prompt: se.prompt,
              hint: se.hint ?? null,
              options: se.options,
              correctAnswer: se.correctAnswer,
              explanation: se.explanation,
            },
          });
          updatedExercises += 1;
        }
      } else if (dg.exercises.length > sg.exercises.length) {
        const extraExIds = dg.exercises
          .slice(sg.exercises.length)
          .map((e) => e.id);
        await prisma.grammarExercise.deleteMany({
          where: { id: { in: extraExIds } },
        });
        updatedExercises += extraExIds.length;
      }
    }

    // 4. Sync end-of-lesson Test questions
    const lessonQuizQuestions = buildMixedQuestionsForLesson(seedLesson);
    for (const t of dbLesson.tests) {
      updatedQuestions += await syncTestQuestions(
        t.id,
        t.title,
        lessonQuizQuestions,
      );
    }
  }

  // 5. Sync comprehensive N5–N1 review tests created by seed.ts
  const n5Lessons = allLessons.filter((l) => l.level === JlptLevel.N5);
  const n4Lessons = allLessons.filter((l) => l.level === JlptLevel.N4);
  const n3Lessons = allLessons.filter((l) => l.level === JlptLevel.N3);
  const n2Lessons = allLessons.filter((l) => l.level === JlptLevel.N2);
  const n1Lessons = allLessons.filter((l) => l.level === JlptLevel.N1);

  const globalTests: { title: string; questions: GeneratedTestQuestion[] }[] = [
    {
      title: 'Đề thi tổng hợp JLPT N5 — Sơ cấp 1 (50 câu trộn lẫn)',
      questions: buildMixedComprehensiveTest(n5Lessons, 50, 101),
    },
    {
      title: 'Đề ôn tập trọng tâm JLPT N5 — Thể động từ & Mệnh đề (50 câu · Pro)',
      questions: buildMixedComprehensiveTest(
        n5Lessons.filter((l) => l.order >= 14),
        50,
        202,
      ),
    },
    {
      title: 'Đề kiểm tra giữa kỳ Sơ cấp 1 — Ôn tập Bài 01–13 (30 câu trộn lẫn)',
      questions: buildMixedComprehensiveTest(
        n5Lessons.filter((l) => l.order <= 13),
        30,
        303,
      ),
    },
    {
      title: 'Đề thi tổng hợp JLPT N4 — Sơ cấp 2 (50 câu trộn lẫn · Pro)',
      questions: buildMixedComprehensiveTest(n4Lessons, 50, 404),
    },
    {
      title: 'Đề luyện thi chuyên sâu JLPT N4 — Bị động, Sai khiến & Kính ngữ (50 câu · Pro)',
      questions: buildMixedComprehensiveTest(
        n4Lessons.filter((l) => l.order >= 36),
        50,
        505,
      ),
    },
    {
      title: 'Đề kiểm tra giữa kỳ Sơ cấp 2 — 復習 Bài 26–38 (30 câu trộn lẫn · Pro)',
      questions: buildMixedComprehensiveTest(
        n4Lessons.filter((l) => l.order <= 38),
        30,
        606,
      ),
    },
    {
      title: 'Đề thi tổng hợp JLPT N3 — Trung cấp (40 câu trộn lẫn)',
      questions: buildMixedComprehensiveTest(n3Lessons, 40, 707),
    },
    {
      title: 'Đề thi tổng hợp JLPT N2 — Trung cao cấp (40 câu trộn lẫn)',
      questions: buildMixedComprehensiveTest(n2Lessons, 40, 808),
    },
    {
      title: 'Đề thi tổng hợp JLPT N1 — Cao cấp (40 câu trộn lẫn)',
      questions: buildMixedComprehensiveTest(n1Lessons, 40, 909),
    },
  ];

  for (const gt of globalTests) {
    const dbTest = await prisma.test.findFirst({
      where: { title: gt.title, lessonId: null },
      select: { id: true, title: true },
    });
    if (dbTest) {
      updatedQuestions += await syncTestQuestions(
        dbTest.id,
        dbTest.title,
        gt.questions,
      );
    }
  }

  // Verification across Bài 01–10 and all 80 lessons
  const allDbLessons = await prisma.lesson.findMany({
    orderBy: { order: 'asc' },
    include: {
      vocabulary: true,
      grammar: { include: { exercises: true } },
      tests: { include: { questions: true } },
    },
  });

  let strayKanjiCount = 0;
  let kataVocabInEarly = 0;
  let sceneIssues = 0;

  for (const l of allDbLessons) {
    const contentObj = l.content as {
      dialogues?: { lines?: unknown[] }[];
      passage?: { paragraphs?: unknown[] };
    } | null;
    if (
      !contentObj?.dialogues ||
      contentObj.dialogues.length < 2 ||
      !contentObj.passage?.paragraphs ||
      contentObj.passage.paragraphs.length < 2
    ) {
      sceneIssues += 1;
      console.error(`[ERROR] Lesson B${l.order} missing scenes/passage.`);
    }

    if (l.order <= 10) {
      if (KANJI_CHAR_RE.test(`${l.title} ${l.summary} ${JSON.stringify(l.content)}`)) {
        strayKanjiCount += 1;
        console.error(`[ERROR] Stray Kanji in Lesson B${l.order}`);
      }
      for (const v of l.vocabulary) {
        if (KANJI_CHAR_RE.test(`${v.word} ${v.reading} ${v.exampleJp}`)) {
          strayKanjiCount += 1;
          console.error(`[ERROR] Stray Kanji in Vocab B${l.order}: ${v.word}`);
        }
        if (KATAKANA_RE.test(v.word)) kataVocabInEarly += 1;
      }
      for (const g of l.grammar) {
        const gTxt = `${g.pattern} ${g.structure ?? ''} ${g.meaningVi} ${g.explanation} ${JSON.stringify(g.examples)}`;
        if (KANJI_CHAR_RE.test(gTxt)) {
          strayKanjiCount += 1;
          console.error(`[ERROR] Stray Kanji in Grammar B${l.order}: ${g.pattern}`);
        }
        for (const ex of g.exercises) {
          if (
            KANJI_CHAR_RE.test(
              `${ex.prompt} ${ex.hint ?? ''} ${JSON.stringify(ex.options)} ${ex.correctAnswer} ${ex.explanation}`,
            )
          ) {
            strayKanjiCount += 1;
            console.error(`[ERROR] Stray Kanji in Exercise B${l.order}`);
          }
        }
      }
      for (const t of l.tests) {
        for (const q of t.questions) {
          if (
            KANJI_CHAR_RE.test(
              `${q.prompt} ${JSON.stringify(q.options)} ${q.correctAnswer} ${q.explanation ?? ''}`,
            )
          ) {
            strayKanjiCount += 1;
            console.error(`[ERROR] Stray Kanji in Test B${l.order} Q${q.order}`);
          }
        }
      }
    }
  }

  console.log('Full 80-lesson curriculum sync completed:', {
    lessonsChecked: allDbLessons.length,
    updatedLessons,
    updatedVocab,
    updatedGrammar,
    updatedExercises,
    updatedQuestions,
    katakanaVocabInBai1to10: kataVocabInEarly,
    strayKanjiFound: strayKanjiCount,
    sceneIssues,
  });

  if (strayKanjiCount > 0 || sceneIssues > 0) {
    process.exitCode = 1;
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

