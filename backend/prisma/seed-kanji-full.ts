import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { JlptLevel, PrismaClient } from '@prisma/client';
import { KANJI_EXTRA_DATA } from './curriculum/kanji-extra-data';

const prisma = new PrismaClient();

const LEVELS: JlptLevel[] = [
  JlptLevel.N5,
  JlptLevel.N4,
  JlptLevel.N3,
  JlptLevel.N2,
  JlptLevel.N1,
];

const KANJIVG_CACHE_DIR = path.resolve(__dirname, '.kanjivg-cache');
const KANJIVG_RAW_BASE =
  'https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji';

function extractSvgStrokePaths(svgContent: string): string[] {
  const paths: string[] = [];
  const regex = /<path\b[^>]*\bd="([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(svgContent)) !== null) {
    const d = match[1]?.trim();
    if (d) {
      paths.push(d);
    }
  }
  return paths;
}

async function loadKanjiVgStrokes(char: string): Promise<string[]> {
  const codePoint = char.codePointAt(0);
  if (!codePoint) {
    throw new Error(`Mã Unicode không hợp lệ cho ký tự "${char}"`);
  }
  const hex = codePoint.toString(16).padStart(5, '0');
  const cachePath = path.join(KANJIVG_CACHE_DIR, `${hex}.svg`);

  if (existsSync(cachePath)) {
    const svg = readFileSync(cachePath, 'utf8');
    const paths = extractSvgStrokePaths(svg);
    if (paths.length > 0) {
      return paths;
    }
  }

  const url = `${KANJIVG_RAW_BASE}/${hex}.svg`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Không tải được KanjiVG SVG cho "${char}" (${url}): HTTP ${response.status}`,
    );
  }
  const svg = await response.text();
  const paths = extractSvgStrokePaths(svg);
  if (paths.length === 0) {
    throw new Error(`File SVG KanjiVG cho "${char}" không có nét <path>`);
  }

  mkdirSync(KANJIVG_CACHE_DIR, { recursive: true });
  writeFileSync(cachePath, svg, 'utf8');
  return paths;
}

async function getKanjiStats() {
  const [grouped, withoutSvg] = await Promise.all([
    prisma.kanji.groupBy({
      by: ['level'],
      _count: { _all: true },
    }),
    prisma.kanji.count({
      where: {
        OR: [{ strokesSvg: { equals: [] } }],
      },
    }),
  ]);

  const counts = {
    N5: 0,
    N4: 0,
    N3: 0,
    N2: 0,
    N1: 0,
    total: 0,
    emptySvgCount: withoutSvg,
  };

  for (const row of grouped) {
    counts[row.level] = row._count._all;
    counts.total += row._count._all;
  }
  return counts;
}

async function seedKanjiBank() {
  const before = await getKanjiStats();
  console.log('--- TRƯỚC KHI NẠP KANJI (DB) ---');
  console.log(
    `Tổng chữ: ${before.total} | ${LEVELS.map((l) => `${l}: ${before[l]}`).join(' | ')}`,
  );

  const existingAll = await prisma.kanji.findMany({
    select: {
      id: true,
      char: true,
      _count: { select: { vocabulary: true } },
    },
  });
  const existingMap = new Map(existingAll.map((k) => [k.char, k]));

  // Tải/đọc song song giới hạn luồng để lấy đủ strokesSvg KanjiVG 100%
  const strokesMap = new Map<string, string[]>();
  const CONCURRENCY = 20;
  for (let i = 0; i < KANJI_EXTRA_DATA.length; i += CONCURRENCY) {
    const chunk = KANJI_EXTRA_DATA.slice(i, i + CONCURRENCY);
    const loaded = await Promise.all(
      chunk.map(async (item) => {
        const paths = await loadKanjiVgStrokes(item.char);
        return [item.char, paths] as const;
      }),
    );
    for (const [ch, paths] of loaded) {
      strokesMap.set(ch, paths);
    }
  }

  let createdCount = 0;
  let updatedCount = 0;
  let preservedCount = 0;

  // Thực thi theo từng lô tuần tự để không quá tải kết nối DB
  const DB_BATCH = 25;
  for (let i = 0; i < KANJI_EXTRA_DATA.length; i += DB_BATCH) {
    const batch = KANJI_EXTRA_DATA.slice(i, i + DB_BATCH);
    await Promise.all(
      batch.map(async (item) => {
        const strokesSvg = strokesMap.get(item.char) ?? [];
        if (strokesSvg.length === 0) {
          throw new Error(`Thiếu dữ liệu nét vẽ strokesSvg cho chữ ${item.char}`);
        }

        const existing = existingMap.get(item.char);
        if (!existing) {
          await prisma.kanji.create({
            data: {
              char: item.char,
              onyomi: item.onyomi,
              kunyomi: item.kunyomi,
              sinoVi: item.sinoVi,
              meaningVi: item.meaningVi,
              strokeCount: strokesSvg.length,
              strokesSvg,
              mnemonicVi: item.mnemonicVi,
              level: item.level,
            },
          });
          createdCount += 1;
          return;
        }

        if (existing._count.vocabulary > 0) {
          preservedCount += 1;
          return;
        }

        await prisma.kanji.update({
          where: { id: existing.id },
          data: {
            onyomi: item.onyomi,
            kunyomi: item.kunyomi,
            sinoVi: item.sinoVi,
            meaningVi: item.meaningVi,
            strokeCount: strokesSvg.length,
            strokesSvg,
            mnemonicVi: item.mnemonicVi,
            level: item.level,
          },
        });
        updatedCount += 1;
      }),
    );
  }

  const after = await getKanjiStats();
  console.log('\n--- KẾT QUẢ NẠP KANJI N2–N1 & KANJIVG (IDEMPOTENT) ---');
  console.log(
    `Đã thêm mới: ${createdCount} chữ | Đã đồng bộ cập nhật: ${updatedCount} chữ | Giữ nguyên bài học gốc: ${preservedCount}`,
  );
  console.log('--- SAU KHI NẠP KANJI (DB) ---');
  console.log(
    `Tổng chữ: ${after.total} | ${LEVELS.map((l) => `${l}: ${after[l]}`).join(' | ')}`,
  );
}

seedKanjiBank()
  .catch((err) => {
    console.error('❌ Lỗi khi nạp dữ liệu Kanji:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

