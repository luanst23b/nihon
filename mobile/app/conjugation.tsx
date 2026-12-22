import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { toHiragana } from 'wanakana';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Card, Input, Text } from '@/src/components/ui';
import { hapticSelection } from '@/src/lib/haptics';
import {
  conjugateJapaneseWord,
  getGodanFiveRowBreakdown,
  POS_META,
  PRESET_WORDS,
} from '@/src/lib/japanese-conjugator';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

export default function ConjugationScreen() {
  const { tokens, isDark } = useHaruTheme();
  const { word: initialWordParam } = useLocalSearchParams<{ word?: string }>();

  const [selectedWord, setSelectedWord] = useState(
    initialWordParam?.trim() || PRESET_WORDS[0].word,
  );
  const [customInput, setCustomInput] = useState(
    initialWordParam?.trim() || '',
  );

  useEffect(() => {
    const clean = initialWordParam?.trim();
    if (clean) {
      setSelectedWord(clean);
      setCustomInput(clean);
    }
  }, [initialWordParam]);

  const activeInput = customInput.trim()
    ? toHiragana(customInput.trim(), { IMEMode: true })
    : selectedWord;

  const conj = useMemo(
    () => conjugateJapaneseWord({ word: activeInput }),
    [activeInput],
  );
  const godanRows = useMemo(
    () => getGodanFiveRowBreakdown(conj.word, conj.pos),
    [conj.word, conj.pos],
  );

  const posInfo = POS_META[conj.pos];
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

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
        <View className="flex-row items-center gap-3">
          <HaruBackButton />
          <View className="flex-1">
            <Text
              className="font-sans-bold text-[18px]"
              style={{ color: tokens.textPrimary }}
            >
              Phòng Chia thể Tiếng Nhật
            </Text>
            <Text className="text-xs" style={{ color: tokens.textSecondary }}>
              14 dạng động từ, tính từ い/な &amp; bảng ngũ đoạn
            </Text>
          </View>
        </View>

        <View className="mt-3">
          <Input
            value={customInput}
            onChangeText={setCustomInput}
            placeholder="Nhập từ bất kỳ (vd: 食べる, taberu, 高い, shizuka)..."
            autoCorrect={false}
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 38, gap: 14 }}
      >
        {/* Quick Word Presets */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {PRESET_WORDS.slice(0, 18).map((p) => {
            const active = !customInput.trim() && selectedWord === p.word;
            return (
              <Pressable
                key={p.id}
                onPress={() => {
                  hapticSelection();
                  setCustomInput('');
                  setSelectedWord(p.word);
                }}
                style={[
                  {
                    borderRadius: 14,
                    borderWidth: active ? 0 : 1,
                    borderColor: tokens.border,
                    backgroundColor: active ? tokens.primary : tokens.card,
                    paddingHorizontal: 13,
                    paddingVertical: 9,
                  },
                  !active ? cardShadow : undefined,
                ]}
              >
                <Text
                  className="font-jp-bold text-sm"
                  style={{ color: active ? '#FFFFFF' : tokens.textPrimary }}
                >
                  {p.word}
                </Text>
                <Text
                  className="text-[10px]"
                  style={{
                    color: active
                      ? 'rgba(255,255,255,0.85)'
                      : tokens.textSecondary,
                  }}
                >
                  {p.meaningVi}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Active Word Summary */}
        <Card className="gap-2 p-4">
          <View className="flex-row items-center justify-between gap-2">
            <View className="flex-1 flex-row flex-wrap items-center gap-2">
              <Text
                className="font-jp-bold text-2xl"
                style={{ color: tokens.textPrimary }}
              >
                {conj.word}
              </Text>
              <Badge variant="matcha">
                <Text>
                  {posInfo.label} · {posInfo.jp}
                </Text>
              </Badge>
            </View>
            <SpeakButton text={conj.word} compact />
          </View>
          {conj.noteVi && (
            <Text
              className="text-xs leading-relaxed"
              style={{ color: tokens.textSecondary }}
            >
              {conj.noteVi}
            </Text>
          )}
        </Card>

        {/* 5-Row Godan Breakdown */}
        {godanRows && godanRows.length > 0 && (
          <Card className="gap-2.5 p-4">
            <Text variant="h3">Sơ đồ biến âm 5 hàng</Text>
            {godanRows.map((slot) => (
              <View
                key={slot.dan}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderRadius: 12,
                  backgroundColor: tokens.exampleBg,
                  paddingHorizontal: 12,
                  paddingVertical: 9,
                }}
              >
                <View className="flex-1 pr-2">
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.textPrimary }}
                  >
                    {slot.danLabel} · {slot.roleVi}
                  </Text>
                  <Text
                    className="font-jp text-sm"
                    style={{ color: tokens.primary }}
                  >
                    {slot.fullResult}
                  </Text>
                </View>
                <SpeakButton
                  text={slot.fullResult.split('/')[0].trim()}
                  compact
                  size="sm"
                />
              </View>
            ))}
          </Card>
        )}

        {/* All Conjugated Forms */}
        <View className="gap-2.5">
          <Text variant="h3">Toàn bộ {conj.forms.length} dạng chia</Text>
          {conj.forms.map((form) => (
            <Card key={form.id} className="gap-2 p-4">
              <View className="flex-row items-center justify-between gap-2">
                <View className="flex-1 flex-row flex-wrap items-center gap-2">
                  <Badge
                    variant={
                      form.tier === 1
                        ? 'matcha'
                        : form.tier === 2
                          ? 'gold'
                          : 'hanko'
                    }
                  >
                    <Text>
                      {form.level} · {form.tierLabel}
                    </Text>
                  </Badge>
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.textPrimary }}
                  >
                    {form.labelVi}
                  </Text>
                </View>
                <SpeakButton text={form.result} compact size="sm" />
              </View>

              <Text
                className="font-jp-bold text-xl"
                style={{ color: tokens.primary }}
              >
                {form.result}{' '}
                <Text
                  className="font-jp text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  ({form.reading})
                </Text>
              </Text>
              <Text className="text-xs" style={{ color: tokens.textSecondary }}>
                Quy tắc: {form.ruleStepVi}
              </Text>
              <View
                style={{
                  borderRadius: 12,
                  backgroundColor: tokens.exampleBg,
                  borderLeftWidth: 3,
                  borderLeftColor: tokens.primary,
                  padding: 10,
                  gap: 2,
                }}
              >
                <Text
                  className="font-jp text-xs"
                  style={{ color: tokens.textPrimary }}
                >
                  {form.exampleJp}
                </Text>
                <Text
                  className="text-[11px]"
                  style={{ color: tokens.textSecondary }}
                >
                  {form.exampleVi}
                </Text>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
