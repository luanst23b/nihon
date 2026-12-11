import { JlptLevel } from '@prisma/client';
import {
  countPlainJapaneseChars,
  READING_LEVEL_CONSTRAINTS,
  stripRubyAnnotations,
  type ReadingPassageSeed,
  type TranslationSetSeed,
} from '../data/reading-translation/types';
import { READING_N5_DATA } from '../data/reading-translation/reading-n5.data';
import { READING_N4_DATA } from '../data/reading-translation/reading-n4.data';
import { READING_N3_DATA } from '../data/reading-translation/reading-n3.data';
import { READING_N2_DATA } from '../data/reading-translation/reading-n2.data';
import { READING_N1_DATA } from '../data/reading-translation/reading-n1.data';
import { TRANSLATION_N5_DATA } from '../data/reading-translation/translation-n5.data';
import { TRANSLATION_N4_DATA } from '../data/reading-translation/translation-n4.data';
import { TRANSLATION_N3_DATA } from '../data/reading-translation/translation-n3.data';
import { TRANSLATION_N2_DATA } from '../data/reading-translation/translation-n2.data';
import { TRANSLATION_N1_DATA } from '../data/reading-translation/translation-n1.data';

const KANA_ONLY_RE = /^[\u3040-\u309F\u30A0-\u30FFー・]+$/;
const RUBY_TOKEN_RE = /([\u4E00-\u9FAF\u3400-\u4DBF々〆ヶヵ0-9０-９]+)\[([^\]\n]+)\]/g;

function validateRubySyntax(text: string, label: string, errors: string[]): void {
  // Replace valid kanji[kana] pairs; ensure no stray brackets remain
  let matchedCount = 0;
  const residual = text.replace(RUBY_TOKEN_RE, (_full, _base, ruby) => {
    matchedCount += 1;
    if (!KANA_ONLY_RE.test(ruby)) {
      errors.push(`${label}: furigana "${ruby}" chứa ký tự không phải kana`);
    }
    return '';
  });

  if (residual.includes('[') || residual.includes(']')) {
    errors.push(`${label}: cú pháp ngoặc furigana [...] không hợp lệ trong "${residual.slice(0, 80)}"`);
  }
  if (/[\u4E00-\u9FAF]/.test(text) && matchedCount === 0) {
    errors.push(`${label}: có Kanji nhưng không có chú thích furigana [...]`);
  }
}

