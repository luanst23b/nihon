import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function normalizeMeaning(meaning: string): string {
  return meaning
    .trim()
    .toLowerCase()
    .replace(/[.,;!?()[\]「」『』]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeGrammarPattern(pattern: string): string {
  return pattern.replace(/[〜~～\s（）()・/「」[\]]+/g, '').toLowerCase().trim();
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');

  const [allVocab, allGrammar] = await Promise.all([
    prisma.vocabulary.findMany({
      include: {
        lesson: { select: { order: true } },
        kanji: { select: { id: true } },
      },
      orderBy: [{ lessonId: 'asc' }, { orderIndex: 'asc' }, { id: 'asc' }],
    }),
    prisma.grammar.findMany({
      include: {
        lesson: { select: { order: true } },
      },
      orderBy: [{ lessonId: 'asc' }, { orderIndex: 'asc' }, { id: 'asc' }],
    }),
  ]);

  // 1. Vocabulary deduplication:
  // a) Prefer lesson rows over standalone (`lessonId === null`) for identical `(word, reading)`
  // b) Within standalone (`lessonId === null`), keep 1 row per `(word, reading)`
  // c) Across lessons (`lessonId !== null`), remove duplicates only when BOTH `(word, reading)` AND normalized `meaningVi` match (preserving homonyms with different meanings!)
  const vocabByPair = new Map<string, typeof allVocab>();
  for (const v of allVocab) {
    const key = `${v.word.trim()}||${v.reading.trim()}`;
    const list = vocabByPair.get(key) ?? [];
    list.push(v);
    vocabByPair.set(key, list);
  }

  const vocabDeletes: { dupId: string; keepId: string; kanjiIds: string[] }[] = [];

  for (const rows of vocabByPair.values()) {
    if (rows.length <= 1) continue;

    const lessonRows = rows
      .filter((r) => r.lessonId !== null)
      .sort(
        (a, b) =>
          (a.lesson?.order ?? 9999) - (b.lesson?.order ?? 9999) ||
          a.orderIndex - b.orderIndex ||
          a.id.localeCompare(b.id),
      );
    const standaloneRows = rows
      .filter((r) => r.lessonId === null)
      .sort((a, b) => a.orderIndex - b.orderIndex || a.id.localeCompare(b.id));

    if (lessonRows.length > 0) {
      // Deduplicate cross-lesson only if normalized meaning matches identically
      const keptByMeaning = new Map<string, (typeof lessonRows)[number]>();
      for (const lr of lessonRows) {
        const mKey = normalizeMeaning(lr.meaningVi);
        const existing = keptByMeaning.get(mKey);
        if (!existing) {
          keptByMeaning.set(mKey, lr);
        } else {
          vocabDeletes.push({
            dupId: lr.id,
            keepId: existing.id,
            kanjiIds: lr.kanji.map((k) => k.id),
          });
        }
      }

      // Every standalone copy overlapping a lesson word is redundant
      const primaryKeep = lessonRows[0];
      for (const sr of standaloneRows) {
        vocabDeletes.push({
          dupId: sr.id,
          keepId: primaryKeep.id,
          kanjiIds: sr.kanji.map((k) => k.id),
        });
      }
    } else if (standaloneRows.length > 1) {
      const primary = standaloneRows[0];
      for (const extra of standaloneRows.slice(1)) {
        vocabDeletes.push({
          dupId: extra.id,
          keepId: primary.id,
          kanjiIds: extra.kanji.map((k) => k.id),
        });
      }
    }
  }

  // 2. Grammar deduplication:
  // Group by normalized pattern, preferring earliest lesson row over standalone (`lessonId === null`)
  const grammarByNorm = new Map<string, typeof allGrammar>();
  for (const g of allGrammar) {
    const key = normalizeGrammarPattern(g.pattern);
    if (!key) continue;
    const list = grammarByNorm.get(key) ?? [];
    list.push(g);
    grammarByNorm.set(key, list);
  }

  const grammarDeleteIds: string[] = [];
  for (const rows of grammarByNorm.values()) {
    if (rows.length <= 1) continue;
    const sorted = [...rows].sort((a, b) => {
      const aHasLesson = a.lessonId !== null ? 0 : 1;
      const bHasLesson = b.lessonId !== null ? 0 : 1;
      if (aHasLesson !== bHasLesson) return aHasLesson - bHasLesson;
      return (
        (a.lesson?.order ?? 9999) - (b.lesson?.order ?? 9999) ||
        a.orderIndex - b.orderIndex ||
        a.id.localeCompare(b.id)
      );
    });
    for (const extra of sorted.slice(1)) {
      grammarDeleteIds.push(extra.id);
    }
  }

  console.log('[Dedupe Summary]', {
    dryRun,
    totalVocabBefore: allVocab.length,
    vocabDuplicatesToRemove: vocabDeletes.length,
    totalVocabAfter: allVocab.length - vocabDeletes.length,
    totalGrammarBefore: allGrammar.length,
    grammarDuplicatesToRemove: grammarDeleteIds.length,
    totalGrammarAfter: allGrammar.length - grammarDeleteIds.length,
  });

  if (dryRun) return;

  await prisma.$transaction(
    async (tx) => {
      for (const item of vocabDeletes) {
        if (item.kanjiIds.length > 0) {
          await tx.vocabulary.update({
            where: { id: item.keepId },
            data: {
              kanji: {
                connect: item.kanjiIds.map((id) => ({ id })),
              },
            },
          });
        }

        const dupCards = await tx.srsCard.findMany({
          where: { vocabId: item.dupId },
        });
        for (const card of dupCards) {
          const existingKeep = await tx.srsCard.findUnique({
            where: {
              userId_vocabId: {
                userId: card.userId,
                vocabId: item.keepId,
              },
            },
          });
          if (existingKeep) {
            // Preserve the card with stronger review progress
            if (
              card.reps > existingKeep.reps ||
              card.stability > existingKeep.stability
            ) {
              await tx.srsCard.update({
                where: { id: existingKeep.id },
                data: {
                  ease: card.ease,
                  interval: card.interval,
                  repetitions: card.repetitions,
                  lapses: card.lapses,
                  stability: card.stability,
                  difficulty: card.difficulty,
                  state: card.state,
                  reps: card.reps,
                  dueDate: card.dueDate,
                  lastReviewedAt: card.lastReviewedAt,
                },
              });
            }
            await tx.srsCard.delete({ where: { id: card.id } });
          } else {
            await tx.srsCard.update({
              where: { id: card.id },
              data: { vocabId: item.keepId },
            });
          }
        }
      }

      if (vocabDeletes.length > 0) {
        const ids = vocabDeletes.map((d) => d.dupId);
        for (let i = 0; i < ids.length; i += 200) {
          await tx.vocabulary.deleteMany({
            where: { id: { in: ids.slice(i, i + 200) } },
          });
        }
      }

      if (grammarDeleteIds.length > 0) {
        await tx.grammar.deleteMany({
          where: { id: { in: grammarDeleteIds } },
        });
      }
    },
    { maxWait: 20_000, timeout: 60_000 },
  );

  console.log('Deduplication applied cleanly!');
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

