import { Award, Flame, Sparkles } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Image, Modal, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Polygon,
} from 'react-native-svg';
import { Button, Text } from '@/src/components/ui';
import { playCelebrationFanfare } from '@/src/lib/celebration-sound';
import { hapticSuccess } from '@/src/lib/haptics';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { LessonCelebration } from '@/src/types';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const HARU_CHIBI = require('../../../assets/images/haru-sensei-chibi.jpg') as number;

const CONFETTI_SPECS = [
  { x: 26, color: '#C83E37', delay: 0, dur: 1700, size: 9 },
  { x: 64, color: '#D99B26', delay: 160, dur: 1950, size: 10 },
  { x: 105, color: '#1F5E4B', delay: 80, dur: 1650, size: 8 },
  { x: 152, color: '#E883A2', delay: 250, dur: 2050, size: 11 },
  { x: 198, color: '#3E8E7E', delay: 110, dur: 1850, size: 9 },
  { x: 245, color: '#D99B26', delay: 300, dur: 1750, size: 10 },
  { x: 288, color: '#C83E37', delay: 60, dur: 1900, size: 8 },
  { x: 326, color: '#E883A2', delay: 200, dur: 1700, size: 10 },
];

function ConfettiPiece({
  x,
  color,
  delay,
  dur,
  size,
}: (typeof CONFETTI_SPECS)[number]) {
  const drop = useSharedValue(0);
  useEffect(() => {
    drop.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration: dur, easing: Easing.linear }),
        -1,
        false,
      ),
    );
  }, [delay, drop, dur]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: -20 + drop.value * 440 },
      { translateX: Math.sin(drop.value * Math.PI * 3) * 14 },
      { rotate: `${drop.value * 360}deg` },
    ],
    opacity: drop.value < 0.85 ? 0.95 : (1 - drop.value) * 6,
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: x,
          top: 0,
          width: size,
          height: size * 0.62,
          borderRadius: 3,
          backgroundColor: color,
        },
        style,
      ]}
    />
  );
}

function FireworkBurst({
  left,
  top,
  color,
  delay,
}: {
  left: number;
  top: number;
  color: string;
  delay: number;
}) {
  const burst = useSharedValue(0.2);

  useEffect(() => {
    burst.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1.15, { duration: 680, easing: Easing.out(Easing.cubic) }),
          withTiming(0.2, { duration: 520, easing: Easing.in(Easing.ease) }),
        ),
        -1,
        false,
      ),
    );
  }, [burst, delay]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: burst.value }],
    opacity: 1.25 - burst.value * 0.75,
  }));

  const rays = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: 'absolute', left, top }, animStyle]}
    >
      <Svg width={78} height={78} viewBox="0 0 80 80">
        {rays.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 40 + Math.cos(rad) * 10;
          const y1 = 40 + Math.sin(rad) * 10;
          const x2 = 40 + Math.cos(rad) * 32;
          const y2 = 40 + Math.sin(rad) * 32;
          return (
            <React.Fragment key={deg}>
              <Line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={color}
                strokeWidth={3}
                strokeLinecap="round"
              />
              <Circle cx={x2} cy={y2} r={3} fill={color} />
            </React.Fragment>
          );
        })}
        <Circle cx={40} cy={40} r={4.5} fill="#FFE07D" />
      </Svg>
    </Animated.View>
  );
}

/**
 * Joyfully jumping & laughing Haru-chan mascot illustration with Reanimated bounce.
 */
function JumpingHaruMascot() {
  const jump = useSharedValue(0);
  const tilt = useSharedValue(0);

  useEffect(() => {
    jump.value = withRepeat(
      withSequence(
        withTiming(-16, { duration: 300, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: 320, easing: Easing.bounce }),
        withTiming(-9, { duration: 240, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: 280, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
    tilt.value = withRepeat(
      withSequence(
        withTiming(-4, { duration: 260 }),
        withTiming(4, { duration: 260 }),
      ),
      -1,
      true,
    );
  }, [jump, tilt]);

  const jumpStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: jump.value },
      { rotate: `${tilt.value}deg` },
    ],
  }));

  return (
    <View className="items-center justify-center py-2">
      <Animated.View style={jumpStyle}>
        <Svg width={132} height={132} viewBox="0 0 132 132">
          {/* Celebratory aura */}
          <Circle cx={66} cy={68} r={56} fill="#FDF3DC" />
          <Circle cx={66} cy={68} r={48} fill="#FFE8B8" opacity={0.45} />

          {/* Raised Cheering Paws */}
          <Ellipse cx={26} cy={64} rx={10} ry={16} transform="rotate(-24 26 64)" fill="#E69244" />
          <Circle cx={22} cy={52} r={7} fill="#FFF7EA" />
          <Ellipse cx={106} cy={64} rx={10} ry={16} transform="rotate(24 106 64)" fill="#E69244" />
          <Circle cx={110} cy={52} r={7} fill="#FFF7EA" />

          {/* Cute Body */}
          <Ellipse cx={66} cy={92} rx={27} ry={22} fill="#E69244" />
          <Ellipse cx={66} cy={95} rx={17} ry={15} fill="#FFF7EA" />
          {/* Crimson Scarf */}
          <Path d="M 43 78 Q 66 86 89 78 L 87 86 Q 66 93 45 86 Z" fill="#C83E37" />

          {/* Ears */}
          <Polygon points="35,44 39,17 55,34" fill="#D87D32" />
          <Polygon points="40,40 42,24 51,35" fill="#F6B8B8" />
          <Polygon points="97,44 93,17 77,34" fill="#D87D32" />
          <Polygon points="92,40 90,24 81,35" fill="#F6B8B8" />

          {/* Head */}
          <Circle cx={66} cy={54} r={28} fill="#E69244" />
          <Ellipse cx={66} cy={64} rx={21} ry={16} fill="#FFF7EA" />

          {/* Happy Laughing Eyes ^^ */}
          <Path d="M 48 48 Q 53 41 58 48" stroke="#1C1917" strokeWidth={3.2} fill="none" strokeLinecap="round" />
          <Path d="M 74 48 Q 79 41 84 48" stroke="#1C1917" strokeWidth={3.2} fill="none" strokeLinecap="round" />

          {/* Rosy Cheeks */}
          <Circle cx={45} cy={58} r={4.5} fill="#F29B9B" opacity={0.85} />
          <Circle cx={87} cy={58} r={4.5} fill="#F29B9B" opacity={0.85} />

          {/* Nose & Big Open Laughing Mouth */}
          <Ellipse cx={66} cy={57} rx={3.5} ry={2.5} fill="#1C1917" />
          <Path d="M 56 64 Q 66 78 76 64 Z" fill="#C83E37" stroke="#1C1917" strokeWidth={2} />
          <Path d="M 60 70 Q 66 74 72 70" fill="#F6B8B8" />
        </Svg>
      </Animated.View>

      {/* Small Chibi Haru Sticker on side */}
      <View
        style={{
          position: 'absolute',
          right: 12,
          bottom: 4,
          width: 40,
          height: 40,
          borderRadius: 20,
          overflow: 'hidden',
          borderWidth: 2,
          borderColor: '#FFFFFF',
        }}
      >
        <Image source={HARU_CHIBI} style={{ width: 40, height: 40 }} />
      </View>
    </View>
  );
}

