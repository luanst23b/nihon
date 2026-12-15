import { JlptLevel, Prisma, PrismaClient } from '@prisma/client';
import Redis from 'ioredis';
import { READING_N1_DATA } from '../data/reading-translation/reading-n1.data';
import { READING_N2_DATA } from '../data/reading-translation/reading-n2.data';
import { READING_N3_DATA } from '../data/reading-translation/reading-n3.data';
import { READING_N4_DATA } from '../data/reading-translation/reading-n4.data';
import { READING_N5_DATA } from '../data/reading-translation/reading-n5.data';
import { TRANSLATION_N1_DATA } from '../data/reading-translation/translation-n1.data';
import { TRANSLATION_N2_DATA } from '../data/reading-translation/translation-n2.data';
import { TRANSLATION_N3_DATA } from '../data/reading-translation/translation-n3.data';
import { TRANSLATION_N4_DATA } from '../data/reading-translation/translation-n4.data';
import { TRANSLATION_N5_DATA } from '../data/reading-translation/translation-n5.data';
import { countPlainJapaneseChars } from '../data/reading-translation/types';

const prisma = new PrismaClient();

async function invalidateReadingCaches(): Promise<number> {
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
    // Suppress background ioredis error logs when Redis is stopped locally
  });

  try {
    await client.connect();
    let deletedTotal = 0;
    let cursor = '0';
    do {
      const [nextCursor, keys] = await client.scan(
        cursor,
        'MATCH',
        'reading:*',
        'COUNT',
        200,
      );
      cursor = nextCursor;
      if (keys.length > 0) {
        deletedTotal += await client.del(...keys);
      }
    } while (cursor !== '0');
    console.log(`🧹 Đã xóa ${deletedTotal} khóa cache Redis (reading:*).`);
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

async function seedReadingPassages() {
  const allPassages = [
    ...READING_N5_DATA,
    ...READING_N4_DATA,
    ...READING_N3_DATA,
    ...READING_N2_DATA,
    ...READING_N1_DATA,
  ];

  const existingPassages = await prisma.readingPassage.findMany({
    select: { id: true, slug: true },
  });
  const existingSlugSet = new Set(existingPassages.map((p) => p.slug));

  const existingQuestions = await prisma.readingQuestion.findMany({
    select: { passageId: true, orderIndex: true },
  });
  const existingQuestionKeys = new Set(
    existingQuestions.map((q) => `${q.passageId}:${q.orderIndex}`),
  );

  let createdPassages = 0;
  let updatedPassages = 0;
  let createdQuestions = 0;
  let updatedQuestions = 0;

  for (const p of allPassages) {
    const charCount = countPlainJapaneseChars(p.contentRuby);
    const isUpdate = existingSlugSet.has(p.slug);

    await prisma.$transaction(async (tx) => {
      const savedPassage = await tx.readingPassage.upsert({
        where: { slug: p.slug },
        create: {
          slug: p.slug,
          level: p.level as JlptLevel,
          orderIndex: p.orderIndex,
          isPro: !(p.level === 'N5' && p.orderIndex <= 5),
          lengthType: p.lengthType,
          title: p.title,
          titleVi: p.titleVi,
          topic: p.topic,
          estimatedMinutes: p.estimatedMinutes,
          charCount,
          contentRuby: p.contentRuby,
          paragraphsVi: p.paragraphsVi as unknown as Prisma.InputJsonValue,
          vocabNotes: p.vocabNotes as unknown as Prisma.InputJsonValue,
          grammarNotes: p.grammarNotes as unknown as Prisma.InputJsonValue,
        },
        update: {
          level: p.level as JlptLevel,
          orderIndex: p.orderIndex,
          isPro: !(p.level === 'N5' && p.orderIndex <= 5),
          lengthType: p.lengthType,
          title: p.title,
          titleVi: p.titleVi,
          topic: p.topic,
          estimatedMinutes: p.estimatedMinutes,
          charCount,
          contentRuby: p.contentRuby,
          paragraphsVi: p.paragraphsVi as unknown as Prisma.InputJsonValue,
          vocabNotes: p.vocabNotes as unknown as Prisma.InputJsonValue,
          grammarNotes: p.grammarNotes as unknown as Prisma.InputJsonValue,
        },
        select: { id: true },
      });

      if (isUpdate) updatedPassages += 1;
      else createdPassages += 1;

      for (const q of p.questions) {
        const qKey = `${savedPassage.id}:${q.orderIndex}`;
        const qUpdate = existingQuestionKeys.has(qKey);
        await tx.readingQuestion.upsert({
          where: {
            passageId_orderIndex: {
              passageId: savedPassage.id,
              orderIndex: q.orderIndex,
            },
          },
          create: {
            passageId: savedPassage.id,
            orderIndex: q.orderIndex,
            questionJa: q.questionJa,
            questionVi: q.questionVi,
            options: q.options as unknown as Prisma.InputJsonValue,
            correctIndex: q.correctIndex,
            explanationVi: q.explanationVi,
            evidenceQuote: q.evidenceQuote,
          },
          update: {
            questionJa: q.questionJa,
            questionVi: q.questionVi,
            options: q.options as unknown as Prisma.InputJsonValue,
            correctIndex: q.correctIndex,
            explanationVi: q.explanationVi,
            evidenceQuote: q.evidenceQuote,
          },
        });
        if (qUpdate) updatedQuestions += 1;
        else createdQuestions += 1;
      }
    });
  }

  return {
    createdPassages,
    updatedPassages,
    createdQuestions,
    updatedQuestions,
  };
}

async function seedTranslationSets() {
  const allSets = [
    ...TRANSLATION_N5_DATA,
    ...TRANSLATION_N4_DATA,
    ...TRANSLATION_N3_DATA,
    ...TRANSLATION_N2_DATA,
    ...TRANSLATION_N1_DATA,
  ];

  const existingSets = await prisma.translationSet.findMany({
    select: { id: true, slug: true },
  });
  const existingSlugSet = new Set(existingSets.map((s) => s.slug));

  const existingItems = await prisma.translationItem.findMany({
    select: { setId: true, orderIndex: true },
  });
  const existingItemKeys = new Set(
    existingItems.map((i) => `${i.setId}:${i.orderIndex}`),
  );

  let createdSets = 0;
  let updatedSets = 0;
  let createdItems = 0;
  let updatedItems = 0;

  for (const s of allSets) {
    const isUpdate = existingSlugSet.has(s.slug);

    await prisma.$transaction(async (tx) => {
      const savedSet = await tx.translationSet.upsert({
        where: { slug: s.slug },
        create: {
          slug: s.slug,
          level: s.level as JlptLevel,
          orderIndex: s.orderIndex,
          isPro: !(s.level === 'N5' && s.orderIndex <= 5),
          difficulty: s.difficulty,
          title: s.title,
          topic: s.topic,
          description: s.description,
          targetGrammar: s.targetGrammar as unknown as Prisma.InputJsonValue,
          coreVocab: s.coreVocab as unknown as Prisma.InputJsonValue,
        },
        update: {
          level: s.level as JlptLevel,
          orderIndex: s.orderIndex,
          isPro: !(s.level === 'N5' && s.orderIndex <= 5),
          difficulty: s.difficulty,
          title: s.title,
          topic: s.topic,
          description: s.description,
          targetGrammar: s.targetGrammar as unknown as Prisma.InputJsonValue,
          coreVocab: s.coreVocab as unknown as Prisma.InputJsonValue,
        },
        select: { id: true },
      });

      if (isUpdate) updatedSets += 1;
      else createdSets += 1;

      for (const item of s.items) {
        const iKey = `${savedSet.id}:${item.orderIndex}`;
        const iUpdate = existingItemKeys.has(iKey);
        await tx.translationItem.upsert({
          where: {
            setId_orderIndex: {
              setId: savedSet.id,
              orderIndex: item.orderIndex,
            },
          },
          create: {
            setId: savedSet.id,
            orderIndex: item.orderIndex,
            difficulty: item.difficulty,
            vietnamesePrompt: item.vietnamesePrompt,
            contextNote: item.contextNote,
            focusGrammar: item.focusGrammar,
            hintVocab: item.hintVocab as unknown as Prisma.InputJsonValue,
            sampleAnswers: item.sampleAnswers as unknown as Prisma.InputJsonValue,
            keyTokens: item.keyTokens as unknown as Prisma.InputJsonValue,
            breakdown: item.breakdown as unknown as Prisma.InputJsonValue,
            explanationVi: item.explanationVi,
          },
          update: {
            difficulty: item.difficulty,
            vietnamesePrompt: item.vietnamesePrompt,
            contextNote: item.contextNote,
            focusGrammar: item.focusGrammar,
            hintVocab: item.hintVocab as unknown as Prisma.InputJsonValue,
            sampleAnswers: item.sampleAnswers as unknown as Prisma.InputJsonValue,
            keyTokens: item.keyTokens as unknown as Prisma.InputJsonValue,
            breakdown: item.breakdown as unknown as Prisma.InputJsonValue,
            explanationVi: item.explanationVi,
          },
        });
        if (iUpdate) updatedItems += 1;
        else createdItems += 1;
      }
    });
  }

  return {
    createdSets,
    updatedSets,
    createdItems,
    updatedItems,
  };
}

async function main() {
  console.log('🚀 Bắt đầu nạp dữ liệu Đọc hiểu Trường văn & Luyện dịch Việt → Nhật...');
  const rStats = await seedReadingPassages();
  const tStats = await seedTranslationSets();
  await invalidateReadingCaches();

  const [totalPassages, totalQuestions, totalSets, totalItems] = await Promise.all([
    prisma.readingPassage.count(),
    prisma.readingQuestion.count(),
    prisma.translationSet.count(),
    prisma.translationItem.count(),
  ]);

  console.log('====================================================');
  console.log('✅ HOÀN TẤT NẠP DỮ LIỆU READING & TRANSLATION (IDEMPOTENT)');
  console.log(
    ` • Bài đọc (ReadingPassage): tạo mới ${rStats.createdPassages} | cập nhật ${rStats.updatedPassages} | tổng DB = ${totalPassages}`,
  );
  console.log(
    ` • Câu hỏi (ReadingQuestion): tạo mới ${rStats.createdQuestions} | cập nhật ${rStats.updatedQuestions} | tổng DB = ${totalQuestions}`,
  );
  console.log(
    ` • Bộ dịch (TranslationSet): tạo mới ${tStats.createdSets} | cập nhật ${tStats.updatedSets} | tổng DB = ${totalSets}`,
  );
  console.log(
    ` • Câu dịch (TranslationItem): tạo mới ${tStats.createdItems} | cập nhật ${tStats.updatedItems} | tổng DB = ${totalItems}`,
  );
  console.log('====================================================');
}

main()
  .catch((err) => {
    console.error('❌ Lỗi khi seed Reading & Translation:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

