import { JlptLevel, PrismaClient } from '@prisma/client';
import * as fs from 'node:fs';
import * as path from 'node:path';

const prisma = new PrismaClient();

const LEVELS: JlptLevel[] = [
  JlptLevel.N5,
  JlptLevel.N4,
  JlptLevel.N3,
  JlptLevel.N2,
  JlptLevel.N1,
];

async function printCounts(label: string) {
  const rows = await prisma.kanji.groupBy({
    by: ['level'],
    _count: { _all: true },
  });
  const map: Record<JlptLevel, number> = {
    N5: 0,
    N4: 0,
    N3: 0,
    N2: 0,
    N1: 0,
  };
  let total = 0;
  for (const r of rows) {
    map[r.level] = r._count._all;
    total += r._count._all;
  }
  const summary = LEVELS.map((lv) => `${lv}:${map[lv]}`).join(' | ');
  console.log(`${label}: tổng=${total} [${summary}]`);
}

async function main() {
  const mapPath = path.join(
    __dirname,
    'curriculum',
    'kanji-jlpt-level-map.json',
  );
  if (!fs.existsSync(mapPath)) {
    throw new Error(`Không tìm thấy file phân loại Kanji tại: ${mapPath}`);
  }

  const levelMap = JSON.parse(
    fs.readFileSync(mapPath, 'utf-8'),
  ) as Record<string, JlptLevel>;

  await printCounts('Trước chuẩn hóa Kanji');

  const buckets: Record<JlptLevel, string[]> = {
    N5: [],
    N4: [],
    N3: [],
    N2: [],
    N1: [],
  };

  for (const [char, lv] of Object.entries(levelMap)) {
    if (LEVELS.includes(lv)) {
      buckets[lv].push(char);
    }
  }

  let updatedCount = 0;
  for (const lv of LEVELS) {
    const chars = buckets[lv];
    if (chars.length === 0) continue;
    const res = await prisma.kanji.updateMany({
      where: {
        char: { in: chars },
        level: { not: lv },
      },
      data: { level: lv },
    });
    updatedCount += res.count;
  }

  console.log(`Đã cập nhật chuẩn JLPT cho ${updatedCount} chữ Kanji.`);
  await printCounts('Sau chuẩn hóa Kanji');
}

main()
  .catch((err) => {
    console.error('Lỗi chuẩn hóa Kanji:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

