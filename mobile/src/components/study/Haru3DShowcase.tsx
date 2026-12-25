import React, { useEffect } from 'react';
import {
  Image,
  type ImageSourcePropType,
  Pressable,
  View,
} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Text } from '@/src/components/ui';
import { hapticLight } from '@/src/lib/haptics';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

/**
 * Animated 3D depth card for character & diorama illustrations.
 * Applies genuine CSS/RN 3D perspective tilt, subtle floating motion, and press spring feedback.
 */
export function Haru3DShowcase({
  source,
  children,
  height = 148,
  badge,
  title,
  subtitle,
  compact = false,
  onPress,
}: {
  source?: ImageSourcePropType;
  children?: React.ReactNode;
  height?: number;
  badge?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  onPress?: () => void;
}) {
  const { tokens, isDark } = useHaruTheme();
  const hoverFloat = useSharedValue(0);
  const pressDepth = useSharedValue(0);

  useEffect(() => {
    hoverFloat.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 2400, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
  }, [hoverFloat]);

  const card3DStyle = useAnimatedStyle(() => {
    const floatY = interpolate(hoverFloat.value, [0, 1], [0, -3.5]);
    const rotY = interpolate(hoverFloat.value, [0, 1], [-2.2, 2.2]);
    const rotX = interpolate(pressDepth.value, [0, 1], [1.2, 5.5]);
    const scale = interpolate(pressDepth.value, [0, 1], [1, 0.975]);
    return {
      transform: [
        { perspective: 950 },
        { translateY: floatY },
        { rotateX: `${rotX}deg` },
        { rotateY: `${rotY}deg` },
        { scale },
      ],
    };
  });

  const content = (
    <Animated.View
      style={[
        {
          height,
          borderRadius: compact ? 16 : 20,
          borderWidth: 1,
          borderColor: isDark ? 'rgba(255,255,255,0.12)' : tokens.border,
          backgroundColor: tokens.card,
          overflow: 'hidden',
          position: 'relative',
        },
        isDark ? {} : HARU_CARD_SHADOW,
        card3DStyle,
      ]}
    >
      {source ? (
        <Image
          source={source}
          resizeMode="cover"
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <View style={{ width: '100%', height: '100%' }}>{children}</View>
      )}
      {(badge || title || subtitle) && (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            paddingHorizontal: compact ? 10 : 14,
            paddingVertical: compact ? 8 : 10,
            backgroundColor: 'rgba(20, 18, 16, 0.56)',
            gap: 2,
          }}
        >
          {badge && (
            <Text
              numberOfLines={1}
              className="font-sans-bold text-[10px] uppercase tracking-wider"
              style={{ color: '#F5D590' }}
            >
              {badge}
            </Text>
          )}
          {title && (
            <Text
              numberOfLines={1}
              className={
                compact
                  ? 'font-sans-bold text-xs text-white'
                  : 'font-sans-bold text-sm text-white'
              }
            >
              {title}
            </Text>
          )}
          {subtitle && (
            <Text
              numberOfLines={1}
              className="text-[11px]"
              style={{ color: 'rgba(255,255,255,0.85)' }}
            >
              {subtitle}
            </Text>
          )}
        </View>
      )}
    </Animated.View>
  );

  if (!onPress) return content;

  return (
    <Pressable
      onPressIn={() => {
        pressDepth.value = withSpring(1, { damping: 14, stiffness: 220 });
      }}
      onPressOut={() => {
        pressDepth.value = withSpring(0, { damping: 14, stiffness: 220 });
      }}
      onPress={() => {
        hapticLight();
        onPress();
      }}
    >
      {content}
    </Pressable>
  );
}
