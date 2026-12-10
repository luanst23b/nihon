'use client';

import React from 'react';
import { AlertTriangle, BookOpenCheck, Layers, Lightbulb } from 'lucide-react';

interface ParsedSection {
  title: string;
  lines: string[];
}

interface GrammarDeepBreakdownProps {
  explanation: string;
}

const SECTION_STYLE_MAP: Record<
  string,
  {
    bg: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  'Bản chất & Khi nào dùng': {
    bg: 'bg-[#edf4ec]',
    border: 'border-[#b7cbb2]',
    badgeBg: 'bg-[#dcead9]',
    badgeText: 'text-[#234832]',
    Icon: Lightbulb,
  },
  'Cách ghép & Quy tắc chia': {
    bg: 'bg-[#faf3df]',
    border: 'border-[#decb9e]',
    badgeBg: 'bg-[#efe0b8]',
    badgeText: 'text-[#6d4914]',
    Icon: Layers,
  },
  'Phân tích ví dụ từng phần': {
    bg: 'bg-[#f6eee0]',
    border: 'border-[#d3bf99]',
    badgeBg: 'bg-[#e9dac0]',
    badgeText: 'text-[#3b2516]',
    Icon: BookOpenCheck,
  },
  'Bẫy thường gặp & Phân biệt': {
    bg: 'bg-[#fbf0ee]',
    border: 'border-[#e2b8b0]',
    badgeBg: 'bg-[#f5dcd6]',
    badgeText: 'text-[#9b281c]',
    Icon: AlertTriangle,
  },
};

function parseSections(raw: string): ParsedSection[] {
  const regex = /【([^】]+)】([\s\S]*?)(?=【[^】]+】|$)/g;
  const sections: ParsedSection[] = [];
  let match: RegExpExecArray | null;

  while ((match = regex.exec(raw)) !== null) {
    const title = match[1].trim();
    const lines = match[2]
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (title && lines.length > 0) {
      sections.push({ title, lines });
    }
  }
  return sections;
}

/** Highlight inline particle tags like 【は】 or [なので] cleanly for Japanese readability */
function renderAnnotatedJapanese(text: string): React.ReactNode {
  const parts = text.split(/(【[^】]+】|\[[^\]]+\])/g);
  return parts.map((part, idx) => {
    if (part.startsWith('【') && part.endsWith('】')) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline-block rounded-md border border-[#a8c0a8] bg-[#e2efe3] px-1.5 py-0.5 text-xs font-bold text-[#1f4931]"
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline-block rounded-md border border-[#d2b886] bg-[#efe1be] px-1.5 py-0.5 text-xs font-semibold text-[#6a4212]"
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderSectionLine(line: string, idx: number): React.ReactNode {
  // ❌ Sai line
  if (line.startsWith('❌')) {
    return (
      <div
        key={idx}
        className="rounded-xl border border-[#e2b8b0] bg-[#fae8e4]/90 px-3 py-2 text-xs leading-relaxed text-[#7c1d13]"
      >
        <span className="font-bold text-[#b33022]">❌ Sai: </span>
        <span>{line.replace(/^❌\s*(Sai:)?\s*/i, '')}</span>
      </div>
    );
  }

  // ✅ Đúng line
  if (line.startsWith('✅')) {
    return (
      <div
        key={idx}
        className="rounded-xl border border-[#a8c0a8] bg-[#e6efe5]/90 px-3 py-2 text-xs leading-relaxed text-[#1a3a28]"
      >
        <span className="font-bold text-[#234832]">✅ Đúng: </span>
        <span>{line.replace(/^✅\s*(Đúng:)?\s*/i, '')}</span>
      </div>
    );
  }

  // 💡 Tip / Contrast line
  if (line.startsWith('💡')) {
    return (
      <div
        key={idx}
        className="rounded-xl border border-[#decb9e] bg-[#f7ecd0]/85 px-3 py-2 text-xs leading-relaxed text-[#5c3e12]"
      >
        {line}
      </div>
    );
  }

  // Step line: "Bước 1 (...): ..."
  const stepMatch = line.match(/^(Bước\s+\d+(?:\s*\([^)]+\))?)\s*:\s*(.*)$/i);
  if (stepMatch) {
    return (
      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#2b1d14]">
        <span className="mt-0.5 shrink-0 rounded-lg border border-[#d1b479] bg-[#fdf9ee] px-2 py-0.5 text-[11px] font-bold text-[#7e541c] shadow-2xs">
          {stepMatch[1]}
        </span>
        <span>{stepMatch[2]}</span>
      </div>
    );
  }

  // Dissection sub-line: "↳ Tách cụm từ..."
  if (line.startsWith('↳')) {
    const body = line.slice(1).trim();
    const colonIdx = body.indexOf(':');
    const label = colonIdx > 0 ? body.slice(0, colonIdx) : '';
    const value = colonIdx > 0 ? body.slice(colonIdx + 1).trim() : body;
    return (
      <div key={idx} className="pl-3 text-xs leading-relaxed text-[#5a422e]">
        {label ? <span className="font-semibold text-[#2b1d14]">{label}: </span> : null}
        <span className="font-jp">{renderAnnotatedJapanese(value)}</span>
      </div>
    );
  }

  // Bullet line
  if (line.startsWith('•')) {
    return (
      <div key={idx} className="pt-1 text-xs sm:text-sm font-semibold text-[#1a0f08]">
        {line}
      </div>
    );
  }

  return (
    <p key={idx} className="text-xs sm:text-sm leading-relaxed text-[#4b3828]">
      {line}
    </p>
  );
}

export function GrammarDeepBreakdown({ explanation }: GrammarDeepBreakdownProps) {
  const sections = parseSections(explanation);

  if (sections.length === 0) {
    return (
      <div className="rounded-xl border border-[#dfd0ae] bg-[#faf3e0] p-4 text-sm leading-relaxed text-[#4b3828]">
        <div className="mb-1 text-xs font-bold tracking-wide text-[#1a0f08] uppercase">
          Giải thích chi tiết & Lưu ý
        </div>
        {explanation}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sections.map((section) => {
        const theme = SECTION_STYLE_MAP[section.title] ?? {
          bg: 'bg-[#faf3e0]',
          border: 'border-[#d6c297]',
          badgeBg: 'bg-[#efe1be]',
          badgeText: 'text-[#3b2516]',
          Icon: Lightbulb,
        };
        const Icon = theme.Icon;

        return (
          <div
            key={section.title}
            className={`rounded-2xl border ${theme.border} ${theme.bg} p-3.5 sm:p-4`}
          >
            <div className="mb-2.5 flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase ${theme.badgeBg} ${theme.badgeText}`}
              >
                <Icon className="h-3.5 w-3.5" />
                {section.title}
              </span>
            </div>

            <div className="space-y-1.5">
              {section.lines.map((line, idx) => renderSectionLine(line, idx))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

