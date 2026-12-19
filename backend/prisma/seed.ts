import { randomBytes } from 'crypto';
import { Prisma, PrismaClient, JlptLevel, PlanTier, Role, TestType } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { COURSES_SEED, KANJI_EXTRA_SEED } from './seed-data-n5-n4';
import { N5_LESSONS_1_13 } from './curriculum/n5-lessons-1-13';
import { N5_LESSONS_14_25 } from './curriculum/n5-lessons-14-25';
import { N4_LESSONS_26_38 } from './curriculum/n4-lessons-26-38';
import { N4_LESSONS_39_50 } from './curriculum/n4-lessons-39-50';
import { N3_LESSONS_51_60 } from './curriculum/n3-lessons-51-60';
import { N2_LESSONS_61_70 } from './curriculum/n2-lessons-61-70';
import { N1_LESSONS_71_80 } from './curriculum/n1-lessons-71-80';
import {
  FULL_KANJI_SEED,
  type KanjiSeedRecord,
} from './curriculum/kanji-n5-n4-seed';
import { N3_N2_N1_KANJI_SEED } from './curriculum/kanji-n3-n2-n1-seed';
import { enrichLesson } from './curriculum/grammar-drill-builder';
import { applyProgressiveCurriculum } from './curriculum/kana-kanji-progression';
import {
  buildMixedComprehensiveTest,
  buildMixedQuestionsForLesson,
} from './curriculum/test-builder';
import type { CurriculumLessonSeed } from './curriculum/types';
import {
  buildKanjiMnemonicVi,
  PITCH_ACCENT_LEXICON,
} from './curriculum/pitch-mnemonic-data';

const prisma = new PrismaClient();

