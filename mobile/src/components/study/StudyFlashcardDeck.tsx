import { Check, Lightbulb, RotateCcw, Shuffle } from 'lucide-react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  FadeIn,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { GrammarVisualDiagram } from '@/src/components/study/GrammarVisualDiagram';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { VocabSceneIllustration } from '@/src/components/study/VocabSceneIllustration';
import { Badge, Button, Card, Progress, Text } from '@/src/components/ui';
import { parseGrammarGuide } from '@/src/lib/grammar-parser';
import { getGrammarTierMeta } from '@/src/lib/grammar-tier';
import {
  hapticError,
  hapticLight,
  hapticSuccess,
} from '@/src/lib/haptics';
import { resolveVocabularyExamples } from '@/src/lib/vocab-examples';
import { shuffleItems } from '@/src/lib/utils';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { Grammar, Vocabulary } from '@/src/types';

type DeckItem =
  | { kind: 'vocab'; id: string; item: Vocabulary }
  | { kind: 'grammar'; id: string; item: Grammar };

const EMPTY_VOCAB: Vocabulary[] = [];
const EMPTY_GRAMMAR: Grammar[] = [];

/**
 * Interactive stacked paper Flashcard deck supporting BOTH Vocabulary and Grammar cards,
 * with tap-to-reveal answer, swipe left/right (re-queue vs mastered), and shuffle.
 */
