import { Volume2 } from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable } from 'react-native';
import { Text } from '@/src/components/ui';
import { speakJapaneseText, type SpeakOptions } from '@/src/lib/audio';
import { hapticLight } from '@/src/lib/haptics';
import { useHaruTheme } from '@/src/theme/tokens';

export function SpeakButton({
  text,
  audioUrl,
  label,
  options,
  compact = false,
  size = 'md',
}: {
  text: string;
  audioUrl?: string | null;
  label?: string;
  options?: SpeakOptions;
  compact?: boolean;
  size?: 'sm' | 'md';
}) {
  const { tokens } = useHaruTheme();
  const [speaking, setSpeaking] = useState(false);

  const handlePress = async () => {
    if (!text.trim() || speaking) return;
    hapticLight();
    setSpeaking(true);
    try {
      await speakJapaneseText(
        text,
        audioUrl ? { ...options, audioUrl } : options,
      );
    } finally {
      setSpeaking(false);
    }
  };

  const iconSize = size === 'sm' ? 17 : 20;
  const circleDim = size === 'sm' ? 36 : 40;

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={`Nghe phát âm ${text}`}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          borderRadius: 9999,
          backgroundColor: speaking ? tokens.primary : tokens.primaryTint,
        },
        compact
          ? { width: circleDim, height: circleDim }
          : { minHeight: 36, paddingHorizontal: 14, paddingVertical: 7 },
      ]}
    >
      <Volume2
        size={iconSize}
        color={speaking ? '#FFFFFF' : tokens.primary}
        strokeWidth={2.2}
      />
      {!compact && label && (
        <Text
          className="font-sans-semibold text-xs"
          style={{ color: speaking ? '#FFFFFF' : tokens.primary }}
        >
          {speaking ? 'Đang đọc...' : label}
        </Text>
      )}
    </Pressable>
  );
}
