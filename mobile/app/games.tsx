import {
  Award,
  Flame,
  Gamepad2,
  Layers,
  RotateCcw,
  Shield,
  Sparkles,
  Trash2,
} from 'lucide-react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { HaruAvatar } from '@/src/components/study/HaruAvatar';
import { Scene3DDioramaArtwork } from '@/src/components/study/Haru3DCharacters';
import { Haru3DShowcase } from '@/src/components/study/Haru3DShowcase';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Button, Card, Progress, Text } from '@/src/components/ui';
import {
  GATE_GAME_BANK,
  LANTERN_GAME_BANK,
  TOWER_GAME_BANK,
} from '@/src/data/game-banks';
import { speakJapaneseText, stopJapaneseSpeech } from '@/src/lib/audio';
import { playCelebrationFanfare } from '@/src/lib/celebration-sound';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import {
  hapticError,
  hapticLight,
  hapticSelection,
  hapticSuccess,
} from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { shuffleItems } from '@/src/lib/utils';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const KYOTO_MATSURI_STAGE_ART = require('../assets/images/3d/scene-kyoto-matsuri.jpg') as number;

type GameMode = 'lantern' | 'tower' | 'gate';

function GameFestivalStage({
  mode,
  combo,
  roundProgress,
}: {
  mode: GameMode;
  combo: number;
  roundProgress: number;
}) {
  const title =
    mode === 'lantern'
      ? 'Lễ hội Lồng đèn Kyoto 3D'
      : mode === 'tower'
        ? 'Xây tháp Ngữ pháp Ngũ tầng 3D'
        : 'Đấu trường Cổng Torii 3D';
  const subtitle =
    combo >= 2
      ? `Đang vào phom! Combo x${combo} nhân đôi điểm thưởng`
      : `Tiến độ chặng: ${roundProgress}% — giữ chuỗi để mở hiệu ứng lửa`;

  return (
    <Haru3DShowcase
      height={138}
      badge={
        mode === 'lantern'
          ? 'Sân khấu Kyoto Matsuri'
          : mode === 'tower'
            ? 'Tháp Ngũ Tầng & Samurai'
            : 'Đường Chạy Cổng Torii'
      }
      title={title}
      subtitle={subtitle}
      source={mode === 'lantern' ? KYOTO_MATSURI_STAGE_ART : undefined}
    >
      {mode === 'tower' ? (
        <Scene3DDioramaArtwork scene="grammar-tower" width={360} height={138} />
      ) : mode === 'gate' ? (
        <Scene3DDioramaArtwork scene="gate-runner" width={360} height={138} />
      ) : null}
    </Haru3DShowcase>
  );
}

