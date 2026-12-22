import { Crown } from 'lucide-react-native';
import React from 'react';
import { Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useHaruTheme } from '@/src/theme/tokens';

/**
 * Authentic vermilion Japanese Hanko stamp (`春`) matching Washi stationery branding.
 */
export function HankoSeal({
  size = 42,
  variant = 'square',
  withCrown = false,
  style,
}: {
  size?: number;
  variant?: 'square' | 'circle';
  withCrown?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { tokens } = useHaruTheme();
  const radius = variant === 'circle' ? size / 2 : Math.round(size * 0.24);
  const innerRadius =
    variant === 'circle' ? (size - 6) / 2 : Math.max(4, radius - 3);
  const fontSize = Math.round(size * 0.56);

  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: radius,
          backgroundColor: tokens.accent,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: tokens.accent,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.16,
          shadowRadius: 6,
          elevation: 2,
        },
        style,
      ]}
    >
      <View
        style={{
          width: size - 6,
          height: size - 6,
          borderRadius: innerRadius,
          borderWidth: 1.25,
          borderColor: 'rgba(255,255,255,0.45)',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          className="font-jp-bold text-white"
          style={{
            fontSize,
            lineHeight: Math.round(fontSize * 1.15),
            includeFontPadding: false,
          }}
        >
          春
        </Text>
      </View>

      {withCrown && (
        <View
          style={{
            position: 'absolute',
            top: -5,
            right: -5,
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: '#E5A93B',
            borderWidth: 2,
            borderColor: tokens.background,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Crown size={11} color="#FFFFFF" strokeWidth={2.5} />
        </View>
      )}
    </View>
  );
}

