import { useMutation, useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import { CheckCircle2, Sparkles } from 'lucide-react-native';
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
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Button, Card, Input, Text } from '@/src/components/ui';
import { hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import { HARU_PALETTE } from '@/src/theme/colors';
import { useHaruTheme } from '@/src/theme/tokens';
import type { TranslationCheckResult } from '@/src/types';

export default function TranslationSetScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { tokens, isDark } = useHaruTheme();
  const palette = isDark
    ? {
        primary: tokens.primary,
        foreground: tokens.textPrimary,
      }
    : {
        primary: tokens.primary,
        foreground: tokens.textPrimary,
      };

  const [itemIdx, setItemIdx] = useState(0);
  const [answerText, setAnswerText] = useState('');
  const [result, setResult] = useState<TranslationCheckResult | null>(null);

  const { data: setDetail, isLoading } = useQuery({
    queryKey: ['translation-set', slug],
    queryFn: () => haruApi.getTranslationSet(String(slug)),
    enabled: Boolean(slug),
  });

  const currentItem = setDetail?.items?.[itemIdx];

  const checkMutation = useMutation({
    mutationFn: (useAi: boolean) =>
      haruApi.checkTranslationItem(
        String(currentItem?.id),
        answerText.trim(),
        useAi,
      ),
    onSuccess: (res) => {
      hapticSuccess();
      setResult(res);
    },
  });

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <View className="flex-row items-center justify-between border-b border-border px-4 py-3">
        <HaruBackButton />
        <Text numberOfLines={1} className="mx-3 flex-1 font-sans-bold text-sm">
          {setDetail?.title || 'Luyện dịch'}
        </Text>
        {setDetail && (
          <Badge variant="hanko">
            <Text>
              Câu {itemIdx + 1}/{setDetail.items.length}
            </Text>
          </Badge>
        )}
      </View>

      {isLoading || !setDetail ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={palette.primary} />
        </View>
      ) : setDetail.locked ? (
        <View className="p-4">
          <ProGateCard title={`Mở khóa bộ dịch ${setDetail.title}`} />
        </View>
      ) : !currentItem ? (
        <View className="p-6">
          <Text variant="muted">Chưa có câu luyện dịch trong bộ này.</Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, paddingBottom: 40, gap: 14 }}
        >
          {/* Question Navigation Strip */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8 }}
          >
            {setDetail.items.map((it, idx) => {
              const active = idx === itemIdx;
              return (
                <Pressable
                  key={it.id}
                  onPress={() => {
                    hapticSelection();
                    setItemIdx(idx);
                    setAnswerText(it.userProgress?.userAnswer || '');
                    setResult(null);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 ${
                    active
                      ? 'border-primary bg-primary'
                      : 'border-border bg-card'
                  }`}
                >
                  <Text
                    className={`font-sans-bold text-xs ${
                      active ? 'text-primary-foreground' : 'text-foreground'
                    }`}
                  >
                    Câu {idx + 1}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Card className="gap-2.5 p-4">
            <Badge variant="matcha">
              <Text>Trọng tâm: {currentItem.focusGrammar}</Text>
            </Badge>
            <Text variant="h3" className="text-base leading-snug">
              {currentItem.vietnamesePrompt}
            </Text>
            <Text variant="muted" className="text-xs">
              Ngữ cảnh: {currentItem.contextNote}
            </Text>

            {currentItem.hintVocab.length > 0 && (
              <View className="flex-row flex-wrap gap-1.5 pt-1">
                {currentItem.hintVocab.map((h, i) => (
                  <Badge key={i} variant="secondary">
                    <Text>
                      {h.vi}: {h.ja}
                    </Text>
                  </Badge>
                ))}
              </View>
            )}
          </Card>

          <Card className="gap-3 p-4">
            <Input
              value={answerText}
              onChangeText={setAnswerText}
              placeholder="Nhập câu dịch tiếng Nhật (Kanji hoặc Hiragana)..."
              multiline
              className="min-h-24 text-top"
            />
            <View className="flex-row gap-2.5">
              <Button
                variant="default"
                className="flex-1"
                disabled={!answerText.trim() || checkMutation.isPending}
                loading={checkMutation.isPending}
                onPress={() => checkMutation.mutate(false)}
              >
                <CheckCircle2 size={16} color="#ffffff" />
                <Text>Chấm ngay</Text>
              </Button>
              <Button
                variant="hanko"
                className="flex-1"
                disabled={!answerText.trim() || checkMutation.isPending}
                onPress={() => checkMutation.mutate(true)}
              >
                <Sparkles size={16} color="#ffffff" />
                <Text>Chấm + AI</Text>
              </Button>
            </View>
          </Card>

          {result && (
            <Card className="gap-2.5 p-4">
              <View className="flex-row items-center justify-between">
                <Badge variant={result.passed ? 'matcha' : 'hanko'}>
                  <Text>
                    {result.matchScore}/100 · {result.status}
                  </Text>
                </Badge>
                {result.sampleAnswers[0]?.ja && (
                  <SpeakButton text={result.sampleAnswers[0].ja} compact />
                )}
              </View>

              {result.sampleAnswers[0] && (
                <View className="rounded-xl bg-secondary/50 p-3">
                  <Text variant="small" className="font-sans-bold">
                    Đáp án tham khảo:
                  </Text>
                  <Text className="mt-0.5 font-jp-bold text-base">
                    {result.sampleAnswers[0].ja}
                  </Text>
                </View>
              )}

              {result.missingHints.length > 0 && (
                <Text className="text-xs text-accent">
                  Từ còn thiếu: {result.missingHints.join(' · ')}
                </Text>
              )}
              <Text variant="muted" className="text-xs leading-relaxed">
                {result.explanationVi}
              </Text>
            </Card>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

