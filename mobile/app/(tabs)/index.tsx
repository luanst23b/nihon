import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  ChevronDown,
  ChevronUp,
  Film,
  Flame,
  Gamepad2,
  Hash,
  Languages,
  Layers,
  Mic,
  Search,
  Sparkles,
  Target,
  Trophy,
  X,
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  Image,
  Modal,
  PixelRatio,
  Pressable,
  RefreshControl,
  ScrollView,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HankoSeal } from '@/src/components/study/HankoSeal';
import { Haru3DShowcase } from '@/src/components/study/Haru3DShowcase';
import { HaruAvatar } from '@/src/components/study/HaruAvatar';
import { StreakFireCalendar } from '@/src/components/study/StreakFireCalendar';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const HOME_RAMEN_3D = require('../../assets/images/3d/scene-ramen-dining.jpg') as number;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const HOME_MATSURI_3D = require('../../assets/images/3d/scene-kyoto-matsuri.jpg') as number;
import {
  Badge,
  Button,
  Progress,
  Text,
} from '@/src/components/ui';
import {
  ALL_JLPT_LEVELS,
  HARU_STATS,
  JLPT_LEVEL_INFO,
} from '@/src/lib/curriculum-meta';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { useDictionaryStore } from '@/src/stores/dictionary-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

