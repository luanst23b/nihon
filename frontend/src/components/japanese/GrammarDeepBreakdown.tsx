'use client';

import React from 'react';
import { AlertTriangle, BookOpenCheck, Layers, Lightbulb } from 'lucide-react';
import { SpeakButton } from '@/components/japanese/SpeakButton';
import { cn } from '@/lib/utils';

export type GrammarSectionKind =
  | 'essence'
  | 'formation'
  | 'analysis'
  | 'pitfall'
  | 'other';

export interface GrammarSection {
  title: string;
  kind: GrammarSectionKind;
  lines: string[];
}

function classifyGrammarSection(title: string): GrammarSectionKind {
  const lower = title.toLowerCase();
  if (lower.includes('bản chất') || lower.includes('khi nào')) return 'essence';
  if (
    lower.includes('cách ghép') ||
    lower.includes('quy tắc') ||
    lower.includes('cấu tạo')
  ) {
    return 'formation';
  }
  if (lower.includes('phân tích')) return 'analysis';
  if (
    lower.includes('bẫy') ||
    lower.includes('phân biệt') ||
    lower.includes('lưu ý')
  ) {
    return 'pitfall';
  }
  return 'other';
}

export function parseGrammarSections(raw: string): GrammarSection[] {
  const regex = /【([^】]+)】([\s\S]*?)(?=【[^】]+】|$)/g;
  const sections: GrammarSection[] = [];
  let match: RegExpExecArray | null;

  while ((match = regex.exec(raw)) !== null) {
    const title = match[1].trim();
    const lines = match[2]
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (title && lines.length > 0) {
      sections.push({
        title,
        kind: classifyGrammarSection(title),
        lines,
      });
    }
  }
  return sections;
}

export function splitGrammarTheoryAndPractice(raw: string): {
  theory: GrammarSection[];
  practice: GrammarSection[];
  plainFallback: string | null;
} {
  const sections = parseGrammarSections(raw);
  if (sections.length === 0) {
    return { theory: [], practice: [], plainFallback: raw };
  }
  const theory = sections.filter(
    (s) => s.kind === 'essence' || s.kind === 'formation' || s.kind === 'other',
  );
  const practice = sections.filter(
    (s) => s.kind === 'analysis' || s.kind === 'pitfall',
  );
  return { theory, practice, plainFallback: null };
}

