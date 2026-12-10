import { JlptLevel, Prisma, PrismaClient } from '@prisma/client';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { toRomaji } from 'wanakana';

const prisma = new PrismaClient();

const LEVELS: JlptLevel[] = [
  JlptLevel.N5,
  JlptLevel.N4,
  JlptLevel.N3,
  JlptLevel.N2,
  JlptLevel.N1,
];

const BATCH_SIZE = 300;

interface ExtendedVocabSeedItem {
  id: string;
  word: string;
  reading: string;
  romaji: string | null;
  sinoVi: string | null;
  partOfSpeech: string;
  meaningVi: string;
  exampleJp: string | null;
  exampleVi: string | null;
  pitchPattern: string | null;
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
}

interface VocabStats {
  total: number;
  standaloneCount: number;
  lessonCount: number;
  byLevel: Record<JlptLevel, number>;
}

async function getVocabStats(): Promise<VocabStats> {
  const [grouped, standaloneCount] = await Promise.all([
    prisma.vocabulary.groupBy({
      by: ['level'],
      _count: { _all: true },
    }),
    prisma.vocabulary.count({ where: { lessonId: null } }),
  ]);

  const byLevel: Record<JlptLevel, number> = {
    N5: 0,
    N4: 0,
    N3: 0,
    N2: 0,
    N1: 0,
  };
  let total = 0;

  for (const row of grouped) {
    byLevel[row.level] = row._count._all;
    total += row._count._all;
  }

  return {
    total,
    standaloneCount,
    lessonCount: total - standaloneCount,
    byLevel,
  };
}

function formatStats(label: string, stats: VocabStats): string {
  const breakdown = LEVELS.map((lv) => `${lv}:${stats.byLevel[lv]}`).join(' | ');
  return `${label}: tổng=${stats.total} (bài học=${stats.lessonCount}, kho mở rộng=${stats.standaloneCount}) [${breakdown}]`;
}

function normalizeLevel(raw: string): JlptLevel {
  if (
    raw === 'N5' ||
    raw === 'N4' ||
    raw === 'N3' ||
    raw === 'N2' ||
    raw === 'N1'
  ) {
    return raw;
  }
  return JlptLevel.N3;
}

async function main() {
  const startedAt = Date.now();
  const dataPath = path.join(
    __dirname,
    'curriculum',
    'vocab-jlpt-extended.json',
  );

  if (!fs.existsSync(dataPath)) {
    throw new Error(`Không tìm thấy file dữ liệu từ vựng tại: ${dataPath}`);
  }

  const rawText = fs.readFileSync(dataPath, 'utf-8');
  const dataset = JSON.parse(rawText) as ExtendedVocabSeedItem[];

  const before = await getVocabStats();
  console.log(formatStats('Trước khi seed', before));

  // Query existing vocabulary to ensure strict idempotency & no overlap with 80 lessons
  const existingRows = await prisma.vocabulary.findMany({
    select: { id: true, word: true, reading: true, lessonId: true },
  });

  const existingIds = new Set(existingRows.map((r) => r.id));
  const existingPairs = new Set(
    existingRows.map((r) => `${r.word.trim()}::${r.reading.trim()}`),
  );
  const existingWords = new Set(existingRows.map((r) => r.word.trim()));

  const toInsert: Prisma.VocabularyCreateManyInput[] = [];
  const batchSeenWords = new Set<string>();

  for (const item of dataset) {
    const word = item.word.trim();
    const reading = item.reading.trim();
    const meaningVi = item.meaningVi.trim();
    if (!word || !reading || !meaningVi) continue;

    if (
      existingIds.has(item.id) ||
      existingPairs.has(`${word}::${reading}`) ||
      existingWords.has(word) ||
      batchSeenWords.has(word)
    ) {
      continue;
    }

    batchSeenWords.add(word);

    const safeRomaji = (item.romaji?.trim() || toRomaji(reading)).trim();

    toInsert.push({
      id: item.id,
      word,
      reading,
      romaji: safeRomaji || null,
      sinoVi: item.sinoVi?.trim() || null,
      meaningVi,
      exampleJp: item.exampleJp?.trim() || null,
      exampleVi: item.exampleVi?.trim() || null,
      pitchPattern: item.pitchPattern?.trim() || null,
      level: normalizeLevel(item.level),
      lessonId: null,
    });
  }

  let insertedTotal = 0;
  const totalBatches = Math.ceil(toInsert.length / BATCH_SIZE);

  for (let i = 0; i < toInsert.length; i += BATCH_SIZE) {
    const chunk = toInsert.slice(i, i + BATCH_SIZE);
    const batchNo = Math.floor(i / BATCH_SIZE) + 1;
    const res = await prisma.vocabulary.createMany({
      data: chunk,
      skipDuplicates: true,
    });
    insertedTotal += res.count;
    if (batchNo === 1 || batchNo % 5 === 0 || batchNo === totalBatches) {
      console.log(
        `Batch ${batchNo}/${totalBatches}: +${res.count} từ (tổng đã nạp ${insertedTotal}/${toInsert.length})`,
      );
    }
  }

  const after = await getVocabStats();
  const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(2);
  console.log(
    `Hoàn tất seed từ vựng mở rộng trong ${elapsedSec}s: thêm mới=${insertedTotal}, bỏ qua/đã có=${dataset.length - insertedTotal}.`,
  );
  console.log(formatStats('Sau khi seed', after));
}

main()
  .catch((err) => {
    console.error('Lỗi seed-vocabulary-full:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

