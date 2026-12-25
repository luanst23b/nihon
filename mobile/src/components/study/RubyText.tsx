import React from 'react';
import { View } from 'react-native';
import { Text } from '@/src/components/ui';
import { parseRubyString, stripRubyMarkup } from '@/src/lib/ruby';
import { useHaruTheme } from '@/src/theme/tokens';
import type { FuriganaSegment } from '@/src/types';

function expandInlineTokens(segments: FuriganaSegment[]): FuriganaSegment[] {
  const out: FuriganaSegment[] = [];
  for (const seg of segments) {
    if (seg.reading) {
      out.push(seg);
      continue;
    }
    const clean = seg.text.replace(/\n+/g, ' ');
    const parts = clean.match(/[A-Za-z0-9.,'-]+|\s+|[^\s][。、！？）」]*/g);
    if (!parts) continue;
    for (const part of parts) {
      if (/^\s+$/.test(part)) {
        out.push({ text: ' ' });
      } else {
        out.push({ text: part });
      }
    }
  }
  return out;
}

export function RubyText({
  ruby,
  segments,
  showFurigana = true,
  fontSize = 'md',
  className,
}: {
  ruby?: string;
  segments?: FuriganaSegment[];
  showFurigana?: boolean;
  fontSize?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const { tokens } = useHaruTheme();
  const baseParsed = segments ?? (ruby ? parseRubyString(ruby) : []);
  if (!showFurigana) {
    const plain = segments
      ? segments.map((s) => s.text).join('')
      : stripRubyMarkup(ruby ?? '');
    return (
      <Text
        className={`font-jp ${
          fontSize === 'lg'
            ? 'text-xl leading-8'
            : fontSize === 'sm'
              ? 'text-sm leading-6'
              : 'text-base leading-7'
        } ${className ?? ''}`}
        style={{ color: tokens.textPrimary }}
      >
        {plain}
      </Text>
    );
  }

  const parsed = expandInlineTokens(baseParsed);

  return (
    <View className={`flex-row flex-wrap items-end ${className ?? ''}`}>
      {parsed.map((tok, idx) => (
        <View
          key={`${idx}-${tok.text}`}
          className="items-center"
          style={tok.reading ? { marginHorizontal: 1 } : undefined}
        >
          {tok.reading ? (
            <Text
              className="font-jp text-[10px] leading-3"
              style={{ color: tokens.textSecondary }}
            >
              {tok.reading}
            </Text>
          ) : (
            <View style={{ height: 12 }} />
          )}
          <Text
            className={`font-jp ${
              fontSize === 'lg'
                ? 'text-xl'
                : fontSize === 'sm'
                  ? 'text-sm'
                  : 'text-base'
            }`}
            style={{ color: tokens.textPrimary }}
          >
            {tok.text}
          </Text>
        </View>
      ))}
    </View>
  );
}