/** Highlight inline syntax pills 【...】, slot tokens [...], and quoted Japanese 「...」 */
function renderAnnotatedJapanese(text: string): React.ReactNode {
  const parts = text.split(/(【[^】]+】|\[[^\]]+\]|「[^」]+」)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('【') && part.endsWith('】')) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline-block rounded border border-[#9eb89e] bg-[#e6efe5] px-1.5 py-0.5 font-jp text-xs font-bold text-[#1f4931]"
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline-block rounded border border-dashed border-[#c7a66a] bg-[#faf2dc] px-1.5 py-0.5 text-xs font-semibold text-[#6a4212]"
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    if (part.startsWith('「') && part.endsWith('」')) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline-block rounded bg-[#f5ebd2] px-1.5 py-0.5 font-jp font-bold text-[#1a0f08]"
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/** Tokenize a grammar structure string like `[Danh từ 1] + は + [Danh từ 2] + です` into visual blocks */
export function GrammarFormulaRibbon({
  structure,
  compact = false,
}: {
  structure: string;
  compact?: boolean;
}) {
  const tokens = structure
    .split(/\s+\+\s+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length === 0) return null;

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-1.5 rounded-xl border border-[#d6c297]/90 bg-[#f9f1db]/85',
        compact ? 'px-2.5 py-2' : 'px-3.5 py-2.5',
      )}
    >
      <span className="mr-1 text-[10px] font-extrabold tracking-wider text-[#8c6534] uppercase">
        Cấu trúc
      </span>
      {tokens.map((tok, i) => {
        const hasJp = /[\u3040-\u30ff\u4e00-\u9faf]/.test(tok);
        const isBracketSlot =
          (tok.startsWith('[') && tok.endsWith(']')) ||
          (tok.startsWith('(') && tok.endsWith(')'));
        const isSlot = isBracketSlot || !hasJp;
        const cleanLabel = isBracketSlot ? tok.slice(1, -1) : tok;

        return (
          <React.Fragment key={`${tok}-${i}`}>
            {i > 0 && (
              <span className="text-xs font-bold text-[#9a7b49]">+</span>
            )}
            <span
              className={cn(
                'inline-flex items-center rounded-lg border px-2 py-0.5 leading-snug',
                compact ? 'text-[11px]' : 'text-xs',
                isSlot
                  ? 'border-dashed border-[#bfa168] bg-[#fffcf4] font-semibold text-[#5c3e1b]'
                  : 'border-[#8eb18f] bg-[#e5efe4] font-jp font-extrabold text-[#1d462e]',
              )}
            >
              {cleanLabel}
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
}

/** Clean vertical ruled list for Japanese example sentences + audio playback */
export function GrammarExamplesRuledList({
  examples,
  compact = false,
}: {
  examples: { jp: string; furigana?: string; vi: string }[];
  compact?: boolean;
}) {
  if (!Array.isArray(examples) || examples.length === 0) return null;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold tracking-wider text-[#6b4f39] uppercase">
          Ví dụ minh họa (例文)
        </span>
        <span className="text-[10px] font-medium text-[#8c6534]">
          Bấm loa để nghe phát âm
        </span>
      </div>
      <div className="divide-y divide-[#e2d2ad] rounded-xl border border-[#dccaa0] bg-[#fdfaf0]/90">
        {examples.map((ex, i) => (
          <div
            key={i}
            className={cn(
              'flex items-center justify-between gap-3 transition hover:bg-[#f6ebd0]/45 first:rounded-t-xl last:rounded-b-xl',
              compact ? 'px-3 py-2' : 'px-3.5 py-2.5',
            )}
          >
            <div className="flex min-w-0 items-start gap-2.5">
              <span className="mt-1 shrink-0 font-mono text-[11px] font-extrabold text-[#9b6e29]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 space-y-0.5">
                <div
                  className={cn(
                    'font-jp font-bold text-[#1a0f08]',
                    compact ? 'text-[14px]' : 'text-[15px]',
                  )}
                >
                  {ex.jp}
                </div>
                {ex.furigana && (
                  <div className="text-[11px] font-medium text-[#2a543d]">
                    {ex.furigana}
                  </div>
                )}
                <div className="text-xs leading-snug text-[#6b4f39]">
                  {ex.vi}
                </div>
              </div>
            </div>
            <SpeakButton text={ex.jp} />
          </div>
        ))}
      </div>
    </div>
  );
}

interface AnalysisGroup {
  header: string;
  details: { label: string; value: string }[];
}

function groupAnalysisLines(lines: string[]): {
  groups: AnalysisGroup[];
  loose: string[];
} {
  const groups: AnalysisGroup[] = [];
  const loose: string[] = [];

  for (const line of lines) {
    if (line.startsWith('•')) {
      groups.push({ header: line.replace(/^•\s*/, '').trim(), details: [] });
    } else if (line.startsWith('↳') && groups.length > 0) {
      const body = line.slice(1).trim();
      const colonIdx = body.indexOf(':');
      const label = colonIdx > 0 ? body.slice(0, colonIdx).trim() : '';
      const value = colonIdx > 0 ? body.slice(colonIdx + 1).trim() : body;
      groups[groups.length - 1].details.push({ label, value });
    } else {
      loose.push(line);
    }
  }
  return { groups, loose };
}

function renderEssenceLines(lines: string[]): React.ReactNode {
  return (
    <div className="space-y-2 border-l-[3px] border-[#2a543d] pl-3.5">
      <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-[#2a543d] uppercase">
        <Lightbulb className="h-3.5 w-3.5" />
        Bản chất &amp; Khi nào dùng
      </div>
      <div className="space-y-1.5 text-[13px] leading-[1.65] text-[#2b1d14]">
        {lines.map((line, idx) => {
          const highlightLead = line.match(
            /^(Điểm trọng tâm[^:]*:|Lưu ý[^:]*:)\s*(.*)$/i,
          );
          if (highlightLead) {
            return (
              <p
                key={idx}
                className="rounded-lg bg-[#eef4ec]/85 px-2.5 py-1.5 text-xs leading-relaxed text-[#1d3e2b]"
              >
                <span className="font-extrabold text-[#1f4931]">
                  {highlightLead[1]}{' '}
                </span>
                <span>{renderAnnotatedJapanese(highlightLead[2])}</span>
              </p>
            );
          }
          return <p key={idx}>{renderAnnotatedJapanese(line)}</p>;
        })}
      </div>
    </div>
  );
}

function renderFormationLines(lines: string[], title: string): React.ReactNode {
  return (
    <div className="space-y-2 border-l-[3px] border-[#b58939] pl-3.5">
      <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-[#7e541c] uppercase">
        <Layers className="h-3.5 w-3.5" />
        {title}
      </div>
      <div className="space-y-2">
        {lines.map((line, idx) => {
          const stepMatch = line.match(
            /^Bước\s+(\d+)(?:\s*\(([^)]+)\))?\s*:\s*(.*)$/i,
          );
          if (stepMatch) {
            return (
              <div
                key={idx}
                className="flex items-start gap-2.5 text-[13px] leading-[1.58] text-[#2b1d14]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#c7a563] bg-[#f4e4bd] text-[10px] font-extrabold text-[#6d4914]">
                  {stepMatch[1]}
                </span>
                <div className="min-w-0">
                  {stepMatch[2] ? (
                    <span className="mr-1.5 font-bold text-[#7e541c]">
                      ({stepMatch[2]})
                    </span>
                  ) : null}
                  <span>{renderAnnotatedJapanese(stepMatch[3])}</span>
                </div>
              </div>
            );
          }
          return (
            <p
              key={idx}
              className="text-[13px] leading-relaxed text-[#4b3828]"
            >
              {renderAnnotatedJapanese(line)}
            </p>
          );
        })}
      </div>
    </div>
  );
}

function renderAnalysisLines(lines: string[], title: string): React.ReactNode {
  const { groups, loose } = groupAnalysisLines(lines);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-[#5e4124] uppercase">
        <BookOpenCheck className="h-3.5 w-3.5 text-[#8c6534]" />
        {title}
      </div>

      {groups.length > 0 && (
        <div className="divide-y divide-[#e4d5b3] rounded-xl border border-[#dfd0ae] bg-[#faf4e4]/75">
          {groups.map((grp, idx) => {
            const titleSplit = grp.header.match(/^(Ví dụ\s+\d+)\s*:\s*(.*)$/i);
            return (
              <div key={idx} className="space-y-1.5 px-3 py-2.5">
                <div className="flex flex-wrap items-baseline gap-2">
                  {titleSplit ? (
                    <>
                      <span className="shrink-0 rounded bg-[#eadbb8] px-1.5 py-0.5 text-[10px] font-extrabold text-[#6d4914] uppercase">
                        {titleSplit[1]}
                      </span>
                      <span className="font-jp text-sm font-bold text-[#1a0f08]">
                        {titleSplit[2].replace(/^[「]|[」]$/g, '')}
                      </span>
                    </>
                  ) : (
                    <span className="font-jp text-sm font-bold text-[#1a0f08]">
                      {renderAnnotatedJapanese(grp.header)}
                    </span>
                  )}
                </div>

                {grp.details.length > 0 && (
                  <div className="space-y-1 border-l-2 border-[#d4ba81] pl-2.5 text-xs leading-relaxed text-[#5a422e]">
                    {grp.details.map((d, dIdx) => (
                      <div key={dIdx}>
                        {d.label ? (
                          <span className="font-semibold text-[#3b2516]">
                            {d.label}:{' '}
                          </span>
                        ) : null}
                        <span>{renderAnnotatedJapanese(d.value)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {loose.length > 0 && (
        <div className="space-y-1 text-xs leading-relaxed text-[#5a422e]">
          {loose.map((l, idx) => (
            <p key={idx}>{renderAnnotatedJapanese(l)}</p>
          ))}
        </div>
      )}
    </div>
  );
}

function renderPitfallLines(lines: string[], title: string): React.ReactNode {
  const wrongLines: string[] = [];
  const rightLines: string[] = [];
  const tipLines: string[] = [];
  const otherLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith('❌')) {
      wrongLines.push(line.replace(/^❌\s*(Sai:)?\s*/i, '').trim());
    } else if (line.startsWith('✅')) {
      rightLines.push(line.replace(/^✅\s*(Đúng:)?\s*/i, '').trim());
    } else if (line.startsWith('💡')) {
      tipLines.push(line.replace(/^💡\s*/i, '').trim());
    } else {
      otherLines.push(line);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-[#9b281c] uppercase">
        <AlertTriangle className="h-3.5 w-3.5" />
        {title}
      </div>

      {(wrongLines.length > 0 || rightLines.length > 0) && (
        <div
          className={cn(
            'grid gap-2',
            wrongLines.length > 0 && rightLines.length > 0
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1',
          )}
        >
          {wrongLines.length > 0 && (
            <div className="space-y-1 rounded-r-xl border-l-[3px] border-[#b33022] bg-[#fdf2ef] px-3 py-2 text-xs leading-relaxed text-[#7c1d13]">
              <div className="text-[10px] font-extrabold tracking-wide text-[#b33022] uppercase">
                ✕ Tránh nhầm
              </div>
              {wrongLines.map((txt, i) => (
                <p key={i}>{renderAnnotatedJapanese(txt)}</p>
              ))}
            </div>
          )}
          {rightLines.length > 0 && (
            <div className="space-y-1 rounded-r-xl border-l-[3px] border-[#2a543d] bg-[#eef5ed] px-3 py-2 text-xs leading-relaxed text-[#1a3a28]">
              <div className="text-[10px] font-extrabold tracking-wide text-[#2a543d] uppercase">
                ✓ Cách viết đúng
              </div>
              {rightLines.map((txt, i) => (
                <p key={i}>{renderAnnotatedJapanese(txt)}</p>
              ))}
            </div>
          )}
        </div>
      )}

      {tipLines.map((tip, i) => (
        <div
          key={i}
          className="rounded-r-xl border-l-[3px] border-[#c49234] bg-[#faf2dc]/80 px-3 py-2 text-xs leading-relaxed text-[#593c14]"
        >
          <span className="font-bold text-[#7e541c]">💡 Lưu ý: </span>
          {renderAnnotatedJapanese(tip)}
        </div>
      ))}

      {otherLines.map((txt, i) => (
        <p key={i} className="text-xs leading-relaxed text-[#4b3828]">
          {renderAnnotatedJapanese(txt)}
        </p>
      ))}
    </div>
  );
}

export function GrammarSectionRenderer({ section }: { section: GrammarSection }) {
  switch (section.kind) {
    case 'essence':
      return renderEssenceLines(section.lines);
    case 'formation':
      return renderFormationLines(section.lines, section.title);
    case 'analysis':
      return renderAnalysisLines(section.lines, section.title);
    case 'pitfall':
      return renderPitfallLines(section.lines, section.title);
    default:
      return (
        <div className="space-y-1.5 border-l-[3px] border-[#cbb78c] pl-3.5">
          <div className="text-[11px] font-extrabold tracking-wider text-[#6b4f39] uppercase">
            {section.title}
          </div>
          {section.lines.map((l, idx) => (
            <p key={idx} className="text-[13px] leading-relaxed text-[#4b3828]">
              {renderAnnotatedJapanese(l)}
            </p>
          ))}
        </div>
      );
  }
}

interface GrammarDeepBreakdownProps {
  explanation: string;
  layout?: 'stacked' | 'split';
}

export function GrammarDeepBreakdown({
  explanation,
  layout = 'stacked',
}: GrammarDeepBreakdownProps) {
  const { theory, practice, plainFallback } =
    splitGrammarTheoryAndPractice(explanation);

  if (plainFallback !== null) {
    return (
      <div className="border-l-[3px] border-[#c7a563] pl-3.5 text-sm leading-relaxed text-[#4b3828]">
        <div className="mb-1 text-[11px] font-extrabold tracking-wider text-[#7e541c] uppercase">
          Giải thích chi tiết &amp; Lưu ý
        </div>
        <p>{renderAnnotatedJapanese(plainFallback)}</p>
      </div>
    );
  }

  if (layout === 'split' && theory.length > 0 && practice.length > 0) {
    return (
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
        <div className="space-y-4">
          {theory.map((section) => (
            <GrammarSectionRenderer key={section.title} section={section} />
          ))}
        </div>
        <div className="space-y-4">
          {practice.map((section) => (
            <GrammarSectionRenderer key={section.title} section={section} />
          ))}
        </div>
      </div>
    );
  }

  const allSections = [...theory, ...practice];

  return (
    <div className="space-y-4">
      {allSections.map((section) => (
        <GrammarSectionRenderer key={section.title} section={section} />
      ))}
    </div>
  );
}
