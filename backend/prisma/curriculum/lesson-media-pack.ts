import type {
  CurriculumLessonSeed,
  DialogueLineItem,
  DialogueScene,
  LessonPassage,
} from './types';
import type { NaturalLessonMedia } from './media-pack-types';
import { NATURAL_MEDIA_N5 } from './media-pack-n5';
import { NATURAL_MEDIA_N4 } from './media-pack-n4';
import { NATURAL_MEDIA_N3_N1 } from './media-pack-n3-n1';

const NATURAL_MEDIA_BY_LESSON: Record<number, NaturalLessonMedia> = {
  ...NATURAL_MEDIA_N5,
  ...NATURAL_MEDIA_N4,
  ...NATURAL_MEDIA_N3_N1,
};

function detectGender(speaker: string): 'female' | 'male' {
  if (/Minh Anh|Sato|Karina|Maria|Mẹ|Nữ|Lan|Mai|Thảo|Lễ tân|Nhân viên|Quản lý/i.test(speaker)) {
    return 'female';
  }
  return 'male';
}

function buildFallbackPassage(lesson: CurriculumLessonSeed): LessonPassage {
  const cleanTitle = lesson.title.replace(/^Bài\s*\d+\s*[:·]\s*/i, '');
  const firstExample = lesson.grammar?.[0]?.examples?.[0];
  const secondExample = lesson.grammar?.[1]?.examples?.[0];

  const paragraphs: { jp: string; vi: string }[] = [
    {
      jp:
        lesson.level === 'N5'
          ? `きょうは「${cleanTitle}」について いっしょに きいて みましょう。`
          : `今回は「${cleanTitle}」をテーマに、自然な会話表現を確認しましょう。`,
      vi: `Hôm nay hãy cùng luyện nghe các cách diễn đạt tự nhiên thuộc chủ đề "${cleanTitle}".`,
    },
  ];

  if (firstExample) {
    paragraphs.push(firstExample);
  }
  if (secondExample) {
    paragraphs.push(secondExample);
  }

  return {
    titleJp: `第${lesson.order}課の 聴解エッセイ`,
    titleVi: `Bài văn luyện nghe Bài ${String(lesson.order).padStart(2, '0')}: ${cleanTitle}`,
    topicTag: `Bài ${String(lesson.order).padStart(2, '0')} · ${lesson.level}`,
    paragraphs,
  };
}

export function buildExpandedDialogues(lesson: CurriculumLessonSeed): {
  primaryDialogue: DialogueLineItem[];
  scenes: DialogueScene[];
  passage: LessonPassage;
} {
  const curated = NATURAL_MEDIA_BY_LESSON[lesson.order];

  if (curated) {
    const scenes: DialogueScene[] = curated.scenes.map((scene, idx) => ({
      id: `l${lesson.order}-scene${idx + 1}`,
      title: scene.title,
      context: scene.context,
      lines: scene.lines.map((line) => ({
        speaker: line.speaker,
        gender: line.gender,
        segments: [{ text: line.jp }],
        romaji: line.romaji ?? '',
        meaningVi: line.vi,
      })),
    }));

    const passage: LessonPassage = {
      titleJp: curated.passage.titleJp,
      titleVi: curated.passage.titleVi,
      topicTag: `Bài ${String(lesson.order).padStart(2, '0')} · ${lesson.level}`,
      paragraphs: curated.passage.paragraphs,
    };

    return {
      primaryDialogue: scenes[0]?.lines ?? [],
      scenes,
      passage,
    };
  }

  const baseLines: DialogueLineItem[] = (lesson.dialogue ?? []).map((line) => ({
    ...line,
    gender: line.gender ?? detectGender(line.speaker),
  }));

  return {
    primaryDialogue: baseLines,
    scenes: [
      {
        id: `l${lesson.order}-scene1`,
        title: 'Cảnh 1: Hội thoại chính trong bài',
        context: `Luyện nghe hội thoại Bài ${String(lesson.order).padStart(2, '0')}`,
        lines: baseLines,
      },
    ],
    passage: buildFallbackPassage(lesson),
  };
}
