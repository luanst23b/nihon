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
    bg: 'bg-[#f4f8f5]',
    border: 'border-[#d6e2d3]',
    badgeBg: 'bg-[#e3efe6]',
    badgeText: 'text-[#21543b]',
    Icon: Lightbulb,
  },
  'Cách ghép & Quy tắc chia': {
    bg: 'bg-[#fcf8ee]',
    border: 'border-[#eadcb9]',
    badgeBg: 'bg-[#f6ebd0]',
    badgeText: 'text-[#7c5312]',
    Icon: Layers,
  },
  'Phân tích ví dụ từng phần': {
    bg: 'bg-[#f7f7fb]',
    border: 'border-[#dcd9ec]',
    badgeBg: 'bg-[#ebe8f7]',
    badgeText: 'text-[#433675]',
    Icon: BookOpenCheck,
  },
  'Bẫy thường gặp & Phân biệt': {
    bg: 'bg-[#fdf6f5]',
    border: 'border-[#efd6d2]',
    badgeBg: 'bg-[#fae5e2]',
    badgeText: 'text-[#8e2d24]',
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
          className="mx-0.5 inline-block rounded-md border border-[#b9d4c2] bg-[#e6f3ea] px-1.5 py-0.5 text-xs font-bold text-[#1f573a]"
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline-block rounded-md border border-[#d6cff0] bg-[#efecfa] px-1.5 py-0.5 text-xs font-semibold text-[#453482]"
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
        className="rounded-xl border border-rose-200 bg-rose-50/90 px-3 py-2 text-xs leading-relaxed text-rose-900"
      >
        <span className="font-bold text-rose-700">❌ Sai: </span>
        <span>{line.replace(/^❌\s*(Sai:)?\s*/i, '')}</span>
      </div>
    );
  }

  // ✅ Đúng line
  if (line.startsWith('✅')) {
    return (
      <div
        key={idx}
        className="rounded-xl border border-emerald-200 bg-emerald-50/90 px-3 py-2 text-xs leading-relaxed text-emerald-950"
      >
        <span className="font-bold text-emerald-700">✅ Đúng: </span>
        <span>{line.replace(/^✅\s*(Đúng:)?\s*/i, '')}</span>
      </div>
    );
  }

  // 💡 Tip / Contrast line
  if (line.startsWith('💡')) {
    return (
      <div
        key={idx}
        className="rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs leading-relaxed text-amber-950"
      >
        {line}
      </div>
    );
  }

  // Step line: "Bước 1 (...): ..."
  const stepMatch = line.match(/^(Bước\s+\d+(?:\s*\([^)]+\))?)\s*:\s*(.*)$/i);
  if (stepMatch) {
    return (
      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#39413a]">
        <span className="mt-0.5 shrink-0 rounded-lg border border-[#e3cf9d] bg-white px-2 py-0.5 text-[11px] font-bold text-[#7c5312] shadow-2xs">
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
      <div key={idx} className="pl-3 text-xs leading-relaxed text-[#46495a]">
        {label ? <span className="font-semibold text-[#312d4b]">{label}: </span> : null}
        <span className="font-jp">{renderAnnotatedJapanese(value)}</span>
      </div>
    );
  }

  // Bullet line
  if (line.startsWith('•')) {
    return (
      <div key={idx} className="pt-1 text-xs sm:text-sm font-semibold text-[#1f2430]">
        {line}
      </div>
    );
  }

  return (
    <p key={idx} className="text-xs sm:text-sm leading-relaxed text-[#3f4740]">
      {line}
    </p>
  );
}

export function GrammarDeepBreakdown({ explanation }: GrammarDeepBreakdownProps) {
  const sections = parseSections(explanation);

  if (sections.length === 0) {
    return (
      <div className="rounded-xl bg-[#fbfaf7] p-4 text-sm leading-relaxed text-[#454d46]">
        <div className="mb-1 text-xs font-bold tracking-wide text-[#1c241e] uppercase">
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
          bg: 'bg-[#fbfaf7]',
          border: 'border-[#e7decb]',
          badgeBg: 'bg-[#efe8d8]',
          badgeText: 'text-[#39413a]',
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

