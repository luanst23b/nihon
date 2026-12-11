"use client";

import React, { useMemo } from "react";
import { cn } from "@/lib/utils";

interface RubyTextProps {
  content: string;
  showFurigana?: boolean;
  highlightQuote?: string | null;
  className?: string;
  rtClassName?: string;
}

interface ParsedRubySegment {
  kind: "ruby" | "text";
  base: string;
  rt: string | null;
  startPlain: number;
  endPlain: number;
}

const RUBY_TOKEN_RE =
  /([\u4E00-\u9FAF\u3400-\u4DBF々〆ヶヵ0-9０-９]+)\[([^\]\n]+)\]/g;

export function stripRubyTags(content: string): string {
  return content.replace(RUBY_TOKEN_RE, "$1");
}

function parseRubySegments(content: string): {
  segments: ParsedRubySegment[];
  plainText: string;
} {
  const segments: ParsedRubySegment[] = [];
  let plainOffset = 0;
  let lastIndex = 0;

  RUBY_TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = RUBY_TOKEN_RE.exec(content)) !== null) {
    if (match.index > lastIndex) {
      const textChunk = content.slice(lastIndex, match.index);
      segments.push({
        kind: "text",
        base: textChunk,
        rt: null,
        startPlain: plainOffset,
        endPlain: plainOffset + textChunk.length,
      });
      plainOffset += textChunk.length;
    }

    const base = match[1];
    const rt = match[2];
    segments.push({
      kind: "ruby",
      base,
      rt,
      startPlain: plainOffset,
      endPlain: plainOffset + base.length,
    });
    plainOffset += base.length;
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    const tail = content.slice(lastIndex);
    segments.push({
      kind: "text",
      base: tail,
      rt: null,
      startPlain: plainOffset,
      endPlain: plainOffset + tail.length,
    });
  }

  return {
    segments,
    plainText: segments.map((s) => s.base).join(""),
  };
}

export function RubyText({
  content,
  showFurigana = true,
  highlightQuote,
  className,
  rtClassName,
}: RubyTextProps) {
  const { segments, plainText } = useMemo(
    () => parseRubySegments(content),
    [content],
  );

  const highlightRange = useMemo(() => {
    const quote = highlightQuote?.trim();
    if (!quote) return null;
    const idx = plainText.indexOf(quote);
    if (idx < 0) return null;
    return { start: idx, end: idx + quote.length };
  }, [plainText, highlightQuote]);

  const markClass =
    "rounded bg-[#fde68a]/90 px-0.5 text-[#1a0f08] ring-1 ring-[#d97706]/45";

  return (
    <span className={cn("leading-relaxed", className)}>
      {segments.map((seg, idx) => {
        const hasRange =
          highlightRange &&
          seg.endPlain > highlightRange.start &&
          seg.startPlain < highlightRange.end;

        if (seg.kind === "ruby") {
          const inner = showFurigana ? (
            <ruby className="mx-[0.5px]">
              {seg.base}
              <rt
                className={cn(
                  "text-[0.58em] font-semibold tracking-normal text-[#6b4f39] select-none",
                  rtClassName,
                )}
              >
                {seg.rt}
              </rt>
            </ruby>
          ) : (
            <span>{seg.base}</span>
          );

          if (hasRange) {
            return (
              <mark key={idx} className={markClass}>
                {inner}
              </mark>
            );
          }
          return <React.Fragment key={idx}>{inner}</React.Fragment>;
        }

        if (!hasRange || !highlightRange) {
          return <React.Fragment key={idx}>{seg.base}</React.Fragment>;
        }

        const localStart = Math.max(0, highlightRange.start - seg.startPlain);
        const localEnd = Math.min(
          seg.base.length,
          highlightRange.end - seg.startPlain,
        );
        const before = seg.base.slice(0, localStart);
        const middle = seg.base.slice(localStart, localEnd);
        const after = seg.base.slice(localEnd);

        return (
          <React.Fragment key={idx}>
            {before}
            {middle ? <mark className={markClass}>{middle}</mark> : null}
            {after}
          </React.Fragment>
        );
      })}
    </span>
  );
}