export function StudyFlashcardDeck({
  mode,
  vocabItems = EMPTY_VOCAB,
  grammarItems = EMPTY_GRAMMAR,
}: {
  mode: 'vocab' | 'grammar';
  vocabItems?: Vocabulary[];
  grammarItems?: Grammar[];
}) {
  const { tokens, isDark } = useHaruTheme();

  const initialDeck = useMemo<DeckItem[]>(() => {
    if (mode === 'vocab') {
      return vocabItems.map((item) => ({ kind: 'vocab', id: item.id, item }));
    }
    return grammarItems.map((item) => ({ kind: 'grammar', id: item.id, item }));
  }, [mode, vocabItems, grammarItems]);

  const deckSignature = useMemo(
    () => `${mode}:${initialDeck.map((d) => d.id).join(',')}`,
    [mode, initialDeck],
  );

  const [queue, setQueue] = useState<DeckItem[]>(initialDeck);
  const [masteredCount, setMasteredCount] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showFrontHint, setShowFrontHint] = useState(false);

  useEffect(() => {
    setQueue(initialDeck);
    setMasteredCount(0);
    setFlipped(false);
    setShowFrontHint(false);
    // Reset deck only when card identities or mode actually change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckSignature]);

  const translateX = useSharedValue(0);

  const totalCount = initialDeck.length;
  const current = queue[0];

  const advanceDeck = (known: boolean) => {
    if (!current) return;
    if (known) hapticSuccess();
    else hapticError();

    setFlipped(false);
    setShowFrontHint(false);
    translateX.value = 0;

    setQueue((prev) => {
      if (prev.length === 0) return prev;
      const [head, ...rest] = prev;
      if (known) {
        setMasteredCount((n) => n + 1);
        return rest;
      }
      // Put uncertain card back near end of current queue
      return rest.length > 0 ? [...rest, head] : [head];
    });
  };

  const resetDeck = (shuffled = false) => {
    hapticLight();
    setFlipped(false);
    setShowFrontHint(false);
    setMasteredCount(0);
    translateX.value = 0;
    if (!shuffled) {
      setQueue(initialDeck);
      return;
    }
    setQueue(shuffleItems(initialDeck));
  };

  const panGesture = Gesture.Pan()
    .enabled(Boolean(current))
    .onUpdate((e) => {
      translateX.value = e.translationX;
    })
    .onEnd((e) => {
      if (Math.abs(e.translationX) > 95) {
        const dir = e.translationX > 0 ? 1 : -1;
        translateX.value = withTiming(
          dir * 340,
          { duration: 165 },
          (finished) => {
            if (finished) {
              runOnJS(advanceDeck)(dir > 0);
            }
          },
        );
      } else {
        translateX.value = withSpring(0, { damping: 16, stiffness: 180 });
      }
    });

  const animatedCardStyle = useAnimatedStyle(() => {
    const rotateZ = interpolate(translateX.value, [-180, 0, 180], [-7, 0, 7]);
    return {
      transform: [
        { translateX: translateX.value },
        { rotateZ: `${rotateZ}deg` },
      ],
    };
  });

  const rememberBadgeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [18, 90], [0, 1], Extrapolation.CLAMP),
  }));

  const retryBadgeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-90, -18], [1, 0], Extrapolation.CLAMP),
  }));

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  if (totalCount === 0) {
    return (
      <Card className="items-center gap-2 p-6">
        <Text variant="h3" className="text-center">
          Chưa có thẻ {mode === 'vocab' ? 'từ vựng' : 'ngữ pháp'}
        </Text>
        <Text variant="muted" className="text-center text-xs">
          Chọn cấp độ khác hoặc mở bài học có dữ liệu tương ứng.
        </Text>
      </Card>
    );
  }

  if (!current) {
    return (
      <Card className="items-center gap-3.5 p-6">
        <View
          style={{
            width: 58,
            height: 58,
            borderRadius: 29,
            backgroundColor: tokens.primaryTint,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Check size={28} color={tokens.primary} strokeWidth={2.5} />
        </View>
        <Text variant="h3" className="text-center">
          Đã thuộc trọn {totalCount} thẻ{' '}
          {mode === 'vocab' ? 'từ vựng' : 'ngữ pháp'}!
        </Text>
        <Text variant="muted" className="text-center text-xs">
          Bạn có thể xáo trộn lại bộ thẻ để kiểm tra phản xạ thêm lần nữa.
        </Text>
        <View className="w-full flex-row gap-2.5 pt-1">
          <Button
            variant="outline"
            className="flex-1 rounded-full"
            onPress={() => resetDeck(false)}
          >
            <RotateCcw size={15} color={tokens.textPrimary} />
            <Text>Học lại</Text>
          </Button>
          <Button
            variant="default"
            className="flex-1 rounded-full"
            onPress={() => resetDeck(true)}
          >
            <Shuffle size={15} color="#FFFFFF" />
            <Text>Xáo thẻ</Text>
          </Button>
        </View>
      </Card>
    );
  }

  const pct = Math.round((masteredCount / Math.max(1, totalCount)) * 100);
  const parsedGrammar =
    current.kind === 'grammar' ? parseGrammarGuide(current.item) : null;
  const grammarTier =
    current.kind === 'grammar'
      ? getGrammarTierMeta(current.item.difficulty)
      : null;
  const vocabExamples =
    current.kind === 'vocab' ? resolveVocabularyExamples(current.item) : [];
  const grammarExamples = parsedGrammar?.examples.slice(0, 2) ?? [];
  const illustrationHint =
    current.kind === 'vocab'
      ? `${current.item.word} ${current.item.meaningVi} ${current.item.sinoVi ?? ''}`
      : `${current.item.pattern} ${current.item.meaningVi}`;

  return (
    <View className="gap-4">
      {/* Deck Progress & Shuffle Controls */}
      <View className="gap-2">
        <View className="flex-row items-center justify-between">
          <Text
            className="font-sans-bold text-xs"
            style={{ color: tokens.textPrimary }}
          >
            Đã nhớ {masteredCount} / {totalCount} · Còn {queue.length} thẻ
          </Text>
          <Pressable
            onPress={() => resetDeck(true)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              borderRadius: 9999,
              backgroundColor: tokens.warmSand,
              paddingHorizontal: 10,
              paddingVertical: 5,
            }}
          >
            <Shuffle size={12} color={tokens.textPrimary} />
            <Text
              className="font-sans-bold text-[11px]"
              style={{ color: tokens.textPrimary }}
            >
              Xáo thẻ
            </Text>
          </Pressable>
        </View>
        <Progress value={pct} className="h-2" />
      </View>

      {/* Stacked Paper Card */}
      <View className="relative mb-2">
        <View
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: -14,
            height: 36,
            borderRadius: 24,
            backgroundColor: tokens.card,
            borderWidth: 1,
            borderColor: tokens.border,
            opacity: 0.45,
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: 10,
            right: 10,
            bottom: -7,
            height: 36,
            borderRadius: 24,
            backgroundColor: tokens.card,
            borderWidth: 1,
            borderColor: tokens.border,
            opacity: 0.78,
          }}
        />
        <GestureDetector gesture={panGesture}>
          <Animated.View style={animatedCardStyle}>
            <Pressable
              testID="flashcard-pressable"
              accessibilityRole="button"
              accessibilityLabel={
                flipped
                  ? 'Thẻ Flashcard đang mở đáp án, chạm để lật lại'
                  : 'Thẻ Flashcard, chạm để xem nghĩa và ví dụ'
              }
              onPress={() => {
                hapticLight();
                setFlipped((v) => !v);
              }}
              style={[
                {
                  minHeight: 375,
                  borderRadius: 24,
                  borderWidth: 1.5,
                  borderColor: flipped ? tokens.primary : tokens.border,
                  backgroundColor: tokens.card,
                  padding: 18,
                  justifyContent: 'space-between',
                  gap: 12,
                },
                cardShadow,
              ]}
            >
              {/* Swipe Feedback Stamps */}
              <Animated.View
                pointerEvents="none"
                style={[
                  rememberBadgeStyle,
                  {
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    zIndex: 10,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: tokens.primary,
                    backgroundColor: tokens.primaryTint,
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    transform: [{ rotate: '-8deg' }],
                  },
                ]}
              >
                <Text
                  className="font-sans-bold text-xs uppercase"
                  style={{ color: tokens.primary }}
                >
                  ĐÃ NHỚ ✓
                </Text>
              </Animated.View>

              <Animated.View
                pointerEvents="none"
                style={[
                  retryBadgeStyle,
                  {
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    zIndex: 10,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: tokens.accent,
                    backgroundColor: isDark ? '#361B1A' : '#FDF2F1',
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    transform: [{ rotate: '8deg' }],
                  },
                ]}
              >
                <Text
                  className="font-sans-bold text-xs uppercase"
                  style={{ color: tokens.accent }}
                >
                  ÔN LẠI ↺
                </Text>
              </Animated.View>

              {/* Top Row */}
              <View className="flex-row items-center justify-between">
                <View className="flex-row flex-wrap items-center gap-1.5">
                  <View
                    style={{
                      borderRadius: 9999,
                      backgroundColor: tokens.warmSand,
                      paddingHorizontal: 11,
                      paddingVertical: 5,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-xs"
                      style={{ color: tokens.textPrimary }}
                    >
                      JLPT {current.item.level}
                    </Text>
                  </View>
                  {grammarTier && (
                    <Badge variant="matcha">
                      <Text>{grammarTier.label}</Text>
                    </Badge>
                  )}
                  {current.kind === 'vocab' && current.item.pitchPattern ? (
                    <Badge variant="outline">
                      <Text>Ngữ điệu [{current.item.pitchPattern}]</Text>
                    </Badge>
                  ) : null}
                </View>

                <SpeakButton
                  text={
                    current.kind === 'vocab'
                      ? current.item.word || current.item.reading
                      : current.item.pattern
                  }
                  audioUrl={
                    current.kind === 'vocab' ? current.item.audioUrl : null
                  }
                  options={{ jlptLevel: current.item.level }}
                  compact
                />
              </View>

              {/* Japanese Visual Scene Illustration */}
              <VocabSceneIllustration
                hintText={illustrationHint}
                kind={current.kind}
                variant="card"
              />

              {/* Card Front */}
              {current.kind === 'vocab' ? (
                <View className="items-center gap-1.5 py-2">
                  {current.item.reading !== current.item.word && (
                    <Text
                      className="font-jp text-base"
                      style={{ color: tokens.primary }}
                    >
                      {current.item.reading}
                    </Text>
                  )}
                  <Text
                    className="text-center font-jp-bold text-[38px] leading-tight"
                    style={{ color: tokens.textPrimary }}
                  >
                    {current.item.word}
                  </Text>
                  <View className="mt-1 flex-row flex-wrap items-center justify-center gap-1.5">
                    {current.item.romaji ? (
                      <Badge variant="outline">
                        <Text>{current.item.romaji}</Text>
                      </Badge>
                    ) : null}
                    {current.item.sinoVi ? (
                      <View
                        style={{
                          borderRadius: 9999,
                          backgroundColor: isDark ? '#5C442B' : '#63462D',
                          paddingHorizontal: 12,
                          paddingVertical: 4,
                        }}
                      >
                        <Text className="font-sans-bold text-[11px] uppercase tracking-wider text-white">
                          {current.item.sinoVi}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                </View>
              ) : (
                <View className="items-center gap-2.5 py-2">
                  <Text
                    className="text-center font-jp-bold text-[23px] leading-snug"
                    style={{ color: tokens.primary }}
                  >
                    {current.item.pattern}
                  </Text>
                  {parsedGrammar && parsedGrammar.formulaChips.length > 0 && (
                    <View className="flex-row flex-wrap justify-center gap-1.5">
                      {parsedGrammar.formulaChips.map((chip, i) => (
                        <View
                          key={i}
                          style={{
                            borderRadius: 10,
                            backgroundColor: tokens.formulaBg,
                            borderWidth: 1,
                            borderColor: tokens.border,
                            paddingHorizontal: 10,
                            paddingVertical: 5,
                          }}
                        >
                          <Text
                            className="font-jp-bold text-xs"
                            style={{ color: tokens.textPrimary }}
                          >
                            {chip}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              )}

              {/* Card Back Reveal OR Context Hint on Front */}
              {flipped ? (
                <Animated.View
                  entering={FadeIn.duration(170)}
                  className="gap-3"
                >
                  <View
                    style={{
                      borderTopWidth: 1,
                      borderStyle: 'dashed',
                      borderColor: tokens.border,
                    }}
                  />
                  <Text
                    className="text-center font-sans-bold text-[20px]"
                    style={{ color: tokens.textPrimary }}
                  >
                    {current.item.meaningVi}
                  </Text>

                  {current.kind === 'vocab' && vocabExamples.length > 0 ? (
                    <View className="gap-2">
                      {vocabExamples.map((ex, idx) => (
                        <View
                          key={idx}
                          style={{
                            borderRadius: 14,
                            backgroundColor: tokens.exampleBg,
                            borderLeftWidth: 3,
                            borderLeftColor: tokens.primary,
                            padding: 12,
                            gap: 4,
                          }}
                        >
                          <View className="flex-row items-center justify-between gap-2">
                            <Text
                              className="font-sans-bold text-[10px] uppercase tracking-wider"
                              style={{ color: tokens.primary }}
                            >
                              Ví dụ minh họa
                            </Text>
                            <SpeakButton text={ex.jp} compact size="sm" />
                          </View>
                          <Text
                            className="font-jp-bold text-[13px] leading-snug"
                            style={{ color: tokens.textPrimary }}
                          >
                            {ex.jp}
                          </Text>
                          <Text
                            className="text-xs leading-relaxed"
                            style={{ color: tokens.textSecondary }}
                          >
                            {ex.vi}
                          </Text>
                        </View>
                      ))}
                    </View>
                  ) : null}

                  {current.kind === 'vocab' &&
                    current.item.kanji &&
                    current.item.kanji.length > 0 && (
                      <View className="flex-row flex-wrap justify-center gap-1.5">
                        {current.item.kanji.slice(0, 4).map((k) => (
                          <Badge key={k.id} variant="matcha">
                            <Text>
                              {k.char} · {k.sinoVi} ({k.meaningVi})
                            </Text>
                          </Badge>
                        ))}
                      </View>
                    )}

                  {current.kind === 'grammar' && parsedGrammar ? (
                    <View className="gap-2">
                      <GrammarVisualDiagram
                        pattern={current.item.pattern}
                        structure={current.item.structure}
                        meaningVi={current.item.meaningVi}
                      />
                      {parsedGrammar.essenceSummary[0] ? (
                        <Text
                          className="text-center text-xs leading-relaxed"
                          style={{ color: tokens.textSecondary }}
                        >
                          {parsedGrammar.essenceSummary[0]}
                        </Text>
                      ) : null}
                      {grammarExamples.map((ex, idx) => (
                        <View
                          key={idx}
                          style={{
                            borderRadius: 14,
                            backgroundColor: tokens.exampleBg,
                            borderLeftWidth: 3,
                            borderLeftColor: tokens.primary,
                            padding: 11,
                            gap: 4,
                          }}
                        >
                          <View className="flex-row items-center justify-between gap-2">
                            <Text
                              className="flex-1 font-jp-bold text-xs leading-snug"
                              style={{ color: tokens.textPrimary }}
                            >
                              「{ex.jp}」
                            </Text>
                            <SpeakButton text={ex.jp} compact size="sm" />
                          </View>
                          <Text
                            className="text-xs"
                            style={{ color: tokens.textSecondary }}
                          >
                            {ex.vi}
                          </Text>
                        </View>
                      ))}
                    </View>
                  ) : null}
                </Animated.View>
              ) : (
                <View className="gap-2.5 pt-1">
                  {showFrontHint &&
                    ((current.kind === 'vocab' && vocabExamples[0]) ||
                      (current.kind === 'grammar' && grammarExamples[0])) && (
                      <View
                        style={{
                          borderRadius: 12,
                          backgroundColor: tokens.exampleBg,
                          borderLeftWidth: 3,
                          borderLeftColor: tokens.gold,
                          padding: 10,
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <Text
                          className="flex-1 font-jp-bold text-xs"
                          style={{ color: tokens.textPrimary }}
                        >
                          {current.kind === 'vocab'
                            ? vocabExamples[0]?.jp
                            : grammarExamples[0]?.jp}
                        </Text>
                        <SpeakButton
                          text={
                            current.kind === 'vocab'
                              ? vocabExamples[0]?.jp || ''
                              : grammarExamples[0]?.jp || ''
                          }
                          compact
                          size="sm"
                        />
                      </View>
                    )}

                  <View className="flex-row items-center justify-between gap-2">
                    <Text
                      className="flex-1 text-xs"
                      style={{ color: tokens.textSecondary }}
                    >
                      Chạm thẻ để lật xem nghĩa · Vuốt trái/phải
                    </Text>

                    {((current.kind === 'vocab' && vocabExamples[0]) ||
                      (current.kind === 'grammar' && grammarExamples[0])) && (
                      <Pressable
                        testID="flashcard-hint-button"
                        accessibilityRole="button"
                        accessibilityLabel="Xem gợi ý câu ví dụ"
                        onPress={(e) => {
                          e?.stopPropagation?.();
                          hapticLight();
                          setShowFrontHint((v) => !v);
                        }}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 4,
                          borderRadius: 9999,
                          backgroundColor: tokens.goldTint,
                          paddingHorizontal: 10,
                          paddingVertical: 5,
                        }}
                      >
                        <Lightbulb size={13} color={tokens.gold} />
                        <Text
                          className="font-sans-bold text-[11px]"
                          style={{ color: isDark ? '#F5C469' : '#7D5411' }}
                        >
                          {showFrontHint ? 'Ẩn câu' : 'Gợi ý ví dụ'}
                        </Text>
                      </Pressable>
                    )}
                  </View>
                </View>
              )}
            </Pressable>
          </Animated.View>
        </GestureDetector>
      </View>

      {/* Requeue vs Mastered Buttons */}
      <View className="flex-row gap-3">
        <Pressable
          testID="flashcard-retry-button"
          accessibilityRole="button"
          accessibilityLabel="Ôn lại sau"
          onPress={() => advanceDeck(false)}
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#F3CFCC',
            backgroundColor: isDark ? '#361B1A' : '#FDF2F1',
            paddingVertical: 13,
          }}
        >
          <RotateCcw size={16} color={tokens.accent} />
          <Text
            className="font-sans-bold text-sm"
            style={{ color: tokens.accent }}
          >
            Ôn lại sau
          </Text>
        </Pressable>

        <Pressable
          testID="flashcard-known-button"
          accessibilityRole="button"
          accessibilityLabel="Đã nhớ"
          onPress={() => advanceDeck(true)}
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#BDDFD0',
            backgroundColor: isDark ? '#163026' : '#E8F2EE',
            paddingVertical: 13,
          }}
        >
          <Check size={17} color={tokens.primary} strokeWidth={2.5} />
          <Text
            className="font-sans-bold text-sm"
            style={{ color: tokens.primary }}
          >
            Đã nhớ
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

