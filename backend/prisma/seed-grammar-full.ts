import { JlptLevel, Prisma, PrismaClient } from '@prisma/client';
import { GRAMMAR_EXTRA_N1 } from './curriculum/grammar-extra-n1';
import { GRAMMAR_EXTRA_N2 } from './curriculum/grammar-extra-n2';
import { GRAMMAR_EXTRA_N3 } from './curriculum/grammar-extra-n3';
import { GRAMMAR_EXTRA_N5_N4 } from './curriculum/grammar-extra-n5-n4';
import { rankStandaloneGrammar } from './curriculum/grammar-progression-order';
import type { StandaloneGrammarSeed } from './curriculum/grammar-extra-types';

const prisma = new PrismaClient();

const LEVELS: JlptLevel[] = [
  JlptLevel.N5,
  JlptLevel.N4,
  JlptLevel.N3,
  JlptLevel.N2,
  JlptLevel.N1,
];

function normalizePatternKey(pattern: string): string {
  return pattern.replace(/[〜~～\s（）()・/「」[\]]+/g, '').toLowerCase().trim();
}

async function getGrammarStats(): Promise<
  Record<JlptLevel, number> & {
    totalGrammar: number;
    totalExercises: number;
    standaloneCount: number;
  }
> {
  const [grouped, totalExercises, standaloneCount] = await Promise.all([
    prisma.grammar.groupBy({
      by: ['level'],
      _count: { _all: true },
    }),
    prisma.grammarExercise.count(),
    prisma.grammar.count({ where: { lessonId: null } }),
  ]);

  const counts = {
    N5: 0,
    N4: 0,
    N3: 0,
    N2: 0,
    N1: 0,
    totalGrammar: 0,
    totalExercises,
    standaloneCount,
  };

  for (const row of grouped) {
    counts[row.level] = row._count._all;
    counts.totalGrammar += row._count._all;
  }
  return counts;
}

