import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import {
  BookmarkPlus,
  CheckCircle2,
  Eye,
  EyeOff,
  Layers,
  MessageCircle,
  Pause,
  Play,
} from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import {
  HaruAvatar,
  resolveSpeakerAvatarUri,
} from '@/src/components/study/HaruAvatar';
import { GrammarVisualDiagram } from '@/src/components/study/GrammarVisualDiagram';
import { HaruCelebrationModal } from '@/src/components/study/HaruCelebrationModal';
import { ProGateCard } from '@/src/components/study/ProGateCard';
import { RubyText } from '@/src/components/study/RubyText';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { StudyFlashcardDeck } from '@/src/components/study/StudyFlashcardDeck';
import { VocabCheckpointCard } from '@/src/components/study/VocabCheckpointCard';
import { VocabSceneIllustration } from '@/src/components/study/VocabSceneIllustration';
import {
  Badge,
  Button,
  Card,
  Progress,
  Text,
} from '@/src/components/ui';
import { speakJapaneseText, stopJapaneseSpeech } from '@/src/lib/audio';
import { parseGrammarGuide } from '@/src/lib/grammar-parser';
import { getGrammarTierMeta } from '@/src/lib/grammar-tier';
import {
  hapticError,
  hapticLight,
  hapticSelection,
  hapticSuccess,
} from '@/src/lib/haptics';
import {
  buildTieredLessonExercises,
  type ExerciseDifficulty,
} from '@/src/lib/lesson-exercises';
import { stripRubyMarkup } from '@/src/lib/ruby';
import { resolveVocabularyExamples } from '@/src/lib/vocab-examples';
import { useAuthStore } from '@/src/stores/auth-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { LessonCelebration } from '@/src/types';

type LessonSection =
  | 'vocab'
  | 'grammar'
  | 'exercises'
  | 'flashcard'
  | 'dialogue'
  | 'reading';

const SECTIONS: { key: LessonSection; label: string }[] = [
  { key: 'vocab', label: 'Từ vựng' },
  { key: 'grammar', label: 'Ngữ pháp' },
  { key: 'exercises', label: 'Bài tập' },
  { key: 'flashcard', label: 'Flashcard' },
  { key: 'dialogue', label: 'Hội thoại' },
  { key: 'reading', label: 'Bài đọc' },
];

const SPEEDS = [1.0, 1.2, 0.8] as const;

