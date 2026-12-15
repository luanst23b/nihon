import { enrichLesson } from '../../../prisma/curriculum/grammar-drill-builder';
import {
  applyProgressiveCurriculum,
  cleanEarlyDialogueLines,
  toKanaPreservingKatakana,
} from '../../../prisma/curriculum/kana-kanji-progression';
import { N5_LESSONS_1_13 } from '../../../prisma/curriculum/n5-lessons-1-13';
import { buildMixedQuestionsForLesson } from '../../../prisma/curriculum/test-builder';

const KANJI_RE = /[\u4E00-\u9FAF\u3400-\u4DBF]/;
const KATA_RE = /[\u30A0-\u30FF]/;

describe('Bài 01–10 Hiragana & Katakana curriculum regression', () => {
  it('converts Kanji to Hiragana while preserving all Katakana spans', () => {
    expect(toKanaPreservingKatakana('ベトナム', 'べとなむ')).toBe('ベトナム');
    expect(toKanaPreservingKatakana('わたし', 'わたし')).toBe('わたし');
    expect(toKanaPreservingKatakana('学生', 'がくせい')).toBe('がくせい');
    expect(toKanaPreservingKatakana('消しゴム', 'けしごむ')).toBe('けしゴム');
    expect(toKanaPreservingKatakana('ローマ字', 'ろーまじ')).toBe('ローマじ');
    expect(
      toKanaPreservingKatakana('シャワーを浴びます', 'しゃわーをあびます'),
    ).toBe('シャワーをあびます');
  });

  it('keeps Katakana inside early dialogue segments even when phonetic reading is provided', () => {
    const cleaned = cleanEarlyDialogueLines([
      {
        speaker: 'Minh',
        segments: [
          { text: 'ベトナム', reading: 'べとなむ' },
          { text: 'の' },
          { text: '消しゴム', reading: 'けしごむ' },
          { text: 'です。' },
        ],
        romaji: 'Betonamu no keshigomu desu.',
        meaningVi: 'Là cục tẩy Việt Nam.',
      },
    ]);

    expect(cleaned[0].segments[0].text).toBe('ベトナムのけしゴムです。');
  });

  it('removes all Kanji in Bài 01–10 while preserving every Katakana vocabulary headword and test question', () => {
    const rawEarly = N5_LESSONS_1_13.filter((l) => l.order <= 10).map(
      enrichLesson,
    );
    const processed = applyProgressiveCurriculum(rawEarly);

    let katakanaVocabCount = 0;

    for (let i = 0; i < rawEarly.length; i++) {
      const rawLesson = rawEarly[i];
      const lesson = processed[i];

      expect(KANJI_RE.test(lesson.title)).toBe(false);
      expect(KANJI_RE.test(lesson.summary)).toBe(false);
      expect(KANJI_RE.test(lesson.cultureTip)).toBe(false);
      expect(KANJI_RE.test(JSON.stringify(lesson.dialogue))).toBe(false);
      expect(KANJI_RE.test(JSON.stringify(lesson.dialogues ?? []))).toBe(false);
      expect(KANJI_RE.test(JSON.stringify(lesson.passage ?? null))).toBe(false);

      for (let vi = 0; vi < rawLesson.vocabulary.length; vi++) {
        const rawV = rawLesson.vocabulary[vi];
        const procV = lesson.vocabulary[vi];

        expect(KANJI_RE.test(procV.word)).toBe(false);
        expect(KANJI_RE.test(procV.reading)).toBe(false);
        expect(KANJI_RE.test(procV.exampleJp)).toBe(false);

        if (KATA_RE.test(rawV.word)) {
          katakanaVocabCount += 1;
          expect(KATA_RE.test(procV.word)).toBe(true);
        }
      }

      const quiz = buildMixedQuestionsForLesson(lesson);
      for (const q of quiz) {
        expect(KANJI_RE.test(q.prompt)).toBe(false);
        expect(KANJI_RE.test(q.correctAnswer)).toBe(false);
        expect(KANJI_RE.test(q.options.join(''))).toBe(false);
        expect(KANJI_RE.test(q.explanation)).toBe(false);
        expect(q.prompt).not.toContain('Cách đọc Hiragana đúng của từ');
      }
    }

    expect(katakanaVocabCount).toBe(75);

    const b1Words = processed[0].vocabulary.map((v) => v.word);
    expect(b1Words).toContain('わたし');
    expect(b1Words).toContain('がくせい');
    expect(b1Words).toContain('ベトナム');
    expect(b1Words).toContain('エンジニア');

    const b7Words = processed[6].vocabulary.map((v) => v.word);
    expect(b7Words).toContain('けしゴム');

    const b9Words = processed[8].vocabulary.map((v) => v.word);
    expect(b9Words).toContain('ひらがな');
    expect(b9Words).toContain('カタカナ');
    expect(b9Words).toContain('ローマじ');
  });
});