export default function GamesHubScreen() {
  const { tokens, isDark } = useHaruTheme();
  const user = useAuthStore((s) => s.user);
  const [level, setLevel] = useState<JlptLevel>(user?.jlptLevel ?? 'N5');
  const [mode, setMode] = useState<GameMode>('lantern');
  const [seedTick, setSeedTick] = useState(0);

  // Shared game telemetry
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  // Tower sentence builder state
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [popPoints, setPopPoints] = useState<number | null>(null);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shakeX = useSharedValue(0);

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
      }
      stopJapaneseSpeech();
    };
  }, []);

  useEffect(() => {
    if (user?.jlptLevel) {
      setLevel(user.jlptLevel);
    }
  }, [user?.jlptLevel]);

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  const lanternQueue = useMemo(
    () => shuffleItems(LANTERN_GAME_BANK[level] ?? LANTERN_GAME_BANK.N5),
    [level, seedTick, mode],
  );
  const towerQueue = useMemo(
    () => shuffleItems(TOWER_GAME_BANK[level] ?? TOWER_GAME_BANK.N5),
    [level, seedTick, mode],
  );
  const gateQueue = useMemo(
    () => shuffleItems(GATE_GAME_BANK[level] ?? GATE_GAME_BANK.N5),
    [level, seedTick, mode],
  );

  const activeTotal =
    mode === 'lantern'
      ? lanternQueue.length
      : mode === 'tower'
        ? towerQueue.length
        : gateQueue.length;
  const finished = roundIdx >= activeTotal && activeTotal > 0;

  const currentLantern = lanternQueue[roundIdx];
  const currentTower = towerQueue[roundIdx];
  const currentGate = gateQueue[roundIdx];

  const scrambledTowerBlocks = useMemo(() => {
    if (!currentTower) return [];
    const indexed = currentTower.blocks.map((text, origIdx) => ({
      text,
      origIdx,
    }));
    const shuffled = shuffleItems(indexed);
    if (
      shuffled.length > 1 &&
      shuffled.every((item, idx) => item.origIdx === idx)
    ) {
      const first = shuffled[0];
      shuffled[0] = shuffled[1];
      shuffled[1] = first;
    }
    return shuffled;
  }, [currentTower]);

  const resetRoundState = (nextMode = mode, nextLevel = level) => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    stopJapaneseSpeech();
    setMode(nextMode);
    setLevel(nextLevel);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setRoundIdx(0);
    setPickedIndices([]);
    setFeedback(null);
    setSeedTick((t) => t + 1);
  };

  const handleCorrectAdvance = (
    points: number,
    speakText: string,
    msg: string,
  ) => {
    hapticSuccess();
    const nextCombo = combo + 1;
    const gained = points + nextCombo * 2;
    setCombo(nextCombo);
    setBestCombo((b) => Math.max(b, nextCombo));
    setScore((s) => s + gained);
    setPopPoints(gained);
    setFeedback({ ok: true, message: msg });
    void speakJapaneseText(speakText);

    if (roundIdx + 1 >= activeTotal) {
      void playCelebrationFanfare(false);
    }

    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
    }
    advanceTimerRef.current = setTimeout(() => {
      advanceTimerRef.current = null;
      setPopPoints(null);
      setFeedback(null);
      setPickedIndices([]);
      setRoundIdx((r) => r + 1);
    }, 950);
  };

  const handleWrongAttempt = (msg: string) => {
    hapticError();
    setCombo(0);
    setPopPoints(null);
    shakeX.value = withSequence(
      withTiming(-8, { duration: 55 }),
      withTiming(8, { duration: 55 }),
      withTiming(-6, { duration: 55 }),
      withTiming(0, { duration: 55 }),
    );
    setFeedback({ ok: false, message: msg });
  };

  const handlePickLantern = (choice: string) => {
    if (!currentLantern || feedback?.ok) return;
    if (choice === currentLantern.target) {
      handleCorrectAdvance(
        10,
        currentLantern.audioText,
        `Chính xác! ${currentLantern.target} (${currentLantern.readingHint})`,
      );
    } else {
      handleWrongAttempt(
        `Chưa đúng — gợi ý cách đọc: ${currentLantern.readingHint}`,
      );
    }
  };

  const handlePickGate = (gateOpt: string) => {
    if (!currentGate || feedback?.ok) return;
    if (gateOpt === currentGate.correctGate) {
      const sentence = `${currentGate.beforeBlank}${currentGate.correctGate}${currentGate.afterBlank}`;
      handleCorrectAdvance(15, sentence, currentGate.explanationVi);
    } else {
      handleWrongAttempt(
        `Thử cánh cổng khác nhé! Gợi ý nghĩa: "${currentGate.translationVi}"`,
      );
    }
  };

  const handlePickTowerBlock = (origIdx: number) => {
    if (!currentTower || feedback?.ok) return;
    if (pickedIndices.includes(origIdx)) return;

    hapticSelection();
    const nextPicked = [...pickedIndices, origIdx];
    setPickedIndices(nextPicked);

    if (nextPicked.length === currentTower.blocks.length) {
      const builtText = nextPicked
        .map((idx) => currentTower.blocks[idx])
        .join('');
      if (builtText === currentTower.blocks.join('')) {
        handleCorrectAdvance(
          20,
          currentTower.fullJa,
          `Xây xong tầng ${roundIdx + 1}! ${currentTower.grammarTipVi}`,
        );
      } else {
        handleWrongAttempt(
          `Thứ tự chưa khớp cấu trúc "${currentTower.patternTag}". Chạm Hoàn tác hoặc Xóa để xếp lại nhé!`,
        );
      }
    } else {
      setFeedback(null);
    }
  };

  const MODES: { id: GameMode; label: string; icon: typeof Sparkles }[] = [
    { id: 'lantern', label: 'Lồng đèn', icon: Sparkles },
    { id: 'tower', label: 'Tháp câu', icon: Layers },
    { id: 'gate', label: 'Trợ từ', icon: Shield },
  ];

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <View
        className="px-4 pb-3 pt-2"
        style={{
          borderBottomWidth: 1,
          borderBottomColor: tokens.border,
          backgroundColor: tokens.background,
        }}
      >
        <View className="flex-row items-center justify-between gap-2">
          <View className="flex-row items-center gap-3">
            <HaruBackButton />
            <View>
              <Text
                className="font-sans-bold text-[19px]"
                style={{ color: tokens.textPrimary }}
              >
                Mini-game Nhật ngữ
              </Text>
              <Text className="text-xs" style={{ color: tokens.textSecondary }}>
                Phản xạ Kana · Kanji · Ghép câu · Trợ từ
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
              borderRadius: 9999,
              backgroundColor: tokens.goldTint,
              paddingHorizontal: 11,
              paddingVertical: 6,
            }}
          >
            <Flame size={14} color="#C47B1B" fill="#E89A35" />
            <Text
              className="font-sans-bold text-xs"
              style={{ color: isDark ? '#F5C469' : '#6A4712' }}
            >
              {score} đ
            </Text>
          </View>
        </View>

        {/* Level selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingTop: 10 }}
        >
          {ALL_JLPT_LEVELS.map((lvl) => {
            const active = lvl === level;
            return (
              <Pressable
                key={lvl}
                onPress={() => {
                  hapticSelection();
                  resetRoundState(mode, lvl);
                }}
                style={{
                  borderRadius: 9999,
                  borderWidth: active ? 0 : 1,
                  borderColor: tokens.border,
                  backgroundColor: active ? tokens.primary : tokens.card,
                  paddingHorizontal: 14,
                  paddingVertical: 6,
                }}
              >
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: active ? '#FFFFFF' : tokens.textPrimary }}
                >
                  {lvl}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* 3 Mode Switcher */}
        <View
          style={{
            flexDirection: 'row',
            borderRadius: 9999,
            backgroundColor: tokens.warmSand,
            padding: 4,
            gap: 4,
            marginTop: 10,
          }}
        >
          {MODES.map((m) => {
            const active = m.id === mode;
            const Icon = m.icon;
            return (
              <Pressable
                key={m.id}
                onPress={() => {
                  hapticSelection();
                  resetRoundState(m.id, level);
                }}
                style={[
                  {
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                    borderRadius: 9999,
                    paddingVertical: 8,
                    backgroundColor: active ? tokens.card : 'transparent',
                  },
                  active ? cardShadow : undefined,
                ]}
              >
                <Icon
                  size={14}
                  color={active ? tokens.primary : tokens.textSecondary}
                />
                <Text
                  className="font-sans-bold text-xs"
                  style={{
                    color: active ? tokens.textPrimary : tokens.textSecondary,
                  }}
                >
                  {m.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 148, gap: 14 }}
      >
        {/* Round Progress & Streak Bar + Visual Festival Stage */}
        {!finished && (
          <GameFestivalStage
            mode={mode}
            combo={combo}
            roundProgress={Math.round(
              (Math.min(roundIdx, activeTotal) / Math.max(1, activeTotal)) *
                100,
            )}
          />
        )}

        <View className="gap-1.5">
          <View className="flex-row items-center justify-between">
            <Text variant="small">
              Câu {Math.min(roundIdx + 1, activeTotal)} / {activeTotal} · JLPT{' '}
              {level}
            </Text>
            <View className="flex-row items-center gap-2">
              {popPoints !== null && (
                <Animated.View
                  entering={FadeIn.duration(160)}
                  style={{
                    borderRadius: 9999,
                    backgroundColor: tokens.primaryTint,
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                  }}
                >
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.primary }}
                  >
                    +{popPoints} XP
                  </Text>
                </Animated.View>
              )}
              <Text
                className="font-sans-bold text-xs"
                style={{ color: combo > 0 ? tokens.accent : tokens.textSecondary }}
              >
                Chuỗi đúng: {combo}x
              </Text>
            </View>
          </View>
          <Progress
            value={Math.round(
              (Math.min(roundIdx, activeTotal) / Math.max(1, activeTotal)) *
                100,
            )}
          />
        </View>

        {finished ? (
          <Card className="items-center gap-3.5 p-6">
            <View
              style={{
                width: 92,
                height: 76,
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <Svg
                width={92}
                height={76}
                viewBox="0 0 92 76"
                style={{ position: 'absolute' }}
              >
                <Circle cx={18} cy={18} r={4} fill="#D99B26" />
                <Circle cx={74} cy={16} r={4} fill="#C83E37" />
                <Circle cx={46} cy={10} r={3.5} fill="#1F5E4B" />
                <Circle cx={46} cy={44} r={26} fill="#FDF3DC" />
              </Svg>
              <View className="flex-row items-center gap-2" style={{ marginTop: 8 }}>
                <HaruAvatar
                  avatarUrl="haru-preset://chibi"
                  size={44}
                  borderColor={tokens.primary}
                />
                <Award size={28} color={tokens.primary} />
              </View>
            </View>
            <Text variant="h2" className="text-center">
              Hoàn thành màn chơi {level}!
            </Text>
            <Text
              className="text-center text-sm"
              style={{ color: tokens.textSecondary }}
            >
              Tổng điểm: <Text className="font-sans-bold">{score}</Text> · Chuỗi
              cao nhất: <Text className="font-sans-bold">{bestCombo}x</Text>
            </Text>
            <Button
              className="mt-1 rounded-full px-6"
              onPress={() => {
                hapticLight();
                resetRoundState(mode, level);
              }}
            >
              <RotateCcw size={16} color="#FFFFFF" />
              <Text>Chơi vòng mới (Trộn câu)</Text>
            </Button>
          </Card>
        ) : mode === 'lantern' && currentLantern ? (
          <>
            <Card className="items-center gap-3 p-5">
              <View className="flex-row items-center gap-2">
                <Badge variant="hanko">
                  <Text>Lồng đèn Kyoto</Text>
                </Badge>
                {currentLantern.sinoVi ? (
                  <Badge variant="outline">
                    <Text>{currentLantern.sinoVi}</Text>
                  </Badge>
                ) : null}
              </View>
              <Text variant="h2" className="text-center">
                {currentLantern.promptVi}
              </Text>
              <View className="flex-row items-center gap-2">
                <Text
                  className="font-jp-bold text-base"
                  style={{ color: tokens.primary }}
                >
                  {currentLantern.readingHint}
                </Text>
                <SpeakButton
                  text={currentLantern.audioText}
                  compact
                  size="sm"
                />
              </View>
            </Card>

            <Animated.View
              style={shakeStyle}
              className="flex-row flex-wrap justify-between gap-y-3"
            >
              {currentLantern.options.map((opt) => {
                const isTarget = feedback?.ok && opt === currentLantern.target;
                return (
                  <Pressable
                    key={opt}
                    onPress={() => handlePickLantern(opt)}
                    style={[
                      {
                        width: '48.2%',
                        minHeight: 112,
                        borderRadius: 22,
                        borderWidth: isTarget ? 2 : 1,
                        borderColor: isTarget ? tokens.primary : tokens.border,
                        backgroundColor: isTarget
                          ? tokens.primaryTint
                          : tokens.card,
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 16,
                        gap: 6,
                      },
                      cardShadow,
                    ]}
                  >
                    <View
                      style={{
                        width: 24,
                        height: 5,
                        borderRadius: 3,
                        backgroundColor: tokens.accent,
                      }}
                    />
                    <Text
                      className="font-jp-bold text-[34px]"
                      style={{
                        color: isTarget ? tokens.primary : tokens.textPrimary,
                      }}
                    >
                      {opt}
                    </Text>
                  </Pressable>
                );
              })}
            </Animated.View>
          </>
        ) : mode === 'tower' && currentTower ? (
          <>
            <Card className="gap-2.5 p-5">
              <View className="flex-row items-center justify-between">
                <Badge variant="matcha">
                  <Text>Tầng {roundIdx + 1} · {currentTower.patternTag}</Text>
                </Badge>
                <SpeakButton text={currentTower.fullJa} compact size="sm" />
              </View>
              <Text variant="h3">{currentTower.meaningVi}</Text>

              {/* Built sentence staging box */}
              <View
                style={{
                  minHeight: 68,
                  borderRadius: 16,
                  borderWidth: 1.5,
                  borderStyle: 'dashed',
                  borderColor: feedback?.ok ? tokens.primary : tokens.border,
                  backgroundColor: feedback?.ok
                    ? tokens.primaryTint
                    : tokens.exampleBg,
                  padding: 12,
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  gap: 8,
                  alignItems: 'center',
                }}
              >
                {pickedIndices.length === 0 ? (
                  <Text
                    className="text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    Chạm từng khối từ bên dưới theo đúng trật tự câu...
                  </Text>
                ) : (
                  pickedIndices.map((idx, slot) => (
                    <View
                      key={`${idx}-${slot}`}
                      style={{
                        borderRadius: 10,
                        backgroundColor: tokens.card,
                        borderWidth: 1,
                        borderColor: tokens.primary,
                        paddingHorizontal: 10,
                        paddingVertical: 6,
                      }}
                    >
                      <Text
                        className="font-jp-bold text-sm"
                        style={{ color: tokens.primary }}
                      >
                        {currentTower.blocks[idx]}
                      </Text>
                    </View>
                  ))
                )}
              </View>

              <View className="flex-row gap-2 pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                  disabled={pickedIndices.length === 0 || Boolean(feedback?.ok)}
                  onPress={() => {
                    hapticLight();
                    setPickedIndices((p) => p.slice(0, -1));
                    setFeedback(null);
                  }}
                >
                  <RotateCcw size={14} color={tokens.textPrimary} />
                  <Text>Hoàn tác</Text>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                  disabled={pickedIndices.length === 0 || Boolean(feedback?.ok)}
                  onPress={() => {
                    hapticLight();
                    setPickedIndices([]);
                    setFeedback(null);
                  }}
                >
                  <Trash2 size={14} color={tokens.accent} />
                  <Text>Xóa xếp lại</Text>
                </Button>
              </View>
            </Card>

            {/* Scrambled Washi Blocks */}
            <View className="flex-row flex-wrap gap-2.5">
              {scrambledTowerBlocks.map((b) => {
                const used = pickedIndices.includes(b.origIdx);
                return (
                  <Pressable
                    key={b.origIdx}
                    disabled={used || Boolean(feedback?.ok)}
                    onPress={() => handlePickTowerBlock(b.origIdx)}
                    style={[
                      {
                        borderRadius: 14,
                        borderWidth: 1,
                        borderColor: used ? tokens.border : tokens.primary,
                        backgroundColor: used ? tokens.warmSand : tokens.card,
                        opacity: used ? 0.35 : 1,
                        paddingHorizontal: 14,
                        paddingVertical: 11,
                      },
                      !used ? cardShadow : undefined,
                    ]}
                  >
                    <Text
                      className="font-jp-bold text-base"
                      style={{ color: tokens.textPrimary }}
                    >
                      {b.text}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </>
        ) : mode === 'gate' && currentGate ? (
          <>
            <Card className="gap-3 p-5">
              <View className="flex-row items-center justify-between">
                <Badge variant="hanko">
                  <Text>Đấu trường Trợ từ</Text>
                </Badge>
                <Gamepad2 size={18} color={tokens.primary} />
              </View>
              <Text
                className="font-jp-bold text-[20px] leading-relaxed"
                style={{ color: tokens.textPrimary }}
              >
                {currentGate.beforeBlank}
                <Text
                  className="font-jp-bold text-[20px]"
                  style={{
                    backgroundColor: tokens.goldTint,
                    color: tokens.accent,
                  }}
                >
                  {'  （　）  '}
                </Text>
                {currentGate.afterBlank}
              </Text>
              <Text
                className="text-xs"
                style={{ color: tokens.textSecondary }}
              >
                Nghĩa: {currentGate.translationVi}
              </Text>
            </Card>

            <Animated.View style={shakeStyle} className="flex-row gap-2.5">
              {currentGate.gates.map((gateOpt) => {
                const isWinner =
                  feedback?.ok && gateOpt === currentGate.correctGate;
                return (
                  <Pressable
                    key={gateOpt}
                    onPress={() => handlePickGate(gateOpt)}
                    style={[
                      {
                        flex: 1,
                        minHeight: 116,
                        borderRadius: 20,
                        borderWidth: isWinner ? 2 : 1,
                        borderColor: isWinner ? tokens.primary : tokens.border,
                        backgroundColor: isWinner
                          ? tokens.primaryTint
                          : tokens.card,
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 12,
                        gap: 8,
                      },
                      cardShadow,
                    ]}
                  >
                    <View
                      style={{
                        width: '72%',
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: isWinner
                          ? tokens.primary
                          : tokens.accent,
                      }}
                    />
                    <Text
                      className="font-jp-bold text-[22px]"
                      style={{
                        color: isWinner ? tokens.primary : tokens.textPrimary,
                      }}
                    >
                      {gateOpt}
                    </Text>
                    <Text
                      className="text-[10px] font-sans-medium"
                      style={{ color: tokens.textSecondary }}
                    >
                      Chọn cổng
                    </Text>
                  </Pressable>
                );
              })}
            </Animated.View>
          </>
        ) : null}

        {feedback && (
          <View
            className="rounded-2xl p-4"
            style={{
              backgroundColor: feedback.ok
                ? tokens.primaryTint
                : isDark
                  ? '#361B1A'
                  : '#FDF2F1',
              borderWidth: 1,
              borderColor: feedback.ok ? tokens.primary : tokens.accent,
            }}
          >
            <Text
              className="font-sans-semibold text-xs leading-relaxed"
              style={{
                color: feedback.ok ? tokens.primary : tokens.accent,
              }}
            >
              {feedback.message}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
