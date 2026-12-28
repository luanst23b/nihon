import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import {
  BookOpen,
  CheckCircle2,
  Flame,
  Layers,
  Lightbulb,
  LogIn,
  Mic,
  PlusCircle,
  SlidersHorizontal,
  Target,
  X,
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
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
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { StudyFlashcardDeck } from '@/src/components/study/StudyFlashcardDeck';
import { VocabSceneIllustration } from '@/src/components/study/VocabSceneIllustration';
import { Badge, Button, Card, Progress, Text } from '@/src/components/ui';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import {
  hapticError,
  hapticLight,
  hapticSelection,
  hapticSuccess,
} from '@/src/lib/haptics';
import {
  formatIntervalLabel,
  previewFsrsIntervalDays,
  type Sm2Quality,
} from '@/src/lib/srs';
import { resolveVocabularyExamples } from '@/src/lib/vocab-examples';
import { useAuthStore } from '@/src/stores/auth-store';
import { useProPromptStore } from '@/src/stores/pro-prompt-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

type StudyTab = 'vocab_srs' | 'vocab_free' | 'grammar_flash';

const PASTEL_RATINGS: {
  quality: Sm2Quality;
  label: string;
  bgLight: string;
  bgDark: string;
  borderLight: string;
  textLight: string;
  textDark: string;
}[] = [
  {
    quality: 0,
    label: 'Quên',
    bgLight: '#FDF2F1',
    bgDark: '#361B1A',
    borderLight: '#F3CFCC',
    textLight: '#C83E37',
    textDark: '#F28B82',
  },
  {
    quality: 3,
    label: 'Khó',
    bgLight: '#FEF7E0',
    bgDark: '#332813',
    borderLight: '#F2DFA8',
    textLight: '#9E6C19',
    textDark: '#F5C469',
  },
  {
    quality: 4,
    label: 'Tốt',
    bgLight: '#E8F2EE',
    bgDark: '#163026',
    borderLight: '#BDDFD0',
    textLight: '#1F5E4B',
    textDark: '#5EC4A0',
  },
  {
    quality: 5,
    label: 'Dễ',
    bgLight: '#EDF4FC',
    bgDark: '#1A283A',
    borderLight: '#C4DBF7',
    textLight: '#1E52A8',
    textDark: '#82B4F5',
  },
];

export default function SrsTabScreen() {
  const { tab: routeTab } = useLocalSearchParams<{ tab?: string }>();
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();

  const [studyTab, setStudyTab] = useState<StudyTab>(
    routeTab === 'grammar' ? 'grammar_flash' : 'vocab_srs',
  );
  const [freeLevel, setFreeLevel] = useState<JlptLevel>(
    user?.jlptLevel ?? 'N5',
  );

  useEffect(() => {
    if (routeTab === 'grammar') setStudyTab('grammar_flash');
  }, [routeTab]);

  useEffect(() => {
    if (user?.jlptLevel) setFreeLevel(user.jlptLevel);
  }, [user?.jlptLevel]);

  const [flipped, setFlipped] = useState(false);
  const [showSrsHint, setShowSrsHint] = useState(false);
  const [inSession, setInSession] = useState(true);
  const [reviewedInRun, setReviewedInRun] = useState(0);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const translateX = useSharedValue(0);

  const [refreshingSrs, setRefreshingSrs] = useState(false);

  const {
    data: dueCardsRaw = [],
    isLoading,
    refetch: refetchDueCards,
  } = useQuery({
    queryKey: ['srs-due', user?.id],
    queryFn: () => haruApi.getDueCards(20),
    enabled: Boolean(user?.id),
  });
  const dueCards = Array.isArray(dueCardsRaw) ? dueCardsRaw : [];

  const { data: progressSummary, refetch: refetchSrsProgress } = useQuery({
    queryKey: ['progress-summary', user?.id],
    queryFn: () => haruApi.getProgressSummary(),
    enabled: Boolean(user?.id),
  });

  const { data: srsForecast } = useQuery({
    queryKey: ['srs-forecast', user?.id],
    queryFn: () => haruApi.getSrsForecast(),
    enabled: Boolean(user?.id) && studyTab === 'vocab_srs',
  });

  const {
    data: freeVocabEnvelope,
    isLoading: loadingFreeVocab,
    refetch: refetchFreeVocab,
  } = useQuery({
    queryKey: ['flashcard-vocab', freeLevel],
    queryFn: () => haruApi.getVocabulary({ level: freeLevel, limit: 30 }),
    enabled: studyTab === 'vocab_free',
  });

  const {
    data: grammarEnvelope,
    isLoading: loadingGrammar,
    refetch: refetchGrammar,
  } = useQuery({
    queryKey: ['flashcard-grammar', freeLevel],
    queryFn: () => haruApi.getGrammar({ level: freeLevel, limit: 30 }),
    enabled: studyTab === 'grammar_flash',
  });

  const handleRefreshSrs = async () => {
    hapticLight();
    setRefreshingSrs(true);
    try {
      await Promise.all([
        user?.id ? refetchDueCards() : Promise.resolve(),
        user?.id ? refetchSrsProgress() : Promise.resolve(),
        studyTab === 'vocab_free' ? refetchFreeVocab() : Promise.resolve(),
        studyTab === 'grammar_flash' ? refetchGrammar() : Promise.resolve(),
      ]);
    } finally {
      setRefreshingSrs(false);
    }
  };

  const currentCard = dueCards[0];
  const sessionTotal = Math.max(
    dueCards.length + reviewedInRun,
    dueCards.length,
    1,
  );

  const reviewMutation = useMutation({
    mutationFn: ({ vocabId, quality }: { vocabId: string; quality: Sm2Quality }) =>
      haruApi.reviewSrsCard(vocabId, quality),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['srs-due'] });
      void queryClient.invalidateQueries({ queryKey: ['progress-summary'] });
    },
  });

  const enrollLevelMutation = useMutation({
    mutationFn: () => haruApi.enrollLevelSrs(user?.jlptLevel ?? 'N5'),
    onSuccess: (res) => {
      hapticSuccess();
      setInSession(true);
      setStatusNotice(`Đã nạp thêm ${res.enrolled} thẻ ${user?.jlptLevel ?? 'N5'}!`);
      void queryClient.invalidateQueries({ queryKey: ['srs-due'] });
    },
    onError: (err) => {
      hapticError();
      if (err instanceof Error && /pro/i.test(err.message)) {
        useProPromptStore.getState().openProPrompt({
          title: `Mở khóa kho từ vựng ${user?.jlptLevel ?? 'N3–N1'}`,
          description:
            'Kho từ vựng mở rộng N3 → N1 vào lịch ôn FSRS-5 dành riêng cho thành viên Haru Pro.',
          featureTag: `SRS ${user?.jlptLevel ?? 'PRO'}`,
        });
      }
    },
  });

  const submitGrade = (quality: Sm2Quality) => {
    if (!currentCard || reviewMutation.isPending) return;
    if (quality === 0) hapticError();
    else hapticSuccess();

    setFlipped(false);
    setShowSrsHint(false);
    setReviewedInRun((n) => n + 1);
    translateX.value = 0;
    reviewMutation.mutate({ vocabId: currentCard.vocabId, quality });
  };

  const handleToggleReveal = () => {
    hapticLight();
    setFlipped((v) => !v);
  };

  const panGesture = Gesture.Pan()
    .enabled(
      Boolean(studyTab === 'vocab_srs' && currentCard && inSession),
    )
    .onUpdate((e) => {
      translateX.value = e.translationX;
    })
    .onEnd((e) => {
      if (Math.abs(e.translationX) > 95) {
        const dir = e.translationX > 0 ? 1 : -1;
        const quality: Sm2Quality = dir > 0 ? 4 : 0;
        translateX.value = withTiming(
          dir * 360,
          { duration: 170 },
          (finished) => {
            if (finished) {
              runOnJS(submitGrade)(quality);
            }
          },
        );
      } else {
        translateX.value = withSpring(0, { damping: 16, stiffness: 180 });
      }
    });

  const containerStyle = useAnimatedStyle(() => {
    const rotateZ = interpolate(translateX.value, [-180, 0, 180], [-7, 0, 7]);
    return {
      transform: [
        { translateX: translateX.value },
        { rotateZ: `${rotateZ}deg` },
      ],
    };
  });

  const srsGoodBadgeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [18, 90], [0, 1], Extrapolation.CLAMP),
  }));

  const srsForgetBadgeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-90, -18], [1, 0], Extrapolation.CLAMP),
  }));

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;
  const newCardsCount = dueCards.filter(
    (c) => (c.reps ?? c.repetitions ?? 0) === 0,
  ).length;

  // Active FSRS Vocabulary Session (Mockup #9)
  if (
    studyTab === 'vocab_srs' &&
    user &&
    !isLoading &&
    currentCard &&
    inSession
  ) {
    const cardProgress = Math.round(
      ((reviewedInRun + 1) / Math.max(1, sessionTotal)) * 100,
    );
    const srsExamples = resolveVocabularyExamples(currentCard.vocabulary);
    const srsHintText = `${currentCard.vocabulary.word} ${currentCard.vocabulary.meaningVi} ${currentCard.vocabulary.sinoVi ?? ''}`;

    return (
      <SafeAreaView
        edges={['top']}
        className="flex-1"
        style={{ backgroundColor: tokens.background }}
      >
        <View className="flex-1 justify-between px-4 pb-5 pt-2">
          <View className="flex-row items-center gap-3">
            <Pressable
              onPress={() => {
                hapticLight();
                setInSession(false);
              }}
              style={[
                {
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: tokens.card,
                  borderWidth: 1,
                  borderColor: tokens.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                },
                cardShadow,
              ]}
            >
              <X size={19} color={tokens.textPrimary} />
            </Pressable>

            <View className="flex-1 items-center gap-1.5">
              <Text
                className="font-sans-bold text-sm"
                style={{ color: tokens.textPrimary }}
              >
                {reviewedInRun + 1} / {sessionTotal}
              </Text>
              <Progress value={cardProgress} className="h-2" />
            </View>

            <Pressable
              onPress={() => {
                hapticLight();
                enrollLevelMutation.mutate();
              }}
              style={[
                {
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: tokens.card,
                  borderWidth: 1,
                  borderColor: tokens.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                },
                cardShadow,
              ]}
            >
              <SlidersHorizontal size={18} color={tokens.textPrimary} />
            </Pressable>
          </View>

          <View className="my-4 flex-1 justify-center">
            <View className="relative">
              <View
                style={{
                  position: 'absolute',
                  left: 14,
                  right: 14,
                  bottom: -10,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: tokens.card,
                  borderWidth: 1,
                  borderColor: tokens.border,
                  opacity: 0.75,
                }}
              />
              <View
                style={{
                  position: 'absolute',
                  left: 26,
                  right: 26,
                  bottom: -18,
                  height: 36,
                  borderRadius: 20,
                  backgroundColor: tokens.card,
                  borderWidth: 1,
                  borderColor: tokens.border,
                  opacity: 0.45,
                }}
              />

              <GestureDetector gesture={panGesture}>
                <Animated.View style={containerStyle}>
                  <Pressable
                    testID="srs-card-pressable"
                    accessibilityRole="button"
                    accessibilityLabel={
                      flipped
                        ? 'Thẻ ôn SRS đang mở đáp án'
                        : 'Thẻ ôn SRS, chạm để xem nghĩa và ví dụ'
                    }
                    onPress={handleToggleReveal}
                    style={[
                      {
                        minHeight: 400,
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
                    <Animated.View
                      pointerEvents="none"
                      style={[
                        srsGoodBadgeStyle,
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
                        TỐT ✓
                      </Text>
                    </Animated.View>

                    <Animated.View
                      pointerEvents="none"
                      style={[
                        srsForgetBadgeStyle,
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
                        QUÊN ↺
                      </Text>
                    </Animated.View>

                    <View className="flex-row items-center justify-between">
                      <View className="flex-row flex-wrap items-center gap-1.5">
                        <View
                          style={{
                            borderRadius: 9999,
                            backgroundColor: tokens.warmSand,
                            paddingHorizontal: 12,
                            paddingVertical: 5,
                          }}
                        >
                          <Text
                            className="font-sans-bold text-xs"
                            style={{ color: tokens.textPrimary }}
                          >
                            JLPT {currentCard.vocabulary.level}
                          </Text>
                        </View>
                        {currentCard.vocabulary.pitchPattern ? (
                          <Badge variant="outline">
                            <Text>
                              Ngữ điệu [{currentCard.vocabulary.pitchPattern}]
                            </Text>
                          </Badge>
                        ) : null}
                      </View>
                      <SpeakButton
                        text={
                          currentCard.vocabulary.word ||
                          currentCard.vocabulary.reading
                        }
                        compact
                      />
                    </View>

                    <VocabSceneIllustration
                      hintText={srsHintText}
                      kind="vocab"
                      variant="card"
                    />

                    <View className="items-center gap-1.5 py-2">
                      {currentCard.vocabulary.reading !==
                        currentCard.vocabulary.word && (
                        <Text
                          className="font-jp text-base"
                          style={{ color: tokens.primary }}
                        >
                          {currentCard.vocabulary.reading}
                        </Text>
                      )}
                      <Text
                        className="text-center font-jp-bold text-[42px] leading-tight"
                        style={{ color: tokens.textPrimary }}
                      >
                        {currentCard.vocabulary.word}
                      </Text>

                      <View className="mt-1 flex-row flex-wrap items-center justify-center gap-1.5">
                        {currentCard.vocabulary.romaji ? (
                          <Badge variant="outline">
                            <Text>{currentCard.vocabulary.romaji}</Text>
                          </Badge>
                        ) : null}
                        {currentCard.vocabulary.sinoVi ? (
                          <View
                            style={{
                              borderRadius: 9999,
                              backgroundColor: isDark ? '#5C442B' : '#63462D',
                              paddingHorizontal: 14,
                              paddingVertical: 4,
                            }}
                          >
                            <Text className="font-sans-bold text-[11px] uppercase tracking-wide text-white">
                              {currentCard.vocabulary.sinoVi}
                            </Text>
                          </View>
                        ) : null}
                      </View>
                    </View>

                    {flipped ? (
                      <Animated.View
                        entering={FadeIn.duration(180)}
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
                          className="text-center font-sans-bold text-[22px]"
                          style={{ color: tokens.textPrimary }}
                        >
                          {currentCard.vocabulary.meaningVi}
                        </Text>
                        {srsExamples.length > 0 && (
                          <View className="gap-2">
                            {srsExamples.map((ex, idx) => (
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
                                  className="font-jp-bold text-sm leading-snug"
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
                        )}
                        {currentCard.vocabulary.kanji &&
                          currentCard.vocabulary.kanji.length > 0 && (
                            <View className="flex-row flex-wrap justify-center gap-1.5">
                              {currentCard.vocabulary.kanji.slice(0, 4).map((k) => (
                                <Badge key={k.id} variant="matcha">
                                  <Text>
                                    {k.char} · {k.sinoVi} ({k.meaningVi})
                                  </Text>
                                </Badge>
                              ))}
                            </View>
                          )}
                      </Animated.View>
                    ) : (
                      <View className="gap-2.5 pt-2">
                        {showSrsHint && srsExamples[0] && (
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
                              {srsExamples[0].jp}
                            </Text>
                            <SpeakButton
                              text={srsExamples[0].jp}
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
                            Chạm thẻ để xem nghĩa · Vuốt trái/phải để đánh giá
                          </Text>
                          {srsExamples[0] && (
                            <Pressable
                              onPress={(e) => {
                                e.stopPropagation();
                                hapticLight();
                                setShowSrsHint((v) => !v);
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
                                style={{
                                  color: isDark ? '#F5C469' : '#7D5411',
                                }}
                              >
                                {showSrsHint ? 'Ẩn câu' : 'Gợi ý ví dụ'}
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
          </View>

          <View className="flex-row gap-2">
            {PASTEL_RATINGS.map((r) => {
              const days = previewFsrsIntervalDays(currentCard, r.quality);
              const subLabel =
                r.quality === 0
                  ? '1 phút'
                  : r.quality === 3 && days <= 1
                    ? '10 phút'
                    : formatIntervalLabel(days);

              return (
                <Pressable
                  key={r.quality}
                  disabled={reviewMutation.isPending}
                  onPress={() => submitGrade(r.quality)}
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 16,
                    borderWidth: 1,
                    borderColor: isDark
                      ? 'rgba(255,255,255,0.08)'
                      : r.borderLight,
                    backgroundColor: isDark ? r.bgDark : r.bgLight,
                    paddingVertical: 11,
                    gap: 2,
                  }}
                >
                  <Text
                    className="font-sans-bold text-sm"
                    style={{ color: isDark ? r.textDark : r.textLight }}
                  >
                    {r.label}
                  </Text>
                  <Text
                    className="font-sans-medium text-[11px]"
                    style={{ color: isDark ? r.textDark : r.textLight }}
                  >
                    {subLabel}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshingSrs}
            onRefresh={() => void handleRefreshSrs()}
            tintColor={tokens.primary}
            colors={[tokens.primary]}
          />
        }
        contentContainerStyle={{ padding: 16, paddingBottom: 112, gap: 15 }}
      >
        <View className="flex-row items-center justify-between pt-1">
          <View className="flex-1 pr-2">
            <Text
              className="font-sans-bold text-[24px] tracking-tight"
              style={{ color: tokens.textPrimary }}
            >
              Ôn tập &amp; Flashcard
            </Text>
            <Text
              className="mt-0.5 text-xs"
              style={{ color: tokens.textSecondary }}
            >
              Thẻ từ vựng SRS &amp; mẫu ngữ pháp N5 → N1
            </Text>
          </View>

          <Pressable
            onPress={() => {
              hapticLight();
              setStudyTab('vocab_srs');
              if (user) {
                if (dueCards.length > 0) setInSession(true);
                else enrollLevelMutation.mutate();
              } else {
                router.push('/(auth)/login');
              }
            }}
            style={[
              {
                width: 42,
                height: 42,
                borderRadius: 21,
                borderWidth: 1,
                borderColor: tokens.border,
                backgroundColor: tokens.card,
                alignItems: 'center',
                justifyContent: 'center',
              },
              cardShadow,
            ]}
          >
            <SlidersHorizontal size={18} color={tokens.textPrimary} />
          </Pressable>
        </View>

        {/* 3-Tab Study Selector: SRS Hàng ngày | Thẻ Từ vựng | Thẻ Ngữ pháp */}
        <View
          style={{
            flexDirection: 'row',
            borderRadius: 9999,
            backgroundColor: tokens.warmSand,
            padding: 4,
            gap: 4,
          }}
        >
          {[
            { key: 'vocab_srs' as const, label: 'SRS Hôm nay', icon: Layers },
            {
              key: 'vocab_free' as const,
              label: 'Thẻ Từ vựng',
              icon: BookOpen,
            },
            {
              key: 'grammar_flash' as const,
              label: 'Thẻ Ngữ pháp',
              icon: CheckCircle2,
            },
          ].map((tabItem) => {
            const active = studyTab === tabItem.key;
            return (
              <Pressable
                key={tabItem.key}
                onPress={() => {
                  hapticSelection();
                  setStudyTab(tabItem.key);
                }}
                style={[
                  {
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 9999,
                    paddingVertical: 9,
                    backgroundColor: active ? tokens.card : 'transparent',
                  },
                  active ? cardShadow : undefined,
                ]}
              >
                <Text
                  numberOfLines={1}
                  className="font-sans-bold text-[11px]"
                  style={{
                    color: active ? tokens.textPrimary : tokens.textSecondary,
                  }}
                >
                  {tabItem.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {studyTab === 'vocab_srs' ? (
          <>
            {/* 3-Column Metrics Bar */}
            <View
              style={[
                {
                  flexDirection: 'row',
                  borderRadius: 18,
                  borderWidth: 1,
                  borderColor: tokens.border,
                  backgroundColor: tokens.card,
                  paddingVertical: 15,
                },
                cardShadow,
              ]}
            >
              <View className="flex-1 items-center gap-0.5">
                <Text
                  className="font-sans-bold text-[22px]"
                  style={{ color: tokens.textPrimary }}
                >
                  {user ? dueCards.length : 0}
                </Text>
                <Text
                  className="text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Cần ôn
                </Text>
              </View>

              <View style={{ width: 1, backgroundColor: tokens.border }} />

              <View className="flex-1 items-center gap-0.5">
                <Text
                  className="font-sans-bold text-[22px]"
                  style={{ color: tokens.textPrimary }}
                >
                  {user ? newCardsCount : 0}
                </Text>
                <Text
                  className="text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Thẻ mới
                </Text>
              </View>

              <View style={{ width: 1, backgroundColor: tokens.border }} />

              <View className="flex-1 items-center gap-0.5">
                <View className="flex-row items-center gap-1">
                  <Text
                    className="font-sans-bold text-[22px]"
                    style={{ color: tokens.textPrimary }}
                  >
                    {progressSummary?.streakDays ?? user?.streakDays ?? 0}
                  </Text>
                  <Flame size={17} color="#E66424" fill="#F28B30" />
                </View>
                <Text
                  className="text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Chuỗi ngày
                </Text>
              </View>
            </View>

            {user && srsForecast && srsForecast.totalCards > 0 && (
              <Card className="gap-3 p-4">
                <View className="flex-row items-center justify-between gap-2">
                  <View className="flex-row items-center gap-2">
                    <Target size={16} color={tokens.primary} />
                    <Text
                      className="font-sans-bold text-sm"
                      style={{ color: tokens.textPrimary }}
                    >
                      Dự báo trí nhớ 7 ngày
                    </Text>
                  </View>
                  <Badge
                    variant={srsForecast.leechCount > 0 ? 'hanko' : 'matcha'}
                  >
                    <Text>
                      Nhớ {srsForecast.todayRetentionPct}%
                      {srsForecast.leechCount > 0
                        ? ` · ${srsForecast.leechCount} thẻ khó`
                        : ''}
                    </Text>
                  </Badge>
                </View>

                <Text
                  className="text-xs leading-relaxed"
                  style={{ color: tokens.textSecondary }}
                >
                  {srsForecast.adviceVi}
                </Text>

                <View className="flex-row items-end justify-between gap-1.5 pt-1">
                  {srsForecast.forecastDays.slice(0, 7).map((day) => {
                    const maxDue = Math.max(
                      10,
                      ...srsForecast.forecastDays.map((d) => d.dueCount),
                    );
                    const barHeight = Math.max(
                      8,
                      Math.round((day.dueCount / maxDue) * 34),
                    );
                    return (
                      <View
                        key={day.dateKey}
                        className="flex-1 items-center gap-1"
                      >
                        <Text
                          className="font-sans-bold text-[10px]"
                          style={{ color: tokens.textSecondary }}
                        >
                          {day.dueCount}
                        </Text>
                        <View
                          style={{
                            width: 14,
                            height: barHeight,
                            borderRadius: 6,
                            backgroundColor:
                              day.dayOffset === 0
                                ? tokens.primary
                                : tokens.border,
                          }}
                        />
                        <Text
                          className="text-[10px]"
                          style={{ color: tokens.textSecondary }}
                        >
                          {day.dayOffset === 0 ? 'Nay' : `+${day.dayOffset}N`}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </Card>
            )}

            {statusNotice && (
              <View
                className="rounded-2xl px-4 py-2.5"
                style={{
                  backgroundColor: tokens.primaryTint,
                  borderWidth: 1,
                  borderColor: tokens.primary,
                }}
              >
                <Text
                  className="font-sans-medium text-xs"
                  style={{ color: tokens.primary }}
                >
                  {statusNotice}
                </Text>
              </View>
            )}

            {!user ? (
              <Card className="items-center gap-3.5 p-6">
                <Text variant="h3" className="text-center">
                  Đăng nhập để đồng bộ lịch ôn tập
                </Text>
                <Text
                  variant="muted"
                  className="text-center text-xs leading-relaxed"
                >
                  Hoặc chuyển sang tab Thẻ Từ vựng / Thẻ Ngữ pháp phía trên để
                  luyện ngay không cần đăng nhập.
                </Text>
                <Button
                  variant="default"
                  className="rounded-full px-6"
                  onPress={() => router.push('/(auth)/login')}
                >
                  <LogIn size={16} color="#FFFFFF" />
                  <Text>Đăng nhập ngay</Text>
                </Button>
              </Card>
            ) : isLoading ? (
              <View className="items-center py-14">
                <ActivityIndicator size="large" color={tokens.primary} />
              </View>
            ) : dueCards.length > 0 ? (
              <Card className="items-center gap-3.5 p-6">
                <View
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 30,
                    backgroundColor: tokens.primaryTint,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CheckCircle2 size={30} color={tokens.primary} />
                </View>
                <Text
                  className="text-center font-sans-bold text-[19px]"
                  style={{ color: tokens.textPrimary }}
                >
                  Có {dueCards.length} thẻ sẵn sàng ôn tập
                </Text>
                <Text
                  variant="muted"
                  className="text-center text-xs leading-relaxed"
                >
                  Chạm để lật mặt sau và giữ thói quen ghi nhớ từ vựng mỗi ngày.
                </Text>
                <Button
                  variant="default"
                  className="w-full rounded-full"
                  onPress={() => {
                    hapticLight();
                    setInSession(true);
                  }}
                >
                  <Text>Bắt đầu ôn {dueCards.length} thẻ ngay</Text>
                </Button>
              </Card>
            ) : (
              <Card className="items-center gap-3.5 p-6">
                <View
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: 31,
                    backgroundColor: tokens.primaryTint,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CheckCircle2 size={32} color={tokens.primary} />
                </View>
                <Text
                  className="text-center font-sans-bold text-[20px]"
                  style={{ color: tokens.textPrimary }}
                >
                  Tuyệt vời! Hôm nay đã xong
                </Text>
                <Text
                  variant="muted"
                  className="text-center text-xs leading-relaxed"
                >
                  Bạn đã hoàn thành toàn bộ thẻ đến hạn. Nạp thêm từ mới để duy
                  trì đà học nhé.
                </Text>
                <Button
                  variant="default"
                  className="w-full rounded-full"
                  loading={enrollLevelMutation.isPending}
                  onPress={() => enrollLevelMutation.mutate()}
                >
                  <PlusCircle size={17} color="#FFFFFF" />
                  <Text>Nạp thêm 20 từ {user.jlptLevel}</Text>
                </Button>
              </Card>
            )}

            {/* Quick Practice Launchers: 2 Square Bento Cards */}
            <View className="gap-3 pt-1">
              <Text
                className="font-sans-bold text-[18px]"
                style={{ color: tokens.textPrimary }}
              >
                Luyện phản xạ nhanh
              </Text>

              <View className="flex-row gap-3">
                <Pressable
                  onPress={() => {
                    hapticLight();
                    router.push('/ai-tutor');
                  }}
                  style={[
                    {
                      flex: 1,
                      borderRadius: 18,
                      borderWidth: 1,
                      borderColor: tokens.border,
                      backgroundColor: tokens.card,
                      padding: 15,
                      gap: 12,
                    },
                    cardShadow,
                  ]}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      backgroundColor: tokens.accent,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Mic size={20} color="#FFFFFF" />
                  </View>
                  <View className="gap-0.5">
                    <Text
                      className="font-sans-bold text-[15px]"
                      style={{ color: tokens.textPrimary }}
                    >
                      Gia sư AI
                    </Text>
                    <Text
                      numberOfLines={1}
                      className="text-xs"
                      style={{ color: tokens.textSecondary }}
                    >
                      Nói trực tiếp 1-1
                    </Text>
                  </View>
                </Pressable>

                <Pressable
                  onPress={() => {
                    hapticLight();
                    router.push(`/quiz/adaptive/${user?.jlptLevel ?? 'N5'}`);
                  }}
                  style={[
                    {
                      flex: 1,
                      borderRadius: 18,
                      borderWidth: 1,
                      borderColor: tokens.border,
                      backgroundColor: tokens.card,
                      padding: 15,
                      gap: 12,
                    },
                    cardShadow,
                  ]}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      backgroundColor: '#5B9D7B',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Target size={20} color="#FFFFFF" />
                  </View>
                  <View className="gap-0.5">
                    <Text
                      className="font-sans-bold text-[15px]"
                      style={{ color: tokens.textPrimary }}
                    >
                      Thi thích ứng
                    </Text>
                    <Text
                      numberOfLines={1}
                      className="text-xs"
                      style={{ color: tokens.textSecondary }}
                    >
                      Đề JLPT thông minh
                    </Text>
                  </View>
                </Pressable>
              </View>
            </View>
          </>
        ) : (
          /* Free Vocabulary OR Grammar Flashcards by JLPT Level */
          <>
            <View className="flex-row gap-2">
              {ALL_JLPT_LEVELS.map((lvl) => {
                const active = lvl === freeLevel;
                return (
                  <Pressable
                    key={lvl}
                    onPress={() => {
                      hapticSelection();
                      setFreeLevel(lvl);
                    }}
                    style={[
                      {
                        flex: 1,
                        alignItems: 'center',
                        borderRadius: 9999,
                        borderWidth: active ? 0 : 1,
                        borderColor: tokens.border,
                        backgroundColor: active ? tokens.primary : tokens.card,
                        paddingVertical: 8,
                      },
                      !active ? cardShadow : undefined,
                    ]}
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
            </View>

            {(studyTab === 'vocab_free' ? loadingFreeVocab : loadingGrammar) ? (
              <View className="items-center py-14">
                <ActivityIndicator size="large" color={tokens.primary} />
              </View>
            ) : studyTab === 'vocab_free' ? (
              <StudyFlashcardDeck
                mode="vocab"
                vocabItems={
                  Array.isArray(freeVocabEnvelope?.data)
                    ? freeVocabEnvelope.data
                    : []
                }
              />
            ) : (
              <StudyFlashcardDeck
                mode="grammar"
                grammarItems={
                  Array.isArray(grammarEnvelope?.data)
                    ? grammarEnvelope.data
                    : []
                }
              />
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
