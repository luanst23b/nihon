import { PrismaClient } from '@prisma/client';
import { JLPT_N4_N3_EXTRA_TESTS } from './curriculum/seed-jlpt-n4-n3-data';

const prisma = new PrismaClient();

function validateSeedItems() {
  for (const t of JLPT_N4_N3_EXTRA_TESTS) {
    if (!t.title.trim() || t.questions.length === 0) {
      throw new Error(`Invalid test definition: ${t.title}`);
    }
    t.questions.forEach((q, idx) => {
      const uniqueOpts = new Set(q.options);
      if (q.options.length !== 4 || uniqueOpts.size !== 4) {
        throw new Error(
          `Test "${t.title}" question #${idx + 1} must have 4 distinct options`,
        );
      }
      if (!q.options.includes(q.correctAnswer)) {
        throw new Error(
          `Test "${t.title}" question #${idx + 1} correctAnswer not in options`,
        );
      }
      if (!q.promptFurigana.trim() || !q.explanation.trim()) {
        throw new Error(
          `Test "${t.title}" question #${idx + 1} missing furigana or explanation`,
        );
      }
    });
  }
}

async function seedJlptN4N3() {
  validateSeedItems();

  let createdTests = 0;
  let updatedTests = 0;
  let skippedTests = 0;

  for (const item of JLPT_N4_N3_EXTRA_TESTS) {
    const existing = await prisma.test.findFirst({
      where: {
        title: item.title,
        level: item.level,
      },
      include: {
        questions: {
          orderBy: { order: 'asc' },
        },
        _count: {
          select: { attempts: true },
        },
      },
    });

    if (!existing) {
      await prisma.test.create({
        data: {
          title: item.title,
          description: item.description,
          level: item.level,
          type: item.type,
          timeLimit: item.timeLimit,
          isPro: item.isPro,
          questions: {
            create: item.questions.map((q, idx) => ({
              order: idx + 1,
              prompt: q.prompt,
              promptFurigana: q.promptFurigana,
              options: q.options,
              correctAnswer: q.correctAnswer,
              explanation: q.explanation,
            })),
          },
        },
      });
      createdTests += 1;
      console.log(
        `[CREATED] ${item.level} (${item.type}) "${item.title}" — ${item.questions.length} câu`,
      );
      continue;
    }

    if (existing._count.attempts > 0) {
      await prisma.test.update({
        where: { id: existing.id },
        data: {
          description: item.description,
          type: item.type,
          timeLimit: item.timeLimit,
          isPro: item.isPro,
        },
      });
      skippedTests += 1;
      console.log(
        `[PRESERVED] "${item.title}" đã có ${existing._count.attempts} lượt nộp bài -> bỏ qua cập nhật câu hỏi.`,
      );
      continue;
    }

    await prisma.$transaction(async (tx) => {
      await tx.test.update({
        where: { id: existing.id },
        data: {
          description: item.description,
          type: item.type,
          timeLimit: item.timeLimit,
          isPro: item.isPro,
        },
      });

      const byOrder = new Map(existing.questions.map((q) => [q.order, q]));
      for (let i = 0; i < item.questions.length; i += 1) {
        const order = i + 1;
        const q = item.questions[i];
        const prevQ = byOrder.get(order);
        if (prevQ) {
          await tx.question.update({
            where: { id: prevQ.id },
            data: {
              prompt: q.prompt,
              promptFurigana: q.promptFurigana,
              options: q.options,
              correctAnswer: q.correctAnswer,
              explanation: q.explanation,
            },
          });
        } else {
          await tx.question.create({
            data: {
              testId: existing.id,
              order,
              prompt: q.prompt,
              promptFurigana: q.promptFurigana,
              options: q.options,
              correctAnswer: q.correctAnswer,
              explanation: q.explanation,
            },
          });
        }
      }
    });
    updatedTests += 1;
    console.log(
      `[UPDATED] ${item.level} (${item.type}) "${item.title}" — ${item.questions.length} câu`,
    );
  }

  console.log(
    `Hoàn tất seed JLPT N4–N3 (idempotent): +${createdTests} tạo mới, ${updatedTests} cập nhật, ${skippedTests} bảo toàn.`,
  );
}

seedJlptN4N3()
  .catch((err) => {
    console.error('Seed JLPT N4-N3 thất bại:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
