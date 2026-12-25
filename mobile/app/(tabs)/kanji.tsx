import { useQuery } from '@tanstack/react-query';
import { Check, Search } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { SkiaKanjiPad } from '@/src/components/study/SkiaKanjiPad';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Card, Text } from '@/src/components/ui';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import { hapticSelection } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

export default function KanjiTabScreen() {
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const [level, setLevel] = useState<JlptLevel>(user?.jlptLevel ?? 'N5');

  useEffect(() => {
    if (user?.jlptLevel) {
      setLevel(user.jlptLevel);
    }
  }, [user?.jlptLevel]);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [completedIds, setCompletedIds] = useState<Record<string, true>>({});
  const [autoAdvanceNotice, setAutoAdvanceNotice] = useState<string | null>(
    null,
  );

  const { data: listEnvelope, isLoading } = useQuery({
    queryKey: ['kanji-list', level, query],
    queryFn: () =>
      haruApi.getKanjiList({
        level,
        q: query.trim() || undefined,
        page: 1,
        limit: 24,
      }),
  });

  const items = listEnvelope?.data ?? [];

  useEffect(() => {
    if (items.length > 0 && !items.some((k) => k.id === selectedId)) {
      setSelectedId(items[0].id);
    }
  }, [items, selectedId]);

  const { data: detail } = useQuery({
    queryKey: ['kanji-detail', selectedId],
    queryFn: () => haruApi.getKanjiDetail(String(selectedId)),
    enabled: Boolean(selectedId),
  });

  const activeKanji =
    detail ?? items.find((k) => k.id === selectedId) ?? items[0] ?? null;
  const activeIndex = activeKanji
    ? items.findIndex((k) => k.id === activeKanji.id)
    : -1;
  const nextKanji =
    activeIndex >= 0 && items.length > 1
      ? items[(activeIndex + 1) % items.length]
      : null;

  const advanceToNextKanji = (markDone: boolean) => {
    if (!activeKanji) return;
    if (markDone) {
      setCompletedIds((prev) => ({ ...prev, [activeKanji.id]: true }));
    }
    if (nextKanji && nextKanji.id !== activeKanji.id) {
      const wrapped = activeIndex === items.length - 1;
      setSelectedId(nextKanji.id);
      setAutoAdvanceNotice(
        wrapped
          ? `Đã hết danh sách hiện tại — quay lại ${nextKanji.char} (${nextKanji.sinoVi}).`
          : `Đã chuyển sang ${nextKanji.char} · ${nextKanji.sinoVi}.`,
      );
    }
  };

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 112, gap: 14 }}
      >
        <View className="pt-1">
          <Text
            className="font-sans-bold text-[24px] tracking-tight"
            style={{ color: tokens.textPrimary }}
          >
            Tập viết Kanji
          </Text>
          <Text
            className="mt-0.5 text-xs"
            style={{ color: tokens.textSecondary }}
          >
            2.161 chữ Hán chuẩn thứ tự nét
          </Text>
        </View>

        {/* Capsule Level Filter */}
        <View className="flex-row gap-2">
          {ALL_JLPT_LEVELS.map((lvl) => {
            const active = lvl === level;
            return (
              <Pressable
                key={lvl}
                onPress={() => {
                  hapticSelection();
                  setLevel(lvl);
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

        {/* Pill Search Bar */}
        <View
          style={[
            {
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              borderRadius: 9999,
              borderWidth: 1,
              borderColor: tokens.border,
              backgroundColor: tokens.card,
              paddingHorizontal: 16,
              minHeight: 46,
            },
            cardShadow,
          ]}
        >
          <Search size={17} color={tokens.textSecondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Tìm Kanji, Hán Việt hoặc nghĩa..."
            placeholderTextColor={tokens.textSecondary}
            autoCorrect={false}
            style={{
              flex: 1,
              fontSize: 14,
              color: tokens.textPrimary,
              paddingVertical: 8,
            }}
          />
        </View>

        {isLoading ? (
          <View className="items-center py-10">
            <ActivityIndicator size="large" color={tokens.primary} />
          </View>
        ) : items.length === 0 ? (
          <Card className="p-5">
            <Text variant="muted" className="text-center text-xs">
              Không có chữ Kanji nào khớp bộ lọc.
            </Text>
          </Card>
        ) : (
          <>
            {/* Horizontal Kanji Picker */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 9 }}
            >
              {items.map((item) => {
                const active = item.id === activeKanji?.id;
                const done = Boolean(completedIds[item.id]);
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => {
                      hapticSelection();
                      setSelectedId(item.id);
                      setAutoAdvanceNotice(null);
                    }}
                    style={[
                      {
                        minWidth: 68,
                        alignItems: 'center',
                        borderRadius: 16,
                        borderWidth: active ? 0 : 1,
                        borderColor: done ? tokens.primary : tokens.border,
                        backgroundColor: active ? tokens.primary : tokens.card,
                        paddingHorizontal: 12,
                        paddingVertical: 10,
                        position: 'relative',
                      },
                      !active ? cardShadow : undefined,
                    ]}
                  >
                    {done && (
                      <View
                        style={{
                          position: 'absolute',
                          top: 5,
                          right: 5,
                          width: 15,
                          height: 15,
                          borderRadius: 8,
                          backgroundColor: active
                            ? 'rgba(255,255,255,0.28)'
                            : tokens.primaryTint,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Check
                          size={10}
                          color={active ? '#FFFFFF' : tokens.primary}
                          strokeWidth={3}
                        />
                      </View>
                    )}
                    <Text
                      className="font-jp-bold text-2xl"
                      style={{
                        color: active ? '#FFFFFF' : tokens.textPrimary,
                      }}
                    >
                      {item.char}
                    </Text>
                    <Text
                      numberOfLines={1}
                      className="mt-0.5 font-sans-bold text-[10px] uppercase"
                      style={{
                        color: active
                          ? 'rgba(255,255,255,0.88)'
                          : tokens.textSecondary,
                      }}
                    >
                      {item.sinoVi}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {autoAdvanceNotice && (
              <View
                className="rounded-2xl px-3.5 py-2"
                style={{
                  backgroundColor: tokens.primaryTint,
                  borderWidth: 1,
                  borderColor: tokens.primary,
                }}
              >
                <Text
                  className="font-sans-semibold text-xs"
                  style={{ color: tokens.primary }}
                >
                  {autoAdvanceNotice}
                </Text>
              </View>
            )}

            {activeKanji && (
              <>
                {/* Kanji Info Card */}
                <Card className="p-4">
                  <View className="flex-row items-center justify-between gap-3">
                    <View className="flex-1 gap-1.5">
                      <View className="flex-row flex-wrap items-center gap-2">
                        <Text
                          className="font-sans-bold text-lg"
                          style={{ color: tokens.textPrimary }}
                        >
                          {activeKanji.char} · {activeKanji.sinoVi}
                        </Text>
                        <View
                          style={{
                            borderRadius: 9999,
                            backgroundColor: tokens.goldTint,
                            paddingHorizontal: 10,
                            paddingVertical: 3,
                          }}
                        >
                          <Text
                            className="font-sans-bold text-[11px]"
                            style={{ color: tokens.gold }}
                          >
                            {activeKanji.strokeCount} nét
                          </Text>
                        </View>
                      </View>

                      <Text
                        className="font-sans-medium text-xs"
                        style={{ color: tokens.textPrimary }}
                      >
                        Nghĩa: {activeKanji.meaningVi}
                      </Text>

                      <View className="flex-row flex-wrap gap-2 pt-0.5">
                        <View
                          style={{
                            borderRadius: 9999,
                            backgroundColor: tokens.warmSand,
                            paddingHorizontal: 10,
                            paddingVertical: 4,
                          }}
                        >
                          <Text
                            className="font-jp text-[11px]"
                            style={{ color: tokens.textPrimary }}
                          >
                            On: {activeKanji.onyomi || '—'}
                          </Text>
                        </View>
                        <View
                          style={{
                            borderRadius: 9999,
                            backgroundColor: tokens.warmSand,
                            paddingHorizontal: 10,
                            paddingVertical: 4,
                          }}
                        >
                          <Text
                            className="font-jp text-[11px]"
                            style={{ color: tokens.textPrimary }}
                          >
                            Kun: {activeKanji.kunyomi || '—'}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <SpeakButton
                      text={activeKanji.kunyomi || activeKanji.char}
                      compact
                    />
                  </View>
                </Card>

                {/* Writing Canvas Card */}
                <Card className="p-4">
                  <SkiaKanjiPad
                    key={activeKanji.id}
                    character={activeKanji.char}
                    strokesSvg={activeKanji.strokesSvg}
                    nextCharacterLabel={
                      nextKanji
                        ? `${nextKanji.char} · ${nextKanji.sinoVi}`
                        : null
                    }
                    onComplete={() => advanceToNextKanji(true)}
                    onNext={() => advanceToNextKanji(false)}
                  />
                </Card>

                {/* Compound Vocabulary Card */}
                {detail?.vocabulary && detail.vocabulary.length > 0 && (
                  <Card className="gap-3 p-4">
                    <Text
                      className="font-sans-bold text-base"
                      style={{ color: tokens.textPrimary }}
                    >
                      Từ vựng chứa {activeKanji.char}
                    </Text>

                    <View className="gap-2.5">
                      {detail.vocabulary.slice(0, 6).map((v) => (
                        <View
                          key={v.id}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            borderRadius: 14,
                            backgroundColor: tokens.exampleBg,
                            paddingHorizontal: 14,
                            paddingVertical: 10,
                          }}
                        >
                          <View className="flex-1 pr-3">
                            <Text
                              className="font-jp-bold text-sm"
                              style={{ color: tokens.textPrimary }}
                            >
                              {v.word} ({v.reading})
                              <Text
                                className="font-sans text-xs"
                                style={{ color: tokens.textSecondary }}
                              >
                                {' '}
                                — {v.meaningVi}
                              </Text>
                            </Text>
                          </View>
                          <SpeakButton
                            text={v.word || v.reading}
                            compact
                            size="sm"
                          />
                        </View>
                      ))}
                    </View>
                  </Card>
                )}
              </>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