export function HaruCelebrationModal({
  visible,
  celebration,
  onClose,
}: {
  visible: boolean;
  celebration: LessonCelebration | null;
  onClose: () => void;
}) {
  const { tokens, isDark } = useHaruTheme();
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  useEffect(() => {
    if (visible && celebration) {
      hapticSuccess();
      void playCelebrationFanfare(true);
    }
  }, [visible, celebration]);

  if (!celebration) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(20, 18, 16, 0.68)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
        }}
      >
        {/* Multi-Color Fireworks + Confetti Overlay */}
        <View
          pointerEvents="none"
          style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}
        >
          <FireworkBurst left={24} top={76} color="#D99B26" delay={0} />
          <FireworkBurst left={260} top={64} color="#C83E37" delay={260} />
          <FireworkBurst left={48} top={560} color="#3E8E7E" delay={420} />
          <FireworkBurst left={270} top={540} color="#E883A2" delay={180} />
          {CONFETTI_SPECS.map((c, idx) => (
            <ConfettiPiece key={idx} {...c} />
          ))}
        </View>

        <View
          style={[
            {
              width: '100%',
              maxWidth: 380,
              borderRadius: 26,
              borderWidth: 1.5,
              borderColor: tokens.gold,
              backgroundColor: tokens.card,
              padding: 22,
              alignItems: 'center',
              gap: 12,
            },
            cardShadow,
          ]}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              borderRadius: 9999,
              backgroundColor: tokens.goldTint,
              paddingHorizontal: 14,
              paddingVertical: 5,
            }}
          >
            <Sparkles size={14} color={tokens.gold} />
            <Text
              className="font-sans-bold text-xs uppercase"
              style={{ color: isDark ? '#F5C469' : '#7A5414' }}
            >
              Chúc mừng hoàn thành bài học!
            </Text>
          </View>

          <JumpingHaruMascot />

          <Text
            className="text-center font-sans-bold text-[20px] leading-snug"
            style={{ color: tokens.textPrimary }}
          >
            {celebration.badge.title}
          </Text>

          <Text
            className="text-center text-xs leading-relaxed"
            style={{ color: tokens.textSecondary }}
          >
            Haru chúc mừng bạn! {celebration.badge.desc}
          </Text>

          {/* Reward Pills */}
          <View className="flex-row flex-wrap items-center justify-center gap-2 pt-1">
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
                borderRadius: 9999,
                backgroundColor: tokens.primaryTint,
                paddingHorizontal: 12,
                paddingVertical: 6,
              }}
            >
              <Award size={14} color={tokens.primary} />
              <Text
                className="font-sans-bold text-xs"
                style={{ color: tokens.primary }}
              >
                +{celebration.xpEarned} XP
              </Text>
            </View>

            <View
              style={{
                borderRadius: 9999,
                backgroundColor: tokens.accentTint,
                paddingHorizontal: 12,
                paddingVertical: 6,
              }}
            >
              <Text
                className="font-sans-bold text-xs"
                style={{ color: tokens.accent }}
              >
                +{celebration.sakuraEarned} Hoa Anh Đào
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
                borderRadius: 9999,
                backgroundColor: tokens.goldTint,
                paddingHorizontal: 12,
                paddingVertical: 6,
              }}
            >
              <Flame size={14} color="#C47B1B" fill="#E89A35" />
              <Text
                className="font-sans-bold text-xs"
                style={{ color: isDark ? '#F5C469' : '#6A4712' }}
              >
                Lửa {celebration.streakDays} ngày
              </Text>
            </View>
          </View>

          <View className="w-full pt-2">
            <Button className="w-full rounded-full" onPress={onClose}>
              <Text>Tuyệt vời · Tiếp tục học!</Text>
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
}