const BASE_KANJI = [
  {
    char: '日',
    onyomi: 'ニチ, ジツ',
    kunyomi: 'ひ, -び, -か',
    sinoVi: 'NHẬT',
    meaningVi: 'Ngày, mặt trời, Nhật Bản',
    strokeCount: 4,
    level: JlptLevel.N5,
    strokesSvg: [
      'M31.5,24.5c0.94,0.94,1.5,2.38,1.5,3.75c0,1.12,0,43.75,0,59.5',
      'M33.75,26.25c12.5-1.5,33.5-3.75,40.5-4.25c2.75-0.2,4.5,1.5,4.5,4c0,1.25,0,43.5,0,60',
      'M33.5,54.25c12.5-1,32.75-2.75,44.75-3.25',
      'M33.5,84.5c13.5-1,31.25-2.5,44.5-2.75',
    ],
  },
  {
    char: '本',
    onyomi: 'ホン',
    kunyomi: 'もと',
    sinoVi: 'BẢN',
    meaningVi: 'Sách, gốc rễ, Nhật Bản',
    strokeCount: 5,
    level: JlptLevel.N5,
    strokesSvg: [
      'M20.5,33.5c1.8,0.45,4.6,0.4,6.75,0.2c13.5-1.2,39.5-3.7,54.5-4.2c2.25-0.08,4.25,0.1,5.75,0.5',
      'M53.25,13c1.05,1.05,1.5,2.5,1.5,4.25c0,8.75,0,66.5,0,76.5',
      'M52.5,33.5c-6.5,14.5-18.5,29.5-33,39',
      'M55.5,34c5.5,11,18.5,26.5,32.5,35.5',
      'M33.5,73c1.5,0.35,3.25,0.35,5,0.25c9.5-0.5,22-1.75,31-2.25c1.75-0.1,3.5,0.05,4.75,0.3',
    ],
  },
  {
    char: '人',
    onyomi: 'ジン, ニン',
    kunyomi: 'ひと',
    sinoVi: 'NHÂN',
    meaningVi: 'Người',
    strokeCount: 2,
    level: JlptLevel.N5,
    strokesSvg: [
      'M54.5,18c0.4,1.9,0.35,3.75-0.25,6.25c-3.75,15.5-14.5,41.5-35.25,58.5',
      'M47.5,46c8.25,10.5,22.5,26.5,38.5,36.5',
    ],
  },
  {
    char: '学',
    onyomi: 'ガク',
    kunyomi: 'まな.ぶ',
    sinoVi: 'HỌC',
    meaningVi: 'Học tập, trường học',
    strokeCount: 8,
    level: JlptLevel.N5,
    strokesSvg: [
      'M30,15.5c3.5,3.5,6.75,8.5,8.25,12',
      'M49,12.5c2.75,3.5,5.5,8,6.75,11.5',
      'M75.5,12.5c0.45,1.15,0.15,2.4-0.5,3.75c-2.5,5-6.25,10.25-9.5,13.5',
      'M21.5,35.5c-0.15,4.5-2.75,13.25-4,16.5',
      'M22.5,37.25c16-1.75,46-4.75,63-5.25c9.5-0.3,4.25,5.75-0.75,9.5',
      'M37.5,48.5c1.5,0.35,3.75,0.35,5.75,0.05c5.5-0.8,19.5-3.3,22.25-3.8c2.25-0.4,3.25,1.25,1.25,2.75c-2.75,2-8.75,6.5-13,9.25',
      'M52.5,56.5c5.5,5.5,7.25,19.5,2.75,32.5c-2.25,6.5-7.75,2.25-11-0.25',
      'M16.5,69.5c2.25,0.65,5.25,0.55,7.75,0.3c16.5-1.5,43.5-4.25,60.75-4.75c2.5-0.08,5.25,0.15,7.25,0.65',
    ],
  },
  {
    char: '生',
    onyomi: 'セイ, ショウ',
    kunyomi: 'い.きる, う.まれる, なま',
    sinoVi: 'SINH',
    meaningVi: 'Sống, sinh ra, học sinh',
    strokeCount: 5,
    level: JlptLevel.N5,
    strokesSvg: [
      'M31.5,24.5c0.35,1.2,0.1,2.6-0.4,3.95c-2.5,6.75-7.5,16.5-14.6,24.05',
      'M31.5,38.5c1.5,0.3,3.5,0.25,5.25,0.1c11.5-1,29.5-3.25,40.5-4c2-0.15,4-0.05,5.5,0.25',
      'M53.25,13.5c1.15,1.15,1.5,2.5,1.5,4.25c0,1.25,0,58.5,0,68',
      'M29,61.25c1.4,0.3,3.5,0.25,5.25,0.1c10.5-0.9,27-2.85,37.5-3.5c1.85-0.1,3.75-0.05,5,0.2',
      'M16.5,87.5c2.25,0.5,5,0.45,7.5,0.3c17-1,44.5-3.25,62-3.75c2.5-0.08,5.25,0.1,7.25,0.5',
    ],
  },
  {
    char: '食',
    onyomi: 'ショク, ジキ',
    kunyomi: 'た.べる, く.う',
    sinoVi: 'THỰC',
    meaningVi: 'Ăn, thức ăn',
    strokeCount: 9,
    level: JlptLevel.N5,
    strokesSvg: [
      'M52.75,11c0.11,0.98-0.15,2.6-0.8,3.95C46.5,26,34.5,39.5,16.5,49.5',
      'M54.25,15.5c7.5,6.5,23.5,19.5,34.5,25.5c2.5,1.35,5,2.25,7.25,2.75',
      'M52.75,28.5c0.9,0.9,1.25,2.15,1.25,3.25v6.5',
      'M37.5,41c1.5,0.3,3,0.25,4.75,0.05c7.5-0.85,20.5-2.55,25.5-3.05c2.25-0.2,3.5,1.25,3.25,3.5c-0.5,4.75-1.5,13-2.5,19.5',
      'M39.5,51.25c7.5-0.75,21.5-2.25,29-2.75',
      'M39.5,61.5c8.5-0.75,19-1.75,28-2.25',
      'M37.5,41.5c0.95,0.95,1.25,2.25,1.25,3.75c0,5,0,38.5,0,43.5c0,2.5,1.25,3.25,3.75,1.75c3.5-2,10.5-6.5,14.5-9',
      'M75.5,63.5c0.25,1.25-0.25,2.25-1.25,3.25c-3,3-6.5,6-10.25,8.5',
      'M49.5,66.5c6.5,5.5,21.5,17.5,32,23.5c2.5,1.45,5,2.25,7.5,2.75',
    ],
  },
  {
    char: '水',
    onyomi: 'スイ',
    kunyomi: 'みず',
    sinoVi: 'THỦY',
    meaningVi: 'Nước',
    strokeCount: 4,
    level: JlptLevel.N5,
    strokesSvg: [
      'M52.75,15c1.15,1.15,1.5,2.5,1.5,4.5c0,13.5,0,62.5,0,67.5c0,7.5-5.75,2-9.5-1',
      'M18.5,46c1.5,0.35,3.5,0.3,5.25-0.1c3.75-0.85,11.5-3.15,14.5-3.9c2.5-0.65,4.25,1.25,3.25,3.75C37,57,26.5,71,15.5,78',
      'M81.5,28.5c-0.25,1.5-1,2.75-2.25,3.75c-5.5,4.5-12.5,9.5-19,13',
      'M55.5,45.5c8.5,11.5,21.5,24.5,33.5,32',
    ],
  },
  {
    char: '山',
    onyomi: 'サン',
    kunyomi: 'やま',
    sinoVi: 'SƠN',
    meaningVi: 'Núi',
    strokeCount: 3,
    level: JlptLevel.N5,
    strokesSvg: [
      'M52.5,16.5c1.2,1.2,1.5,2.75,1.5,4.5c0,1.25,0,52.5,0,59',
      'M22.5,48.5c1,1,1.25,2.5,1.25,4.25c0,3.75-0.75,18.5-1.5,26.5c-0.3,2.5,0.75,3.5,3,3.25c12.5-1.5,45-4,59.5-4.5',
      'M85.5,43.5c1,1,1.25,2.5,1.25,4.25c0,4.75-1,21.5-1.75,33',
    ],
  },
  {
    char: '川',
    onyomi: 'セン',
    kunyomi: 'かわ',
    sinoVi: 'XUYÊN',
    meaningVi: 'Sông',
    strokeCount: 3,
    level: JlptLevel.N5,
    strokesSvg: [
      'M27.5,24.5c1,1,1.25,2.5,1.25,4.25c0,21.5-2.25,40.5-11.75,54.25',
      'M53.5,22.5c1,1,1.25,2.5,1.25,4.25c0,7.25,0,36.5,0,47.5',
      'M80.5,16.5c1,1,1.5,2.5,1.5,4.5c0,11.5,0,59.5,0,67.5',
    ],
  },
  {
    char: '行',
    onyomi: 'コウ, ギョウ',
    kunyomi: 'い.く, ゆ.く, おこな.う',
    sinoVi: 'HÀNH',
    meaningVi: 'Đi, thực hiện',
    strokeCount: 6,
    level: JlptLevel.N5,
    strokesSvg: [
      'M32.5,18.5c0.1,1.1-0.25,2.25-1,3.25c-4,5.5-10.5,12-17.5,16.5',
      'M35.5,37c0.12,1.25-0.25,2.5-1,3.75C29.5,49,21.5,58,13.5,64.5',
      'M26.5,53.5c0.85,0.85,1.25,2,1.25,3.5c0,6.5,0,28.5,0,33.5',
      'M47.5,23.5c1.5,0.35,3.25,0.3,5,0.15c8-0.7,21-2.4,28.5-3c1.5-0.12,3.25,0.05,4.5,0.35',
      'M42.5,44.5c1.75,0.4,3.75,0.35,5.75,0.15c11.5-1.15,28.5-3.15,39.5-3.65c2-0.1,4,0.05,5.5,0.35',
      'M68.5,44.5c0.95,0.95,1.25,2.25,1.25,4.25c0,13.5,0,32.5,0,37.5c0,7.5-5.75,2-9.5-1',
    ],
  },
  {
    char: '語',
    onyomi: 'ゴ',
    kunyomi: 'かた.る, かた.らう',
    sinoVi: 'NGỮ',
    meaningVi: 'Ngôn ngữ, kể chuyện',
    strokeCount: 14,
    level: JlptLevel.N5,
    strokesSvg: [
      'M22.5,15.5c2.5,1.75,6,6.5,6.75,9.25',
      'M11.5,33.5c1.5,0.3,3,0.35,4.75,0.15c6.5-0.75,16.5-2.15,22.25-2.65',
      'M17.5,46.5c1.25,0.2,2.75,0.2,4.25,0.05c4.5-0.45,10-1.3,13.5-1.75',
      'M17.5,58.5c1.25,0.2,2.75,0.2,4.25,0.05c4.5-0.45,10-1.3,13.5-1.75',
      'M16.5,72.5c0.8,0.8,1.15,1.75,1.25,2.75c0.65,4.5,1.35,9.25,1.95,13.75',
      'M18.5,73.75c5.5-0.9,12.5-2,16.5-2.5c1.5-0.2,2.5,0.9,2.25,2.4c-0.6,3.6-1.35,7.6-2.1,11.6',
      'M20.5,87.5c4.25-0.5,10.5-1.25,15.5-1.75',
      'M48.5,19.5c1.5,0.3,3.25,0.25,5,0.1c7.5-0.6,22-2.35,30-2.85',
      'M64.5,20.5c0.45,1.25,0.3,2.75-0.1,4.5c-2.25,10-6.25,24.5-8.5,31',
      'M48.5,37.5c1.5,0.3,3.25,0.25,5,0.1c7-0.6,19.5-2.1,24.5-2.6c2.25-0.2,3.5,1.25,2.75,3.5c-1.5,4.5-3.25,11-4.5,16',
      'M42.5,57.5c1.75,0.35,3.75,0.3,5.75,0.15c11-0.85,29-2.4,41-2.9',
      'M51.5,69.5c0.8,0.8,1.15,1.75,1.25,2.75c0.65,5.25,1.35,11,1.95,16.5',
      'M53.5,71c7.5-1,21.5-2.5,27.5-3c1.75-0.15,3,1,2.6,2.75c-0.8,3.75-1.75,8.75-2.75,13.75',
      'M55.5,86.5c6.25-0.5,18.5-1.5,26.5-2',
    ],
  },
  {
    char: '電',
    onyomi: 'デン',
    kunyomi: '',
    sinoVi: 'ĐIỆN',
    meaningVi: 'Điện, tàu điện',
    strokeCount: 13,
    level: JlptLevel.N5,
    strokesSvg: [
      'M28.5,15.5c1.5,0.35,3.5,0.3,5.25,0.15c10-0.85,29.5-2.65,39.5-3.15',
      'M19.5,27.5c-0.2,4.25-2,10.25-3.25,13.5',
      'M20.5,29c15.5-1.5,48.5-4.5,65.5-5c9.5-0.3,4.25,5.25-0.75,8.75',
      'M52.5,16.5c0.95,0.95,1.25,2.25,1.25,3.75c0,4.5,0,22.5,0,26.5',
      'M28.5,35.5c2.75,1,6.5,4,8,5.75',
      'M27.5,44.5c2.75,1,6.5,4,8,5.75',
      'M67.5,34.5c3,1,7,4,8.5,5.75',
      'M67.5,43.5c3,1,7,4,8.5,5.75',
      'M29.5,55.5c0.8,0.8,1.15,1.75,1.25,2.75c0.65,6.25,1.5,13.5,2.25,19.75',
      'M31.5,57c11.5-1,34.5-3,43.5-3.5c2-0.1,3.5,1.25,3.1,3.25c-0.8,4.25-2,11-3.25,17.25',
      'M32.5,66.5c10.5-0.75,32.5-2.25,43.5-2.75',
      'M33.5,76c10.5-0.75,28.5-2,41-2.5',
      'M52.5,57c0.85,0.85,1.15,2,1.15,3.5c0,6.5,0,17.5,0,21.5c0,7.5,2.5,9,18.5,9c16.5,0,18-1.75,18-8.5',
    ],
  },
];

