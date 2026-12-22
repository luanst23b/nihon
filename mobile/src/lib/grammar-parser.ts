import type { Grammar } from '@/src/types';

export interface ParsedGrammarGuide {
  formulaChips: string[];
  essenceSummary: string[];
  steps: string[];
  examples: {
    jp: string;
    vi: string;
  }[];
  pitfalls: string[];
}

function splitStructureChips(structure?: string | null): string[] {
  if (!structure?.trim()) return [];
  const raw = structure.replace(/^Cấu trúc:\s*/i, '').trim();
  if (!raw) return [];

  const parts = raw
    .split(/\s*\|\s*|\s+\/\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return parts.length > 0 ? parts.slice(0, 3) : [raw];
}

function cleanLinePrefix(line: string): string {
  return line
    .replace(/^[-•*]\s*/, '')
    .replace(/^Bước\s*\d+\s*:\s*/i, '')
    .replace(/^Điểm trọng tâm bài\s*\d+\s*:\s*/i, '')
    .trim();
}

function extractSection(text: string, headerPattern: RegExp): string {
  const blocks = text.split(/\n(?=【[^】]+】)/);
  const found = blocks.find((b) => headerPattern.test(b));
  if (!found) return '';
  return found.replace(/^【[^】]+】\s*\n?/, '').trim();
}

function condenseSentence(text: string, maxSentences = 2, maxChars = 190): string {
  const cleaned = cleanLinePrefix(text);
  if (!cleaned) return '';
  const sentences = cleaned
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  let out = sentences.slice(0, maxSentences).join(' ');
  if (out.length > maxChars) {
    out = `${out.slice(0, maxChars - 1).trimEnd()}…`;
  }
  return out;
}

/**
 * Parses backend grammar explanations into concise, high-signal cards:
 * formula chips, short essence bullets (max 2), 1-2-3 quick steps, and primary examples.
 */
export function parseGrammarGuide(params: {
  pattern: string;
  structure?: string | null;
  explanation?: string | null;
  examples?: Grammar['examples'] | null;
}): ParsedGrammarGuide {
  const formulaChips = splitStructureChips(params.structure);
  const raw = (params.explanation ?? '').trim();

  const essenceBlock = extractSection(raw, /【Bản chất/i);
  const stepsBlock = extractSection(raw, /【Cách ghép/i);
  const pitfallBlock = extractSection(raw, /【Bẫy thường gặp/i);

  let essenceSummary: string[] = [];
  if (essenceBlock) {
    const rawLines = essenceBlock
      .split('\n')
      .map((l) => condenseSentence(l, 2, 165))
      .filter(Boolean);
    // Keep up to 2 crisp bullets so cards stay light & readable
    essenceSummary = rawLines.slice(0, 2);
  } else if (raw) {
    const condensed = condenseSentence(
      raw
        .split('\n')
        .filter((l) => !/^【/.test(l.trim()))
        .join(' '),
      2,
      180,
    );
    if (condensed) essenceSummary = [condensed];
  }

  let steps: string[] = [];
  if (stepsBlock) {
    steps = stepsBlock
      .split('\n')
      .filter((l) => !/^Công thức khung:/i.test(l.trim()))
      .map((l) => condenseSentence(l, 1, 130))
      .filter(Boolean)
      .slice(0, 3);
  }
  if (steps.length === 0) {
    steps = [
      `Ghép theo khung: ${params.structure || params.pattern}`,
      'Chia đúng dạng từ đứng trước mẫu và chốt thì ở cuối câu',
    ];
  }

  const rawExamples = Array.isArray(params.examples) ? params.examples : [];
  const examples = rawExamples.slice(0, 2).map((ex) => ({
    jp: ex.jp,
    vi: ex.vi,
  }));

  const pitfalls = pitfallBlock
    ? pitfallBlock
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(0, 2)
    : [];

  return {
    formulaChips,
    essenceSummary,
    steps,
    examples,
    pitfalls,
  };
}
