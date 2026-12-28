import React, { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Card, Text } from '@/src/components/ui';
import type {
  BaccaratCard,
  BaccaratRound,
  BaccaratWinner,
} from '@/src/data/japanese-games-bank';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

export interface JapaneseBaccaratGameProps {
  round: BaccaratRound;
  pureJapanese: boolean;
  isLocked: boolean;
  shakeStyle: ReturnType<typeof useAnimatedStyle>;
  onCorrect: (points: number, speakTextJa: string, message: string) => void;
  onWrong: (message: string) => void;
}

function WashiNumberCard({
  card,
  revealed,
  pureJapanese,
  accentColor,
}: {
  card: BaccaratCard;
  revealed: boolean;
  pureJapanese: boolean;
  accentColor: string;
}) {
  const { tokens, isDark } = useHaruTheme();
  const flipProgress = useSharedValue(0);

  useEffect(() => {
    if (revealed) {
      flipProgress.value = withSequence(
        withTiming(90, { duration: 110 }),
        withTiming(0, { duration: 140 }),
      );
    } else {
      flipProgress.value = 0;
    }
  }, [revealed]);

  const flipStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 800 }, { rotateY: `${flipProgress.value}deg` }],
  }));

  return (
    <Animated.View
      style={[
        {
          flex: 1,
          minHeight: 108,
          borderRadius: 16,
          borderWidth: 1.5,
          borderColor: revealed ? accentColor : tokens.gold,
          backgroundColor: isDark ? tokens.card : '#FFFDF8',
          padding: 8,
          justifyContent: 'space-between',
          overflow: 'hidden',
        },
        isDark ? {} : HARU_CARD_SHADOW,
        flipStyle,
      ]}
    >
      {/* Subtle Filigree Inner Corner Frame */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 4,
          left: 4,
          right: 4,
          bottom: 4,
          borderRadius: 11,
          borderWidth: 1,
          borderColor: revealed ? `${accentColor}30` : 'rgba(201,138,31,0.22)',
        }}
      />
      <View className="flex-row items-center justify-between">
        <Text
          className="font-jp-bold text-[11px]"
          style={{ color: accentColor }}
        >
          {card.suitJa}
        </Text>
        {revealed ? (
          <View
            style={{
              borderRadius: 9999,
              backgroundColor: tokens.goldTint,
              paddingHorizontal: 6,
              paddingVertical: 1,
            }}
          >
            <Text
              className="font-sans-bold text-[10px]"
              style={{ color: tokens.gold }}
            >
              {card.modValue}
            </Text>
          </View>
        ) : (
          <Text
            className="font-jp-bold text-[10px]"
            style={{ color: tokens.gold }}
          >
            ？
          </Text>
        )}
      </View>

      <Text
        className="font-jp-bold text-center text-[22px]"
        style={{ color: tokens.textPrimary }}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {card.displayJa}
      </Text>

      <View className="flex-row items-center justify-between">
        <Text
          className="font-jp text-[10px] flex-1"
          style={{ color: tokens.textSecondary }}
          numberOfLines={1}
        >
          {revealed && !pureJapanese
            ? `${card.readingJa} · ${card.hintVi}`
            : card.readingJa}
        </Text>
        <Text
          className="font-jp-bold text-[10px]"
          style={{ color: accentColor, opacity: 0.7 }}
        >
          {card.suitJa}
        </Text>
      </View>
    </Animated.View>
  );
}

