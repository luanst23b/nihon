import { useMutation, useQuery } from '@tanstack/react-query';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import {
  ArrowRight,
  Award,
  Check,
  Clock,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { Badge, Button, Card, Progress, Text } from '@/src/components/ui';
import { hapticError, hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type {
  AdaptiveTestAnswerResponse,
  AdaptiveTestStartResponse,
  JlptLevel,
} from '@/src/types';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function getDifficultyLabel(tier: number): string {
  if (tier <= 1) return 'Cơ bản';
  if (tier === 2) return 'Trung bình';
  return 'Nâng cao';
}

function PromptWithBlank({
  prompt,
  blankBg,
  textColor,
}: {
  prompt: string;
  blankBg: string;
  textColor: string;
}) {
  const parts = prompt.split(/([（(]\s*[）)])/);
  return (
    <Text
      className="font-jp-bold text-[19px] leading-relaxed"
      style={{ color: textColor }}
    >
      {parts.map((part, idx) =>
        /^[（(]\s*[）)]$/.test(part) ? (
          <Text
            key={idx}
            className="font-jp-bold text-[19px]"
            style={{ backgroundColor: blankBg, color: textColor }}
          >
            {'  （　）  '}
          </Text>
        ) : (
          <Text key={idx} style={{ color: textColor }}>
            {part}
          </Text>
        ),
      )}
    </Text>
  );
}

export default function AdaptiveQuizScreen() {
  const { level: rawLevel } = useLocalSearchParams<{ level: string }>();
  const level = (['N5', 'N4', 'N3', 'N2', 'N1'].includes(String(rawLevel))
    ? rawLevel
    : 'N5') as JlptLevel;

  const { tokens, isDark } = useHaruTheme();
  const navigation = useNavigation();

  const [session, setSession] = useState<AdaptiveTestStartResponse | null>(
    null,
  );
  const [stepResult, setStepResult] =
    useState<AdaptiveTestAnswerResponse | null>(null);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  const { data: readiness } = useQuery({
    queryKey: ['readiness', level],
    queryFn: () => haruApi.getReadiness(level),
  });

  const startMutation = useMutation({
    mutationFn: () => haruApi.startAdaptiveTest(level, 10),
    onSuccess: (res) => {
      setSession(res);
      setStepResult(null);
      setSelectedOpt(null);
      setSecondsLeft(15 * 60);
    },
  });

  const answerMutation = useMutation({
    mutationFn: ({
      sessionId,
      questionId,
      answer,
    }: {
      sessionId: string;
      questionId: string;
      answer: string;
    }) => haruApi.answerAdaptiveTest(sessionId, questionId, answer),
    onSuccess: (res) => {
      if (res.lastResult?.isCorrect) hapticSuccess();
      else hapticError();
      setStepResult(res);
      setSelectedOpt(null);
    },
    onError: () => {
      hapticError();
    },
  });

  useEffect(() => {
    if (!session && !startMutation.isPending && !startMutation.isError) {
      startMutation.mutate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const finished = Boolean(stepResult?.finished);

  useEffect(() => {
    const typedNav = navigation as unknown as {
      addListener: (
        event: 'beforeRemove',
        cb: (e: {
          preventDefault: () => void;
          data: { action: Parameters<typeof navigation.dispatch>[0] };
        }) => void,
      ) => () => void;
    };
    const unsubscribe = typedNav.addListener('beforeRemove', (e) => {
      if (!session || finished) return;
      e.preventDefault();
      Alert.alert(
        `Thoát bài thi JLPT ${level}?`,
        'Phiên thi thích ứng đang diễn ra. Nếu thoát ngay, tiến độ câu hiện tại sẽ không được lưu.',
        [
          { text: 'Làm tiếp', style: 'cancel' },
          {
            text: 'Thoát bài thi',
            style: 'destructive',
            onPress: () => navigation.dispatch(e.data.action),
          },
        ],
      );
    });
    return unsubscribe;
  }, [finished, level, navigation, session]);

  useEffect(() => {
    if (finished || !session) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [finished, session]);

  const currentQuestion = stepResult
    ? stepResult.nextQuestion
    : session?.question;
  const answeredCount = stepResult?.answeredCount ?? 0;
  const totalQuestions =
    stepResult?.totalQuestions ?? session?.totalQuestions ?? 10;

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      {/* Top Bar (Mockup #12) */}
      <View className="flex-row items-center justify-between px-4 pb-2 pt-2">
        <Pressable
          onPress={() => router.back()}
          style={[
            {
              width: 40,
              height: 40,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: tokens.border,
              backgroundColor: tokens.card,
              alignItems: 'center',
              justifyContent: 'center',
            },
            cardShadow,
          ]}
        >
          <X size={20} color={tokens.textPrimary} />
        </Pressable>

        <Text
          className="font-sans-bold text-[17px]"
          style={{ color: tokens.textPrimary }}
        >
          Thi thử JLPT {level}
        </Text>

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
          <Clock size={13} color={tokens.gold} />
          <Text
            className="font-sans-bold text-xs"
            style={{ color: isDark ? '#F5C469' : '#6A4712' }}
          >
            {mins}:{secs}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 148, gap: 15 }}
      >
        {startMutation.isPending ? (
          <View className="items-center py-16">
            <ActivityIndicator size="large" color={tokens.primary} />
            <Text variant="muted" className="mt-3 text-xs">
              Đang chuẩn bị đề JLPT {level} phù hợp với bạn...
            </Text>
          </View>
        ) : startMutation.isError ? (
          <Card className="items-center gap-3 p-6">
            <Text variant="h3">Không khởi tạo được bài thi</Text>
            <Text variant="muted" className="text-center text-xs">
              {(startMutation.error as Error)?.message}
            </Text>
            <Button
              className="rounded-full"
              onPress={() => startMutation.mutate()}
            >
              <RefreshCw size={15} color="#FFFFFF" />
              <Text>Thử lại</Text>
            </Button>
          </Card>
        ) : finished && stepResult ? (
          <Card className="gap-4 p-6">
            <View className="items-center gap-2.5">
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
                <Award size={30} color={tokens.primary} />
              </View>
              <Badge variant="gold">
                <Text>
                  Xác suất đỗ {level}: {stepResult.estimatedPassProbability}%
                </Text>
              </Badge>
              <Text variant="h2">
                {stepResult.correctCount}/{stepResult.totalQuestions} câu đúng (
                {stepResult.scorePercent}%)
              </Text>
              <Text variant="small">
                Mức sẵn sàng tổng thể:{' '}
                {readiness?.estimatedPassProbability ??
                  stepResult.estimatedPassProbability}
                %
              </Text>
            </View>

            <Text
              className="text-center text-xs leading-relaxed"
              style={{ color: tokens.textPrimary }}
            >
              {stepResult.readinessVerdictVi}
            </Text>

            {stepResult.weakAreas && stepResult.weakAreas.length > 0 && (
              <View
                className="rounded-2xl p-3.5"
                style={{ backgroundColor: tokens.accentTint }}
              >
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: tokens.accent }}
                >
                  Mảng cần ôn thêm: {stepResult.weakAreas.join(' · ')}
                </Text>
              </View>
            )}

            <Button
              className="rounded-full"
              onPress={() => startMutation.mutate()}
            >
              <RefreshCw size={15} color="#FFFFFF" />
              <Text>Làm lượt thi mới</Text>
            </Button>
          </Card>
        ) : currentQuestion && session ? (
          <View className="gap-4">
            {/* Progress & Difficulty Pill */}
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text
                  className="font-sans-bold text-sm"
                  style={{ color: tokens.textPrimary }}
                >
                  Câu {answeredCount + 1} / {totalQuestions}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 4,
                    borderRadius: 9999,
                    backgroundColor: tokens.goldTint,
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                  }}
                >
                  <Sparkles size={12} color={tokens.gold} />
                  <Text
                    className="font-sans-bold text-[11px]"
                    style={{ color: isDark ? '#F5C469' : '#6A4712' }}
                  >
                    Độ khó: {getDifficultyLabel(currentQuestion.tier)}
                  </Text>
                </View>
              </View>

              <Progress
                value={Math.round(
                  ((answeredCount + 1) / Math.max(1, totalQuestions)) * 100,
                )}
              />
            </View>

            {/* Feedback Banner from Previous Question */}
            {stepResult?.lastResult && (
              <View
                style={{
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: stepResult.lastResult.isCorrect
                    ? tokens.primary
                    : tokens.accent,
                  backgroundColor: stepResult.lastResult.isCorrect
                    ? tokens.primaryTint
                    : tokens.accentTint,
                  padding: 12,
                  gap: 3,
                }}
              >
                <Text
                  className="font-sans-bold text-xs"
                  style={{
                    color: stepResult.lastResult.isCorrect
                      ? tokens.primary
                      : tokens.accent,
                  }}
                >
                  Câu trước:{' '}
                  {stepResult.lastResult.isCorrect
                    ? 'Chính xác!'
                    : `Chưa đúng (Đáp án: ${stepResult.lastResult.correctAnswer})`}
                </Text>
                {stepResult.lastResult.explanation && (
                  <Text
                    className="text-xs"
                    style={{ color: tokens.textPrimary }}
                  >
                    {stepResult.lastResult.explanation}
                  </Text>
                )}
              </View>
            )}

            {/* Question Card (Mockup #12) */}
            <Card className="gap-3 p-5">
              <Badge variant="matcha">
                <Text>{currentQuestion.categoryLabel}</Text>
              </Badge>

              <Text
                className="text-xs"
                style={{ color: tokens.textSecondary }}
              >
                Chọn đáp án đúng nhất cho câu hỏi dưới đây:
              </Text>

              <PromptWithBlank
                prompt={currentQuestion.prompt}
                blankBg={tokens.goldTint}
                textColor={tokens.textPrimary}
              />

              {currentQuestion.promptFurigana && (
                <Text
                  className="font-jp text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  {currentQuestion.promptFurigana}
                </Text>
              )}
            </Card>

            {/* Lettered Options A / B / C / D */}
            <View className="gap-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const chosen = selectedOpt === opt;
                const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
                return (
                  <Pressable
                    key={idx}
                    disabled={answerMutation.isPending}
                    onPress={() => {
                      hapticSelection();
                      setSelectedOpt(opt);
                    }}
                    style={[
                      {
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderRadius: 16,
                        borderWidth: chosen ? 1.6 : 1,
                        borderColor: chosen ? tokens.primary : tokens.border,
                        backgroundColor: chosen ? tokens.chatMint : tokens.card,
                        paddingHorizontal: 14,
                        paddingVertical: 14,
                      },
                      !chosen ? cardShadow : undefined,
                    ]}
                  >
                    <View className="flex-1 flex-row items-center gap-3 pr-2">
                      <View
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 15,
                          backgroundColor: chosen
                            ? tokens.primary
                            : tokens.warmSand,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Text
                          className="font-sans-bold text-xs"
                          style={{
                            color: chosen ? '#FFFFFF' : tokens.textPrimary,
                          }}
                        >
                          {letter}
                        </Text>
                      </View>
                      <Text
                        className="flex-1 font-jp text-base"
                        style={{ color: tokens.textPrimary }}
                      >
                        {opt}
                      </Text>
                    </View>

                    {chosen && <Check size={18} color={tokens.primary} />}
                  </Pressable>
                );
              })}
            </View>

            {/* Error Retry Banner preserving chosen answer */}
            {answerMutation.isError && (
              <View
                style={{
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: tokens.accent,
                  backgroundColor: tokens.accentTint,
                  padding: 12,
                  gap: 6,
                }}
              >
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: tokens.accent }}
                >
                  Mất kết nối khi gửi đáp án — lựa chọn của bạn vẫn được giữ
                  nguyên.
                </Text>
                {selectedOpt && (
                  <Pressable
                    onPress={() =>
                      answerMutation.mutate({
                        sessionId: session.sessionId,
                        questionId: currentQuestion.id,
                        answer: selectedOpt,
                      })
                    }
                    style={{
                      alignSelf: 'flex-start',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 6,
                      borderRadius: 9999,
                      borderWidth: 1,
                      borderColor: tokens.primary,
                      backgroundColor: tokens.card,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                    }}
                  >
                    <RefreshCw size={13} color={tokens.primary} />
                    <Text
                      className="font-sans-bold text-xs"
                      style={{ color: tokens.primary }}
                    >
                      Thử gửi lại
                    </Text>
                  </Pressable>
                )}
              </View>
            )}

            {/* Confirm Answer CTA */}
            <Pressable
              disabled={!selectedOpt || answerMutation.isPending}
              onPress={() => {
                if (!selectedOpt) return;
                answerMutation.mutate({
                  sessionId: session.sessionId,
                  questionId: currentQuestion.id,
                  answer: selectedOpt,
                });
              }}
              style={{
                marginTop: 4,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                borderRadius: 9999,
                backgroundColor: tokens.primary,
                paddingVertical: 15,
                opacity: !selectedOpt || answerMutation.isPending ? 0.5 : 1,
              }}
            >
              <Text className="font-sans-bold text-sm text-white">
                {answerMutation.isPending
                  ? 'Đang kiểm tra...'
                  : 'Kiểm tra đáp án'}
              </Text>
              <ArrowRight size={17} color="#FFFFFF" />
            </Pressable>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
