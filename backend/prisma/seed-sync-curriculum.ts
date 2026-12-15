import { JlptLevel, Prisma, PrismaClient } from '@prisma/client';
import Redis from 'ioredis';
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

async function invalidateCurriculumCaches(): Promise<number> {
  const redisUrl = process.env.REDIS_URL?.trim();
  if (!redisUrl || redisUrl.toLowerCase() === 'off') {
    return 0;
  }

  const client = new Redis(redisUrl, {
    maxRetriesPerRequest: 1,
    connectTimeout: 5000,
    lazyConnect: true,
    enableOfflineQueue: false,
    retryStrategy: () => null,
  });
  client.on('error', () => {
    // Suppress unhandled ioredis connection warnings when Redis is offline
  });

  try {
    await client.connect();
    const prefixes = [
      'cache:courses:',
      'cache:lesson:',
      'cache:lessons:',
      'cache:vocab:',
      'cache:grammar:',
      'cache:kanji:',
      'cache:search:',
      'cache:tests:',
      'cache:progress:summary:',
      'cache:ai:lessonbrief:',
    ];
    let deletedTotal = 0;

    for (const prefix of prefixes) {
      let cursor = '0';
      do {
        const [nextCursor, keys] = await client.scan(
          cursor,
          'MATCH',
          `${prefix}*`,
          'COUNT',
          200,
        );
        cursor = nextCursor;
        if (keys.length > 0) {
          deletedTotal += await client.del(...keys);
        }
      } while (cursor !== '0');
    }
    return deletedTotal;
  } catch (err) {
    console.warn(
      '⚠️ Không thể kết nối Redis để xóa cache:',
      err instanceof Error ? err.message : String(err),
    );
    return 0;
  } finally {
    client.disconnect();
  }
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

  const allKanjiRows = await prisma.kanji.findMany({
    select: { id: true, char: true },
  });
  const kanjiIdByChar = new Map(allKanjiRows.map((k) => [k.char, k.id]));
  const connectKanjiForWord = (word: string) => {
    const matched: { id: string }[] = [];
    const seenIds = new Set<string>();
    for (const ch of word) {
      const kId = kanjiIdByChar.get(ch);
      if (kId && !seenIds.has(kId)) {
        seenIds.add(kId);
        matched.push({ id: kId });
      }
    }
    return matched;
  };

  let updatedLessons = 0;
  let updatedVocab = 0;
  let createdVocab = 0;
  let unassignedVocab = 0;
  let updatedGrammar = 0;
  let createdGrammar = 0;
  let updatedExercises = 0;
  let updatedQuestions = 0;

  for (const seedLesson of allLessons) {
    const dbLesson = await prisma.lesson.findUnique({
      where: { slug: seedLesson.slug },
      include: {
        vocabulary: { orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }] },
        grammar: {
          orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }],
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

    // 2. Sync Vocabulary across ALL 80 lessons with multi-pass identity preservation (NO deleteMany)
    const matchedVocabBySeedIdx = new Map<
      number,
      (typeof dbLesson.vocabulary)[number]
    >();
    const matchedDbVocabIds = new Set<string>();

    // Pass 1: exact word match across existing lesson words
    for (let idx = 0; idx < seedLesson.vocabulary.length; idx++) {
      const sv = seedLesson.vocabulary[idx];
      const dv = dbLesson.vocabulary.find(
        (v) => !matchedDbVocabIds.has(v.id) && v.word === sv.word,
      );
      if (dv) {
        matchedVocabBySeedIdx.set(idx, dv);
        matchedDbVocabIds.add(dv.id);
      }
    }
    // Pass 2: reading + romaji match (handles Kana <-> Kanji progression)
    for (let idx = 0; idx < seedLesson.vocabulary.length; idx++) {
      if (matchedVocabBySeedIdx.has(idx)) continue;
      const sv = seedLesson.vocabulary[idx];
      const dv = dbLesson.vocabulary.find(
        (v) =>
          !matchedDbVocabIds.has(v.id) &&
          v.reading === sv.reading &&
          v.romaji === sv.romaji,
      );
      if (dv) {
        matchedVocabBySeedIdx.set(idx, dv);
        matchedDbVocabIds.add(dv.id);
      }
    }
    // Pass 3: reading-only match for slightly adjusted romaji/formatting
    for (let idx = 0; idx < seedLesson.vocabulary.length; idx++) {
      if (matchedVocabBySeedIdx.has(idx)) continue;
      const sv = seedLesson.vocabulary[idx];
      const dv = dbLesson.vocabulary.find(
        (v) => !matchedDbVocabIds.has(v.id) && v.reading === sv.reading,
      );
      if (dv) {
        matchedVocabBySeedIdx.set(idx, dv);
        matchedDbVocabIds.add(dv.id);
      }
    }

    // Update matched or insert newly added canonical textbook vocabulary words
    for (let idx = 0; idx < seedLesson.vocabulary.length; idx++) {
      const sv = seedLesson.vocabulary[idx];
      const desiredOrder = idx + 1;
      const resolvedLexPitch =
        PITCH_ACCENT_LEXICON[sv.pitchLookupWord ?? sv.word] ??
        PITCH_ACCENT_LEXICON[sv.word] ??
        null;
      const dv = matchedVocabBySeedIdx.get(idx);

      if (dv) {
        const expectedPitch = dv.pitchPattern ?? resolvedLexPitch;
        const wordChanged = dv.word !== sv.word;
        if (
          wordChanged ||
          dv.reading !== sv.reading ||
          dv.romaji !== sv.romaji ||
          (dv.sinoVi ?? '') !== (sv.sinoVi ?? '') ||
          dv.meaningVi !== sv.meaningVi ||
          (dv.exampleJp ?? '') !== (sv.exampleJp ?? '') ||
          (dv.exampleVi ?? '') !== (sv.exampleVi ?? '') ||
          dv.pitchPattern !== expectedPitch ||
          dv.orderIndex !== desiredOrder ||
          dv.level !== seedLesson.level
        ) {
          const kanjiConnections =
            wordChanged && seedLesson.order >= 11
              ? connectKanjiForWord(sv.word)
              : undefined;
          await prisma.vocabulary.update({
            where: { id: dv.id },
            data: {
              word: sv.word,
              reading: sv.reading,
              romaji: sv.romaji,
              sinoVi: sv.sinoVi,
              meaningVi: sv.meaningVi,
              exampleJp: sv.exampleJp,
              exampleVi: sv.exampleVi,
              pitchPattern: expectedPitch,
              orderIndex: desiredOrder,
              level: seedLesson.level,
              ...(kanjiConnections !== undefined
                ? { kanji: { set: kanjiConnections } }
                : {}),
            },
          });
          updatedVocab += 1;
        }
      } else {
        const kanjiConnections =
          seedLesson.order >= 11 ? connectKanjiForWord(sv.word) : [];
        await prisma.vocabulary.create({
          data: {
            word: sv.word,
            reading: sv.reading,
            romaji: sv.romaji,
            sinoVi: sv.sinoVi,
            meaningVi: sv.meaningVi,
            exampleJp: sv.exampleJp,
            exampleVi: sv.exampleVi,
            pitchPattern: resolvedLexPitch,
            orderIndex: desiredOrder,
            level: seedLesson.level,
            lessonId: dbLesson.id,
            kanji:
              kanjiConnections.length > 0
                ? { connect: kanjiConnections }
                : undefined,
          },
        });
        createdVocab += 1;
      }
    }

    // Safely detach any non-canonical leftover rows from lessonId without breaking user SrsCard FKs
    for (const dv of dbLesson.vocabulary) {
      if (!matchedDbVocabIds.has(dv.id)) {
        await prisma.vocabulary.update({
          where: { id: dv.id },
          data: { lessonId: null },
        });
        unassignedVocab += 1;
      }
    }

    // 3. Sync Grammar & GrammarExercises across ALL 80 lessons (exact 6 points/lesson, Dễ → Khó)
    const matchedGrammarBySeedIdx = new Map<
      number,
      (typeof dbLesson.grammar)[number]
    >();
    const matchedGrammarIds = new Set<string>();

    // Pass 1: exact normalized key
    for (let gi = 0; gi < seedLesson.grammar.length; gi++) {
      const exactKey = normalizeGrammarExactKey(seedLesson.grammar[gi].pattern);
      const dg = dbLesson.grammar.find(
        (g) =>
          !matchedGrammarIds.has(g.id) &&
          normalizeGrammarExactKey(g.pattern) === exactKey,
      );
      if (dg) {
        matchedGrammarBySeedIdx.set(gi, dg);
        matchedGrammarIds.add(dg.id);
      }
    }
    // Pass 2: loose normalized key
    for (let gi = 0; gi < seedLesson.grammar.length; gi++) {
      if (matchedGrammarBySeedIdx.has(gi)) continue;
      const looseKey = normalizeGrammarKey(seedLesson.grammar[gi].pattern);
      const dg = dbLesson.grammar.find(
        (g) =>
          !matchedGrammarIds.has(g.id) &&
          normalizeGrammarKey(g.pattern) === looseKey,
      );
      if (dg) {
        matchedGrammarBySeedIdx.set(gi, dg);
        matchedGrammarIds.add(dg.id);
      }
    }
    // Pass 3: split-pattern inheritance (e.g. merged row -> first split point)
    for (let gi = 0; gi < seedLesson.grammar.length; gi++) {
      if (matchedGrammarBySeedIdx.has(gi)) continue;
      const looseKey = normalizeGrammarKey(seedLesson.grammar[gi].pattern);
      if (looseKey.length < 3) continue;
      const dg = dbLesson.grammar.find((g) => {
        if (matchedGrammarIds.has(g.id)) return false;
        const gk = normalizeGrammarKey(g.pattern);
        return gk.includes(looseKey) || looseKey.includes(gk);
      });
      if (dg) {
        matchedGrammarBySeedIdx.set(gi, dg);
        matchedGrammarIds.add(dg.id);
      }
    }
    // Pass 4: reuse any remaining unused DB grammar row within the same lesson cleanly
    for (let gi = 0; gi < seedLesson.grammar.length; gi++) {
      if (matchedGrammarBySeedIdx.has(gi)) continue;
      const dg = dbLesson.grammar.find((g) => !matchedGrammarIds.has(g.id));
      if (dg) {
        matchedGrammarBySeedIdx.set(gi, dg);
        matchedGrammarIds.add(dg.id);
      }
    }

    for (let gi = 0; gi < seedLesson.grammar.length; gi++) {
      const sg = seedLesson.grammar[gi];
      const dg = matchedGrammarBySeedIdx.get(gi);
      const targetOrderIndex = sg.orderIndex ?? gi + 1;
      const targetDifficulty = sg.difficulty ?? 1;

      if (!dg) {
        await prisma.grammar.create({
          data: {
            pattern: sg.pattern,
            meaningVi: sg.meaningVi,
            structure: sg.structure,
            explanation: sg.explanation,
            examples: sg.examples as unknown as Prisma.InputJsonValue,
            level: seedLesson.level,
            isPro: seedLesson.isPro,
            orderIndex: targetOrderIndex,
            difficulty: targetDifficulty,
            lessonId: dbLesson.id,
            exercises: {
              create: sg.exercises.map((ex, ei) => ({
                type: ex.type,
                prompt: ex.prompt,
                hint: ex.hint ?? null,
                options: ex.options,
                correctAnswer: ex.correctAnswer,
                explanation: ex.explanation,
                order: ei + 1,
              })),
            },
          },
        });
        createdGrammar += 1;
        updatedExercises += sg.exercises.length;
        continue;
      }

      if (
        dg.pattern !== sg.pattern ||
        (dg.structure ?? '') !== (sg.structure ?? '') ||
        dg.meaningVi !== sg.meaningVi ||
        dg.explanation !== sg.explanation ||
        dg.orderIndex !== targetOrderIndex ||
        dg.difficulty !== targetDifficulty ||
        dg.level !== seedLesson.level ||
        dg.isPro !== seedLesson.isPro ||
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
            level: seedLesson.level,
            isPro: seedLesson.isPro,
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
      vocabulary: { orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }] },
      grammar: {
        orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }],
        include: { exercises: true },
      },
      tests: { include: { questions: true } },
    },
  });

  let strayKanjiCount = 0;
  let kataVocabInEarly = 0;
  let sceneIssues = 0;
  let grammarIssues = 0;
  let vocabIssues = 0;

  for (const l of allDbLessons) {
    if (l.grammar.length !== 6) {
      grammarIssues += 1;
      console.error(`[ERROR] Lesson B${l.order} grammar count=${l.grammar.length} (expected 6).`);
    }
    if (l.vocabulary.length < 32) {
      vocabIssues += 1;
      console.error(`[ERROR] Lesson B${l.order} vocab count=${l.vocabulary.length} (<32).`);
    }
    const seenWords = new Set<string>();
    for (let vi = 0; vi < l.vocabulary.length; vi++) {
      const v = l.vocabulary[vi];
      if (v.orderIndex !== vi + 1) {
        vocabIssues += 1;
        console.error(`[ERROR] Lesson B${l.order} vocab orderIndex mismatch at ${vi}: ${v.word}=${v.orderIndex}`);
      }
      if (seenWords.has(v.word)) {
        vocabIssues += 1;
        console.error(`[ERROR] Lesson B${l.order} duplicate vocab: ${v.word}`);
      }
      seenWords.add(v.word);
    }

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

  const totalDbVocab = await prisma.vocabulary.count();
  const totalLessonVocab = await prisma.vocabulary.count({ where: { lessonId: { not: null } } });
  const totalStandaloneVocab = await prisma.vocabulary.count({ where: { lessonId: null } });
  const totalDbGrammar = await prisma.grammar.count();
  const totalLessonGrammar = await prisma.grammar.count({ where: { lessonId: { not: null } } });
  const totalExercises = await prisma.grammarExercise.count();
  const clearedCacheKeys = await invalidateCurriculumCaches();

  console.log('Full 80-lesson curriculum sync completed:', {
    lessonsChecked: allDbLessons.length,
    updatedLessons,
    createdVocab,
    updatedVocab,
    unassignedVocab,
    createdGrammar,
    updatedGrammar,
    updatedExercises,
    updatedQuestions,
    katakanaVocabInBai1to10: kataVocabInEarly,
    strayKanjiFound: strayKanjiCount,
    vocabIssues,
    grammarIssues,
    sceneIssues,
    clearedCacheKeys,
    totals: {
      totalDbVocab,
      totalLessonVocab,
      totalStandaloneVocab,
      totalDbGrammar,
      totalLessonGrammar,
      totalExercises,
    },
  });

  if (
    strayKanjiCount > 0 ||
    sceneIssues > 0 ||
    grammarIssues > 0 ||
    vocabIssues > 0
  ) {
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

