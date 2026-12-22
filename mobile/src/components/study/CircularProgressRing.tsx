import React from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Text } from '@/src/components/ui';
import { useHaruTheme } from '@/src/theme/tokens';

/**
 * Circular SVG progress indicator displaying `completed/total` cleanly in Lessons header.
 */
export function CircularProgressRing({
  completed,
  total,
  size = 56,
  strokeWidth = 4.5,
}: {
  completed: number;
  total: number;
  size?: number;
  strokeWidth?: number;
}) {
  const { tokens } = useHaruTheme();
  const safeTotal = Math.max(1, total);
  const ratio = Math.max(0, Math.min(1, completed / safeTotal));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Svg
        width={size}
        height={size}
        style={{ transform: [{ rotate: '-90deg' }] }}
      >
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={tokens.primaryTint}
          strokeWidth={strokeWidth}
          fill={tokens.card}
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={tokens.primary}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </Svg>
      <View style={{ position: 'absolute', alignItems: 'center' }}>
        <Text
          className="font-sans-bold text-[11px]"
          style={{ color: tokens.textPrimary }}
        >
          {completed}/{total}
        </Text>
      </View>
    </View>
  );
}

