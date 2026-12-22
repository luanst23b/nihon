import type { FuriganaSegment } from '@/src/types';

const RUBY_RE =
  /([\u4E00-\u9FAF\u3400-\u4DBF々〆ヶヵ0-9０-９a-zA-ZＡ-Ｚ]+)\[([^\]\n]+)\]/g;

export function parseRubyString(input: string): FuriganaSegment[] {
  if (!input) return [];
  const out: FuriganaSegment[] = [];
  let lastIndex = 0;
  RUBY_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = RUBY_RE.exec(input)) !== null) {
    if (match.index > lastIndex) {
      out.push({ text: input.slice(lastIndex, match.index) });
    }
    out.push({ text: match[1], reading: match[2] });
    lastIndex = RUBY_RE.lastIndex;
  }

  if (lastIndex < input.length) {
    out.push({ text: input.slice(lastIndex) });
  }
  return out;
}

export function stripRubyMarkup(input: string): string {
  return input.replace(RUBY_RE, '$1');
}