function main() {
  const errors: string[] = [];

  const readingGroups: { level: JlptLevel; items: ReadingPassageSeed[] }[] = [
    { level: JlptLevel.N5, items: READING_N5_DATA },
    { level: JlptLevel.N4, items: READING_N4_DATA },
    { level: JlptLevel.N3, items: READING_N3_DATA },
    { level: JlptLevel.N2, items: READING_N2_DATA },
    { level: JlptLevel.N1, items: READING_N1_DATA },
  ];

  const seenReadingSlugs = new Set<string>();
  const statsSummary: string[] = [];

  for (const group of readingGroups) {
    const rule = READING_LEVEL_CONSTRAINTS[group.level];
    if (group.items.length !== 10) {
      errors.push(`Reading ${group.level}: phải có đúng 10 bài (hiện có ${group.items.length})`);
    }
    const charCounts: number[] = [];

    group.items.forEach((p, idx) => {
      if (p.level !== group.level) {
        errors.push(`Reading ${p.slug}: sai level ${p.level} != ${group.level}`);
      }
      if (p.orderIndex !== idx + 1) {
        errors.push(`Reading ${p.slug}: orderIndex=${p.orderIndex} != ${idx + 1}`);
      }
      if (seenReadingSlugs.has(p.slug)) {
        errors.push(`Reading slug bị trùng: ${p.slug}`);
      }
      seenReadingSlugs.add(p.slug);

      validateRubySyntax(p.contentRuby, `Reading ${p.slug}`, errors);

      const plainText = stripRubyAnnotations(p.contentRuby);
      const chars = countPlainJapaneseChars(p.contentRuby);
      charCounts.push(chars);
      if (chars < rule.minChars || chars > rule.maxChars) {
        errors.push(
          `Reading ${p.slug}: charCount=${chars} nằm ngoài khung chuẩn ${group.level} (${rule.minChars}–${rule.maxChars})`,
        );
      }

      const jaParagraphs = p.contentRuby
        .split(/\n\s*\n/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (
        jaParagraphs.length < rule.minParagraphs ||
        jaParagraphs.length > rule.maxParagraphs
      ) {
        errors.push(
          `Reading ${p.slug}: số đoạn Nhật=${jaParagraphs.length} ngoài khung (${rule.minParagraphs}–${rule.maxParagraphs})`,
        );
      }
      if (p.paragraphsVi.length !== jaParagraphs.length) {
        errors.push(
          `Reading ${p.slug}: paragraphsVi (${p.paragraphsVi.length}) không khớp số đoạn văn Nhật (${jaParagraphs.length})`,
        );
      }

      if (p.vocabNotes.length < 8 || p.vocabNotes.length > 15) {
        errors.push(
          `Reading ${p.slug}: vocabNotes=${p.vocabNotes.length} ngoài khung 8–15`,
        );
      }
      if (p.grammarNotes.length < 3 || p.grammarNotes.length > 5) {
        errors.push(
          `Reading ${p.slug}: grammarNotes=${p.grammarNotes.length} ngoài khung 3–5`,
        );
      }

      if (p.questions.length !== rule.questionCount) {
        errors.push(
          `Reading ${p.slug}: số câu hỏi=${p.questions.length} != ${rule.questionCount}`,
        );
      }
      p.questions.forEach((q, qi) => {
        if (q.orderIndex !== qi + 1) {
          errors.push(`Reading ${p.slug} Q${qi + 1}: sai orderIndex=${q.orderIndex}`);
        }
        if (new Set(q.options).size !== 4) {
          errors.push(`Reading ${p.slug} Q${qi + 1}: đáp án bị trùng hoặc thiếu 4 lựa chọn`);
        }
        if (q.correctIndex < 0 || q.correctIndex > 3) {
          errors.push(`Reading ${p.slug} Q${qi + 1}: correctIndex=${q.correctIndex} ngoài 0..3`);
        }
        if (!plainText.includes(q.evidenceQuote)) {
          errors.push(
            `Reading ${p.slug} Q${qi + 1}: evidenceQuote "${q.evidenceQuote}" không khớp nguyên văn đoạn văn`,
          );
        }
      });
    });

    const minC = Math.min(...charCounts);
    const maxC = Math.max(...charCounts);
    const avgC = Math.round(charCounts.reduce((a, b) => a + b, 0) / Math.max(1, charCounts.length));
    statsSummary.push(
      `Reading ${group.level}: ${group.items.length} bài | min=${minC}, max=${maxC}, avg=${avgC} ký tự`,
    );
  }

  const translationGroups: { level: JlptLevel; items: TranslationSetSeed[] }[] = [
    { level: JlptLevel.N5, items: TRANSLATION_N5_DATA },
    { level: JlptLevel.N4, items: TRANSLATION_N4_DATA },
    { level: JlptLevel.N3, items: TRANSLATION_N3_DATA },
    { level: JlptLevel.N2, items: TRANSLATION_N2_DATA },
    { level: JlptLevel.N1, items: TRANSLATION_N1_DATA },
  ];

  const seenSetSlugs = new Set<string>();
  let totalTranslationItems = 0;

  for (const group of translationGroups) {
    if (group.items.length !== 10) {
      errors.push(`Translation ${group.level}: phải có đúng 10 bộ (hiện có ${group.items.length})`);
    }
    group.items.forEach((s, idx) => {
      if (s.level !== group.level) {
        errors.push(`Translation ${s.slug}: sai level ${s.level} != ${group.level}`);
      }
      if (s.orderIndex !== idx + 1) {
        errors.push(`Translation ${s.slug}: orderIndex=${s.orderIndex} != ${idx + 1}`);
      }
      if (seenSetSlugs.has(s.slug)) {
        errors.push(`Translation set slug bị trùng: ${s.slug}`);
      }
      seenSetSlugs.add(s.slug);

      if (s.targetGrammar.length < 2 || s.targetGrammar.length > 4) {
        errors.push(`Translation ${s.slug}: targetGrammar=${s.targetGrammar.length} nên có 2–3 mẫu`);
      }
      if (s.coreVocab.length < 8 || s.coreVocab.length > 14) {
        errors.push(`Translation ${s.slug}: coreVocab=${s.coreVocab.length} nên có 8–12 từ`);
      }
      if (s.items.length !== 7) {
        errors.push(`Translation ${s.slug}: phải có đúng 7 câu (hiện có ${s.items.length})`);
      }

      totalTranslationItems += s.items.length;
      s.items.forEach((it, itemIdx) => {
        if (it.orderIndex !== itemIdx + 1) {
          errors.push(`Translation ${s.slug} câu ${itemIdx + 1}: sai orderIndex=${it.orderIndex}`);
        }
        if (itemIdx > 0 && it.difficulty < s.items[itemIdx - 1].difficulty) {
          errors.push(`Translation ${s.slug} câu ${it.orderIndex}: độ khó bị giảm dần`);
        }
        if (it.sampleAnswers.length < 2 || it.sampleAnswers.length > 3) {
          errors.push(`Translation ${s.slug} câu ${it.orderIndex}: phải có 2–3 đáp án mẫu`);
        }
        it.sampleAnswers.forEach((sa, saIdx) => {
          validateRubySyntax(sa.ruby, `Translation ${s.slug} câu ${it.orderIndex} mẫu ${saIdx + 1}`, errors);
          if (stripRubyAnnotations(sa.ruby).replace(/\s+/g, '') !== sa.ja.replace(/\s+/g, '')) {
            errors.push(
              `Translation ${s.slug} câu ${it.orderIndex} mẫu ${saIdx + 1}: ruby strip không khớp plain ja ("${sa.ja}")`,
            );
          }
        });
        if (it.keyTokens.length < 2) {
          errors.push(`Translation ${s.slug} câu ${it.orderIndex}: cần >= 2 keyTokens`);
        }
        if (it.breakdown.length < 2) {
          errors.push(`Translation ${s.slug} câu ${it.orderIndex}: cần >= 2 mục breakdown`);
        }
      });
    });
  }

  console.log('=== KIỂM ĐỊNH ĐỌC HIỂU & LUYỆN DỊCH ===');
  statsSummary.forEach((line) => console.log(' • ' + line));
  console.log(` • Translation: ${seenSetSlugs.size} bộ bài | ${totalTranslationItems} câu dịch`);

  if (errors.length > 0) {
    console.error(`\n❌ PHÁT HIỆN ${errors.length} LỖI KIỂM ĐỊNH:`);
    errors.slice(0, 40).forEach((e) => console.error('   - ' + e));
    process.exit(1);
  }
  console.log('\n✅ TẤT CẢ 50 BÀI ĐỌC HIỂU (N5–N1) & 50 BỘ DỊCH (350 CÂU) ĐẠT CHUẨN 100%!');
}

main();
