import { useMutation, useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import { Check, CheckCircle2, Eye, EyeOff } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { ProGateCard } from '@/src/components/study/ProGateCard';
import { RubyText } from '@/src/components/study/RubyText';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Button, Card, Text } from '@/src/components/ui';
import { hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { ReadingSubmitResult } from '@/src/types';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function ReadingPassageDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { tokens, isDark } = useHaruTheme();

  const [showFurigana, setShowFurigana] = useState(true);
  const [showVi, setShowVi] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [graded, setGraded] = useState<ReadingSubmitResult | null>(null);

  const { data: passage, isLoading } = useQuery({
    queryKey: ['reading-passage', slug],
    queryFn: () => haruApi.getReadingPassage(String(slug)),
    enabled: Boolean(slug),
  });

  const submitMutation = useMutation({
    mutationFn: () => haruApi.submitReadingPassage(String(slug), answers),
    onSuccess: (res) => {
      hapticSuccess();
      setGraded(res);
    },
  });

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <View
        className="flex-row items-center justify-between px-4 py-3"
        style={{
          borderBottomWidth: 1,
          borderBottomColor: tokens.border,
          backgroundColor: tokens.background,
        }}
      >
        <HaruBackButton />
        <Text
          numberOfLines={1}
          className="mx-3 flex-1 font-sans-bold text-sm"
          style={{ color: tokens.textPrimary }}
        >
          {passage?.titleVi || 'Đọc hiểu'}
        </Text>
        <View className="flex-row gap-2">
          <Pressable
            onPress={() => {
              hapticSelection();
              setShowFurigana((v) => !v);
            }}
            style={[
              {
                borderRadius: 9999,
                borderWidth: 1,
                borderColor: tokens.border,
                backgroundColor: tokens.card,
                paddingHorizontal: 10,
                paddingVertical: 6,
              },
              cardShadow,
            ]}
          >
            <Text
              className="font-sans-bold text-[11px]"
              style={{ color: tokens.textPrimary }}
            >
              {showFurigana ? 'Ẩn Kana' : 'Kana'}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {
              hapticSelection();
              setShowVi((v) => !v);
            }}
            style={[
              {
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
                borderRadius: 9999,
                borderWidth: 1,
                borderColor: tokens.border,
                backgroundColor: tokens.card,
                paddingHorizontal: 10,
                paddingVertical: 6,
              },
              cardShadow,
            ]}
          >
            {showVi ? (
              <EyeOff size={13} color={tokens.textPrimary} />
            ) : (
              <Eye size={13} color={tokens.textPrimary} />
            )}
            <Text
              className="font-sans-bold text-[11px]"
              style={{ color: tokens.textPrimary }}
            >
              Dịch
            </Text>
          </Pressable>
        </View>
      </View>

      {isLoading || !passage ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={tokens.primary} />
        </View>
      ) : passage.locked ? (
        <View className="p-4">
          <ProGateCard title={`Mở khóa bài đọc ${passage.titleVi}`} />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, paddingBottom: 42, gap: 14 }}
        >
          <Card className="gap-3.5 p-5">
            <View className="flex-row items-center justify-between">
              <Badge variant="matcha">
                <Text>{passage.level}</Text>
              </Badge>
              <SpeakButton text={passage.contentRuby} compact />
            </View>

            <RubyText
              ruby={passage.title}
              showFurigana={showFurigana}
              fontSize="lg"
            />

            {passage.paragraphsRuby.map((para, idx) => (
              <View
                key={idx}
                style={{
                  borderRadius: 14,
                  backgroundColor: tokens.exampleBg,
                  borderLeftWidth: 3,
                  borderLeftColor: tokens.primary,
                  padding: 12,
                  gap: 6,
                }}
              >
                <RubyText ruby={para} showFurigana={showFurigana} />
                {showVi && passage.paragraphsVi[idx] ? (
                  <Text
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: tokens.textSecondary }}
                  >
                    {passage.paragraphsVi[idx]}
                  </Text>
                ) : null}
              </View>
            ))}
          </Card>

          <Text variant="h3">Câu hỏi đọc hiểu ({passage.questions.length})</Text>

          {passage.questions.map((q, qIdx) => {
            const resultItem = graded?.results.find(
              (r) => r.questionId === q.id,
            );
            return (
              <Card key={q.id} className="gap-3 p-5">
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: tokens.primary }}
                >
                  Câu {qIdx + 1}: {q.questionVi}
                </Text>
                <RubyText ruby={q.questionJa} showFurigana={showFurigana} />

                <View className="gap-2 pt-1">
                  {q.options.map((opt, oIdx) => {
                    const chosen = answers[q.id] === oIdx;
                    const isRightAnswer = resultItem?.correctIndex === oIdx;
                    const isWrongChosen =
                      Boolean(graded) && chosen && !resultItem?.isCorrect;
                    const letter = LETTERS[oIdx] ?? String(oIdx + 1);

                    return (
                      <Pressable
                        key={oIdx}
                        disabled={Boolean(graded)}
                        onPress={() => {
                          hapticSelection();
                          setAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                        }}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          borderRadius: 14,
                          borderWidth: chosen || isRightAnswer ? 1.5 : 1,
                          borderColor: isWrongChosen
                            ? tokens.accent
                            : isRightAnswer || chosen
                              ? tokens.primary
                              : tokens.border,
                          backgroundColor: isWrongChosen
                            ? tokens.accentTint
                            : isRightAnswer || chosen
                              ? tokens.chatMint
                              : tokens.card,
                          paddingHorizontal: 12,
                          paddingVertical: 11,
                        }}
                      >
                        <View className="flex-1 flex-row items-center gap-2.5 pr-2">
                          <View
                            style={{
                              width: 26,
                              height: 26,
                              borderRadius: 13,
                              backgroundColor: isWrongChosen
                                ? tokens.accent
                                : isRightAnswer || chosen
                                  ? tokens.primary
                                  : tokens.warmSand,
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Text
                              className="font-sans-bold text-[11px]"
                              style={{
                                color:
                                  isWrongChosen || isRightAnswer || chosen
                                    ? '#FFFFFF'
                                    : tokens.textPrimary,
                              }}
                            >
                              {letter}
                            </Text>
                          </View>
                          <Text
                            className="flex-1 text-xs font-sans-medium"
                            style={{ color: tokens.textPrimary }}
                          >
                            {opt}
                          </Text>
                        </View>
                        {(isRightAnswer || chosen) && !isWrongChosen && (
                          <Check size={16} color={tokens.primary} />
                        )}
                      </Pressable>
                    );
                  })}
                </View>

                {resultItem && (
                  <View
                    className="mt-1 gap-1 rounded-xl p-3"
                    style={{ backgroundColor: tokens.warmSand }}
                  >
                    <Text
                      className="font-sans-bold text-xs"
                      style={{ color: tokens.primary }}
                    >
                      {resultItem.isCorrect ? 'Chính xác!' : 'Chưa đúng'} · Giải
                      thích:
                    </Text>
                    <Text
                      className="text-xs leading-relaxed"
                      style={{ color: tokens.textPrimary }}
                    >
                      {resultItem.explanationVi}
                    </Text>
                    {resultItem.evidenceQuote ? (
                      <Text
                        className="font-jp text-xs"
                        style={{ color: tokens.accent }}
                      >
                        Dẫn chứng: 「{resultItem.evidenceQuote}」
                      </Text>
                    ) : null}
                  </View>
                )}
              </Card>
            );
          })}

          {graded ? (
            <Card className="items-center gap-2 p-5">
              <CheckCircle2 size={28} color={tokens.primary} />
              <Text variant="h3">
                Điểm bài đọc: {graded.score}/100 ({graded.correctCount}/
                {graded.totalQuestions} đúng)
              </Text>
            </Card>
          ) : (
            <Button
              variant="default"
              className="rounded-full"
              loading={submitMutation.isPending}
              onPress={() => submitMutation.mutate()}
            >
              <Text>Nộp bài &amp; Xem dẫn chứng</Text>
            </Button>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
