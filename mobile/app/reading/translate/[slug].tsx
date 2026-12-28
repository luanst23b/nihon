import { useMutation, useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Keyboard,
  RefreshCw,
  Sparkles,
} from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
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
import { hapticLight, hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import {
  buildTranslationKatakanaLexicon,
  convertRomajiInput,
  finalizeRomajiBeforeSubmit,
  toggleLastKanaWordScript,
  type RomajiImeMode,
} from '@/src/lib/romaji-ime';
import { useHaruTheme } from '@/src/theme/tokens';
import type { TranslationCheckResult } from '@/src/types';

const IME_MODES: { id: RomajiImeMode; label: string }[] = [
  { id: 'auto', label: 'Tự động Hira/Kata' },
  { id: 'hiragana', label: 'あ Hira' },
  { id: 'katakana', label: 'ア Kata' },
  { id: 'raw', label: 'ABC Gốc' },
];

const QUICK_KANA_INSERTS: { label: string; value: string }[] = [
  { label: 'は (wa)', value: 'は' },
  { label: 'を (wo)', value: 'を' },
  { label: 'へ (he)', value: 'へ' },
  { label: 'ん (n)', value: 'ん' },
  { label: 'ー', value: 'ー' },
  { label: '。', value: '。' },
];

export default function TranslationSetScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { tokens, isDark } = useHaruTheme();

  const [itemIdx, setItemIdx] = useState(0);
  const [answerText, setAnswerText] = useState('');
  const [imeMode, setImeMode] = useState<RomajiImeMode>('auto');
  const [result, setResult] = useState<TranslationCheckResult | null>(null);

  const { data: setDetail, isLoading } = useQuery({
    queryKey: ['translation-set', slug],
    queryFn: () => haruApi.getTranslationSet(String(slug)),
    enabled: Boolean(slug),
  });

  const currentItem = setDetail?.items?.[itemIdx];

  const katakanaLexicon = useMemo(
    () =>
      buildTranslationKatakanaLexicon(
        currentItem?.hintVocab,
        setDetail?.coreVocab,
      ),
    [currentItem?.hintVocab, setDetail?.coreVocab],
  );

  const checkMutation = useMutation({
    mutationFn: (useAi: boolean) => {
      const finalized = finalizeRomajiBeforeSubmit(
        answerText,
        imeMode,
        katakanaLexicon,
      );
      if (finalized !== answerText) {
        setAnswerText(finalized);
      }
      return haruApi.checkTranslationItem(
        String(currentItem?.id),
        finalized,
        useAi,
      );
    },
    onSuccess: (res) => {
      hapticSuccess();
      setResult(res);
    },
  });

  const handleSelectItem = (idx: number) => {
    const target = setDetail?.items?.[idx];
    if (!target) return;
    hapticSelection();
    setItemIdx(idx);
    setAnswerText(target.userProgress?.userAnswer || '');
    setResult(null);
  };

  const handleChangeAnswer = (nextRaw: string) => {
    if (imeMode === 'raw') {
      setAnswerText(nextRaw);
      return;
    }
    setAnswerText(convertRomajiInput(nextRaw, imeMode, katakanaLexicon, false));
  };

  const handleInsertSnippet = (snippet: string) => {
    hapticLight();
    const base =
      imeMode === 'raw'
        ? answerText
        : finalizeRomajiBeforeSubmit(answerText, imeMode, katakanaLexicon);
    setAnswerText(base ? `${base}${snippet}` : snippet);
  };

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <View
        className="flex-row items-center justify-between border-b px-4 py-3"
        style={{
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
          <ActivityIndicator size="large" color={tokens.primary} />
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
          contentContainerStyle={{ padding: 16, paddingBottom: 148, gap: 14 }}
        >
          {/* Question Navigation Strip */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8 }}
          >
            {setDetail.items.map((it, idx) => {
              const active = idx === itemIdx;
              const passed = Boolean(it.userProgress?.passed);
              return (
                <Pressable
                  key={it.id}
                  onPress={() => handleSelectItem(idx)}
                  style={{
                    borderRadius: 9999,
                    borderWidth: 1,
                    borderColor: active
                      ? tokens.primary
                      : passed
                        ? '#1F5E4B'
                        : tokens.border,
                    backgroundColor: active
                      ? tokens.primary
                      : passed
                        ? tokens.primaryTint
                        : tokens.card,
                    paddingHorizontal: 13,
                    paddingVertical: 6,
                  }}
                >
                  <Text
                    className="font-sans-bold text-xs"
                    style={{
                      color: active
                        ? '#FFFFFF'
                        : passed
                          ? tokens.primary
                          : tokens.textPrimary,
                    }}
                  >
                    {passed ? `✓ ${idx + 1}` : `Câu ${idx + 1}`}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Card className="gap-2.5 p-4">
            <View className="flex-row items-center justify-between gap-2">
              <Badge variant="matcha">
                <Text>Trọng tâm: {currentItem.focusGrammar}</Text>
              </Badge>
              <Badge variant="outline">
                <Text>
                  Mức {currentItem.difficulty === 1 ? 'Cơ bản' : currentItem.difficulty === 2 ? 'Ứng dụng' : 'Nâng cao'}
                </Text>
              </Badge>
            </View>
            <Text variant="h3" className="text-base leading-snug">
              {currentItem.vietnamesePrompt}
            </Text>
            <Text variant="muted" className="text-xs">
              Ngữ cảnh: {currentItem.contextNote}
            </Text>

            {currentItem.hintVocab.length > 0 && (
              <View className="gap-1.5 pt-1">
                <Text
                  className="text-[11px] font-sans-medium"
                  style={{ color: tokens.textSecondary }}
                >
                  Từ vựng gợi ý (chạm để chèn nhanh):
                </Text>
                <View className="flex-row flex-wrap gap-1.5">
                  {currentItem.hintVocab.map((h, i) => (
                    <Pressable
                      key={`${h.ja}-${i}`}
                      testID={`hint-vocab-${i}`}
                      onPress={() => handleInsertSnippet(h.ja)}
                      style={{
                        borderRadius: 10,
                        borderWidth: 1,
                        borderColor: tokens.border,
                        backgroundColor: tokens.warmSand,
                        paddingHorizontal: 9,
                        paddingVertical: 5,
                      }}
                    >
                      <Text
                        className="font-jp-bold text-xs"
                        style={{ color: tokens.textPrimary }}
                      >
                        {h.vi}: {h.ja}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}
          </Card>

          {/* Answer Box + Smart Romaji -> Hiragana/Katakana IME */}
          <Card className="gap-3 p-4">
            <View className="flex-row items-center justify-between gap-2">
              <View className="flex-row items-center gap-1.5">
                <Keyboard size={14} color={tokens.primary} />
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: tokens.primary }}
                >
                  Bộ gõ Romaji thông minh
                </Text>
              </View>
              <Text
                className="text-[10px]"
                style={{ color: tokens.textSecondary }}
              >
                Tự đổi Hira / Kata đúng từ vựng
              </Text>
            </View>

            {/* 4 IME Mode Chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 6 }}
            >
              {IME_MODES.map((m) => {
                const active = imeMode === m.id;
                return (
                  <Pressable
                    key={m.id}
                    testID={`ime-mode-${m.id}`}
                    onPress={() => {
                      hapticSelection();
                      setImeMode(m.id);
                      if (m.id !== 'raw' && answerText) {
                        setAnswerText(
                          convertRomajiInput(
                            answerText,
                            m.id,
                            katakanaLexicon,
                            false,
                          ),
                        );
                      }
                    }}
                    style={{
                      borderRadius: 9999,
                      borderWidth: 1,
                      borderColor: active ? tokens.primary : tokens.border,
                      backgroundColor: active
                        ? tokens.primaryTint
                        : tokens.card,
                      paddingHorizontal: 11,
                      paddingVertical: 5,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-[11px]"
                      style={{
                        color: active ? tokens.primary : tokens.textSecondary,
                      }}
                    >
                      {m.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <Input
              testID="translation-answer-input"
              value={answerText}
              onChangeText={handleChangeAnswer}
              autoCorrect={imeMode === 'raw'}
              autoCapitalize="none"
              spellCheck={imeMode === 'raw'}
              placeholder={
                imeMode === 'auto'
                  ? 'Gõ Romaji tự chuyển Kana (VD: watashi ha koohii wo nomimasu)...'
                  : 'Nhập câu dịch tiếng Nhật...'
              }
              multiline
              className="min-h-24 text-top"
            />

            {/* Quick Kana Particle Helpers + Hira<->Kata Toggle */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 6, alignItems: 'center' }}
            >
              {QUICK_KANA_INSERTS.map((q) => (
                <Pressable
                  key={q.label}
                  onPress={() => handleInsertSnippet(q.value)}
                  style={{
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: tokens.border,
                    backgroundColor: tokens.card,
                    paddingHorizontal: 9,
                    paddingVertical: 5,
                  }}
                >
                  <Text
                    className="font-jp-bold text-xs"
                    style={{ color: tokens.textPrimary }}
                  >
                    {q.label}
                  </Text>
                </Pressable>
              ))}

              <Pressable
                testID="toggle-last-kana-script"
                onPress={() => {
                  hapticSelection();
                  setAnswerText((prev) => toggleLastKanaWordScript(prev));
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: tokens.gold,
                  backgroundColor: tokens.goldTint,
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                }}
              >
                <RefreshCw size={11} color={tokens.gold} />
                <Text
                  className="font-sans-bold text-[11px]"
                  style={{ color: isDark ? '#F5C469' : '#6A4712' }}
                >
                  Hira ↔ Kata
                </Text>
              </Pressable>
            </ScrollView>

            <View className="flex-row gap-2.5">
              <Button
                testID="translation-submit-btn"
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
                testID="translation-submit-ai-btn"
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
            <Card className="gap-3 p-4">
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
                <View
                  className="rounded-xl p-3"
                  style={{ backgroundColor: tokens.warmSand }}
                >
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

              {result.breakdown && result.breakdown.length > 0 && (
                <View className="gap-1.5">
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.textPrimary }}
                  >
                    Tách cụm &amp; giải thích:
                  </Text>
                  {result.breakdown.map((b, bIdx) => (
                    <View
                      key={`${b.chunk}-${bIdx}`}
                      style={{
                        borderRadius: 10,
                        backgroundColor: tokens.exampleBg,
                        borderLeftWidth: 3,
                        borderLeftColor: tokens.primary,
                        paddingHorizontal: 10,
                        paddingVertical: 7,
                        gap: 2,
                      }}
                    >
                      <Text
                        className="font-jp-bold text-xs"
                        style={{ color: tokens.textPrimary }}
                      >
                        {b.chunk}{' '}
                        <Text
                          className="font-sans text-[11px]"
                          style={{ color: tokens.primary }}
                        >
                          ({b.role})
                        </Text>
                      </Text>
                      <Text
                        className="text-[11px]"
                        style={{ color: tokens.textSecondary }}
                      >
                        {b.explanationVi}
                      </Text>
                    </View>
                  ))}
                </View>
              )}

              <Text variant="muted" className="text-xs leading-relaxed">
                {result.explanationVi}
              </Text>
            </Card>
          )}

          {/* Previous / Next Sentence Controls */}
          <View className="flex-row items-center justify-between gap-3 pt-1">
            <Button
              variant="outline"
              className="flex-1 rounded-full"
              disabled={itemIdx <= 0}
              onPress={() => handleSelectItem(itemIdx - 1)}
            >
              <ArrowLeft size={15} color={tokens.textPrimary} />
              <Text>Câu trước</Text>
            </Button>
            <Button
              variant="default"
              className="flex-1 rounded-full"
              disabled={itemIdx >= setDetail.items.length - 1}
              onPress={() => handleSelectItem(itemIdx + 1)}
            >
              <Text>Câu tiếp theo</Text>
              <ArrowRight size={15} color="#FFFFFF" />
            </Button>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
