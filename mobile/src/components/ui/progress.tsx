import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { cn } from '@/src/lib/utils';
import { useHaruTheme } from '@/src/theme/tokens';

export interface ProgressProps extends ViewProps {
  value?: number;
  indicatorClassName?: string;
  indicatorColor?: string;
}

export function Progress({
  value = 0,
  className,
  indicatorClassName,
  indicatorColor,
  style,
  ...props
}: ProgressProps) {
  const { tokens } = useHaruTheme();
  const clamped = Math.max(0, Math.min(100, value));
  const progress = useSharedValue(clamped);

  React.useEffect(() => {
    progress.value = withTiming(clamped, { duration: 280 });
  }, [clamped, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped) }}
      className={cn('h-2.5 w-full overflow-hidden rounded-full', className)}
      style={[{ backgroundColor: tokens.warmSand }, style]}
      {...props}
    >
      <Animated.View
        style={[
          { backgroundColor: indicatorColor ?? tokens.primary },
          animatedStyle,
        ]}
        className={cn('h-full rounded-full', indicatorClassName)}
      />
    </View>
  );
}
