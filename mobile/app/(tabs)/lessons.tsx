import { useQuery } from '@tanstack/react-query';
import { router, useFocusEffect } from 'expo-router';
import {
  ChevronRight,
  Crown,
  Lock,
  RefreshCw,
  Volume2,
} from 'lucide-react-native';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { CircularProgressRing } from '@/src/components/study/CircularProgressRing';
import { Badge, Button, Card, Text } from '@/src/components/ui';
import { ALL_JLPT_LEVELS, JLPT_LEVEL_INFO } from '@/src/lib/curriculum-meta';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import {
  loadLessonZeroProgress,
  summarizeLessonZeroProgress,
} from '@/src/lib/lesson-zero-progress';
import { useAuthStore } from '@/src/stores/auth-store';
import { useProPromptStore } from '@/src/stores/pro-prompt-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

export default function LessonsTabScreen() {
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const [level, setLevel] = useState<JlptLevel>(user?.jlptLevel ?? 'N5');
  const [lessonZeroSummary, setLessonZeroSummary] = useState(() =>
    summarizeLessonZeroProgress({
      masteredFlashcards: {},
      practicedWrites: {},
      bestQuizPct: 0,
    }),
  );

  useFocusEffect(
    useCallback(() => {
      void loadLessonZeroProgress().then((p) => {
        setLessonZeroSummary(summarizeLessonZeroProgress(p));
      });
    }, []),
  );

  useEffect(() => {
    if (user?.jlptLevel) {
      setLevel(user.jlptLevel);
    }
  }, [user?.jlptLevel]);

  const {
    data: courses,
    isLoading,
    isError,
    isRefetching,
    refetch,
  } = useQuery({
    queryKey: ['courses', level],
    queryFn: () => haruApi.getCourses(level),
  });

  const { data: progressSummary } = useQuery({
    queryKey: ['progress-summary', user?.id],
    queryFn: () => haruApi.getProgressSummary(),
    enabled: Boolean(user?.id),
  });

  const lessons = (courses ?? []).flatMap((c) => c.lessons);
  const hasPro = user?.plan === 'PRO' || user?.role === 'ADMIN';
  const totalLessons =
    lessons.length || (level === 'N5' || level === 'N4' ? 25 : 10);
  const completedForLevel =
    progressSummary?.jlptLevel === level ? progressSummary.completedLessons : 0;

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
        <View className="flex-row items-center justify-between gap-3">
          <View className="flex-1">
            <Text
              className="font-sans-bold text-[24px] tracking-tight"
              style={{ color: tokens.textPrimary }}
            >
              Lộ trình 80 bài học
            </Text>
            <Text
              className="mt-0.5 text-xs"
              style={{ color: tokens.textSecondary }}
            >
              {JLPT_LEVEL_INFO[level].shortDesc} ·{' '}
              {JLPT_LEVEL_INFO[level].lessonRange}
            </Text>
          </View>
          <CircularProgressRing
            completed={completedForLevel}
            total={totalLessons}
            size={54}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingTop: 12 }}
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
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                }}
              >
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: active ? '#FFFFFF' : tokens.textPrimary }}
                >
                  JLPT {lvl}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => {
              hapticLight();
              void refetch();
            }}
            tintColor={tokens.primary}
            colors={[tokens.primary]}
          />
        }
        contentContainerStyle={{ padding: 16, paddingBottom: 112, gap: 12 }}
      >
        {level === 'N5' ? (
          <Pressable
            testID="lesson-0-card"
            onPress={() => {
              hapticLight();
              router.push('/lesson-0');
            }}
            style={[
              {
                borderRadius: 18,
                borderWidth: 1.5,
                borderColor: tokens.primary,
                backgroundColor: tokens.card,
                padding: 15,
              },
              isDark ? {} : HARU_CARD_SHADOW,
            ]}
          >
            <View className="flex-row items-center gap-3.5">
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  backgroundColor: tokens.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  className="font-sans-bold text-[15px]"
                  style={{ color: '#FFFFFF' }}
                >
                  00
                </Text>
              </View>

              <View className="flex-1 gap-1">
                <View className="flex-row flex-wrap items-center gap-2">
                  <Badge variant="matcha">
                    <Text
                      className="font-sans-bold text-[11px]"
                      style={{ color: tokens.primary }}
                    >
                      Nhập môn · Miễn phí
                    </Text>
                  </Badge>
                  <View className="flex-row items-center gap-1">
                    <Volume2 size={12} color={tokens.textSecondary} />
                    <Text
                      className="text-xs"
                      style={{ color: tokens.textSecondary }}
                    >
                      92 chữ Hira/Kata · Số đếm · Tập viết
                    </Text>
                  </View>
                </View>

                <Text
                  numberOfLines={2}
                  className="font-sans-bold text-[15px] leading-snug"
                  style={{ color: tokens.textPrimary }}
                >
                  Bài 00: Bảng chữ cái &amp; Số đếm cơ bản
                </Text>

                <Text
                  numberOfLines={1}
                  className="text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  {lessonZeroSummary.hasAnyProgress
                    ? `Đã thuộc ${lessonZeroSummary.masteredCount} thẻ · Viết ${lessonZeroSummary.practicedCount} chữ · Cao nhất ${lessonZeroSummary.bestQuizPct}%`
                    : 'Bảng Hira & Kata, Flashcard lật thẻ, Tập viết & Kiểm tra chữ cái'}
                </Text>
              </View>

              <ChevronRight size={18} color={tokens.primary} />
            </View>
          </Pressable>
        ) : (
          <Pressable
            onPress={() => {
              hapticLight();
              router.push('/lesson-0');
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderRadius: 14,
              borderWidth: 1,
              borderColor: tokens.border,
              backgroundColor: tokens.primaryTint,
              paddingHorizontal: 14,
              paddingVertical: 10,
            }}
          >
            <Text
              className="font-sans-bold text-xs flex-1 pr-2"
              style={{ color: tokens.primary }}
            >
              Bài 00: Ôn Bảng chữ cái Hira/Kata, Số đếm &amp; Flashcard
            </Text>
            <ChevronRight size={15} color={tokens.primary} />
          </Pressable>
        )}

        {isLoading && (
          <View className="items-center py-12">
            <ActivityIndicator size="large" color={tokens.primary} />
            <Text variant="muted" className="mt-3 text-xs">
              Đang tải danh sách bài học {level}...
            </Text>
          </View>
        )}

        {isError && (
          <Card className="items-center gap-3 p-6">
            <Text variant="h3">Không tải được giáo trình</Text>
            <Text variant="muted" className="text-center text-xs">
              Không thể kết nối đến máy chủ. Vui lòng thử lại sau ít giây.
            </Text>
            <Button variant="outline" size="sm" onPress={() => void refetch()}>
              <RefreshCw size={14} color={tokens.textPrimary} />
              <Text>Thử lại</Text>
            </Button>
          </Card>
        )}

        {!isLoading &&
          !isError &&
          lessons.map((lesson) => {
            const locked = lesson.isPro && !hasPro;
            const squareBg = lesson.isPro
              ? tokens.goldTint
              : tokens.primaryTint;
            const squareFg = lesson.isPro ? tokens.gold : tokens.primary;

            return (
              <Pressable
                key={lesson.id}
                onPress={() => {
                  hapticLight();
                  if (locked) {
                    useProPromptStore.getState().openProPrompt({
                      title: `Mở khóa ${lesson.title}`,
                      description:
                        'Bài 01–03 N5 miễn phí hoàn toàn. Nâng cấp Haru Pro để mở khóa toàn bộ 80 bài học N5 → N1, ngữ pháp chuyên sâu và bài đọc.',
                      featureTag: `${level} · HARU PRO`,
                    });
                    return;
                  }
                  router.push(`/lessons/${lesson.slug}`);
                }}
                style={[
                  {
                    borderRadius: 18,
                    borderWidth: 1,
                    borderColor: tokens.border,
                    backgroundColor: tokens.card,
                    padding: 15,
                  },
                  isDark ? {} : HARU_CARD_SHADOW,
                ]}
              >
                <View className="flex-row items-center gap-3.5">
                  <View
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      backgroundColor: squareBg,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text
                      className="font-sans-bold text-[15px]"
                      style={{ color: squareFg }}
                    >
                      {String(lesson.order).padStart(2, '0')}
                    </Text>
                  </View>

                  <View className="flex-1 gap-1">
                    <View className="flex-row flex-wrap items-center gap-2">
                      <Badge variant={lesson.isPro ? 'gold' : 'matcha'}>
                        <View className="flex-row items-center gap-1">
                          {lesson.isPro && (
                            <Crown size={11} color={tokens.gold} />
                          )}
                          <Text
                            className="font-sans-bold text-[11px]"
                            style={{
                              color: lesson.isPro
                                ? tokens.gold
                                : tokens.primary,
                            }}
                          >
                            {lesson.isPro ? 'Pro' : 'Miễn phí'}
                          </Text>
                        </View>
                      </Badge>
                      {lesson._count && (
                        <View className="flex-row items-center gap-1">
                          <Volume2 size={12} color={tokens.textSecondary} />
                          <Text
                            className="text-xs"
                            style={{ color: tokens.textSecondary }}
                          >
                            {lesson._count.vocabulary} từ ·{' '}
                            {lesson._count.grammar} ngữ pháp
                          </Text>
                        </View>
                      )}
                    </View>

                    <Text
                      numberOfLines={2}
                      className="font-sans-bold text-[15px] leading-snug"
                      style={{ color: tokens.textPrimary }}
                    >
                      {lesson.title}
                    </Text>

                    {lesson.summary && (
                      <Text
                        numberOfLines={1}
                        className="text-xs"
                        style={{ color: tokens.textSecondary }}
                      >
                        {lesson.summary}
                      </Text>
                    )}
                  </View>

                  {locked ? (
                    <Lock size={16} color={tokens.gold} />
                  ) : (
                    <ChevronRight size={18} color={tokens.textSecondary} />
                  )}
                </View>
              </Pressable>
            );
          })}
      </ScrollView>
    </SafeAreaView>
  );
}