export function JapaneseBaccaratGame({
  round,
  pureJapanese,
  isLocked,
  shakeStyle,
  onCorrect,
  onWrong,
}: JapaneseBaccaratGameProps) {
  const { tokens, isDark } = useHaruTheme();
  const [pickedSide, setPickedSide] = useState<BaccaratWinner | null>(null);
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  useEffect(() => {
    setPickedSide(null);
  }, [round.id]);

  const handleChooseSide = (side: BaccaratWinner) => {
    if (isLocked) return;
    setPickedSide(side);
    if (side === round.winner) {
      const basePoints = side === 'tie' ? 30 : round.isNatural ? 22 : 16;
      const msg = pureJapanese
        ? round.explanationJa
        : `${round.explanationJa}\n(${round.explanationVi})`;
      onCorrect(basePoints, round.audioJa, msg);
    } else {
      const hint = pureJapanese
        ? 'ちがうよ！ 合計の 一の位（十＝０）を もう一度 数えてね。'
        : 'Chưa chuẩn rồi! Cộng hai lá tiếng Nhật và lấy hàng đơn vị (10 = 0 điểm) nhé.';
      onWrong(hint);
    }
  };

  const zones: {
    id: BaccaratWinner;
    labelJa: string;
    subLabel: string;
    color: string;
    bg: string;
  }[] = [
    {
      id: 'player',
      labelJa: '子（コ）',
      subLabel: pureJapanese ? '子の勝ち' : 'Bên 子 thắng',
      color: tokens.primary,
      bg: tokens.primaryTint,
    },
    {
      id: 'tie',
      labelJa: '引き分け',
      subLabel: pureJapanese ? '同じ数' : 'Hòa điểm',
      color: tokens.gold,
      bg: tokens.goldTint,
    },
    {
      id: 'banker',
      labelJa: '親（オヤ）',
      subLabel: pureJapanese ? '親の勝ち' : 'Bên 親 thắng',
      color: tokens.accent,
      bg: tokens.accentTint,
    },
  ];

  return (
    <View className="gap-3">
      <Card
        className="gap-3 p-4"
        style={{
          backgroundColor: isDark ? '#15241E' : '#EFF6F2',
          borderColor: '#C59A45',
          borderWidth: 1.5,
          overflow: 'hidden',
        }}
      >
        {/* Japanese Ume Crest Watermark */}
        <View
          pointerEvents="none"
          style={{ position: 'absolute', right: -10, top: -10, opacity: 0.14 }}
        >
          <Svg width={96} height={96} viewBox="0 0 96 96">
            <Circle cx={48} cy={48} r={40} stroke="#C59A45" strokeWidth={2} fill="none" />
            <Path
              d="M48 16 C56 26 56 36 48 44 C40 36 40 26 48 16 Z M80 48 C70 56 60 56 52 48 C60 40 70 40 80 48 Z M48 80 C40 70 40 60 48 52 C56 60 56 70 48 80 Z M16 48 C26 40 36 40 44 48 C36 56 26 56 16 48 Z"
              fill="#C59A45"
            />
            <Rect x={42} y={42} width={12} height={12} rx={6} fill="#C83E37" />
          </Svg>
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-1.5">
            <Badge variant="matcha">
              <Text>
                {pureJapanese
                  ? '紅白カード・一の位勝負'
                  : '紅白カード · So điểm hàng đơn vị'}
              </Text>
            </Badge>
            {isLocked && round.isNatural ? (
              <Badge variant="gold">
                <Text>ナチュラル</Text>
              </Badge>
            ) : null}
          </View>
          <SpeakButton
            text={`${round.playerCards[0].readingJa} と ${round.playerCards[1].readingJa}、${round.bankerCards[0].readingJa} と ${round.bankerCards[1].readingJa}`}
            compact
            size="sm"
          />
        </View>

        <View className="flex-row gap-3">
          {/* Player / 子 Hand */}
          <View className="flex-1 gap-2">
            <View className="flex-row items-center justify-between px-1">
              <Text
                className="font-jp-bold text-xs"
                style={{ color: tokens.primary }}
              >
                子（コ）
              </Text>
              {isLocked && (
                <Animated.View entering={FadeIn.duration(180)}>
                  <Badge variant="matcha">
                    <Text>計 {round.playerTotal}</Text>
                  </Badge>
                </Animated.View>
              )}
            </View>
            <View className="flex-row gap-1.5">
              {round.playerCards.map((c) => (
                <WashiNumberCard
                  key={c.id}
                  card={c}
                  revealed={isLocked}
                  pureJapanese={pureJapanese}
                  accentColor={tokens.primary}
                />
              ))}
            </View>
          </View>

          {/* Banker / 親 Hand */}
          <View className="flex-1 gap-2">
            <View className="flex-row items-center justify-between px-1">
              <Text
                className="font-jp-bold text-xs"
                style={{ color: tokens.accent }}
              >
                親（オヤ）
              </Text>
              {isLocked && (
                <Animated.View entering={FadeIn.duration(180)}>
                  <Badge variant="hanko">
                    <Text>計 {round.bankerTotal}</Text>
                  </Badge>
                </Animated.View>
              )}
            </View>
            <View className="flex-row gap-1.5">
              {round.bankerCards.map((c) => (
                <WashiNumberCard
                  key={c.id}
                  card={c}
                  revealed={isLocked}
                  pureJapanese={pureJapanese}
                  accentColor={tokens.accent}
                />
              ))}
            </View>
          </View>
        </View>

        <Text
          className="font-jp text-center text-[11px]"
          style={{ color: tokens.textSecondary }}
        >
          {pureJapanese
            ? '二枚の 合計の 一の位（０〜９）が 大きい 方が 勝ち！'
            : 'Cộng 2 thẻ tiếng Nhật rồi lấy số cuối (0–9). Lớn hơn thắng!'}
        </Text>
      </Card>

      <Animated.View style={shakeStyle} className="flex-row gap-2.5">
        {zones.map((z) => {
          const isWinner = isLocked && round.winner === z.id;
          const isWrongPick =
            !isLocked && pickedSide === z.id && round.winner !== z.id;
          return (
            <Pressable
              key={z.id}
              onPress={() => handleChooseSide(z.id)}
              style={[
                {
                  flex: 1,
                  minHeight: 92,
                  borderRadius: 18,
                  borderWidth: isWinner ? 2 : 1,
                  borderColor: isWinner
                    ? z.color
                    : isWrongPick
                      ? tokens.accent
                      : tokens.border,
                  backgroundColor: isWinner ? z.bg : tokens.card,
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 10,
                  gap: 4,
                },
                cardShadow,
              ]}
            >
              <Text
                className="font-jp-bold text-base text-center"
                style={{ color: z.color }}
              >
                {z.labelJa}
              </Text>
              <Text
                className="text-[11px] font-sans-medium text-center"
                style={{ color: tokens.textSecondary }}
              >
                {z.subLabel}
              </Text>
            </Pressable>
          );
        })}
      </Animated.View>
    </View>
  );
}