async function main() {
  console.log('Seeding FULL 80-lesson N5–N1 Haru Japanese database...');

  const isProd = process.env.NODE_ENV === 'production';
  const rawAdminPass = process.env.SEED_ADMIN_PASSWORD?.trim();
  const rawStudentPass = process.env.SEED_STUDENT_PASSWORD?.trim();
  if (isProd && (!rawAdminPass || !rawStudentPass)) {
    throw new Error(
      'Refusing to seed default accounts in production without SEED_ADMIN_PASSWORD and SEED_STUDENT_PASSWORD.',
    );
  }

  const adminPassword =
    rawAdminPass || `Dev-${randomBytes(12).toString('base64url')}`;
  const studentPassword =
    rawStudentPass || `Dev-${randomBytes(12).toString('base64url')}`;

  if (!rawAdminPass || !rawStudentPass) {
    console.log(
      'Generated ephemeral dev seed password(s); set SEED_ADMIN_PASSWORD / SEED_STUDENT_PASSWORD in backend/.env to customize.',
    );
  }

  const adminPasswordHash = await bcrypt.hash(adminPassword, 10);
  const studentPasswordHash = await bcrypt.hash(studentPassword, 10);
  const oneYearLater = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@nihon.vn' },
    update: { plan: PlanTier.PRO, proExpiresAt: oneYearLater },
    create: {
      email: 'admin@nihon.vn',
      passwordHash: adminPasswordHash,
      name: 'Sensei Admin',
      role: Role.ADMIN,
      plan: PlanTier.PRO,
      proExpiresAt: oneYearLater,
      jlptLevel: JlptLevel.N4,
      streakDays: 14,
      lastStudyDate: new Date(),
    },
  });

  const student = await prisma.user.upsert({
    where: { email: 'hocvien@nihon.vn' },
    update: {},
    create: {
      email: 'hocvien@nihon.vn',
      passwordHash: studentPasswordHash,
      name: 'Minh Anh',
      role: Role.STUDENT,
      plan: PlanTier.FREE,
      jlptLevel: JlptLevel.N5,
      streakDays: 7,
      lastStudyDate: new Date(),
    },
  });

  // Courses
  const courses: Record<string, string> = {};
  for (const c of COURSES_SEED) {
    const course = await prisma.course.upsert({
      where: { slug: c.slug },
      update: { title: c.title, description: c.description, order: c.order },
      create: c,
    });
    courses[c.level] = course.id;
  }

  // Kanji (merge base hand-crafted entries + N5–N4 Kanji + N3–N1 Kanji datasets)
  const kanjiSeedMap = new Map<string, KanjiSeedRecord>();
  for (const k of FULL_KANJI_SEED) {
    kanjiSeedMap.set(k.char, k);
  }
  for (const k of N3_N2_N1_KANJI_SEED) {
    if (!kanjiSeedMap.has(k.char)) {
      kanjiSeedMap.set(k.char, k);
    }
  }
  for (const k of [...BASE_KANJI, ...KANJI_EXTRA_SEED]) {
    kanjiSeedMap.set(k.char, k);
  }
  const allKanji = Array.from(kanjiSeedMap.values());
  const kanjiMap: Record<string, string> = {};
  for (const k of allKanji) {
    const mnemonicVi = buildKanjiMnemonicVi(
      k.char,
      k.sinoVi,
      k.meaningVi,
      k.strokeCount,
    );
    const kanji = await prisma.kanji.upsert({
      where: { char: k.char },
      update: {
        onyomi: k.onyomi,
        kunyomi: k.kunyomi,
        sinoVi: k.sinoVi,
        meaningVi: k.meaningVi,
        strokeCount: k.strokeCount,
        strokesSvg: k.strokesSvg,
        mnemonicVi,
        level: k.level,
      },
      create: { ...k, mnemonicVi },
    });
    kanjiMap[k.char] = kanji.id;
  }

  // Clear dependent tables cleanly before inserting full 50 lessons
  await prisma.testAttempt.deleteMany();
  await prisma.question.deleteMany();
  await prisma.test.deleteMany();
  await prisma.grammarExercise.deleteMany();
  await prisma.grammar.deleteMany();
  await prisma.srsCard.deleteMany();
  await prisma.vocabulary.deleteMany();
  await prisma.userProgress.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.lesson.deleteMany();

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

  const createdVocabIds: string[] = [];
  let firstLessonId = '';
  let totalGrammarCount = 0;
  let totalExerciseCount = 0;

  for (const l of allLessons) {
    const lesson = await prisma.lesson.create({
      data: {
        courseId: courses[l.level],
        slug: l.slug,
        title: l.title,
        summary: l.summary,
        isPro: l.isPro,
        order: l.order,
        content: {
          objectives: l.objectives,
          dialogue: l.dialogue,
          dialogues: l.dialogues,
          passage: l.passage,
          cultureTip: l.cultureTip,
        } as unknown as Prisma.InputJsonValue,
      },
    });
    if (l.order === 1) firstLessonId = lesson.id;

    // Create canonical ordered vocabulary words for this lesson
    for (let vIdx = 0; vIdx < l.vocabulary.length; vIdx++) {
      const v = l.vocabulary[vIdx];
      const matchedKanji = Object.keys(kanjiMap)
        .filter((ch) => v.word.includes(ch))
        .map((ch) => ({ id: kanjiMap[ch] }));

      const vocab = await prisma.vocabulary.create({
        data: {
          word: v.word,
          reading: v.reading,
          romaji: v.romaji,
          sinoVi: v.sinoVi,
          meaningVi: v.meaningVi,
          exampleJp: v.exampleJp,
          exampleVi: v.exampleVi,
          pitchPattern:
            PITCH_ACCENT_LEXICON[v.pitchLookupWord ?? v.word] ??
            PITCH_ACCENT_LEXICON[v.word] ??
            null,
          orderIndex: vIdx + 1,
          level: l.level,
          lessonId: lesson.id,
          kanji: matchedKanji.length > 0 ? { connect: matchedKanji } : undefined,
        },
      });
      createdVocabIds.push(vocab.id);
    }

    // Create grammar & detailed exercises for this lesson
    for (const g of l.grammar) {
      totalGrammarCount += 1;
      totalExerciseCount += g.exercises.length;
      await prisma.grammar.create({
        data: {
          pattern: g.pattern,
          meaningVi: g.meaningVi,
          structure: g.structure,
          explanation: g.explanation,
          examples: g.examples,
          level: l.level,
          isPro: l.isPro,
          orderIndex: g.orderIndex ?? 1,
          difficulty: g.difficulty ?? 1,
          lessonId: lesson.id,
          exercises: {
            create: g.exercises.map((ex, idx) => ({
              type: ex.type,
              prompt: ex.prompt,
              hint: ex.hint ?? null,
              options: ex.options,
              correctAnswer: ex.correctAnswer,
              explanation: ex.explanation,
              order: idx + 1,
            })),
          },
        },
      });
    }

    // Create dedicated End-of-Lesson Test (20 mixed Vocab, Grammar & Critical-Thinking Challenge questions)
    const lessonQuestions = buildMixedQuestionsForLesson(l);
    await prisma.test.create({
      data: {
        title: `Kiểm tra cuối ${l.title}`,
        description: `${lessonQuestions.length} câu Từ vựng, Ngữ pháp & Câu thử thách tư duy của Bài ${String(l.order).padStart(2, '0')} (${l.level}).`,
        level: l.level,
        type: TestType.GRAMMAR,
        timeLimit: 900,
        isPro: l.isPro,
        lessonId: lesson.id,
        questions: {
          create: lessonQuestions,
        },
      },
    });
  }

  // Add comprehensive mixed (Vocab + Grammar) JLPT Review Tests across N5–N1!
  const n5Lessons = allLessons.filter((l) => l.level === JlptLevel.N5);
  const n4Lessons = allLessons.filter((l) => l.level === JlptLevel.N4);
  const n3Lessons = allLessons.filter((l) => l.level === JlptLevel.N3);
  const n2Lessons = allLessons.filter((l) => l.level === JlptLevel.N2);
  const n1Lessons = allLessons.filter((l) => l.level === JlptLevel.N1);

  const comprehensiveTests = [
    {
      title: 'Đề thi tổng hợp JLPT N5 — Sơ cấp 1 (50 câu trộn lẫn)',
      description:
        '50 câu hỏi Từ vựng, Ngữ pháp & 10 câu Thử thách tư duy JLPT trộn lẫn từ Bài 01 đến Bài 25.',
      level: JlptLevel.N5,
      type: TestType.MOCK_JLPT,
      timeLimit: 2100,
      isPro: false,
      questions: buildMixedComprehensiveTest(n5Lessons, 50, 101),
    },
    {
      title: 'Đề ôn tập trọng tâm JLPT N5 — Thể động từ & Mệnh đề (50 câu · Pro)',
      description:
        '50 câu Từ vựng & Ngữ pháp trộn lẫn từ Bài 14 đến Bài 25 (Thể て, ない, た, thông thường, định ngữ & Vたら).',
      level: JlptLevel.N5,
      type: TestType.MOCK_JLPT,
      timeLimit: 2100,
      isPro: true,
      questions: buildMixedComprehensiveTest(
        n5Lessons.filter((l) => l.order >= 14),
        50,
        202,
      ),
    },
    {
      title: 'Đề kiểm tra giữa kỳ Sơ cấp 1 — Ôn tập Bài 01–13 (30 câu trộn lẫn)',
      description:
        '30 câu hỏi Từ vựng & Ngữ pháp trộn lẫn ôn tập nửa đầu Sơ cấp 1 (Bài 01–13).',
      level: JlptLevel.N5,
      type: TestType.VOCAB,
      timeLimit: 1200,
      isPro: false,
      questions: buildMixedComprehensiveTest(
        n5Lessons.filter((l) => l.order <= 13),
        30,
        303,
      ),
    },
    {
      title: 'Đề thi tổng hợp JLPT N4 — Sơ cấp 2 (50 câu trộn lẫn · Pro)',
      description:
        '50 câu hỏi Từ vựng, Ngữ pháp & 10 câu Thử thách tư duy JLPT trộn lẫn toàn bộ Bài 26 đến Bài 50.',
      level: JlptLevel.N4,
      type: TestType.MOCK_JLPT,
      timeLimit: 2400,
      isPro: true,
      questions: buildMixedComprehensiveTest(n4Lessons, 50, 404),
    },
    {
      title: 'Đề luyện thi chuyên sâu JLPT N4 — Bị động, Sai khiến & Kính ngữ (50 câu · Pro)',
      description:
        '50 câu Từ vựng & Ngữ pháp trộn lẫn từ Bài 36 đến Bài 50 (Mục đích ように/ために, bị động, sai khiến, kính ngữ).',
      level: JlptLevel.N4,
      type: TestType.MOCK_JLPT,
      timeLimit: 2400,
      isPro: true,
      questions: buildMixedComprehensiveTest(
        n4Lessons.filter((l) => l.order >= 36),
        50,
        505,
      ),
    },
    {
      title: 'Đề kiểm tra giữa kỳ Sơ cấp 2 — 復習 Bài 26–38 (30 câu trộn lẫn · Pro)',
      description:
        '30 câu hỏi Từ vựng & Ngữ pháp trộn lẫn ôn tập nửa đầu Sơ cấp 2 (Bài 26–38).',
      level: JlptLevel.N4,
      type: TestType.VOCAB,
      timeLimit: 1200,
      isPro: true,
      questions: buildMixedComprehensiveTest(
        n4Lessons.filter((l) => l.order <= 38),
        30,
        606,
      ),
    },
    {
      title: 'Đề thi tổng hợp JLPT N3 — Trung cấp (40 câu trộn lẫn)',
      description:
        '40 câu Từ vựng & Ngữ pháp trọng tâm N3 từ Bài 51 đến Bài 60 (Quyết định, Xu hướng, Suy đoán & Kính ngữ).',
      level: JlptLevel.N3,
      type: TestType.MOCK_JLPT,
      timeLimit: 2100,
      isPro: true,
      questions: buildMixedComprehensiveTest(n3Lessons, 40, 707),
    },
    {
      title: 'Đề thi tổng hợp JLPT N2 — Trung cao cấp (40 câu trộn lẫn)',
      description:
        '40 câu Từ vựng & Ngữ pháp trọng tâm N2 từ Bài 61 đến Bài 70 (Báo chí, Kinh tế & Lập luận logic).',
      level: JlptLevel.N2,
      type: TestType.MOCK_JLPT,
      timeLimit: 2400,
      isPro: true,
      questions: buildMixedComprehensiveTest(n2Lessons, 40, 808),
    },
    {
      title: 'Đề thi tổng hợp JLPT N1 — Cao cấp (40 câu trộn lẫn)',
      description:
        '40 câu Từ vựng & Ngữ pháp đỉnh cao N1 từ Bài 71 đến Bài 80 (Văn ngôn, Học thuật & Chính sách).',
      level: JlptLevel.N1,
      type: TestType.MOCK_JLPT,
      timeLimit: 2700,
      isPro: true,
      questions: buildMixedComprehensiveTest(n1Lessons, 40, 909),
    },
  ];

  for (const ct of comprehensiveTests) {
    await prisma.test.create({
      data: {
        title: ct.title,
        description: ct.description,
        level: ct.level,
        type: ct.type,
        timeLimit: ct.timeLimit,
        isPro: ct.isPro,
        questions: {
          create: ct.questions,
        },
      },
    });
  }

  // Seed 20 initial SRS cards for student
  const now = new Date();
  for (const vocabId of createdVocabIds.slice(0, 20)) {
    await prisma.srsCard.create({
      data: {
        userId: student.id,
        vocabId,
        ease: 2.5,
        interval: 1,
        repetitions: 0,
        dueDate: now,
      },
    });
  }

  if (firstLessonId) {
    await prisma.userProgress.create({
      data: {
        userId: student.id,
        lessonId: firstLessonId,
        status: 'COMPLETED',
        completedAt: new Date(Date.now() - 86400000),
      },
    });
  }

  console.log('80-Lesson N5–N1 Seed completed!', {
    admin: admin.email,
    student: student.email,
    lessons: allLessons.length,
    vocabulary: createdVocabIds.length,
    grammar: totalGrammarCount,
    grammarExercises: totalExerciseCount,
    lessonTests: allLessons.length + comprehensiveTests.length,
  });
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
