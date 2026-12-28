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
import Svg, { Circle, Ellipse, Path, Rect, Text as SvgText } from 'react-native-svg';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Button, Card, Text } from '@/src/components/ui';
import type {
  ChohanParity,
  ChohanRound,
  ChohanTileCombo,
} from '@/src/data/japanese-games-bank';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

export interface JapaneseChohanGameProps {
  round: ChohanRound;
  pureJapanese: boolean;
  isLocked: boolean;
  shakeStyle: ReturnType<typeof useAnimatedStyle>;
  onCorrect: (points: number, speakTextJa: string, message: string) => void;
  onWrong: (message: string) => void;
}

const COMBO_CHOICES: {
  id: ChohanTileCombo;
  labelJa: string;
  parity: ChohanParity;
}[] = [
  { id: 'red4', labelJa: '赤4', parity: 'cho' },
  { id: 'red3white1', labelJa: '赤3・白1', parity: 'han' },
  { id: 'red2white2', labelJa: '赤2・白2', parity: 'cho' },
  { id: 'red1white3', labelJa: '赤1・白3', parity: 'han' },
  { id: 'white4', labelJa: '白4', parity: 'cho' },
];

function JapaneseTokenDisc({ isRed }: { isRed: boolean }) {
  return (
    <View
      style={{
        width: 46,
        height: 46,
        borderRadius: 23,
        borderWidth: 2,
        borderColor: isRed ? '#D4AF37' : '#C59A45',
        backgroundColor: isRed ? '#B9312B' : '#FFFDF8',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.16,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
      }}
    >
      <View
        style={{
          width: 34,
          height: 34,
          borderRadius: 17,
          borderWidth: 1,
          borderColor: isRed ? 'rgba(255,248,235,0.45)' : 'rgba(158,108,25,0.3)',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          className="font-jp-bold text-base"
          style={{ color: isRed ? '#FFFDF8' : '#1C1917' }}
        >
          {isRed ? '赤' : '白'}
        </Text>
      </View>
    </View>
  );
}

export function JapaneseChohanGame({
  round,
  pureJapanese,
  isLocked,
  shakeStyle,
  onCorrect,
  onWrong,
}: JapaneseChohanGameProps) {
  const { tokens, isDark } = useHaruTheme();
  const [selectedParity, setSelectedParity] = useState<ChohanParity | null>(
    null,
  );
  const [selectedCombo, setSelectedCombo] = useState<ChohanTileCombo | null>(
    null,
  );

  const cupShiftX = useSharedValue(0);
  const cupRotate = useSharedValue(0);
  const lidLiftY = useSharedValue(0);
  const lidOpacity = useSharedValue(1);
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  const triggerShakeAnimation = () => {
    lidLiftY.value = 0;
    lidOpacity.value = 1;
    cupShiftX.value = withSequence(
      withTiming(-9, { duration: 55 }),
      withTiming(9, { duration: 55 }),
      withTiming(-7, { duration: 55 }),
      withTiming(6, { duration: 55 }),
      withTiming(0, { duration: 60 }),
    );
    cupRotate.value = withSequence(
      withTiming(-8, { duration: 55 }),
      withTiming(8, { duration: 55 }),
      withTiming(-5, { duration: 55 }),
      withTiming(0, { duration: 60 }),
    );
  };

  useEffect(() => {
    setSelectedParity(null);
    setSelectedCombo(null);
    triggerShakeAnimation();
  }, [round.id]);

  useEffect(() => {
    if (isLocked) {
      lidLiftY.value = withSpring(-58, { damping: 14 });
      lidOpacity.value = withTiming(0.15, { duration: 220 });
    }
  }, [isLocked]);

  const cupAnimStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: cupShiftX.value },
      { translateY: lidLiftY.value },
      { rotate: `${cupRotate.value}deg` },
    ],
    opacity: lidOpacity.value,
  }));

  const tiles: boolean[] = [
    ...Array<boolean>(round.redCount).fill(true),
    ...Array<boolean>(round.whiteCount).fill(false),
  ];

  const handleOpenBowl = () => {
    if (isLocked) return;
    if (!selectedParity) {
      onWrong(
        pureJapanese
          ? '先に 「丁」 か 「半」 を 選んでね！'
          : 'Hãy chọn 丁 (Chẵn) hoặc 半 (Lẻ) trước khi mở bát nhé!',
      );
      return;
    }

    const parityOk = selectedParity === round.parity;
    const comboOk = selectedCombo === round.combo;

    if (parityOk) {
      const gained = comboOk ? 30 : 18;
      const msg = pureJapanese
        ? `${round.explanationJa}${comboOk ? ' ピタリ賞ボーナス！' : ''}`
        : `${round.explanationJa}${comboOk ? ' (Trúng vị chính xác!)' : ''}`;
      onCorrect(gained, round.audioJa, msg);
    } else {
      const hint = pureJapanese
        ? 'はずれ！ ヒントの 日本語を もう一度 読んで 数えてみよう。'
        : `Chưa đúng rồi! Gợi ý: ${round.hintVi}`;
      onWrong(hint);
    }
  };

  return (
    <View className="gap-3">
      <Card
        className="items-center gap-3 p-4"
        style={{ backgroundColor: tokens.warmSand }}
      >
        <View className="w-full flex-row items-center justify-between">
          <Badge variant="hanko">
            <Text>
              {pureJapanese
                ? '丁半・日本語ヒント'
                : '丁半 · Chẵn Lẻ Kanji Tiếng Nhật'}
            </Text>
          </Badge>
          <View className="flex-row items-center gap-2">
            <Pressable
              onPress={() => {
                if (isLocked) return;
                hapticLight();
                triggerShakeAnimation();
              }}
              style={{
                borderRadius: 9999,
                backgroundColor: tokens.card,
                borderWidth: 1,
                borderColor: tokens.border,
                paddingHorizontal: 10,
                paddingVertical: 5,
              }}
            >
              <Text
                className="font-jp-bold text-[11px]"
                style={{ color: tokens.textPrimary }}
              >
                {pureJapanese ? '振り直す' : 'Lắc lại (振る)'}
              </Text>
            </Pressable>
            <SpeakButton text={round.clueJa} compact size="sm" />
          </View>
        </View>

        {/* Japanese Clue Banner */}
        <View
          style={{
            width: '100%',
            borderRadius: 14,
            backgroundColor: tokens.card,
            borderWidth: 1,
            borderColor: tokens.border,
            padding: 12,
            gap: 4,
          }}
        >
          <Text
            className="font-jp-bold text-center text-base leading-relaxed"
            style={{ color: tokens.textPrimary }}
          >
            {round.clueJa}
          </Text>
          {!pureJapanese ? (
            <Text
              className="text-center text-[11px]"
              style={{ color: tokens.textSecondary }}
            >
              Đọc gợi ý tiếng Nhật để đoán số quân Đỏ (赤) & Trắng (白) bên trong
            </Text>
          ) : null}
        </View>

        {/* Tatami Mat + Porcelain Base + Lacquer Bowl Stage */}
        <View
          style={{
            width: '100%',
            height: 144,
            borderRadius: 16,
            backgroundColor: isDark ? '#1D221A' : '#EDE4CC',
            borderWidth: 2,
            borderColor: '#2B5B44',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Woven Tatami Weave Backdrop */}
          <Svg
            width={280}
            height={140}
            viewBox="0 0 280 140"
            style={{ position: 'absolute', opacity: 0.35 }}
          >
            <Rect x={0} y={0} width={280} height={8} fill="#1F5E4B" />
            <Rect x={0} y={132} width={280} height={8} fill="#1F5E4B" />
            <Path
              d="M0 34 H280 M0 56 H280 M0 78 H280 M0 100 H280"
              stroke="#B8A985"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
          </Svg>

          {/* Porcelain Plate Base */}
          <Svg
            width={236}
            height={58}
            viewBox="0 0 236 58"
            style={{ position: 'absolute', bottom: 8 }}
          >
            <Ellipse
              cx={118}
              cy={36}
              rx={108}
              ry={17}
              fill="#EFE8DC"
              stroke="#C9A86A"
              strokeWidth={2}
            />
            <Ellipse cx={118} cy={32} rx={86} ry={11} fill="#FAF7F0" />
          </Svg>

          {/* Revealed 4 Discs */}
          {isLocked ? (
            <Animated.View
              entering={FadeIn.duration(220)}
              className="flex-row items-center gap-2.5"
              style={{ marginTop: 22 }}
            >
              {tiles.map((isRed, idx) => (
                <JapaneseTokenDisc key={`disc-${idx}`} isRed={isRed} />
              ))}
            </Animated.View>
          ) : null}

          {/* Shaking Lacquer Cup (壺) Lid */}
          <Animated.View
            pointerEvents="none"
            style={[
              {
                position: 'absolute',
                bottom: 16,
                alignItems: 'center',
              },
              cupAnimStyle,
            ]}
          >
            <Svg width={142} height={96} viewBox="0 0 142 96">
              <Path
                d="M22 82 L30 22 C33 10 109 10 112 22 L120 82 Z"
                fill="#221C19"
                stroke="#C59A45"
                strokeWidth={2}
              />
              {/* Gold Lacquer Rim */}
              <Path d="M23 76 L119 76" stroke="#D4AF37" strokeWidth={2.5} />
              {/* Crimson Silk Knot Top */}
              <Rect x={48} y={4} width={46} height={12} rx={6} fill="#C83E37" />
              <Circle
                cx={71}
                cy={49}
                r={19}
                fill="#B93831"
                stroke="#D4AF37"
                strokeWidth={1.5}
              />
              <SvgText
                x={71}
                y={55}
                fontSize={17}
                fontWeight="700"
                fill="#FFF8EB"
                textAnchor="middle"
              >
                壺
              </SvgText>
            </Svg>
          </Animated.View>
        </View>
      </Card>

      {/* Main Even / Odd Pick: 丁 vs 半 */}
      <Animated.View style={shakeStyle} className="flex-row gap-3">
        {(
          [
            {
              id: 'cho',
              titleJa: '丁（ちょう）',
              desc: pureJapanese ? '赤が 偶数（０・２・４）' : 'Chẵn (0 · 2 · 4 Đỏ)',
              color: tokens.primary,
              bg: tokens.primaryTint,
            },
            {
              id: 'han',
              titleJa: '半（はん）',
              desc: pureJapanese ? '赤が 奇数（１・３）' : 'Lẻ (1 · 3 Đỏ)',
              color: tokens.accent,
              bg: tokens.accentTint,
            },
          ] as const
        ).map((choice) => {
          const active = selectedParity === choice.id;
          return (
            <Pressable
              key={choice.id}
              disabled={isLocked}
              onPress={() => {
                hapticSelection();
                setSelectedParity(choice.id);
              }}
              style={[
                {
                  flex: 1,
                  minHeight: 84,
                  borderRadius: 18,
                  borderWidth: active ? 2 : 1,
                  borderColor: active ? choice.color : tokens.border,
                  backgroundColor: active ? choice.bg : tokens.card,
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 12,
                  gap: 3,
                },
                cardShadow,
              ]}
            >
              <Text
                className="font-jp-bold text-lg"
                style={{ color: choice.color }}
              >
                {choice.titleJa}
              </Text>
              <Text
                className="text-[11px] font-sans-medium text-center"
                style={{ color: tokens.textSecondary }}
              >
                {choice.desc}
              </Text>
            </Pressable>
          );
        })}
      </Animated.View>

      {/* Optional exact tile combo bonus */}
      <View className="gap-1.5">
        <Text
          className="text-[11px] font-sans-medium px-1"
          style={{ color: tokens.textSecondary }}
        >
          {pureJapanese
            ? '正確な 組み合わせ（ボーナス点・任意）：'
            : 'Bắt vị chính xác để nhân thưởng XP (tùy chọn):'}
        </Text>
        <View className="flex-row flex-wrap gap-2">
          {COMBO_CHOICES.map((combo) => {
            const active = selectedCombo === combo.id;
            return (
              <Pressable
                key={combo.id}
                disabled={isLocked}
                onPress={() => {
                  hapticSelection();
                  setSelectedCombo(active ? null : combo.id);
                  setSelectedParity(combo.parity);
                }}
                style={{
                  borderRadius: 9999,
                  borderWidth: 1,
                  borderColor: active ? tokens.gold : tokens.border,
                  backgroundColor: active ? tokens.goldTint : tokens.card,
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                }}
              >
                <Text
                  className="font-jp-bold text-xs"
                  style={{
                    color: active ? tokens.gold : tokens.textPrimary,
                  }}
                >
                  {combo.labelJa}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Button
        className="rounded-full"
        disabled={isLocked}
        onPress={handleOpenBowl}
      >
        <Text>
          {pureJapanese ? '開ける！（こたえ合わせ）' : 'Mở bát! (開ける)'}
        </Text>
      </Button>
    </View>
  );
}

