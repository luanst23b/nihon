import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { ChevronRight, Lock } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { Badge, Card, Text } from '@/src/components/ui';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { useProPromptStore } from '@/src/stores/pro-prompt-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

export default function ReadingHubScreen() {
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const [tab, setTab] = useState<'reading' | 'translate'>('reading');
  const [level, setLevel] = useState<JlptLevel>(user?.jlptLevel ?? 'N5');

  useEffect(() => {
    if (user?.jlptLevel) {
      setLevel(user.jlptLevel);
    }
  }, [user?.jlptLevel]);

  const { data: passageRes, isLoading: loadingPassages } = useQuery({
    queryKey: ['reading-passages', level, user?.id],
    queryFn: () => haruApi.getReadingPassages(level),
    enabled: tab === 'reading',
  });

  const { data: translationRes, isLoading: loadingSets } = useQuery({
    queryKey: ['translation-sets', level, user?.id],
    queryFn: () => haruApi.getTranslationSets(level),
    enabled: tab === 'translate',
  });

  const passages = Array.isArray(passageRes?.items) ? passageRes.items : [];
  const translationSets = Array.isArray(translationRes?.items)
    ? translationRes.items
    : [];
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
              Đọc hiểu &amp; Luyện dịch
            </Text>
            <Text className="text-xs" style={{ color: tokens.textSecondary }}>
              50 bài đọc hiểu &amp; 1.050+ câu dịch AI + Romaji → Kana tự động
            </Text>
          </View>
        </View>

        <View
          style={{
            marginTop: 12,
            flexDirection: 'row',
            borderRadius: 9999,
            backgroundColor: tokens.warmSand,
            padding: 4,
            gap: 4,
          }}
        >
          <Pressable
            onPress={() => {
              hapticSelection();
              setTab('reading');
            }}
            style={[
              {
                flex: 1,
                alignItems: 'center',
                borderRadius: 9999,
                paddingVertical: 8,
                backgroundColor: tab === 'reading' ? tokens.card : 'transparent',
              },
              tab === 'reading' ? cardShadow : undefined,
            ]}
          >
            <Text
              className="font-sans-bold text-xs"
              style={{
                color:
                  tab === 'reading' ? tokens.textPrimary : tokens.textSecondary,
              }}
            >
              Đọc hiểu (50 bài)
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              hapticSelection();
              setTab('translate');
            }}
            style={[
              {
                flex: 1,
                alignItems: 'center',
                borderRadius: 9999,
                paddingVertical: 8,
                backgroundColor:
                  tab === 'translate' ? tokens.card : 'transparent',
              },
              tab === 'translate' ? cardShadow : undefined,
            ]}
          >
            <Text
              className="font-sans-bold text-xs"
              style={{
                color:
                  tab === 'translate'
                    ? tokens.textPrimary
                    : tokens.textSecondary,
              }}
            >
              Luyện dịch Việt → Nhật
            </Text>
          </Pressable>
        </View>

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
                  setLevel(lvl);
                }}
                style={{
                  borderRadius: 9999,
                  borderWidth: active ? 0 : 1,
                  borderColor: tokens.border,
                  backgroundColor: active ? tokens.primary : tokens.card,
                  paddingHorizontal: 15,
                  paddingVertical: 7,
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
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 148, gap: 12 }}
      >
        {(tab === 'reading' ? loadingPassages : loadingSets) ? (
          <View className="items-center py-12">
            <ActivityIndicator size="large" color={tokens.primary} />
          </View>
        ) : tab === 'reading' ? (
          passages.length === 0 ? (
            <Card className="p-6">
              <Text variant="muted" className="text-center text-xs">
                Chưa có bài đọc cho cấp độ {level}.
              </Text>
            </Card>
          ) : (
            passages.map((p) => (
              <Pressable
                key={p.id}
                onPress={() => {
                  hapticLight();
                  if (p.locked) {
                    useProPromptStore.getState().openProPrompt({
                      title: `Mở khóa bài đọc ${p.titleVi}`,
                      description:
                        'Nâng cấp Haru Pro để đọc trọn 50 bài Đọc hiểu có giải thích chi tiết và audio bản xứ từ N5 → N1.',
                      featureTag: `ĐỌC HIỂU ${p.level}`,
                    });
                    return;
                  }
                  router.push(`/reading/${p.slug}`);
                }}
              >
                <Card className="flex-row items-center gap-3 p-4">
                  <View className="flex-1 gap-1">
                    <View className="flex-row items-center gap-2">
                      <Badge variant={p.locked ? 'gold' : 'matcha'}>
                        <Text>
                          {p.level} · {p.locked ? 'Pro' : 'Miễn phí'}
                        </Text>
                      </Badge>
                      <Text variant="small">
                        ~{p.estimatedMinutes} phút · {p.questionCount} câu
                      </Text>
                    </View>
                    <Text
                      className="font-sans-bold text-sm"
                      style={{ color: tokens.textPrimary }}
                    >
                      {p.titleVi}
                    </Text>
                    <Text
                      className="font-jp text-xs"
                      style={{ color: tokens.textSecondary }}
                    >
                      {p.title.replace(/\[[^\]\n]+\]/g, '')}
                    </Text>
                  </View>
                  {p.locked ? (
                    <Lock size={16} color={tokens.gold} />
                  ) : (
                    <ChevronRight size={18} color={tokens.textSecondary} />
                  )}
                </Card>
              </Pressable>
            ))
          )
        ) : translationSets.length === 0 ? (
          <Card className="p-6">
            <Text variant="muted" className="text-center text-xs">
              Chưa có bộ bài dịch cho cấp độ {level}.
            </Text>
          </Card>
        ) : (
          translationSets.map((s) => (
            <Pressable
              key={s.id}
              onPress={() => {
                hapticLight();
                if (s.locked) {
                  useProPromptStore.getState().openProPrompt({
                    title: `Mở khóa bộ dịch ${s.title}`,
                    description:
                      'Nâng cấp Haru Pro để luyện dịch 1.050+ câu thực chiến kèm AI chấm chi tiết từng cấu trúc.',
                    featureTag: `LUYỆN DỊCH ${s.level}`,
                  });
                  return;
                }
                router.push(`/reading/translate/${s.slug}`);
              }}
            >
              <Card className="flex-row items-center gap-3 p-4">
                <View className="flex-1 gap-1">
                  <View className="flex-row items-center gap-2">
                    <Badge variant={s.locked ? 'gold' : 'hanko'}>
                      <Text>
                        {s.level} · {s.locked ? 'Pro' : `${s.totalItems} câu`}
                      </Text>
                    </Badge>
                    {s.completedItems > 0 && (
                      <Text
                        className="font-sans-bold text-xs"
                        style={{ color: tokens.primary }}
                      >
                        Đạt {s.completedItems}/{s.totalItems}
                      </Text>
                    )}
                  </View>
                  <Text
                    className="font-sans-bold text-sm"
                    style={{ color: tokens.textPrimary }}
                  >
                    {s.title}
                  </Text>
                  <Text
                    numberOfLines={1}
                    className="text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    {s.topic}
                  </Text>
                </View>
                {s.locked ? (
                  <Lock size={16} color={tokens.gold} />
                ) : (
                  <ChevronRight size={18} color={tokens.textSecondary} />
                )}
              </Card>
            </Pressable>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
