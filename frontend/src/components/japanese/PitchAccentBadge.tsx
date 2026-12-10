"use client";

import { cn } from "@/lib/utils";

/**
 * Splits a hiragana/katakana reading into Japanese morae, treating small ゃゅょぁぃぅぇぉ as digraphs.
 */
export function splitJapaneseMorae(reading: string): string[] {
  const smallCombos = new Set(["ゃ", "ゅ", "ょ", "ぁ", "ぃ", "ぅ", "ぇ", "ぉ", "ャ", "ュ", "ョ", "ァ", "ィ", "ゥ", "ェ", "ォ"]);
  const cleaned = reading.replace(/[^ぁ-んァ-ヶー]/g, "");
  const morae: string[] = [];
  for (const ch of cleaned) {
    if (smallCombos.has(ch) && morae.length > 0) {
      morae[morae.length - 1] += ch;
    } else {
      morae.push(ch);
    }
  }
  return morae;
}

export function getPitchPatternLabel(pattern: string): {
  code: number;
  nameVi: string;
  toneClass: string;
} {
  const num = Number.parseInt(pattern, 10);
  if (Number.isNaN(num) || num === 0) {
    return {
      code: 0,
      nameVi: "Heiban [0] · Bằng",
      toneClass: "border-[#a8c0a8] bg-[#e6efe5] text-[#234832]",
    };
  }
  if (num === 1) {
    return {
      code: 1,
      nameVi: "Atamadaka [1] · Đầu cao",
      toneClass: "border-[#e2b3aa] bg-[#fae8e3] text-[#a62d20]",
    };
  }
  return {
    code: num,
    nameVi: `Cao đến phách ${num} [${num}]`,
    toneClass: "border-[#d2bd92] bg-[#f3ead1] text-[#6b4212]",
  };
}

export function PitchAccentBadge({
  reading,
  pitchPattern,
  compact = false,
  className,
}: {
  reading: string;
  pitchPattern?: string | null;
  compact?: boolean;
  className?: string;
}) {
  if (!pitchPattern) return null;
  const { code, nameVi, toneClass } = getPitchPatternLabel(pitchPattern);
  const morae = splitJapaneseMorae(reading);
  if (morae.length === 0) return null;

  // Standard Tokyo pitch height per mora: true = High, false = Low
  const heights = morae.map((_, idx) => {
    const pos = idx + 1; // 1-indexed
    if (code === 0) return pos >= 2;
    if (code === 1) return pos === 1;
    return pos >= 2 && pos <= code;
  });

  if (compact) {
    return (
      <span
        title={`Cao độ chuẩn Tokyo: ${nameVi}`}
        className={cn(
          "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-bold",
          toneClass,
          className,
        )}
      >
        <span>[{code}]</span>
        <span className="inline-flex items-end gap-[1.5px]">
          {heights.slice(0, 6).map((high, i) => (
            <span
              key={i}
              className={cn(
                "w-1 rounded-full bg-current transition-all",
                high ? "h-2.5 opacity-95" : "h-1 opacity-55",
              )}
            />
          ))}
        </span>
      </span>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs",
        toneClass,
        className,
      )}
    >
      <span className="font-bold">{nameVi}</span>
      <div className="inline-flex items-center gap-0.5 font-mono text-[11px]">
        {morae.slice(0, 8).map((m, idx) => {
          const isHigh = heights[idx];
          const isDrop = code > 0 && idx + 1 === code;
          return (
            <span
              key={`${m}-${idx}`}
              className={cn(
                "inline-flex flex-col items-center rounded px-1 py-0.5 leading-none",
                isHigh
                  ? "border-t-2 border-current font-bold"
                  : "border-b border-current/45 opacity-80",
                isDrop && "border-r-2 border-r-[#b33022] pr-1",
              )}
            >
              {m}
            </span>
          );
        })}
      </div>
    </div>
  );
}