export default function HomeTabScreen() {
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const { welcomeTest } = useLocalSearchParams<{ welcomeTest?: string }>();
  const openDictionary = useDictionaryStore((s) => s.open);
  const queryClient = useQueryClient();
  const [selectedLevel, setSelectedLevel] = useState<JlptLevel>(
    user?.jlptLevel ?? 'N5',
  );
  const [placementHidden, setPlacementHidden] = useState(false);

  useEffect(() => {
    if (user?.jlptLevel) {
      setSelectedLevel(user.jlptLevel);
    }
  }, [user?.jlptLevel]);

  useEffect(() => {
    setPlacementHidden(false);
  }, [user?.id]);

  const { data: placementStatus } = useQuery({
    queryKey: ['placement-status', user?.id],
    queryFn: () => haruApi.getPlacementStatus(),
    enabled: Boolean(user?.id),
    staleTime: 0,
    refetchOnMount: 'always',
  });

  const dismissPlacementMutation = useMutation({
    mutationFn: () => haruApi.dismissPlacementTest(),
    onSettled: () => {
      setPlacementHidden(true);
      if (welcomeTest) {
        router.setParams({ welcomeTest: undefined });
      }
      void queryClient.invalidateQueries({ queryKey: ['placement-status'] });
    },
  });

  const [refreshingHome, setRefreshingHome] = useState(false);
  const [showExtraTools, setShowExtraTools] = useState(false);
  const { width: windowWidth } = useWindowDimensions();
  const fontScale = PixelRatio.getFontScale();
  const useSingleColTools = fontScale >= 1.25 || windowWidth < 360;

  const { data: courses, isError: coursesError, refetch: refetchCourses } =
    useQuery({
      queryKey: ['courses', selectedLevel],
      queryFn: () => haruApi.getCourses(selectedLevel),
    });

  const { data: dailyPlan, refetch: refetchDailyPlan } = useQuery({
    queryKey: ['daily-plan', user?.id],
    queryFn: () => haruApi.getDailyPlan(),
    enabled: Boolean(user?.id),
  });

  const { data: progressSummary, refetch: refetchProgress } = useQuery({
    queryKey: ['progress-summary', user?.id],
    queryFn: () => haruApi.getProgressSummary(),
    enabled: Boolean(user?.id),
  });

  const { data: readiness, refetch: refetchReadiness } = useQuery({
    queryKey: ['readiness', selectedLevel, user?.id],
    queryFn: () => haruApi.getReadiness(selectedLevel),
  });

  const handleRefreshHome = async () => {
    hapticLight();
    setRefreshingHome(true);
    try {
      await Promise.all([
        refetchCourses(),
        refetchReadiness(),
        user?.id ? refetchDailyPlan() : Promise.resolve(),
        user?.id ? refetchProgress() : Promise.resolve(),
      ]);
    } finally {
      setRefreshingHome(false);
    }
  };

  const levelLessons = (courses ?? []).flatMap((c) => c.lessons);
  const firstLesson = levelLessons[0];
  const levelTotal = levelLessons.length || (selectedLevel === 'N5' || selectedLevel === 'N4' ? 25 : 10);
  const completedLessons =
    progressSummary?.jlptLevel === selectedLevel
      ? progressSummary.completedLessons
      : 0;

  const progressPct = dailyPlan
    ? Math.min(
        100,
        Math.round(
          ((dailyPlan.completedMinutes ?? 0) /
            Math.max(1, dailyPlan.dailyTargetMinutes ?? 120)) *
            100,
        ),
      )
    : levelTotal > 0
      ? Math.round((completedLessons / levelTotal) * 100)
      : 0;

  const nextTask = (dailyPlan?.todayTasks ?? []).find((t) => !t.doneToday);
  const accessibleLessons = levelLessons.filter(
    (l) => !l.isPro || user?.plan === 'PRO',
  );
  const nextIncompleteLesson =
    accessibleLessons[
      Math.min(completedLessons, Math.max(0, accessibleLessons.length - 1))
    ] ?? firstLesson;
  const primaryDailyAction = nextTask
    ? {
        ctaLabel: `Làm ngay: ${nextTask.title}`,
        hint: `Nhiệm vụ ưu tiên hôm nay · ~${nextTask.estimatedMinutes} phút`,
        onPress: () => {
          if (nextTask.href.startsWith('/')) {
            router.push(nextTask.href as never);
          } else {
            router.push('/(tabs)/srs');
          }
        },
      }
    : nextIncompleteLesson?.slug
      ? {
          ctaLabel: `Học tiếp: ${nextIncompleteLesson.title}`,
          hint: `1 bước chính hôm nay · Lộ trình ${selectedLevel}`,
          onPress: () => router.push(`/lessons/${nextIncompleteLesson.slug}`),
        }
      : {
          ctaLabel: `Bắt đầu bài học ${selectedLevel}`,
          hint: `Tập trung hoàn thành 1 bài hôm nay`,
          onPress: () => router.push('/(tabs)/lessons'),
        };

  const coreModules = [
    {
      title: 'Gia sư AI Sensei',
      desc: 'Nói 1-1 & sửa phát âm',
      badge: 'AI',
      circleBg: tokens.iconCircleGreenBg,
      iconColor: tokens.primary,
      pillBg: tokens.primary,
      icon: Mic,
      onPress: () => router.push('/ai-tutor'),
    },
    {
      title: 'Đọc hiểu & Dịch',
      desc: '50 bài đọc · AI chấm',
      badge: 'Đọc · Dịch',
      circleBg: tokens.iconCircleBlueBg,
      iconColor: '#1E5F6E',
      pillBg: '#1E5F6E',
      icon: BookOpen,
      onPress: () => router.push('/reading'),
    },
    {
      title: `Thi thử JLPT ${selectedLevel}`,
      desc: 'Đề thông minh & xác suất đỗ',
      badge: readiness
        ? `${readiness.estimatedPassProbability}% đỗ`
        : 'JLPT',
      circleBg: tokens.iconCircleRoseBg,
      iconColor: tokens.accent,
      pillBg: tokens.accent,
      icon: Target,
      onPress: () => router.push(`/quiz/adaptive/${selectedLevel}`),
    },
    {
      title: 'Video Song ngữ',
      desc: '125 tập hội thoại',
      badge: '125 tập',
      circleBg: tokens.iconCircleAmberBg,
      iconColor: tokens.gold,
      pillBg: '#52493F',
      icon: Film,
      onPress: () => router.push('/video'),
    },
  ];

  const extraModules = [
    {
      title: 'Chia thể động từ',
      desc: '14 dạng & Bảng 5 cột Minna',
      badge: '14 dạng',
      circleBg: isDark ? '#272D1F' : '#EFF3DF',
      iconColor: '#5B6429',
      pillBg: '#5C4D3C',
      icon: Languages,
      onPress: () => router.push('/conjugation'),
    },
    {
      title: 'Sổ tay Chữ & Đếm',
      desc: 'Chữ cái · Giờ · 17 Bộ đếm',
      badge: 'Sổ tay',
      circleBg: tokens.iconCircleAmberBg,
      iconColor: tokens.gold,
      pillBg: '#8A6320',
      icon: Hash,
      onPress: () => router.push('/handbook'),
    },
    {
      title: 'Thẻ Ngữ pháp',
      desc: 'Flashcard mẫu câu N5→N1',
      badge: 'Thẻ nhớ',
      circleBg: tokens.iconCircleGreenBg,
      iconColor: tokens.primary,
      pillBg: tokens.primary,
      icon: Layers,
      onPress: () =>
        router.push({
          pathname: '/(tabs)/srs',
          params: { tab: 'grammar' },
        }),
    },
    {
      title: 'Test 4 Kỹ năng',
      desc: 'Định cấp & xếp lộ trình',
      badge: 'Định cấp',
      circleBg: tokens.primaryTint,
      iconColor: tokens.primary,
      pillBg: '#8A6320',
      icon: Award,
      onPress: () => router.push('/placement-test'),
    },
    {
      title: 'Mini-game Nhật ngữ',
      desc: 'Rút quẻ · Đấu Thẻ Đỏ-Xanh · Chẵn Lẻ Kanji',
      badge: '6 trò',
      circleBg: tokens.iconCircleRoseBg,
      iconColor: tokens.accent,
      pillBg: tokens.accent,
      icon: Gamepad2,
      onPress: () => router.push('/games'),
    },
    {
      title: 'Bảng xếp hạng',
      desc: 'Thi đua XP & chuỗi ngày',
      badge: 'Top XP',
      circleBg: tokens.goldTint,
      iconColor: tokens.gold,
      pillBg: '#9E6C19',
      icon: Trophy,
      onPress: () => router.push('/ranking'),
    },
  ];

  const visibleModules = showExtraTools
    ? [...coreModules, ...extraModules]
    : coreModules;

  const showPlacementPrompt = Boolean(
    user?.id &&
      !placementHidden &&
      !placementStatus?.completed &&
      (placementStatus?.needsPlacementPrompt || welcomeTest === '1'),
  );

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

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
            refreshing={refreshingHome}
            onRefresh={() => void handleRefreshHome()}
            tintColor={tokens.primary}
            colors={[tokens.primary]}
          />
        }
        contentContainerStyle={{ padding: 16, paddingBottom: 112, gap: 15 }}
      >
        {/* Greeting + Avatar + Streak Pill Header */}
        <View className="flex-row items-center justify-between pt-1">
          <Pressable
            onPress={() => {
              hapticLight();
              router.push(user ? '/(tabs)/profile' : '/(auth)/login');
            }}
            className="flex-row items-center gap-3 flex-1 pr-2"
          >
            {user?.avatarUrl ? (
              <HaruAvatar
                avatarUrl={user.avatarUrl}
                name={user.name || user.email}
                size={46}
                borderColor={tokens.accent}
              />
            ) : (
              <HankoSeal size={44} />
            )}
            <View className="flex-1">
              <Text
                numberOfLines={1}
                className="font-jp text-xs"
                style={{ color: tokens.textSecondary }}
              >
                おはようございます{user?.name ? ` · ${user.name}` : ''}
              </Text>
              <Text
                numberOfLines={1}
                className="font-sans-bold text-[20px] leading-tight"
                style={{ color: tokens.textPrimary }}
              >
                Haru Japanese
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => {
              hapticLight();
              router.push(user ? '/(tabs)/profile' : '/(auth)/login');
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
              borderRadius: 9999,
              paddingHorizontal: 12,
              paddingVertical: 7,
              backgroundColor: tokens.goldTint,
            }}
          >
            <Flame size={15} color="#C47B1B" fill="#E89A35" />
            <Text
              className="font-sans-bold text-xs"
              style={{ color: isDark ? '#F5C469' : '#6A4712' }}
            >
              {user
                ? `${progressSummary?.streakDays ?? user.streakDays} ngày`
                : 'Đăng nhập'}
            </Text>
          </Pressable>
        </View>

        {/* Rounded Pill Search Bar */}
        <Pressable
          testID="home-search-pill"
          accessibilityRole="button"
          accessibilityLabel="Mở Từ điển Vạn năng Haru"
          onPress={() => {
            hapticLight();
            openDictionary();
          }}
          style={[
            {
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              borderRadius: 9999,
              borderWidth: 1,
              borderColor: tokens.border,
              backgroundColor: tokens.card,
              paddingLeft: 16,
              paddingRight: 8,
              paddingVertical: 8,
            },
            cardShadow,
          ]}
        >
          <Search size={18} color={tokens.textSecondary} />
          <Text
            numberOfLines={1}
            className="flex-1 text-sm"
            style={{ color: tokens.textSecondary }}
          >
            Tra từ vựng, Kanji, ngữ pháp...
          </Text>
          <View
            style={{
              borderRadius: 9999,
              backgroundColor: tokens.warmSand,
              paddingHorizontal: 12,
              paddingVertical: 6,
            }}
          >
            <Text
              className="font-sans-semibold text-xs"
              style={{ color: tokens.textPrimary }}
            >
              Từ điển
            </Text>
          </View>
        </Pressable>

        {/* JLPT Level Pills */}
        <View className="flex-row gap-2">
          {ALL_JLPT_LEVELS.map((lvl) => {
            const active = lvl === selectedLevel;
            return (
              <Pressable
                key={lvl}
                onPress={() => {
                  hapticSelection();
                  setSelectedLevel(lvl);
                }}
                style={[
                  {
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 9999,
                    paddingVertical: 9,
                    borderWidth: active ? 0 : 1,
                    borderColor: tokens.border,
                    backgroundColor: active ? tokens.accent : tokens.card,
                  },
                  !active ? cardShadow : undefined,
                ]}
              >
                <Text
                  className="font-sans-bold text-xs"
                  style={{
                    color: active ? '#FFFFFF' : tokens.textPrimary,
                  }}
                >
                  {lvl}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Hero Fuji Card */}
        <View
          style={[
            {
              borderRadius: 20,
              borderWidth: 1,
              borderColor: tokens.border,
              backgroundColor: tokens.card,
              overflow: 'hidden',
            },
            cardShadow,
          ]}
        >
          <View className="relative h-40 w-full">
            <Image
              source={require('../../assets/images/japan-hero-fuji.webp')}
              className="h-full w-full"
              resizeMode="cover"
            />
            <View
              style={{
                position: 'absolute',
                inset: 0,
                justifyContent: 'space-between',
                backgroundColor: 'rgba(18, 22, 20, 0.28)',
                padding: 16,
              }}
            >
              <View
                style={{
                  alignSelf: 'flex-start',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(28, 25, 23, 0.42)',
                  borderWidth: 1,
                  borderColor: 'rgba(255, 255, 255, 0.25)',
                  paddingHorizontal: 12,
                  paddingVertical: 5,
                }}
              >
                <Text className="font-sans-semibold text-xs text-white">
                  {JLPT_LEVEL_INFO[selectedLevel].label} ·{' '}
                  {JLPT_LEVEL_INFO[selectedLevel].lessonRange}
                </Text>
              </View>

              <Text
                numberOfLines={2}
                className="font-sans-bold text-lg leading-snug text-white"
              >
                {firstLesson?.title ||
                  `80 bài học · ${HARU_STATS.vocabularyFormatted} từ vựng N5 → N1`}
              </Text>
            </View>
          </View>

          <View className="gap-3.5 p-4">
            <View className="flex-row items-center justify-between">
              <Text
                className="font-sans-medium text-xs"
                style={{ color: tokens.textPrimary }}
              >
                Lộ trình {selectedLevel} · {completedLessons}/{levelTotal} bài
              </Text>
              <Text
                className="font-sans-bold text-xs"
                style={{ color: tokens.primary }}
              >
                {progressPct}%
              </Text>
            </View>

            <Progress value={progressPct} />

            <View className="gap-2 pt-0.5">
              <Text
                maxFontSizeMultiplier={1.25}
                className="font-sans-medium text-[11px]"
                style={{ color: tokens.textSecondary }}
              >
                {primaryDailyAction.hint}
              </Text>
              <Pressable
                testID="home-daily-primary-cta"
                onPress={() => {
                  hapticLight();
                  primaryDailyAction.onPress();
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  borderRadius: 9999,
                  backgroundColor: tokens.primary,
                  paddingHorizontal: 18,
                  paddingVertical: 14,
                }}
              >
                <Text
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.25}
                  className="font-sans-bold text-sm text-white"
                  style={{ flexShrink: 1 }}
                >
                  {primaryDailyAction.ctaLabel}
                </Text>
                <ArrowRight size={16} color="#FFFFFF" strokeWidth={2.2} />
              </Pressable>

              <View className="flex-row items-center justify-between pt-0.5">
                <Pressable
                  onPress={() => {
                    hapticLight();
                    router.push('/(tabs)/srs');
                  }}
                >
                  <Text
                    maxFontSizeMultiplier={1.2}
                    className="font-sans-semibold text-xs"
                    style={{ color: tokens.primary }}
                  >
                    Ôn SRS nhanh →
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    hapticLight();
                    router.push('/(tabs)/lessons');
                  }}
                >
                  <Text
                    maxFontSizeMultiplier={1.2}
                    className="font-sans-semibold text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    Xem lộ trình {selectedLevel} →
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        {/* Daily Study Fire Streak Calendar */}
        {coursesError && (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: tokens.gold,
              backgroundColor: tokens.goldTint,
              paddingHorizontal: 14,
              paddingVertical: 10,
            }}
          >
            <Text
              className="flex-1 text-xs leading-snug"
              style={{ color: tokens.textPrimary }}
            >
              Chưa kết nối được máy chủ giáo trình — Bài 00, Sổ tay, Chia thể &amp;
              Mini-Game vẫn dùng được Offline.
            </Text>
            <Pressable
              onPress={() => void handleRefreshHome()}
              style={{
                borderRadius: 9999,
                backgroundColor: tokens.primary,
                paddingHorizontal: 12,
                paddingVertical: 6,
              }}
            >
              <Text className="font-sans-bold text-[11px] text-white">
                Kết nối lại
              </Text>
            </Pressable>
          </View>
        )}

        {user && (
          <StreakFireCalendar
            dailyGoal={progressSummary?.dailyGoal}
            fallbackStreak={user.streakDays}
          />
        )}

        {/* AI Activity Sync & Adaptive Recommendation Card */}
        {user && (dailyPlan?.aiInsights || dailyPlan?.senseiAdviceVi) && (
          <View
            style={[
              {
                borderRadius: 20,
                borderWidth: 1.5,
                borderColor: tokens.primary,
                backgroundColor: isDark ? '#15221D' : '#F2F9F6',
                padding: 15,
                gap: 10,
              },
              isDark ? {} : HARU_CARD_SHADOW,
            ]}
          >
            <View className="flex-row items-center justify-between gap-2">
              <View className="flex-row items-center gap-2 flex-1">
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 10,
                    backgroundColor: tokens.primary,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Brain size={16} color="#FFFFFF" />
                </View>
                <View className="flex-1">
                  <Text
                    className="font-sans-bold text-sm"
                    style={{ color: tokens.textPrimary }}
                  >
                    AI Đồng bộ Tiến độ &amp; Phản xạ
                  </Text>
                  <Text
                    className="text-[11px]"
                    style={{ color: tokens.textSecondary }}
                  >
                    Tự động điều chỉnh câu hỏi toàn app theo bạn
                  </Text>
                </View>
              </View>
              {dailyPlan.aiInsights && (
                <Badge variant="matcha">
                  <Text>
                    {dailyPlan.aiInsights.recommendedDifficulty === 'hard'
                      ? 'Mức Khó'
                      : dailyPlan.aiInsights.recommendedDifficulty === 'medium'
                        ? 'Bình thường'
                        : 'Nền tảng'}
                  </Text>
                </Badge>
              )}
            </View>

            <Text
              className="text-xs leading-relaxed"
              style={{ color: tokens.textPrimary }}
            >
              {dailyPlan.aiInsights?.adaptiveSummaryVi ||
                dailyPlan.senseiAdviceVi}
            </Text>

            {dailyPlan.aiInsights &&
              dailyPlan.aiInsights.gamesPlayed > 0 && (
                <View className="flex-row flex-wrap gap-2">
                  <Badge variant="outline">
                    <Text>
                      Chính xác {dailyPlan.aiInsights.accuracyPct}%
                    </Text>
                  </Badge>
                  {dailyPlan.aiInsights.avgResponseMs ? (
                    <Badge variant="outline">
                      <Text>
                        Phản xạ {(dailyPlan.aiInsights.avgResponseMs / 1000).toFixed(1)}s
                      </Text>
                    </Badge>
                  ) : null}
                  {dailyPlan.aiInsights.weakTopics.slice(0, 2).map((w, i) => (
                    <Badge key={`home-weak-${i}`} variant="hanko">
                      <Text numberOfLines={1}>Ôn: {w}</Text>
                    </Badge>
                  ))}
                </View>
              )}

            <View className="flex-row flex-wrap gap-2 pt-0.5">
              <Pressable
                onPress={() => router.push('/games')}
                style={{
                  borderRadius: 9999,
                  backgroundColor: tokens.primary,
                  paddingHorizontal: 12,
                  paddingVertical: 7,
                }}
              >
                <Text className="font-sans-bold text-[11px] text-white">
                  Chơi Mini-game thích ứng →
                </Text>
              </Pressable>
              <Pressable
                onPress={() => router.push('/ai-tutor')}
                style={{
                  borderRadius: 9999,
                  borderWidth: 1,
                  borderColor: tokens.primary,
                  backgroundColor: tokens.card,
                  paddingHorizontal: 12,
                  paddingVertical: 7,
                }}
              >
                <Text
                  className="font-sans-bold text-[11px]"
                  style={{ color: tokens.primary }}
                >
                  Nói 1-1 với Sensei
                </Text>
              </Pressable>
            </View>
          </View>
        )}

        {/* 3D Interactive Scene Showcase */}
        <View className="gap-2.5 pt-0.5">
          <View className="flex-row items-center justify-between">
            <Text
              className="font-sans-bold text-[18px]"
              style={{ color: tokens.textPrimary }}
            >
              Trải nghiệm Bối cảnh 3D
            </Text>
            <Text
              className="font-sans-semibold text-xs"
              style={{ color: tokens.primary }}
            >
              Nhân vật &amp; Đời sống Nhật
            </Text>
          </View>
          <View className="flex-row gap-2.5">
            <View className="flex-1">
              <Haru3DShowcase
                source={HOME_RAMEN_3D}
                height={118}
                compact
                badge="Giao tiếp Quán ăn"
                title="AI Sensei &amp; Hội thoại"
                onPress={() => router.push('/ai-tutor')}
              />
            </View>
            <View className="flex-1">
              <Haru3DShowcase
                source={HOME_MATSURI_3D}
                height={118}
                compact
                badge="Lễ hội Kyoto 3D"
                title="6 Mini-Game Nhật ngữ"
                onPress={() => router.push('/games')}
              />
            </View>
          </View>
        </View>

        {/* Bento Grid: Luyện tập trọng tâm (4 công cụ chính + mở rộng 6 công cụ bổ trợ) */}
        <View className="gap-3 pt-1">
          <View className="flex-row items-center justify-between gap-2">
            <Text
              maxFontSizeMultiplier={1.25}
              className="font-sans-bold text-[18px]"
              style={{ color: tokens.textPrimary, flexShrink: 1 }}
            >
              Luyện tập trọng tâm
            </Text>
            <View className="flex-row items-center gap-1">
              <Sparkles size={14} color={tokens.accent} />
              <Text
                maxFontSizeMultiplier={1.2}
                className="font-sans-semibold text-xs"
                style={{ color: tokens.accent }}
              >
                {showExtraTools ? '10 công cụ' : '4 công cụ chính'}
              </Text>
            </View>
          </View>

          <View className="flex-row flex-wrap justify-between gap-y-3">
            {visibleModules.map((item) => {
              const Icon = item.icon;
              return (
                <Pressable
                  key={item.title}
                  onPress={() => {
                    hapticLight();
                    item.onPress();
                  }}
                  style={[
                    {
                      width: useSingleColTools ? '100%' : '48.3%',
                      borderRadius: 18,
                      borderWidth: 1,
                      borderColor: tokens.border,
                      backgroundColor: tokens.card,
                      padding: 13,
                      gap: 10,
                    },
                    cardShadow,
                  ]}
                >
                  <View className="flex-row items-center justify-between gap-2">
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 20,
                        backgroundColor: item.circleBg,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={19} color={item.iconColor} strokeWidth={2.1} />
                    </View>
                    <View
                      style={{
                        borderRadius: 9999,
                        backgroundColor: item.pillBg,
                        paddingHorizontal: 8,
                        paddingVertical: 3,
                        flexShrink: 1,
                      }}
                    >
                      <Text
                        numberOfLines={1}
                        maxFontSizeMultiplier={1.2}
                        className="font-sans-bold text-[10px] text-white"
                      >
                        {item.badge}
                      </Text>
                    </View>
                  </View>

                  <View className="gap-0.5">
                    <Text
                      numberOfLines={useSingleColTools || fontScale > 1.1 ? 2 : 1}
                      maxFontSizeMultiplier={1.3}
                      className="font-sans-bold text-[14px]"
                      style={{ color: tokens.textPrimary }}
                    >
                      {item.title}
                    </Text>
                    <Text
                      numberOfLines={useSingleColTools || fontScale > 1.1 ? 2 : 1}
                      maxFontSizeMultiplier={1.25}
                      className="text-[11px]"
                      style={{ color: tokens.textSecondary }}
                    >
                      {item.desc}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>

          <Pressable
            testID="toggle-extra-tools"
            onPress={() => {
              hapticSelection();
              setShowExtraTools((prev) => !prev);
            }}
            style={[
              {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: tokens.border,
                backgroundColor: tokens.card,
                paddingHorizontal: 14,
                paddingVertical: 11,
              },
              cardShadow,
            ]}
          >
            <Text
              maxFontSizeMultiplier={1.25}
              className="font-sans-semibold text-xs"
              style={{ color: tokens.primary }}
            >
              {showExtraTools
                ? 'Thu gọn công cụ bổ trợ'
                : `Xem thêm ${extraModules.length} công cụ bổ trợ (Chia thể, Sổ tay, Trò chơi...)`}
            </Text>
            {showExtraTools ? (
              <ChevronUp size={16} color={tokens.primary} />
            ) : (
              <ChevronDown size={16} color={tokens.primary} />
            )}
          </Pressable>
        </View>
      </ScrollView>

      {/* Centered Placement Test Modal for newly registered / untested accounts */}
      <Modal
        visible={showPlacementPrompt}
        transparent
        animationType="fade"
        onRequestClose={() => dismissPlacementMutation.mutate()}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(28, 25, 23, 0.56)',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <View
            style={[
              {
                width: '100%',
                maxWidth: 400,
                borderRadius: 24,
                borderWidth: 1,
                borderColor: tokens.border,
                backgroundColor: tokens.card,
                padding: 22,
                gap: 14,
              },
              cardShadow,
            ]}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-2.5">
                <HankoSeal size={36} />
                <Badge variant="hanko">
                  <Text>Kiểm tra đầu vào</Text>
                </Badge>
              </View>
              <Pressable
                hitSlop={8}
                onPress={() => dismissPlacementMutation.mutate()}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  backgroundColor: tokens.warmSand,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={17} color={tokens.textPrimary} />
              </Pressable>
            </View>

            <Text variant="h2" className="leading-snug">
              Đo trình độ 4 kỹ năng JLPT
            </Text>

            <Text
              className="text-xs leading-relaxed"
              style={{ color: tokens.textSecondary }}
            >
              Làm nhanh bài đánh giá Từ vựng/Ngữ pháp · Đọc · Nghe · Viết/Nói
              để AI phân tích và tự động đồng bộ toàn bộ lộ trình học, bài giảng,
              video &amp; gia sư phù hợp trình độ thật của bạn.
            </Text>

            <View className="flex-row flex-wrap gap-1.5">
              {['Ngữ pháp & Kanji', 'Đọc hiểu', 'Nghe hiểu', 'Viết & Nói'].map(
                (sk) => (
                  <Badge key={sk} variant="matcha">
                    <Text>{sk}</Text>
                  </Badge>
                ),
              )}
            </View>

            <View className="gap-2 pt-1">
              <Button
                className="rounded-full"
                onPress={() => {
                  setPlacementHidden(true);
                  if (welcomeTest) {
                    router.setParams({ welcomeTest: undefined });
                  }
                  router.push('/placement-test');
                }}
              >
                <Text>Làm bài Test 4 kỹ năng ngay</Text>
                <ArrowRight size={17} color="#FFFFFF" />
              </Button>

              <Button
                variant="outline"
                className="rounded-full"
                loading={dismissPlacementMutation.isPending}
                onPress={() => dismissPlacementMutation.mutate()}
              >
                <Text>Để sau · Vào trang chủ</Text>
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
