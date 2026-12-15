import { enrichLesson } from '../../../prisma/curriculum/grammar-drill-builder';
import { applyProgressiveCurriculum } from '../../../prisma/curriculum/kana-kanji-progression';
import { N1_LESSONS_71_80 } from '../../../prisma/curriculum/n1-lessons-71-80';
import { N2_LESSONS_61_70 } from '../../../prisma/curriculum/n2-lessons-61-70';
import { N3_LESSONS_51_60 } from '../../../prisma/curriculum/n3-lessons-51-60';
import { N4_LESSONS_26_38 } from '../../../prisma/curriculum/n4-lessons-26-38';
import { N4_LESSONS_39_50 } from '../../../prisma/curriculum/n4-lessons-39-50';
import { N5_LESSONS_1_13 } from '../../../prisma/curriculum/n5-lessons-1-13';
import { N5_LESSONS_14_25 } from '../../../prisma/curriculum/n5-lessons-14-25';

describe('Minna no Nihongo grammar allocation & natural listening dialogues (80 lessons)', () => {
  const allLessons = applyProgressiveCurriculum(
    [
      ...N5_LESSONS_1_13,
      ...N5_LESSONS_14_25,
      ...N4_LESSONS_26_38,
      ...N4_LESSONS_39_50,
      ...N3_LESSONS_51_60,
      ...N2_LESSONS_61_70,
      ...N1_LESSONS_71_80,
    ].map(enrichLesson),
  );

  it('allocates exactly 6 distinct grammar patterns per lesson aligned with Minna progression', () => {
    expect(allLessons).toHaveLength(80);

    for (const lesson of allLessons) {
      expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(32);
      expect(lesson.grammar).toHaveLength(6);
      const patterns = lesson.grammar.map((g) => g.pattern);
      expect(new Set(patterns).size).toBe(6);
      expect(lesson.grammar.map((g) => g.orderIndex)).toEqual([
        1, 2, 3, 4, 5, 6,
      ]);
      const difficulties = lesson.grammar.map((g) => g.difficulty ?? 0);
      for (let i = 0; i < difficulties.length; i += 1) {
        expect([1, 2, 3]).toContain(difficulties[i]);
        if (i > 0) {
          expect(difficulties[i]).toBeGreaterThanOrEqual(difficulties[i - 1]);
        }
      }
    }

    const byOrder = new Map(allLessons.map((l) => [l.order, l]));

    // Bài 02 (Minna I): uses Aですか、Bですか instead of premature どれ/どの
    const b2Patterns = byOrder
      .get(2)!
      .grammar.map((g) => g.pattern)
      .join(' ');
    expect(b2Patterns).toContain('S1ですか、S2ですか');
    expect(b2Patterns).not.toContain('どれ / どの');

    // Bài 14: no duplicate Vましょうか or Vてください
    const b14Patterns = byOrder.get(14)!.grammar.map((g) => g.pattern);
    expect(b14Patterns.filter((p) => p.includes('ましょうか'))).toHaveLength(1);

    // Bài 16: properly introduces どれ / どの N instead of mislabeled title
    const b16Patterns = byOrder
      .get(16)!
      .grammar.map((g) => g.pattern)
      .join(' ');
    expect(b16Patterns).toContain('どれ / どの N');

    // Bài 61 & 70: 〜際（に） lives in Lesson 70, while Lesson 61 uses 〜たびに / 〜て以来
    const b61Patterns = byOrder
      .get(61)!
      .grammar.map((g) => g.pattern)
      .join(' ');
    const b70Patterns = byOrder
      .get(70)!
      .grammar.map((g) => g.pattern)
      .join(' ');
    expect(b61Patterns).toContain('たびに');
    expect(b61Patterns).not.toContain('際（に）');
    expect(b70Patterns).toContain('に際して');
  });

  it('provides natural multi-scene dialogues & coherent passages without robotic template stitching', () => {
    for (const lesson of allLessons) {
      const scenes = lesson.dialogues ?? [];
      expect(scenes.length).toBeGreaterThanOrEqual(2);
      for (const scene of scenes) {
        expect(scene.lines.length).toBeGreaterThanOrEqual(5);
        const rawText = scene.lines
          .map((l) => l.segments.map((s) => s.text).join(''))
          .join('\n');
        // Ensure legacy mechanical concatenation lines do not reappear
        expect(rawText).not.toContain('また いつでも きいて くださいね');
        expect(rawText).not.toContain('あとで いっしょに かくにんしましょう');
        expect(rawText).not.toContain(
          'ほんとうに たすかりました。きょうは ありがとう',
        );

        const meanings = scene.lines.map((l) => l.meaningVi);
        expect(new Set(meanings).size).toBe(meanings.length);
      }

      expect(lesson.passage?.paragraphs.length).toBeGreaterThanOrEqual(3);
    }
  });
});
