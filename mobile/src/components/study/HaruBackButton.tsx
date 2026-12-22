import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React from 'react';
import { Pressable, type StyleProp, type ViewStyle } from 'react-native';
import { hapticLight } from '@/src/lib/haptics';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

export function HaruBackButton({
  onPress,
  style,
  accessibilityLabel = 'Quay lại',
}: {
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}) {
  const { tokens, isDark } = useHaruTheme();

  return (
    <Pressable
      onPress={() => {
        hapticLight();
        if (onPress) onPress();
        else router.back();
      }}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={[
        {
          width: 40,
          height: 40,
          borderRadius: 9999,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: tokens.card,
          borderWidth: 1,
          borderColor: tokens.border,
          ...(isDark ? {} : HARU_CARD_SHADOW),
        },
        style,
      ]}
    >
      <ArrowLeft size={20} color={tokens.textPrimary} strokeWidth={2.2} />
    </Pressable>
  );
}