async function seedGrammarBank() {
  const before = await getGrammarStats();
  console.log('--- TRƯỚC KHI NẠP NGỮ PHÁP (DB) ---');
  console.log(
    `Tổng mẫu: ${before.totalGrammar} (Kho mở rộng: ${before.standaloneCount}) | Bài tập: ${before.totalExercises}`,
  );
  console.log(
    LEVELS.map((lvl) => `${lvl}: ${before[lvl]}`).join(' | '),
  );

  const allSeeds = rankStandaloneGrammar<StandaloneGrammarSeed>([
    ...GRAMMAR_EXTRA_N5_N4,
    ...GRAMMAR_EXTRA_N3,
    ...GRAMMAR_EXTRA_N2,
    ...GRAMMAR_EXTRA_N1,
  ]);

  const existingAll = await prisma.grammar.findMany({
    select: {
      id: true,
      lessonId: true,
      level: true,
      pattern: true,
      exercises: {
        select: {
          id: true,
          order: true,
        },
        orderBy: { order: 'asc' },
      },
    },
  });

  // Giữ nguyên hoàn toàn các mẫu gắn với 80 bài học gốc; chỉ quản lý/cập nhật nhóm standalone (lessonId: null)
  const lessonLinkedExactKeys = new Set<string>();
  const lessonLinkedNormKeys = new Set<string>();
  const standaloneByExactKey = new Map<
    string,
    (typeof existingAll)[number]
  >();
  const standaloneByNormalizedKey = new Map<
    string,
    (typeof existingAll)[number]
  >();

  for (const row of existingAll) {
    const exactKey = `${row.level}::${row.pattern.trim()}`;
    const globalNormKey = normalizePatternKey(row.pattern);
    const normKey = `${row.level}::${globalNormKey}`;
    if (row.lessonId !== null) {
      lessonLinkedExactKeys.add(exactKey);
      if (globalNormKey) lessonLinkedNormKeys.add(globalNormKey);
    } else {
      standaloneByExactKey.set(exactKey, row);
      standaloneByNormalizedKey.set(normKey, row);
    }
  }

  let createdGrammar = 0;
  let updatedGrammar = 0;
  let skippedLessonDup = 0;
  let createdExercises = 0;
  let updatedExercises = 0;

  for (const item of allSeeds) {
    const exactKey = `${item.level}::${item.pattern.trim()}`;
    const globalNormKey = normalizePatternKey(item.pattern);
    const normKey = `${item.level}::${globalNormKey}`;

    if (
      lessonLinkedExactKeys.has(exactKey) ||
      (globalNormKey && lessonLinkedNormKeys.has(globalNormKey))
    ) {
      skippedLessonDup += 1;
      continue;
    }

    const existingStandalone =
      standaloneByExactKey.get(exactKey) ??
      standaloneByNormalizedKey.get(normKey);

    let grammarId: string;
    const existingOrders = new Map<number, string>();

    if (!existingStandalone) {
      const created = await prisma.grammar.create({
        data: {
          lessonId: null,
          level: item.level,
          pattern: item.pattern,
          meaningVi: item.meaningVi,
          structure: item.structure,
          explanation: item.explanation,
          examples: item.examples as unknown as Prisma.InputJsonValue,
          isPro: item.isPro,
          orderIndex: item.orderIndex,
          difficulty: item.difficulty,
        },
        select: { id: true },
      });
      grammarId = created.id;
      createdGrammar += 1;
    } else {
      grammarId = existingStandalone.id;
      for (const ex of existingStandalone.exercises) {
        existingOrders.set(ex.order, ex.id);
      }
      await prisma.grammar.update({
        where: { id: grammarId },
        data: {
          pattern: item.pattern,
          meaningVi: item.meaningVi,
          structure: item.structure,
          explanation: item.explanation,
          examples: item.examples as unknown as Prisma.InputJsonValue,
          isPro: item.isPro,
          orderIndex: item.orderIndex,
          difficulty: item.difficulty,
        },
      });
      updatedGrammar += 1;
    }

    for (let idx = 0; idx < item.exercises.length; idx += 1) {
      const ex = item.exercises[idx];
      const order = idx + 1;
      const existingExerciseId = existingOrders.get(order);

      if (existingExerciseId) {
        await prisma.grammarExercise.update({
          where: { id: existingExerciseId },
          data: {
            type: ex.type,
            prompt: ex.prompt,
            hint: ex.hint ?? null,
            options: ex.options as unknown as Prisma.InputJsonValue,
            correctAnswer: ex.correctAnswer,
            explanation: ex.explanation,
          },
        });
        updatedExercises += 1;
      } else {
        await prisma.grammarExercise.create({
          data: {
            grammarId,
            type: ex.type,
            prompt: ex.prompt,
            hint: ex.hint ?? null,
            options: ex.options as unknown as Prisma.InputJsonValue,
            correctAnswer: ex.correctAnswer,
            explanation: ex.explanation,
            order,
          },
        });
        createdExercises += 1;
      }
    }
  }

  const after = await getGrammarStats();
  console.log('\n--- KẾT QUẢ NẠP NGỮ PHÁP (IDEMPOTENT) ---');
  console.log(
    `Đã thêm mới: ${createdGrammar} mẫu | Đã đồng bộ cập nhật: ${updatedGrammar} mẫu | Bỏ qua trùng bài gốc: ${skippedLessonDup}`,
  );
  console.log(
    `Bài tập: thêm ${createdExercises} | cập nhật ${updatedExercises}`,
  );
  console.log('--- SAU KHI NẠP NGỮ PHÁP (DB) ---');
  console.log(
    `Tổng mẫu: ${after.totalGrammar} (Kho mở rộng: ${after.standaloneCount}) | Bài tập: ${after.totalExercises}`,
  );
  console.log(LEVELS.map((lvl) => `${lvl}: ${after[lvl]}`).join(' | '));
}

seedGrammarBank()
  .catch((err) => {
    console.error('❌ Lỗi khi nạp dữ liệu Ngữ pháp:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

