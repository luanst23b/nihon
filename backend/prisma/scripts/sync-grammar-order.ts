import { JlptLevel, PrismaClient } from '@prisma/client';
import Redis from 'ioredis';
import {
  normalizeGrammarExactKey,
  rankStandaloneGrammar,
  resolveLessonGrammarOrder,
} from '../curriculum/grammar-progression-order';

const prisma = new PrismaClient();

async function invalidateGrammarAndLessonCaches(): Promise<number> {
  const redisUrl = process.env.REDIS_URL?.trim();
  if (!redisUrl) {
    console.log('ℹ️  REDIS_URL chưa cấu hình — bỏ qua xóa cache Redis.');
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
    const prefixes = ['lesson:', 'lessons:', 'grammar:', 'courses:', 'search:'];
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
    console.log(`🧹 Đã xóa ${deletedTotal} khóa cache Redis (lesson/grammar/courses/search).`);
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

async function syncGrammarProgressionOrder() {
  console.log('🚀 Bắt đầu đồng bộ thứ tự sư phạm (orderIndex & difficulty) cho Grammar...');

  const allGrammar = await prisma.grammar.findMany({
    select: {
      id: true,
      pattern: true,
      structure: true,
      meaningVi: true,
      level: true,
      lessonId: true,
      orderIndex: true,
      difficulty: true,
      createdAt: true,
      lesson: { select: { order: true, slug: true } },
    },
    orderBy: [{ level: 'asc' }, { lesson: { order: 'asc' } }, { createdAt: 'asc' }],
  });

  const inLesson = allGrammar.filter((g) => g.lessonId !== null && g.lesson);
  const standalone = allGrammar.filter((g) => g.lessonId === null);

  // Group in-lesson grammar per lesson to detect/avoid orderIndex collisions for unexpected rows
  const byLessonOrder = new Map<number, typeof inLesson>();
  for (const row of inLesson) {
    const orderNum = row.lesson!.order;
    const list = byLessonOrder.get(orderNum) ?? [];
    list.push(row);
    byLessonOrder.set(orderNum, list);
  }

  const updates: { id: string; orderIndex: number; difficulty: number; label: string }[] = [];
  const tierStats: Record<number, number> = { 1: 0, 2: 0, 3: 0 };

  for (const [lessonOrder, rows] of [...byLessonOrder.entries()].sort((a, b) => a[0] - b[0])) {
    const usedOrderIndexes = new Set<number>();
    const resolvedRows = rows.map((row, idx) => {
      const spec = resolveLessonGrammarOrder(lessonOrder, row.pattern, idx);
      return { row, spec };
    });

    // Guarantee strictly sequential unique orderIndex (1..N) inside every lesson
    resolvedRows.sort(
      (a, b) =>
        a.spec.difficulty - b.spec.difficulty ||
        a.spec.orderIndex - b.spec.orderIndex ||
        normalizeGrammarExactKey(a.row.pattern).localeCompare(
          normalizeGrammarExactKey(b.row.pattern),
        ),
    );

    resolvedRows.forEach((entry, seqIdx) => {
      let desiredOrder = seqIdx + 1;
      while (usedOrderIndexes.has(desiredOrder)) desiredOrder += 1;
      usedOrderIndexes.add(desiredOrder);

      const desiredDiff = entry.spec.difficulty;
      tierStats[desiredDiff] = (tierStats[desiredDiff] ?? 0) + 1;

      if (
        entry.row.orderIndex !== desiredOrder ||
        entry.row.difficulty !== desiredDiff
      ) {
        updates.push({
          id: entry.row.id,
          orderIndex: desiredOrder,
          difficulty: desiredDiff,
          label: `B${lessonOrder} #${desiredOrder} [T${desiredDiff}] ${entry.row.pattern}`,
        });
      }
    });
  }

  const rankedStandalone = rankStandaloneGrammar(standalone);
  const standaloneById = new Map(standalone.map((s) => [s.id, s]));
  const standaloneStats: Record<JlptLevel, { total: number; t1: number; t2: number; t3: number }> = {
    N5: { total: 0, t1: 0, t2: 0, t3: 0 },
    N4: { total: 0, t1: 0, t2: 0, t3: 0 },
    N3: { total: 0, t1: 0, t2: 0, t3: 0 },
    N2: { total: 0, t1: 0, t2: 0, t3: 0 },
    N1: { total: 0, t1: 0, t2: 0, t3: 0 },
  };

  for (const item of rankedStandalone) {
    tierStats[item.difficulty] = (tierStats[item.difficulty] ?? 0) + 1;
    const st = standaloneStats[item.level];
    st.total += 1;
    if (item.difficulty === 1) st.t1 += 1;
    else if (item.difficulty === 2) st.t2 += 1;
    else st.t3 += 1;

    const orig = standaloneById.get(item.id);
    if (!orig) continue;
    if (orig.orderIndex !== item.orderIndex || orig.difficulty !== item.difficulty) {
      updates.push({
        id: item.id,
        orderIndex: item.orderIndex,
        difficulty: item.difficulty,
        label: `STANDALONE ${item.level} #${item.orderIndex} [T${item.difficulty}] ${item.pattern}`,
      });
    }
  }

  // Batched transactional updates (in-place UPDATE only, zero DELETE / zero ID mutation)
  const BATCH_SIZE = 50;
  for (let i = 0; i < updates.length; i += BATCH_SIZE) {
    const chunk = updates.slice(i, i + BATCH_SIZE);
    await prisma.$transaction(
      chunk.map((u) =>
        prisma.grammar.update({
          where: { id: u.id },
          data: { orderIndex: u.orderIndex, difficulty: u.difficulty },
        }),
      ),
    );
  }

  if (updates.length > 0) {
    await invalidateGrammarAndLessonCaches();
  }

  console.log('==========================================================');
  console.log('✅ HOÀN TẤT ĐỒNG BỘ THỨ TỰ NGỮ PHÁP (IDEMPOTENT)');
  console.log(`• Tổng số mẫu trong DB: ${allGrammar.length} (80 bài học: ${inLesson.length} | Kho mở rộng: ${standalone.length})`);
  console.log(`• Số bản ghi cập nhật lần này: ${updates.length}`);
  console.log(`• Số bản ghi đã đúng sẵn: ${allGrammar.length - updates.length}`);
  console.log(
    `• Phân tầng tổng thể: Cơ bản (1) = ${tierStats[1]} | Ứng dụng (2) = ${tierStats[2]} | Nâng cao (3) = ${tierStats[3]}`,
  );
  for (const lvl of [JlptLevel.N5, JlptLevel.N4, JlptLevel.N3, JlptLevel.N2, JlptLevel.N1]) {
    const s = standaloneStats[lvl];
    console.log(`  - Kho mở rộng ${lvl} (${s.total}): Cơ bản=${s.t1}, Ứng dụng=${s.t2}, Nâng cao=${s.t3}`);
  }
  console.log('==========================================================');
}

syncGrammarProgressionOrder()
  .catch((err) => {
    console.error('❌ Lỗi khi đồng bộ thứ tự ngữ pháp:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
