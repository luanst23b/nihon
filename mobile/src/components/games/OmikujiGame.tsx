import { Check, Sparkles } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient,
  Path,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Button, Card, Text } from '@/src/components/ui';
import type { OmikujiQuestion } from '@/src/data/japanese-games-bank';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

export interface OmikujiGameProps {
  question: OmikujiQuestion;
  pureJapanese: boolean;
  isLocked: boolean;
  shakeStyle: ReturnType<typeof useAnimatedStyle>;
  onCorrect: (points: number, speakTextJa: string, message: string) => void;
  onWrong: (message: string) => void;
}

export function OmikujiGame({
  question,
  pureJapanese,
  isLocked,
  shakeStyle,
  onCorrect,
  onWrong,
}: OmikujiGameProps) {
  const { tokens, isDark } = useHaruTheme();
  const [drawnId, setDrawnId] = useState<string | null>(null);
  const [pickedOption, setPickedOption] = useState<string | null>(null);

  const boxRotate = useSharedValue(0);
  const stickLift = useSharedValue(0);
  const sealScale = useSharedValue(0.6);
  const shakeTimerRef = useRefSafeTimer();

  useEffect(() => {
    setPickedOption(null);
    boxRotate.value = 0;
    stickLift.value = 0;
    sealScale.value = 0.6;
  }, [question.id]);

  const isDrawn = drawnId === question.id;

  const boxAnimStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${boxRotate.value}deg` }],
  }));

  const stickAnimStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: stickLift.value }],
  }));

  const sealAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: sealScale.value }],
  }));

  const handleDrawFortune = () => {
    if (isDrawn) return;
    hapticSelection();
    boxRotate.value = withSequence(
      withTiming(-11, { duration: 60 }),
      withTiming(11, { duration: 60 }),
      withTiming(-9, { duration: 60 }),
      withTiming(8, { duration: 60 }),
      withTiming(0, { duration: 70 }),
    );
    stickLift.value = withSequence(
      withTiming(-14, { duration: 150 }),
      withSpring(-6, { damping: 12 }),
    );
    shakeTimerRef.schedule(() => {
      hapticLight();
      setDrawnId(question.id);
    }, 260);
  };

  const activeOptions = pureJapanese
    ? question.pureJaOptions
    : question.options;
  const activeTarget = pureJapanese
    ? question.pureJaTarget
    : question.targetOption;

  const handleSelectOption = (option: string) => {
    if (!isDrawn || isLocked) return;
    setPickedOption(option);
    if (option === activeTarget) {
      sealScale.value = withSpring(1, { damping: 10, stiffness: 180 });
      const msg = pureJapanese
        ? `${question.luck}！ ${question.explanationJa}`
        : `${question.luck}! ${question.explanationJa} (${question.meaningVi})`;
      onCorrect(question.kind === 'grammar' ? 20 : 15, question.audioText, msg);
    } else {
      const hint = pureJapanese
        ? `おしい！ヒント：${question.subHintJa}`
        : `Chưa chuẩn rồi! Gợi ý: ${question.subHintJa}`;
      onWrong(hint);
    }
  };

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  if (!isDrawn) {
    return (
      <Card
        className="items-center gap-4 p-5"
        style={{
          backgroundColor: isDark ? tokens.card : '#FFFDF8',
          borderColor: tokens.gold,
          borderWidth: 1.5,
          overflow: 'hidden',
        }}
      >
        {/* Top Shrine Banner */}
        <View className="w-full flex-row items-center justify-between">
          <Badge variant="gold">
            <Text>
              {pureJapanese ? 'おみくじ・運試し' : 'おみくじ · Đền Nhật'}
            </Text>
          </Badge>
          <Badge variant={question.kind === 'grammar' ? 'hanko' : 'matcha'}>
            <Text>
              {question.kind === 'grammar'
                ? pureJapanese
                  ? '文法'
                  : '文法 · Ngữ pháp'
                : pureJapanese
                  ? '語彙'
                  : '語彙 · Từ vựng'}
            </Text>
          </Badge>
        </View>

        {/* Torii Backdrop + Golden Aura + Shaking Omikuji Tube */}
        <View
          style={{
            width: '100%',
            height: 192,
            borderRadius: 18,
            backgroundColor: isDark ? '#1F1B18' : '#FAF2E4',
            borderWidth: 1,
            borderColor: tokens.border,
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingBottom: 10,
            overflow: 'hidden',
          }}
        >
          {/* Decorative Shinto Torii Arch & Sunrise Glow */}
          <Svg
            width={260}
            height={178}
            viewBox="0 0 260 178"
            style={{ position: 'absolute', top: 4 }}
          >
            <Defs>
              <LinearGradient id="sunGlow" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#F6C86E" stopOpacity="0.45" />
                <Stop offset="1" stopColor="#FAF2E4" stopOpacity="0" />
              </LinearGradient>
            </Defs>
            <Circle cx={130} cy={84} r={72} fill="url(#sunGlow)" />
            {/* Torii Top Kasagi & Nuki */}
            <Path
              d="M28 24 Q130 34 232 24 L228 36 Q130 44 32 36 Z"
              fill="#C83E37"
              opacity={0.22}
            />
            <Rect
              x={44}
              y={54}
              width={172}
              height={9}
              rx={3}
              fill="#C83E37"
              opacity={0.18}
            />
            {/* Torii Pillars */}
            <Rect
              x={64}
              y={34}
              width={11}
              height={138}
              rx={3}
              fill="#C83E37"
              opacity={0.18}
            />
            <Rect
              x={185}
              y={34}
              width={11}
              height={138}
              rx={3}
              fill="#C83E37"
              opacity={0.18}
            />
          </Svg>

          <Animated.View
            style={[
              {
                width: 144,
                height: 162,
                alignItems: 'center',
                justifyContent: 'flex-end',
              },
              boxAnimStyle,
            ]}
          >
            <Animated.View style={stickAnimStyle}>
              <Svg width={32} height={46} viewBox="0 0 32 46">
                <Rect x={11} y={2} width={10} height={42} rx={3} fill="#E9C679" />
                <Rect x={11} y={2} width={10} height={9} rx={2} fill="#C83E37" />
                <SvgText
                  x={16}
                  y={25}
                  fontSize={7.5}
                  fontWeight="700"
                  fill="#5A3D11"
                  textAnchor="middle"
                >
                  幸
                </SvgText>
              </Svg>
            </Animated.View>
            <Svg width={124} height={116} viewBox="0 0 124 116">
              <Defs>
                <LinearGradient id="tubeRed" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0" stopColor="#D64941" />
                  <Stop offset="1" stopColor="#8F221C" />
                </LinearGradient>
              </Defs>
              {/* Base Shadow */}
              <Rect x={24} y={104} width={76} height={8} rx={4} fill="#3E1E1A" opacity={0.22} />
              {/* Wooden Cylinder Body */}
              <Path
                d="M28 18 L96 18 L104 106 L20 106 Z"
                fill="url(#tubeRed)"
                stroke="#6E1A15"
                strokeWidth={2}
              />
              {/* Side Facet Highlight */}
              <Path d="M28 18 L40 18 L34 106 L20 106 Z" fill="#FFFFFF" opacity={0.1} />
              {/* Golden Top Collar */}
              <Rect
                x={34}
                y={9}
                width={56}
                height={12}
                rx={4}
                fill="#E0AF4E"
                stroke="#9E6C19"
                strokeWidth={1.5}
              />
              {/* Washi Front Label */}
              <Rect
                x={43}
                y={30}
                width={38}
                height={62}
                rx={5}
                fill="#FFF9EE"
                stroke="#DFC89C"
                strokeWidth={1.5}
              />
              <G>
                <SvgText
                  x={62}
                  y={52}
                  fontSize={14}
                  fontWeight="800"
                  fill="#1C1917"
                  textAnchor="middle"
                >
                  おみ
                </SvgText>
                <SvgText
                  x={62}
                  y={74}
                  fontSize={14}
                  fontWeight="800"
                  fill="#C83E37"
                  textAnchor="middle"
                >
                  くじ
                </SvgText>
              </G>
            </Svg>
          </Animated.View>
        </View>

        <View className="items-center gap-1">
          <Text variant="h3" className="text-center">
            {pureJapanese
              ? 'おみくじを引いて 問題に 答えよう！'
              : 'Lắc ống rút quẻ Tiếng Nhật'}
          </Text>
          <Text
            className="text-center text-xs"
            style={{ color: tokens.textSecondary }}
          >
            {question.kind === 'grammar'
              ? pureJapanese
                ? '今回の出題：文法（ぶんぽう）'
                : 'Quẻ kỳ này: Thử thách Ngữ pháp'
              : pureJapanese
                ? '今回の出題：語彙（ごい・意味）'
                : 'Quẻ kỳ này: Đoán nghĩa Từ vựng'}
          </Text>
        </View>

        <Button
          testID="omikuji-draw-button"
          className="rounded-full px-7"
          onPress={handleDrawFortune}
        >
          <Sparkles size={16} color="#FFFFFF" />
          <Text>
            {pureJapanese ? 'おみくじを 振る' : 'Lắc quẻ ngay (おみくじ)'}
          </Text>
        </Button>
      </Card>
    );
  }

  return (
    <Animated.View entering={FadeIn.duration(200)} className="gap-3">
      <Card
        className="gap-3 p-5"
        style={{
          borderColor: isLocked ? tokens.gold : tokens.border,
          borderWidth: isLocked ? 2 : 1,
        }}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-2">
            <Badge
              variant={
                question.luck === '大吉'
                  ? 'gold'
                  : question.luck === '中吉'
                    ? 'matcha'
                    : 'hanko'
              }
            >
              <Text>
                {question.luck} · {question.stickNumber}
              </Text>
            </Badge>
            <Badge variant="outline">
              <Text>
                {question.kind === 'grammar'
                  ? pureJapanese
                    ? '文法'
                    : '文法 · Ngữ pháp'
                  : pureJapanese
                    ? '語彙'
                    : '語彙 · Từ vựng'}
              </Text>
            </Badge>
          </View>
          <SpeakButton text={question.audioText} compact size="sm" />
        </View>

        <View
          style={{
            borderRadius: 16,
            backgroundColor: tokens.exampleBg,
            borderWidth: 1,
            borderColor: tokens.gold,
            borderLeftWidth: 4,
            borderLeftColor: tokens.accent,
            padding: 15,
            gap: 5,
          }}
        >
          <View className="flex-row items-center justify-between">
            <Text
              className="font-jp text-[10px]"
              style={{ color: tokens.gold }}
            >
              ❖ 開運おみくじ · {question.luck}
            </Text>
            <View
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                borderWidth: 1.5,
                borderColor: tokens.accent,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text
                className="font-jp-bold text-[10px]"
                style={{ color: tokens.accent }}
              >
                吉
              </Text>
            </View>
          </View>
          <Text
            className={
              question.kind === 'vocab'
                ? 'font-jp-bold text-[26px] text-center'
                : 'font-jp-bold text-[19px] leading-relaxed'
            }
            style={{ color: tokens.textPrimary }}
          >
            {question.promptJa}
          </Text>
          {question.readingJa &&
          (!pureJapanese || question.kind === 'vocab') ? (
            <Text
              className="font-jp text-center text-xs"
              style={{ color: tokens.primary }}
            >
              {question.readingJa}
            </Text>
          ) : null}
        </View>

        {isLocked && (
          <Animated.View
            style={[
              {
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                alignSelf: 'flex-end',
                borderRadius: 9999,
                backgroundColor: tokens.goldTint,
                paddingHorizontal: 10,
                paddingVertical: 4,
              },
              sealAnimStyle,
            ]}
          >
            <Check size={12} color={tokens.gold} />
            <Text
              className="font-jp-bold text-xs"
              style={{ color: tokens.gold }}
            >
              {question.luck} 達成！
            </Text>
          </Animated.View>
        )}
      </Card>

      <Animated.View style={shakeStyle} className="gap-2.5">
        {activeOptions.map((opt, idx) => {
          const isWinner = isLocked && opt === activeTarget;
          const isPickedWrong =
            !isLocked && pickedOption === opt && opt !== activeTarget;
          return (
            <Pressable
              key={`${question.id}-opt-${idx}`}
              onPress={() => handleSelectOption(opt)}
              style={[
                {
                  borderRadius: 16,
                  borderWidth: isWinner ? 2 : 1,
                  borderColor: isWinner
                    ? tokens.primary
                    : isPickedWrong
                      ? tokens.accent
                      : tokens.border,
                  backgroundColor: isWinner
                    ? tokens.primaryTint
                    : isPickedWrong
                      ? tokens.accentTint
                      : tokens.card,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                },
                cardShadow,
              ]}
            >
              <View className="flex-row items-center gap-3 flex-1">
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    backgroundColor: isWinner
                      ? tokens.primary
                      : tokens.warmSand,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text
                    className="font-jp-bold text-xs"
                    style={{
                      color: isWinner ? '#FFFFFF' : tokens.textSecondary,
                    }}
                  >
                    {['一', '二', '三', '四'][idx]}
                  </Text>
                </View>
                <Text
                  className={
                    pureJapanese || question.kind === 'grammar'
                      ? 'font-jp-bold text-base flex-1'
                      : 'font-sans-semibold text-sm flex-1'
                  }
                  style={{
                    color: isWinner ? tokens.primary : tokens.textPrimary,
                  }}
                >
                  {opt}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </Animated.View>
    </Animated.View>
  );
}

function useRefSafeTimer() {
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);
  return {
    schedule: (fn: () => void, ms: number) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        fn();
      }, ms);
    },
  };
}