export default function LessonDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();

  const [section, setSection] = useState<LessonSection>('vocab');
  const [flashcardMode, setFlashcardMode] = useState<'vocab' | 'grammar'>(
    'vocab',
  );
  const [showFurigana, setShowFurigana] = useState(true);
  const [expandedGrammarIds, setExpandedGrammarIds] = useState<
    Record<string, boolean>
  >({});
  const [exerciseFilter, setExerciseFilter] = useState<
    'ALL' | ExerciseDifficulty
  >('ALL');
  const [exerciseAnswers, setExerciseAnswers] = useState<
    Record<string, string>
  >({});
  const [exerciseVerdicts, setExerciseVerdicts] = useState<
    Record<
      string,
      { isCorrect: boolean; correctAnswer: string; explanation: string }
    >
  >({});
  const [celebration, setCelebration] = useState<LessonCelebration | null>(
    null,
  );
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Full-dialogue scene player state
  const [playingSceneId, setPlayingSceneId] = useState<string | null>(null);
  const [playingLineIdx, setPlayingLineIdx] = useState<number>(-1);
  const [speedIdx, setSpeedIdx] = useState<number>(0);
  const playSessionRef = useRef<number>(0);

  const playbackRate = SPEEDS[speedIdx];

  useEffect(() => {
    return () => {
      playSessionRef.current += 1;
      stopJapaneseSpeech();
    };
  }, []);

  const stopDialoguePlayback = () => {
    playSessionRef.current += 1;
    setPlayingSceneId(null);
    setPlayingLineIdx(-1);
    stopJapaneseSpeech();
  };

  const toggleScenePlayback = async (
    sceneId: string,
    lines: {
      segments: { text: string }[];
      gender?: 'female' | 'male';
    }[],
  ) => {
    hapticLight();
    if (playingSceneId === sceneId) {
      stopDialoguePlayback();
      return;
    }

    const runId = ++playSessionRef.current;
    setPlayingSceneId(sceneId);

    for (let i = 0; i < lines.length; i += 1) {
      if (playSessionRef.current !== runId) break;
      setPlayingLineIdx(i);
      const lineText = lines[i].segments.map((s) => s.text).join('');
      await speakJapaneseText(lineText, {
        gender: lines[i].gender ?? 'female',
        rate: playbackRate,
      });
    }

    if (playSessionRef.current === runId) {
      setPlayingSceneId(null);
      setPlayingLineIdx(-1);
    }
  };

  const togglePassagePlayback = async (paragraphs: { jp: string }[]) => {
    hapticLight();
    if (playingSceneId === '__reading__') {
      stopDialoguePlayback();
      return;
    }

    const joined = stripRubyMarkup(
      paragraphs.map((p) => p.jp.trim()).join(''),
    );
    const sentences = (joined.match(/[^。！？\n]+[。！？]?/g) ?? [joined])
      .map((s) => s.trim())
      .filter(Boolean);

    const runId = ++playSessionRef.current;
    setPlayingSceneId('__reading__');

    for (const s of sentences) {
      if (playSessionRef.current !== runId) break;
      await speakJapaneseText(s, { rate: playbackRate });
    }

    if (playSessionRef.current === runId) {
      setPlayingSceneId(null);
    }
  };

  const {
    data: lesson,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['lesson', slug, user?.id],
    queryFn: () => haruApi.getLesson(String(slug)),
    enabled: Boolean(slug),
  });

  const enrollMutation = useMutation({
    mutationFn: (lessonId: string) => haruApi.enrollLessonSrs(lessonId),
    onSuccess: (res) => {
      hapticSuccess();
      setToastMsg(`Đã nạp ${res.enrolled} thẻ vào hàng đợi ôn tập FSRS!`);
      void queryClient.invalidateQueries({ queryKey: ['srs-due'] });
    },
    onError: (err) => {
      setToastMsg(
        err instanceof Error
          ? err.message
          : 'Vui lòng đăng nhập để nạp từ vựng vào SRS.',
      );
    },
  });

  const completeMutation = useMutation({
    mutationFn: (lessonId: string) => haruApi.completeLesson(lessonId),
    onSuccess: (res) => {
      hapticSuccess();
      setToastMsg('Đã đánh dấu hoàn thành bài học & thắp lửa hôm nay!');
      void queryClient.invalidateQueries({ queryKey: ['lesson', slug] });
      void queryClient.invalidateQueries({ queryKey: ['daily-plan'] });
      void queryClient.invalidateQueries({ queryKey: ['progress-summary'] });
      void queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
      void queryClient.invalidateQueries({ queryKey: ['courses'] });
      if (res?.celebration) {
        setCelebration(res.celebration);
      } else if (lesson) {
        setCelebration({
          newlyCompleted: true,
          lessonOrder: lesson.order,
          lessonTitle: lesson.title,
          xpEarned: 120,
          sakuraEarned: 50,
          streakDays: Math.max(1, user?.streakDays ?? 1),
          completedTotal: 1,
          badge: {
            id: `lesson-${lesson.order}`,
            stickerId: 'sakura',
            title: `Huy hiệu Bài ${String(lesson.order).padStart(2, '0')}`,
            desc: `Xuất sắc hoàn thành ${lesson.title}!`,
          },
        });
      }
    },
    onError: (err) => {
      setToastMsg(
        err instanceof Error
          ? err.message
          : 'Vui lòng đăng nhập để lưu tiến độ.',
      );
    },
  });

  const tieredExercises = React.useMemo(
    () => (lesson && !isLockedFallback(lesson) ? buildTieredLessonExercises(lesson) : []),
    [lesson],
  );
  function isLockedFallback(l: { locked?: boolean; isLocked?: boolean }) {
    return Boolean(l.locked || l.isLocked);
  }
  const filteredExercises = React.useMemo(
    () =>
      exerciseFilter === 'ALL'
        ? tieredExercises
        : tieredExercises.filter((e) => e.difficulty === exerciseFilter),
    [exerciseFilter, tieredExercises],
  );
  const exerciseCorrectCount = tieredExercises.filter((ex) => {
    if (exerciseVerdicts[ex.id]) return exerciseVerdicts[ex.id].isCorrect;
    return Boolean(ex.correctAnswer && exerciseAnswers[ex.id] === ex.correctAnswer);
  }).length;
  const exerciseAnsweredCount = Object.keys(exerciseAnswers).length;

  const isLocked = Boolean(lesson?.locked || lesson?.isLocked);
  const dialogueScenes =
    lesson?.content?.dialogues && lesson.content.dialogues.length > 0
      ? lesson.content.dialogues
      : lesson?.content?.dialogue
        ? [
            {
              id: 'main',
              title: 'Hội thoại chính',
              context: lesson.summary || '',
              lines: lesson.content.dialogue,
            },
          ]
        : [];

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      {/* Compact Sticky Top Bar */}
      <View
        className="flex-row items-center justify-between px-4 py-3"
        style={{
          borderBottomWidth: 1,
          borderBottomColor: tokens.border,
          backgroundColor: tokens.background,
        }}
      >
        <HaruBackButton
          onPress={() => {
            stopDialoguePlayback();
            router.back();
          }}
        />

        <View className="mx-3 flex-1">
          <Text
            numberOfLines={1}
            className="font-sans-bold text-[15px]"
            style={{ color: tokens.textPrimary }}
          >
            {lesson?.title || 'Đang tải bài học...'}
          </Text>
          {lesson && (
            <Text className="text-xs" style={{ color: tokens.textSecondary }}>
              JLPT {lesson.course.level} · {lesson.vocabulary.length} từ vựng
            </Text>
          )}
        </View>

        <Pressable
          onPress={() => {
            hapticSelection();
            setShowFurigana((v) => !v);
          }}
          style={[
            {
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
              borderRadius: 9999,
              borderWidth: 1,
              borderColor: tokens.border,
              backgroundColor: tokens.card,
              paddingHorizontal: 11,
              paddingVertical: 7,
            },
            cardShadow,
          ]}
        >
          {showFurigana ? (
            <EyeOff size={14} color={tokens.textPrimary} />
          ) : (
            <Eye size={14} color={tokens.textPrimary} />
          )}
          <Text
            className="font-sans-bold text-[11px]"
            style={{ color: tokens.textPrimary }}
          >
            Kana
          </Text>
        </Pressable>
      </View>

      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={tokens.primary} />
        </View>
      ) : isError || !lesson ? (
        <View className="flex-1 items-center justify-center p-6">
          <Text variant="h3">Không thể mở bài học</Text>
          <Button variant="outline" className="mt-4" onPress={() => router.back()}>
            <Text>Quay lại</Text>
          </Button>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, paddingBottom: 148, gap: 14 }}
        >
          {toastMsg && (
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
                {toastMsg}
              </Text>
            </View>
          )}

          {/* Action Row: Nạp vào FSRS + Hoàn thành */}
          <View className="flex-row gap-2.5">
            <Pressable
              disabled={enrollMutation.isPending}
              onPress={() => {
                if (!user) {
                  router.push('/(auth)/login');
                  return;
                }
                enrollMutation.mutate(lesson.id);
              }}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                borderRadius: 9999,
                borderWidth: 1,
                borderColor: tokens.border,
                backgroundColor: tokens.warmSand,
                paddingVertical: 11,
              }}
            >
              <BookmarkPlus size={16} color={tokens.primary} />
              <Text
                className="font-sans-bold text-xs"
                style={{ color: tokens.textPrimary }}
              >
                {enrollMutation.isPending ? 'Đang nạp...' : 'Nạp vào FSRS'}
              </Text>
            </Pressable>

            <Pressable
              disabled={completeMutation.isPending}
              onPress={() => {
                if (!user) {
                  router.push('/(auth)/login');
                  return;
                }
                completeMutation.mutate(lesson.id);
              }}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                borderRadius: 9999,
                borderWidth:
                  lesson.userProgress?.status === 'COMPLETED' ? 1 : 0,
                borderColor: tokens.primary,
                backgroundColor:
                  lesson.userProgress?.status === 'COMPLETED'
                    ? tokens.primaryTint
                    : tokens.primary,
                paddingVertical: 11,
              }}
            >
              <CheckCircle2
                size={16}
                color={
                  lesson.userProgress?.status === 'COMPLETED'
                    ? tokens.primary
                    : '#FFFFFF'
                }
              />
              <Text
                className="font-sans-bold text-xs"
                style={{
                  color:
                    lesson.userProgress?.status === 'COMPLETED'
                      ? tokens.primary
                      : '#FFFFFF',
                }}
              >
                {lesson.userProgress?.status === 'COMPLETED'
                  ? 'Đã hoàn thành'
                  : 'Hoàn thành'}
              </Text>
            </Pressable>
          </View>

          {isLocked ? (
            <ProGateCard
              title={`Mở khóa ${lesson.title}`}
              description="Bài 01–03 N5 miễn phí hoàn toàn. Nâng cấp Haru Pro để mở khóa toàn bộ 80 bài học, ngữ pháp chuyên sâu và bài đọc."
            />
          ) : (
            <>
              {/* Segmented Pill Track Tab Bar */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  borderRadius: 9999,
                  backgroundColor: tokens.warmSand,
                  padding: 4,
                  gap: 4,
                  minWidth: '100%',
                }}
              >
                {SECTIONS.map((s) => {
                  const active = section === s.key;
                  return (
                    <Pressable
                      key={s.key}
                      onPress={() => {
                        hapticSelection();
                        if (s.key !== 'dialogue') stopDialoguePlayback();
                        setSection(s.key);
                      }}
                      style={[
                        {
                          flex: 1,
                          minWidth: 74,
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: 9999,
                          paddingHorizontal: 12,
                          paddingVertical: 9,
                          backgroundColor: active ? tokens.card : 'transparent',
                        },
                        active ? cardShadow : undefined,
                      ]}
                    >
                      <Text
                        numberOfLines={1}
                        className="font-sans-bold text-xs"
                        style={{
                          color: active
                            ? tokens.textPrimary
                            : tokens.textSecondary,
                        }}
                      >
                        {s.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              {/* Tab 1: Từ vựng — Illustrated Washi Cards */}
              {section === 'vocab' && (
                <View className="gap-3">
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderRadius: 16,
                      backgroundColor: tokens.warmSand,
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-xs"
                      style={{ color: tokens.textPrimary }}
                    >
                      {lesson.vocabulary.length} từ vựng chuẩn bài
                    </Text>
                    <Pressable
                      onPress={() => {
                        hapticSelection();
                        setFlashcardMode('vocab');
                        setSection('flashcard');
                      }}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 5,
                        borderRadius: 9999,
                        backgroundColor: tokens.primary,
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                      }}
                    >
                      <Layers size={13} color="#FFFFFF" />
                      <Text className="font-sans-bold text-[11px] text-white">
                        Ôn Flashcard →
                      </Text>
                    </Pressable>
                  </View>

                  {lesson.vocabulary.map((v, idx) => {
                    const examples = resolveVocabularyExamples(v);
                    const hint = `${v.word} ${v.meaningVi} ${v.sinoVi ?? ''}`;
                    const batchSize = 20;
                    const showCheckpointAfter =
                      (idx + 1) % batchSize === 0 ||
                      (idx === lesson.vocabulary.length - 1 &&
                        lesson.vocabulary.length >= 4 &&
                        lesson.vocabulary.length % batchSize !== 0);
                    const batchStart = Math.floor(idx / batchSize) * batchSize;
                    const batchSlice = showCheckpointAfter
                      ? lesson.vocabulary.slice(batchStart, idx + 1)
                      : [];
                    return (
                      <View key={v.id} className="gap-3">
                        <Card
                          className="gap-3 p-4"
                          style={{ borderRadius: 20 }}
                        >
                        <View className="flex-row items-center gap-3">
                          <VocabSceneIllustration
                            hintText={hint}
                            kind="vocab"
                            variant="compact"
                          />

                          <View className="flex-1 gap-0.5">
                            <View className="flex-row flex-wrap items-baseline gap-1.5">
                              <Text
                                className="font-sans-bold text-[11px]"
                                style={{ color: tokens.textSecondary }}
                              >
                                #{String(idx + 1).padStart(2, '0')}
                              </Text>
                              <Text
                                className="font-jp-bold text-[22px]"
                                style={{ color: tokens.textPrimary }}
                              >
                                {v.word}
                              </Text>
                              {showFurigana && v.reading !== v.word && (
                                <Text
                                  className="font-jp text-sm"
                                  style={{ color: tokens.primary }}
                                >
                                  （{v.reading}）
                                </Text>
                              )}
                            </View>

                            <View className="flex-row flex-wrap items-center gap-1.5">
                              {v.romaji ? (
                                <Text
                                  className="text-xs"
                                  style={{ color: tokens.textSecondary }}
                                >
                                  {v.romaji}
                                  {v.pitchPattern ? ` · [${v.pitchPattern}]` : ''}
                                </Text>
                              ) : null}
                              {v.sinoVi ? (
                                <View
                                  style={{
                                    borderRadius: 9999,
                                    backgroundColor: isDark
                                      ? '#5C442B'
                                      : '#745333',
                                    paddingHorizontal: 9,
                                    paddingVertical: 2.5,
                                  }}
                                >
                                  <Text className="font-sans-bold text-[10px] uppercase tracking-wider text-white">
                                    {v.sinoVi}
                                  </Text>
                                </View>
                              ) : null}
                            </View>
                          </View>

                          <SpeakButton
                            text={v.word || v.reading}
                            audioUrl={v.audioUrl}
                            options={{ jlptLevel: lesson.course?.level }}
                            compact
                          />
                        </View>

                        <View
                          style={{
                            borderRadius: 12,
                            backgroundColor: tokens.primaryTint,
                            paddingHorizontal: 12,
                            paddingVertical: 8,
                          }}
                        >
                          <Text
                            className="font-sans-bold text-[15px]"
                            style={{ color: tokens.primary }}
                          >
                            {v.meaningVi}
                          </Text>
                        </View>

                        {examples.length > 0 && (
                          <View className="gap-2">
                            {examples.map((ex, eIdx) => (
                              <View
                                key={eIdx}
                                style={{
                                  borderRadius: 14,
                                  backgroundColor: tokens.exampleBg,
                                  borderLeftWidth: 3,
                                  borderLeftColor: tokens.primary,
                                  paddingHorizontal: 12,
                                  paddingVertical: 10,
                                  gap: 4,
                                }}
                              >
                                <View className="flex-row items-center justify-between gap-2">
                                  <Text
                                    className="flex-1 font-jp-bold text-[13px] leading-snug"
                                    style={{ color: tokens.textPrimary }}
                                  >
                                    {ex.jp}
                                  </Text>
                                  <SpeakButton
                                    text={ex.jp}
                                    compact
                                    size="sm"
                                  />
                                </View>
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

                        {v.kanji && v.kanji.length > 0 && (
                          <View className="flex-row flex-wrap gap-1.5">
                            {v.kanji.slice(0, 4).map((k) => (
                              <Badge key={k.id} variant="outline">
                                <Text>
                                  {k.char} · {k.sinoVi} ({k.meaningVi})
                                </Text>
                              </Badge>
                            ))}
                          </View>
                        )}
                      </Card>
                      {showCheckpointAfter && batchSlice.length >= 4 && (
                        <VocabCheckpointCard
                          lessonSlug={lesson.slug}
                          level={lesson.course.level}
                          batchIndex={Math.floor(idx / batchSize)}
                          startWordNumber={batchStart + 1}
                          endWordNumber={idx + 1}
                          batchVocab={batchSlice}
                          allVocab={lesson.vocabulary}
                        />
                      )}
                      </View>
                    );
                  })}
                </View>
              )}

              {/* Tab 2: Ngữ pháp (Concise Key Points First) */}
              {section === 'grammar' && (
                <View className="gap-4">
                  {lesson.grammar.map((g) => {
                    const tierMeta = getGrammarTierMeta(g.difficulty);
                    const guide = parseGrammarGuide(g);
                    const isExpanded = Boolean(expandedGrammarIds[g.id]);
                    const visibleExamples = isExpanded
                      ? guide.examples
                      : guide.examples.slice(0, 1);

                    return (
                      <Card key={g.id} className="gap-3.5 p-5">
                        {/* Header: Tier Pill + Pattern + Meaning + Speaker */}
                        <View className="gap-1">
                          <View className="flex-row items-center justify-between gap-2">
                            <Badge variant="matcha">
                              <Text>{tierMeta.label}</Text>
                            </Badge>
                            <SpeakButton text={g.pattern} compact />
                          </View>

                          <Text
                            className="mt-1 font-jp-bold text-[20px] leading-snug"
                            style={{ color: tokens.primary }}
                          >
                            {g.pattern}
                          </Text>

                          <Text
                            className="font-sans-semibold text-xs leading-relaxed"
                            style={{ color: tokens.textSecondary }}
                          >
                            {g.meaningVi}
                          </Text>
                        </View>

                        {/* Visual Grammar Architecture Diagram */}
                        <GrammarVisualDiagram
                          pattern={g.pattern}
                          structure={g.structure}
                          meaningVi={g.meaningVi}
                        />

                        {/* Block 1: CẤU TRÚC Formula Chip Box */}
                        {guide.formulaChips.length > 0 && (
                          <View
                            style={{
                              borderRadius: 14,
                              backgroundColor: tokens.formulaBg,
                              borderWidth: 1,
                              borderColor: isDark ? '#233F34' : '#DCEBE4',
                              padding: 12,
                              gap: 7,
                            }}
                          >
                            <Text
                              className="font-sans-bold text-[10px] uppercase tracking-wider"
                              style={{ color: tokens.primary }}
                            >
                              Cấu trúc
                            </Text>
                            <View className="flex-row flex-wrap gap-1.5">
                              {guide.formulaChips.map((chip, idx) => (
                                <View
                                  key={idx}
                                  style={{
                                    borderRadius: 9,
                                    borderWidth: 1,
                                    borderColor: tokens.border,
                                    backgroundColor: tokens.card,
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
                          </View>
                        )}

                        {/* Block 2: Ý chính & Cách dùng */}
                        {guide.essenceSummary.length > 0 && (
                          <View className="gap-1.5">
                            <Text
                              className="font-sans-bold text-xs uppercase tracking-wide"
                              style={{ color: tokens.textSecondary }}
                            >
                              Cách dùng chính
                            </Text>
                            {guide.essenceSummary.map((pt, idx) => (
                              <View
                                key={idx}
                                className="flex-row items-start gap-2"
                              >
                                <Text
                                  className="font-sans-bold text-sm"
                                  style={{ color: tokens.primary }}
                                >
                                  •
                                </Text>
                                <Text
                                  className="flex-1 text-xs leading-relaxed"
                                  style={{ color: tokens.textPrimary }}
                                >
                                  {pt}
                                </Text>
                              </View>
                            ))}
                          </View>
                        )}

                        {/* Block 3: Cách ghép nhanh (1-2-3 Circles) */}
                        {guide.steps.length > 0 && (
                          <View className="gap-2">
                            <Text
                              className="font-sans-bold text-xs uppercase tracking-wide"
                              style={{ color: tokens.textSecondary }}
                            >
                              Cách ghép nhanh
                            </Text>
                            {guide.steps.map((step, idx) => (
                              <View
                                key={idx}
                                className="flex-row items-start gap-2.5"
                              >
                                <View
                                  style={{
                                    width: 20,
                                    height: 20,
                                    borderRadius: 10,
                                    backgroundColor: tokens.primary,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginTop: 1,
                                  }}
                                >
                                  <Text className="font-sans-bold text-[10px] text-white">
                                    {idx + 1}
                                  </Text>
                                </View>
                                <Text
                                  className="flex-1 text-xs leading-relaxed"
                                  style={{ color: tokens.textPrimary }}
                                >
                                  {step}
                                </Text>
                              </View>
                            ))}
                          </View>
                        )}

                        {/* Block 4: Ví dụ minh họa */}
                        {visibleExamples.length > 0 && (
                          <View
                            style={{
                              borderRadius: 14,
                              backgroundColor: tokens.exampleBg,
                              padding: 13,
                              gap: 9,
                            }}
                          >
                            {visibleExamples.map((ex, i) => (
                              <View
                                key={i}
                                style={{
                                  gap: 4,
                                  paddingTop: i > 0 ? 8 : 0,
                                  borderTopWidth: i > 0 ? 1 : 0,
                                  borderTopColor: tokens.border,
                                }}
                              >
                                <View className="flex-row items-center justify-between gap-2">
                                  <View className="flex-row items-center gap-1.5">
                                    <MessageCircle
                                      size={13}
                                      color={tokens.textSecondary}
                                    />
                                    <Text
                                      className="font-sans-bold text-xs"
                                      style={{ color: tokens.textPrimary }}
                                    >
                                      {i === 0
                                        ? 'Ví dụ minh họa'
                                        : `Ví dụ ${i + 1}`}
                                    </Text>
                                  </View>
                                  <SpeakButton
                                    text={ex.jp}
                                    compact
                                    size="sm"
                                  />
                                </View>

                                <Text
                                  className="font-jp-bold text-[13px] leading-relaxed"
                                  style={{ color: tokens.textPrimary }}
                                >
                                  「{ex.jp}」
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

                        {isExpanded && guide.pitfalls.length > 0 && (
                          <View
                            style={{
                              borderRadius: 12,
                              backgroundColor: tokens.goldTint,
                              padding: 11,
                              gap: 4,
                            }}
                          >
                            <Text
                              className="font-sans-bold text-[11px]"
                              style={{ color: tokens.gold }}
                            >
                              Lưu ý tránh nhầm
                            </Text>
                            {guide.pitfalls.map((p, idx) => (
                              <Text
                                key={idx}
                                className="text-xs leading-relaxed"
                                style={{ color: tokens.textPrimary }}
                              >
                                {p}
                              </Text>
                            ))}
                          </View>
                        )}

                        {(guide.examples.length > 1 ||
                          guide.pitfalls.length > 0) && (
                          <Pressable
                            onPress={() => {
                              hapticSelection();
                              setExpandedGrammarIds((prev) => ({
                                ...prev,
                                [g.id]: !isExpanded,
                              }));
                            }}
                            style={{ alignSelf: 'flex-start', paddingVertical: 2 }}
                          >
                            <Text
                              className="font-sans-bold text-xs"
                              style={{ color: tokens.primary }}
                            >
                              {isExpanded
                                ? 'Thu gọn bớt'
                                : 'Xem thêm ví dụ & lưu ý →'}
                            </Text>
                          </Pressable>
                        )}
                      </Card>
                    );
                  })}
                </View>
              )}

              {/* Tab 2.5: Bài tập Luyện tập 3 Mức (Dễ -> Trung bình -> Khó) */}
              {section === 'exercises' && (
                <View className="gap-3.5">
                  <Card className="gap-3 p-4">
                    <View className="flex-row items-center justify-between">
                      <Text
                        className="font-sans-bold text-base"
                        style={{ color: tokens.textPrimary }}
                      >
                        Luyện tập từ Dễ → Khó
                      </Text>
                      <Badge variant="matcha">
                        <Text>
                          Đúng {exerciseCorrectCount}/{tieredExercises.length}
                        </Text>
                      </Badge>
                    </View>

                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={{ gap: 7 }}
                    >
                      {(
                        [
                          { id: 'ALL', label: `Tất cả (${tieredExercises.length})` },
                          { id: 1, label: 'Dễ · Nền tảng' },
                          { id: 2, label: 'Trung bình' },
                          { id: 3, label: 'Khó · Thử thách' },
                        ] as const
                      ).map((tab) => {
                        const active = exerciseFilter === tab.id;
                        return (
                          <Pressable
                            key={String(tab.id)}
                            onPress={() => {
                              hapticSelection();
                              setExerciseFilter(tab.id);
                            }}
                            style={{
                              borderRadius: 9999,
                              borderWidth: active ? 0 : 1,
                              borderColor: tokens.border,
                              backgroundColor: active
                                ? tokens.primary
                                : tokens.warmSand,
                              paddingHorizontal: 13,
                              paddingVertical: 6.5,
                            }}
                          >
                            <Text
                              className="font-sans-bold text-xs"
                              style={{
                                color: active ? '#FFFFFF' : tokens.textPrimary,
                              }}
                            >
                              {tab.label}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </ScrollView>

                    <Progress
                      value={Math.round(
                        (exerciseAnsweredCount /
                          Math.max(1, tieredExercises.length)) *
                          100,
                      )}
                    />
                  </Card>

                  {filteredExercises.map((ex, idx) => {
                    const chosen = exerciseAnswers[ex.id];
                    const verdict = exerciseVerdicts[ex.id];
                    const answered = Boolean(chosen);
                    const effectiveCorrect =
                      verdict?.correctAnswer ?? ex.correctAnswer;
                    const effectiveExplanation =
                      verdict?.explanation ?? ex.explanation ?? '';
                    const badgeVariant =
                      ex.difficulty === 1
                        ? 'matcha'
                        : ex.difficulty === 2
                          ? 'gold'
                          : 'hanko';
                    return (
                      <Card key={ex.id} className="gap-3 p-4">
                        <View className="flex-row items-center justify-between gap-2">
                          <View className="flex-row items-center gap-2">
                            <Badge variant={badgeVariant}>
                              <Text>{ex.tierLabel}</Text>
                            </Badge>
                            <Text
                              className="font-sans-bold text-xs"
                              style={{ color: tokens.textSecondary }}
                            >
                              Câu {idx + 1}
                            </Text>
                          </View>
                          {ex.audioText ? (
                            <SpeakButton text={ex.audioText} compact size="sm" />
                          ) : null}
                        </View>

                        <Text
                          className="font-jp-bold text-[15px] leading-relaxed"
                          style={{ color: tokens.textPrimary }}
                        >
                          {ex.question}
                        </Text>

                        {ex.hint ? (
                          <Text
                            className="text-xs"
                            style={{ color: tokens.textSecondary }}
                          >
                            Gợi ý: {ex.hint}
                          </Text>
                        ) : null}

                        <View className="gap-2">
                          {ex.options.map((opt, oIdx) => {
                            const isCorrect =
                              Boolean(effectiveCorrect) &&
                              opt === effectiveCorrect;
                            const isChosen = chosen === opt;
                            return (
                              <Pressable
                                key={`${ex.id}-${oIdx}`}
                                disabled={answered}
                                onPress={() => {
                                  setExerciseAnswers((prev) => ({
                                    ...prev,
                                    [ex.id]: opt,
                                  }));
                                  if (ex.backendExerciseId) {
                                    void haruApi
                                      .checkGrammarExercise(
                                        ex.backendExerciseId,
                                        opt,
                                      )
                                      .then((res) => {
                                        if (res.isCorrect) hapticSuccess();
                                        else hapticError();
                                        setExerciseVerdicts((prev) => ({
                                          ...prev,
                                          [ex.id]: res,
                                        }));
                                      })
                                      .catch(() => {
                                        hapticError();
                                      });
                                  } else if (opt === ex.correctAnswer) {
                                    hapticSuccess();
                                  } else {
                                    hapticError();
                                  }
                                }}
                                style={{
                                  borderRadius: 13,
                                  borderWidth: 1.3,
                                  borderColor: answered
                                    ? isCorrect
                                      ? tokens.primary
                                      : isChosen
                                        ? tokens.accent
                                        : tokens.border
                                    : tokens.border,
                                  backgroundColor: answered
                                    ? isCorrect
                                      ? tokens.primaryTint
                                      : isChosen
                                        ? tokens.accentTint
                                        : tokens.card
                                    : tokens.card,
                                  paddingHorizontal: 14,
                                  paddingVertical: 11,
                                }}
                              >
                                <Text
                                  className="font-jp-bold text-sm"
                                  style={{
                                    color: answered
                                      ? isCorrect
                                        ? tokens.primary
                                        : isChosen
                                          ? tokens.accent
                                          : tokens.textPrimary
                                      : tokens.textPrimary,
                                  }}
                                >
                                  {opt}
                                </Text>
                              </Pressable>
                            );
                          })}
                        </View>

                        {answered && effectiveExplanation ? (
                          <View
                            className="rounded-xl p-3"
                            style={{ backgroundColor: tokens.exampleBg }}
                          >
                            <Text
                              className="text-xs leading-relaxed"
                              style={{ color: tokens.textSecondary }}
                            >
                              {effectiveExplanation}
                            </Text>
                          </View>
                        ) : null}
                      </Card>
                    );
                  })}

                  <Button
                    className="rounded-full"
                    loading={completeMutation.isPending}
                    onPress={() => {
                      if (!user) {
                        router.push('/(auth)/login');
                        return;
                      }
                      completeMutation.mutate(lesson.id);
                    }}
                  >
                    <CheckCircle2 size={17} color="#FFFFFF" />
                    <Text>Hoàn thành bài &amp; Nhận huy hiệu Haru!</Text>
                  </Button>
                </View>
              )}

              {/* Tab 3: Flashcard Từ vựng & Ngữ pháp ngay trong Bài học */}
              {section === 'flashcard' && (
                <View className="gap-4">
                  <View
                    style={{
                      flexDirection: 'row',
                      borderRadius: 14,
                      backgroundColor: tokens.warmSand,
                      padding: 4,
                      gap: 4,
                    }}
                  >
                    <Pressable
                      onPress={() => {
                        hapticSelection();
                        setFlashcardMode('vocab');
                      }}
                      style={[
                        {
                          flex: 1,
                          alignItems: 'center',
                          borderRadius: 11,
                          paddingVertical: 8,
                          backgroundColor:
                            flashcardMode === 'vocab'
                              ? tokens.card
                              : 'transparent',
                        },
                        flashcardMode === 'vocab' ? cardShadow : undefined,
                      ]}
                    >
                      <Text
                        className="font-sans-bold text-xs"
                        style={{
                          color:
                            flashcardMode === 'vocab'
                              ? tokens.textPrimary
                              : tokens.textSecondary,
                        }}
                      >
                        Thẻ Từ vựng ({lesson.vocabulary.length})
                      </Text>
                    </Pressable>

                    <Pressable
                      onPress={() => {
                        hapticSelection();
                        setFlashcardMode('grammar');
                      }}
                      style={[
                        {
                          flex: 1,
                          alignItems: 'center',
                          borderRadius: 11,
                          paddingVertical: 8,
                          backgroundColor:
                            flashcardMode === 'grammar'
                              ? tokens.card
                              : 'transparent',
                        },
                        flashcardMode === 'grammar' ? cardShadow : undefined,
                      ]}
                    >
                      <Text
                        className="font-sans-bold text-xs"
                        style={{
                          color:
                            flashcardMode === 'grammar'
                              ? tokens.textPrimary
                              : tokens.textSecondary,
                        }}
                      >
                        Thẻ Ngữ pháp ({lesson.grammar.length})
                      </Text>
                    </Pressable>
                  </View>

                  <StudyFlashcardDeck
                    mode={flashcardMode}
                    vocabItems={lesson.vocabulary}
                    grammarItems={lesson.grammar}
                  />
                </View>
              )}

              {/* Tab 4: Hội thoại (Mockup #7 — Audio Player Bar + Chat Bubbles) */}
              {section === 'dialogue' && (
                <View className="gap-4">
                  {dialogueScenes.map((scene) => {
                    const isPlayingThis = playingSceneId === scene.id;
                    const sceneProgress =
                      isPlayingThis && scene.lines.length > 0
                        ? Math.round(
                            ((playingLineIdx + 1) / scene.lines.length) * 100,
                          )
                        : 0;

                    // Map speakers cleanly to left (0) and right (1) bubbles
                    const speakerOrder: string[] = [];
                    scene.lines.forEach((l) => {
                      if (!speakerOrder.includes(l.speaker)) {
                        speakerOrder.push(l.speaker);
                      }
                    });

                    return (
                      <View key={scene.id} className="gap-4">
                        {/* Audio Player Banner Card */}
                        <Card className="gap-3.5 p-4">
                          <View className="gap-0.5">
                            <Text
                              className="font-sans-bold text-[16px]"
                              style={{ color: tokens.textPrimary }}
                            >
                              {scene.title}
                            </Text>
                            {scene.context ? (
                              <Text
                                className="text-xs"
                                style={{ color: tokens.textSecondary }}
                              >
                                {scene.context}
                              </Text>
                            ) : null}
                          </View>

                          <View className="flex-row items-center gap-3">
                            <Pressable
                              onPress={() =>
                                void toggleScenePlayback(scene.id, scene.lines)
                              }
                              style={{
                                width: 42,
                                height: 42,
                                borderRadius: 21,
                                backgroundColor: tokens.primary,
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              {isPlayingThis ? (
                                <Pause
                                  size={18}
                                  color="#FFFFFF"
                                  fill="#FFFFFF"
                                />
                              ) : (
                                <Play
                                  size={18}
                                  color="#FFFFFF"
                                  fill="#FFFFFF"
                                  style={{ marginLeft: 2 }}
                                />
                              )}
                            </Pressable>

                            <View className="flex-1 gap-1">
                              <Progress value={sceneProgress} className="h-1.5" />
                            </View>

                            <Text
                              className="font-sans-semibold text-xs"
                              style={{ color: tokens.textSecondary }}
                            >
                              {isPlayingThis
                                ? `${playingLineIdx + 1}/${scene.lines.length}`
                                : `${scene.lines.length} câu`}
                            </Text>

                            <Pressable
                              onPress={() => {
                                hapticSelection();
                                setSpeedIdx((i) => (i + 1) % SPEEDS.length);
                              }}
                              style={{
                                borderRadius: 9999,
                                backgroundColor: tokens.primaryTint,
                                paddingHorizontal: 10,
                                paddingVertical: 5,
                              }}
                            >
                              <Text
                                className="font-sans-bold text-xs"
                                style={{ color: tokens.primary }}
                              >
                                {playbackRate.toFixed(1)}x
                              </Text>
                            </Pressable>
                          </View>
                        </Card>

                        {/* Chat Bubbles Stream */}
                        <View className="gap-3.5">
                          {scene.lines.map((line, i) => {
                            const speakerSide =
                              speakerOrder.indexOf(line.speaker) % 2;
                            const isRight = speakerSide === 1;
                            const isHighlighted =
                              isPlayingThis && playingLineIdx === i;
                            const lineJp = line.segments
                              .map((s) => s.text)
                              .join('');

                            return (
                              <View
                                key={i}
                                style={{
                                  alignItems: isRight ? 'flex-end' : 'flex-start',
                                  gap: 5,
                                }}
                              >
                                {/* 3D Character Avatar + Speaker Name Row */}
                                <View
                                  className="flex-row items-center gap-2"
                                  style={{
                                    flexDirection: isRight
                                      ? 'row-reverse'
                                      : 'row',
                                  }}
                                >
                                  <HaruAvatar
                                    avatarUrl={resolveSpeakerAvatarUri(
                                      line.speaker,
                                      speakerSide,
                                    )}
                                    name={line.speaker}
                                    size={34}
                                    borderColor={
                                      isRight ? tokens.primary : tokens.accent
                                    }
                                  />
                                  <Text
                                    className="font-sans-semibold text-xs"
                                    style={{ color: tokens.textPrimary }}
                                  >
                                    {line.speaker}
                                  </Text>
                                </View>

                                {/* Speech Bubble */}
                                <View
                                  style={[
                                    {
                                      maxWidth: '88%',
                                      borderRadius: 18,
                                      borderTopLeftRadius: isRight ? 18 : 6,
                                      borderTopRightRadius: isRight ? 6 : 18,
                                      borderWidth: isHighlighted ? 1.5 : 1,
                                      borderColor: isHighlighted
                                        ? tokens.primary
                                        : isRight
                                          ? isDark
                                            ? '#264336'
                                            : '#D3E8DD'
                                          : tokens.border,
                                      backgroundColor: isRight
                                        ? tokens.chatMint
                                        : tokens.card,
                                      padding: 13,
                                      gap: 6,
                                    },
                                    !isRight ? cardShadow : undefined,
                                  ]}
                                >
                                  <View className="flex-row items-start justify-between gap-2.5">
                                    <View className="flex-1">
                                      <RubyText
                                        segments={line.segments}
                                        showFurigana={showFurigana}
                                      />
                                    </View>
                                    <SpeakButton
                                      text={lineJp}
                                      options={{
                                        gender: line.gender ?? 'female',
                                        rate: playbackRate,
                                      }}
                                      compact
                                      size="sm"
                                    />
                                  </View>

                                  <Text
                                    className="text-xs leading-relaxed"
                                    style={{ color: tokens.textSecondary }}
                                  >
                                    {line.meaningVi}
                                  </Text>
                                </View>
                              </View>
                            );
                          })}
                        </View>
                      </View>
                    );
                  })}
                </View>
              )}

              {/* Tab 4: Bài đọc — Liền mạch 1 đoạn Washi */}
              {section === 'reading' && (
                <Card className="gap-3.5 p-5">
                  {lesson.content?.passage ? (
                    <>
                      <View className="flex-row items-start justify-between gap-3">
                        <View className="flex-1 gap-1">
                          <Text
                            className="font-sans-bold text-base"
                            style={{ color: tokens.textPrimary }}
                          >
                            {lesson.content.passage.titleVi}
                          </Text>
                          <Text
                            className="font-jp-bold text-sm"
                            style={{ color: tokens.primary }}
                          >
                            {lesson.content.passage.titleJp}
                          </Text>
                        </View>

                        <Pressable
                          onPress={() =>
                            void togglePassagePlayback(
                              lesson.content!.passage!.paragraphs,
                            )
                          }
                          accessibilityRole="button"
                          accessibilityLabel="Nghe toàn bộ bài đọc"
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 6,
                            borderRadius: 9999,
                            backgroundColor:
                              playingSceneId === '__reading__'
                                ? tokens.primary
                                : tokens.primaryTint,
                            paddingHorizontal: 12,
                            paddingVertical: 7,
                          }}
                        >
                          {playingSceneId === '__reading__' ? (
                            <Pause size={14} color="#FFFFFF" />
                          ) : (
                            <Play size={14} color={tokens.primary} />
                          )}
                          <Text
                            className="font-sans-bold text-xs"
                            style={{
                              color:
                                playingSceneId === '__reading__'
                                  ? '#FFFFFF'
                                  : tokens.primary,
                            }}
                          >
                            {playingSceneId === '__reading__'
                              ? 'Dừng'
                              : 'Nghe cả bài'}
                          </Text>
                        </Pressable>
                      </View>

                      <View
                        style={{
                          borderRadius: 16,
                          backgroundColor: tokens.exampleBg,
                          borderLeftWidth: 3,
                          borderLeftColor: tokens.primary,
                          padding: 15,
                          gap: 12,
                        }}
                      >
                        <RubyText
                          ruby={lesson.content.passage.paragraphs
                            .map((p) => p.jp.trim())
                            .filter(Boolean)
                            .join('')}
                          showFurigana={showFurigana}
                        />

                        <View
                          style={{
                            borderTopWidth: 1,
                            borderStyle: 'dashed',
                            borderColor: tokens.border,
                            paddingTop: 10,
                          }}
                        >
                          <Text
                            className="text-xs leading-relaxed"
                            style={{ color: tokens.textSecondary }}
                          >
                            {lesson.content.passage.paragraphs
                              .map((p) => p.vi.trim())
                              .filter(Boolean)
                              .join(' ')}
                          </Text>
                        </View>
                      </View>
                    </>
                  ) : (
                    <Text variant="muted" className="text-xs">
                      Bài này tập trung vào hội thoại &amp; luyện mẫu câu ở tab
                      bên cạnh.
                    </Text>
                  )}
                </Card>
              )}

              {lesson.lessonTest && (
                <Button
                  variant="hanko"
                  className="rounded-full"
                  onPress={() => {
                    hapticLight();
                    router.push(`/quiz/adaptive/${lesson.course.level}`);
                  }}
                >
                  <Text>Kiểm tra nhanh JLPT {lesson.course.level}</Text>
                </Button>
              )}
            </>
          )}
        </ScrollView>
      )}

      <HaruCelebrationModal
        visible={Boolean(celebration)}
        celebration={celebration}
        onClose={() => setCelebration(null)}
      />
    </SafeAreaView>
  );
}
