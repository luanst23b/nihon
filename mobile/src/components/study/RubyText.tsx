import React from 'react';
import { View } from 'react-native';
import { Text } from '@/src/components/ui';
import { parseRubyString, stripRubyMarkup } from '@/src/lib/ruby';
import { useHaruTheme } from '@/src/theme/tokens';
import type { FuriganaSegment } from '@/src/types';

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
  const parsed = segments ?? (ruby ? parseRubyString(ruby) : []);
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

  return (
    <View className={`flex-row flex-wrap items-end ${className ?? ''}`}>
      {parsed.map((tok, idx) => (
        <View key={`${idx}-${tok.text}`} className="items-center">
          {tok.reading ? (
            <Text
              className="font-jp text-[10px] leading-3"
              style={{ color: tokens.textSecondary }}
            >
              {tok.reading}
            </Text>
          ) : (
            <Text className="text-[10px] leading-3 opacity-0"> </Text>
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
