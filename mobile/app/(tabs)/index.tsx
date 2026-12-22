import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  Film,
  Flame,
  Gamepad2,
  History,
  Languages,
  Layers,
  Mic,
  Search,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  X,
} from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HankoSeal } from '@/src/components/study/HankoSeal';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  HaruBottomSheet,
  Input,
  Progress,
  Text,
} from '@/src/components/ui';
import {
  ALL_JLPT_LEVELS,
  HARU_STATS,
  JLPT_LEVEL_INFO,
} from '@/src/lib/curriculum-meta';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import {
  clearSearchHistory,
  loadSearchHistory,
  pushSearchHistory,
  type SearchHistoryItem,
} from '@/src/lib/search-history';
import { useAuthStore } from '@/src/stores/auth-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

export default function HomeTabScreen() {
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();
  const [selectedLevel, setSelectedLevel] = useState<JlptLevel>(
    user?.jlptLevel ?? 'N5',
  );
  const [quickQuery, setQuickQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);
  const [placementHidden, setPlacementHidden] = useState(false);
  const lookupSheetRef = useRef<BottomSheetModal>(null);
  const historyScope = user?.id ?? 'guest';

  useEffect(() => {
    if (user?.jlptLevel) {
      setSelectedLevel(user.jlptLevel);
    }
  }, [user?.jlptLevel]);

  useEffect(() => {
    let active = true;
    void loadSearchHistory(historyScope).then((items) => {
      if (active) setSearchHistory(items);
    });
    return () => {
      active = false;
    };
  }, [historyScope]);

  useEffect(() => {
    setPlacementHidden(false);
  }, [user?.id]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(quickQuery.trim()), 260);
    return () => clearTimeout(t);
  }, [quickQuery]);

  const { data: placementStatus } = useQuery({
    queryKey: ['placement-status', user?.id],
    queryFn: () => haruApi.getPlacementStatus(),
    enabled: Boolean(user?.id),
  });

  const dismissPlacementMutation = useMutation({
    mutationFn: () => haruApi.dismissPlacementTest(),
    onSettled: () => {
      setPlacementHidden(true);
      void queryClient.invalidateQueries({ queryKey: ['placement-status'] });
    },
  });

  const { data: courses } = useQuery({
    queryKey: ['courses', selectedLevel],
    queryFn: () => haruApi.getCourses(selectedLevel),
  });

  const { data: dailyPlan } = useQuery({
    queryKey: ['daily-plan', user?.id],
    queryFn: () => haruApi.getDailyPlan(),
    enabled: Boolean(user?.id),
  });

  const { data: progressSummary } = useQuery({
    queryKey: ['progress-summary', user?.id],
    queryFn: () => haruApi.getProgressSummary(),
    enabled: Boolean(user?.id),
  });

  const { data: readiness } = useQuery({
    queryKey: ['readiness', selectedLevel, user?.id],
    queryFn: () => haruApi.getReadiness(selectedLevel),
  });

  const { data: lookupData, isFetching: isSearchingCurriculum } = useQuery({
    queryKey: ['universal-lookup', debouncedQuery],
    queryFn: () => haruApi.universalLookup(debouncedQuery, 'all'),
    enabled: debouncedQuery.length >= 1,
  });

  const { data: universalEntry, isFetching: isSearchingAi } = useQuery({
    queryKey: ['universal-entry', debouncedQuery],
    queryFn: () => haruApi.lookupUniversalEntry(debouncedQuery, 'all'),
    enabled: debouncedQuery.length >= 1,
  });

  const isSearching = isSearchingCurriculum || isSearchingAi;

  useEffect(() => {
    if (!debouncedQuery || isSearching) return;
    const headword =
      universalEntry?.found && universalEntry.headword
        ? universalEntry.headword
        : lookupData?.vocab?.[0]?.word ||
          lookupData?.grammar?.[0]?.pattern ||
          lookupData?.kanji?.[0]?.char ||
          '';
    const meaningVi =
      universalEntry?.found && universalEntry.meaningVi
        ? universalEntry.meaningVi
        : lookupData?.vocab?.[0]?.meaningVi ||
          lookupData?.grammar?.[0]?.meaningVi ||
          lookupData?.kanji?.[0]?.meaningVi ||
          '';
    if (!headword && !meaningVi) return;

    void pushSearchHistory(historyScope, {
      query: debouncedQuery,
      headword: headword || debouncedQuery,
      meaningVi,
      kind: universalEntry?.kind || 'VOCAB',
    }).then(setSearchHistory);
  }, [debouncedQuery, historyScope, isSearching, lookupData, universalEntry]);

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

  const bentoModules = [
    {
      title: 'Gia sư AI Sensei',
      desc: 'Nói 1-1 & sửa phát âm',
      badge: 'Voice AI',
      circleBg: tokens.iconCircleGreenBg,
      iconColor: tokens.primary,
      pillBg: tokens.primary,
      icon: Mic,
      onPress: () => router.push('/ai-tutor'),
    },
    {
      title: 'Đọc hiểu & Dịch',
      desc: '50 bài đọc · AI chấm',
      badge: '50 bài + AI',
      circleBg: tokens.iconCircleBlueBg,
      iconColor: '#1E5F6E',
      pillBg: '#1E5F6E',
      icon: BookOpen,
      onPress: () => router.push('/reading'),
    },
    {
      title: 'Chia thể 14 dạng',
      desc: 'Động từ & Kính ngữ',
      badge: 'Offline',
      circleBg: isDark ? '#272D1F' : '#EFF3DF',
      iconColor: '#5B6429',
      pillBg: '#5C4D3C',
      icon: Languages,
      onPress: () => router.push('/conjugation'),
    },
    {
      title: 'Video Song ngữ',
      desc: '50 tập hội thoại',
      badge: '50 tập',
      circleBg: tokens.iconCircleAmberBg,
      iconColor: tokens.gold,
      pillBg: '#52493F',
      icon: Film,
      onPress: () => router.push('/video'),
    },
    {
      title: `Thi thử JLPT ${selectedLevel}`,
      desc: 'Đề thông minh & xác suất đỗ',
      badge: readiness
        ? `${readiness.estimatedPassProbability}% đỗ`
        : 'Thích ứng',
      circleBg: tokens.iconCircleRoseBg,
      iconColor: tokens.accent,
      pillBg: tokens.accent,
      icon: Target,
      onPress: () => router.push(`/quiz/adaptive/${selectedLevel}`),
    },
    {
      title: 'Test 4 Kỹ năng',
      desc: 'Định cấp & xếp lộ trình',
      badge: '25 câu + AI',
      circleBg: tokens.primaryTint,
      iconColor: tokens.primary,
      pillBg: '#8A6320',
      icon: Award,
      onPress: () => router.push('/placement-test'),
    },
    {
      title: 'Thẻ Ngữ pháp',
      desc: 'Flashcard mẫu câu N5→N1',
      badge: 'Flashcard',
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
      title: 'Bảng xếp hạng',
      desc: 'Thi đua XP & chuỗi ngày',
      badge: 'Top XP',
      circleBg: tokens.goldTint,
      iconColor: tokens.gold,
      pillBg: '#9E6C19',
      icon: Trophy,
      onPress: () => router.push('/ranking'),
    },
    {
      title: 'Mini-game Nhật ngữ',
      desc: 'Lồng đèn · Tháp câu · Trợ từ',
      badge: '3 Trò chơi',
      circleBg: tokens.iconCircleRoseBg,
      iconColor: tokens.accent,
      pillBg: tokens.accent,
      icon: Gamepad2,
      onPress: () => router.push('/games'),
    },
    {
      title: 'Từ điển Vạn năng',
      desc: 'Tra AI, chia từ & lịch sử',
      badge: 'AI + Lịch sử',
      circleBg: tokens.iconCircleBlueBg,
      iconColor: '#1E5F6E',
      pillBg: '#1E5F6E',
      icon: BookMarked,
      onPress: () => lookupSheetRef.current?.present(),
    },
  ];

  const showPlacementPrompt = Boolean(
    user?.id && placementStatus?.needsPlacementPrompt && !placementHidden,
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
        contentContainerStyle={{ padding: 16, paddingBottom: 32, gap: 15 }}
      >
        {/* Greeting + Hanko Seal + Streak Pill Header */}
        <View className="flex-row items-center justify-between pt-1">
          <View className="flex-row items-center gap-3">
            <HankoSeal size={44} />
            <View>
              <Text
                className="font-jp text-xs"
                style={{ color: tokens.textSecondary }}
              >
                おはようございます{user?.name ? ` · ${user.name}` : ''}
              </Text>
              <Text
                className="font-sans-bold text-[20px] leading-tight"
                style={{ color: tokens.textPrimary }}
              >
                Haru Japanese
              </Text>
            </View>
          </View>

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
              {user ? `${user.streakDays} ngày` : 'Đăng nhập'}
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
            lookupSheetRef.current?.present();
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

            <View className="flex-row gap-2.5 pt-0.5">
              <Pressable
                onPress={() => {
                  hapticLight();
                  if (firstLesson?.slug) {
                    router.push(`/lessons/${firstLesson.slug}`);
                  } else {
                    router.push('/(tabs)/lessons');
                  }
                }}
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  borderRadius: 9999,
                  backgroundColor: tokens.primary,
                  paddingVertical: 13,
                }}
              >
                <Text className="font-sans-bold text-sm text-white">
                  Học bài ngay
                </Text>
                <ArrowRight size={16} color="#FFFFFF" strokeWidth={2.2} />
              </Pressable>

              <Pressable
                onPress={() => {
                  hapticLight();
                  router.push('/(tabs)/srs');
                }}
                style={{
                  borderRadius: 9999,
                  borderWidth: 1,
                  borderColor: tokens.border,
                  backgroundColor: tokens.card,
                  paddingHorizontal: 20,
                  paddingVertical: 13,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  className="font-sans-bold text-sm"
                  style={{ color: tokens.textPrimary }}
                >
                  Ôn SRS
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Bento Grid: Không gian Luyện tập */}
        <View className="gap-3 pt-1">
          <View className="flex-row items-center justify-between">
            <Text
              className="font-sans-bold text-[18px]"
              style={{ color: tokens.textPrimary }}
            >
              Không gian Luyện tập
            </Text>
            <View className="flex-row items-center gap-1">
              <Sparkles size={14} color={tokens.accent} />
              <Text
                className="font-sans-semibold text-xs"
                style={{ color: tokens.accent }}
              >
                10 công cụ chuyên sâu
              </Text>
            </View>
          </View>

          <View className="flex-row flex-wrap justify-between gap-y-3">
            {bentoModules.map((item) => {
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
                      width: '48.3%',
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
                  <View className="flex-row items-center justify-between">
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
                        paddingHorizontal: 9,
                        paddingVertical: 3.5,
                      }}
                    >
                      <Text className="font-sans-bold text-[10px] text-white">
                        {item.badge}
                      </Text>
                    </View>
                  </View>

                  <View className="gap-0.5">
                    <Text
                      numberOfLines={1}
                      className="font-sans-bold text-[14px]"
                      style={{ color: tokens.textPrimary }}
                    >
                      {item.title}
                    </Text>
                    <Text
                      numberOfLines={1}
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

      {/* Live Universal Dictionary Bottom Sheet */}
      <HaruBottomSheet
        ref={lookupSheetRef}
        snapPoints={['65%', '92%']}
        title="Từ điển Vạn năng Haru"
        subtitle="Tra bất kỳ từ vựng, chia thể động từ & mẫu ngữ pháp nào"
      >
        <View className="gap-4">
          <Input
            testID="universal-dict-input"
            accessibilityLabel="Ô nhập từ khóa tra từ điển"
            value={quickQuery}
            onChangeText={setQuickQuery}
            placeholder="Nhập tiếng Nhật, đã chia thể (食べられない), romaji hoặc Việt..."
            autoCorrect={false}
          />
          {isSearching && (
            <ActivityIndicator size="small" color={tokens.primary} />
          )}

          {debouncedQuery.length === 0 && (
            searchHistory.length === 0 ? (
              <Card className="gap-1.5 p-4">
                <Text className="font-sans-bold text-sm">
                  Sẵn sàng tra cứu mọi từ vựng &amp; ngữ pháp
                </Text>
                <Text
                  className="text-xs leading-relaxed"
                  style={{ color: tokens.textSecondary }}
                >
                  Chưa có lịch sử tra cứu trên tài khoản này. Bạn có thể gõ từ
                  nguyên mẫu, dạng đã chia thể, kanji hoặc mẫu ngữ pháp bất kỳ.
                </Text>
              </Card>
            ) : (
              <View className="gap-2.5">
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-1.5">
                    <History size={14} color={tokens.primary} />
                    <Text variant="small" className="font-sans-bold uppercase">
                      Lịch sử tra cứu ({searchHistory.length})
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => {
                      hapticLight();
                      void clearSearchHistory(historyScope).then(() =>
                        setSearchHistory([]),
                      );
                    }}
                    className="flex-row items-center gap-1"
                  >
                    <Trash2 size={13} color={tokens.accent} />
                    <Text
                      className="font-sans-semibold text-xs"
                      style={{ color: tokens.accent }}
                    >
                      Xóa
                    </Text>
                  </Pressable>
                </View>

                <View className="gap-2">
                  {searchHistory.map((item) => (
                    <Pressable
                      key={item.query}
                      onPress={() => {
                        hapticSelection();
                        setQuickQuery(item.query);
                      }}
                    >
                      <Card className="flex-row items-center justify-between p-3">
                        <View className="flex-1 pr-2">
                          <Text className="font-jp-bold text-sm">
                            {item.headword}{' '}
                            {item.headword !== item.query && (
                              <Text
                                className="font-sans text-xs"
                                style={{ color: tokens.textSecondary }}
                              >
                                ({item.query})
                              </Text>
                            )}
                          </Text>
                          {item.meaningVi ? (
                            <Text
                              numberOfLines={1}
                              className="text-xs"
                              style={{ color: tokens.textSecondary }}
                            >
                              {item.meaningVi}
                            </Text>
                          ) : null}
                        </View>
                        <Badge variant="outline">
                          <Text>{item.kind}</Text>
                        </Badge>
                      </Card>
                    </Pressable>
                  ))}
                </View>
              </View>
            )
          )}

          {debouncedQuery.length > 0 && universalEntry?.found && (
            <Card
              className="gap-2.5 p-4"
              style={{
                borderColor: tokens.primary,
                borderWidth: 1.5,
              }}
            >
              <View className="flex-row items-start justify-between gap-2">
                <View className="flex-1 gap-1">
                  <View className="flex-row flex-wrap items-center gap-1.5">
                    <Badge variant="matcha">
                      <Text>{universalEntry.jlptLevel || 'JLPT'}</Text>
                    </Badge>
                    {universalEntry.posOrCategory ? (
                      <Badge variant="outline">
                        <Text>{universalEntry.posOrCategory}</Text>
                      </Badge>
                    ) : null}
                  </View>
                  <Text
                    className="font-jp-bold text-[22px]"
                    style={{ color: tokens.textPrimary }}
                  >
                    {universalEntry.headword}
                  </Text>
                  <Text
                    className="font-jp text-xs"
                    style={{ color: tokens.primary }}
                  >
                    {[
                      universalEntry.reading,
                      universalEntry.romaji,
                      universalEntry.sinoVi
                        ? `[${universalEntry.sinoVi}]`
                        : '',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </Text>
                </View>

                <SpeakButton
                  text={universalEntry.headword || universalEntry.reading}
                  compact
                />
              </View>

              <Text
                className="font-sans-bold text-sm"
                style={{ color: tokens.textPrimary }}
              >
                {universalEntry.meaningVi}
              </Text>

              {universalEntry.structure ? (
                <View
                  className="rounded-xl p-2.5"
                  style={{ backgroundColor: tokens.primaryTint }}
                >
                  <Text
                    className="font-jp-bold text-xs"
                    style={{ color: tokens.primary }}
                  >
                    Công thức: {universalEntry.structure}
                  </Text>
                </View>
              ) : null}

              {universalEntry.inflectionNote ? (
                <Text
                  className="text-xs"
                  style={{ color: tokens.accent }}
                >
                  {universalEntry.inflectionNote}
                </Text>
              ) : null}

              {universalEntry.explanationVi ? (
                <Text
                  className="text-xs leading-relaxed"
                  style={{ color: tokens.textSecondary }}
                >
                  {universalEntry.explanationVi}
                </Text>
              ) : null}

              {universalEntry.conjugationSeed ? (
                <Button
                  size="sm"
                  variant="outline"
                  className="self-start rounded-full"
                  onPress={() => {
                    lookupSheetRef.current?.dismiss();
                    router.push({
                      pathname: '/conjugation',
                      params: { word: universalEntry.conjugationSeed },
                    });
                  }}
                >
                  <Languages size={14} color={tokens.primary} />
                  <Text>Chia 14 thể “{universalEntry.conjugationSeed}”</Text>
                </Button>
              ) : null}

              {Array.isArray(universalEntry.examples) &&
                universalEntry.examples.length > 0 && (
                  <View className="gap-1.5 pt-1">
                    {universalEntry.examples.slice(0, 2).map((ex, idx) => (
                      <View
                        key={idx}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          borderLeftWidth: 3,
                          borderLeftColor: tokens.primary,
                          backgroundColor: tokens.exampleBg,
                          borderRadius: 10,
                          paddingHorizontal: 10,
                          paddingVertical: 8,
                        }}
                      >
                        <View className="flex-1 gap-0.5">
                          <Text className="font-jp-bold text-xs">
                            {ex.jp}
                          </Text>
                          <Text
                            className="text-[11px]"
                            style={{ color: tokens.textSecondary }}
                          >
                            {ex.vi}
                          </Text>
                        </View>
                        <SpeakButton text={ex.jp} compact size="sm" />
                      </View>
                    ))}
                  </View>
                )}
            </Card>
          )}

          {lookupData?.vocab && lookupData.vocab.length > 0 && (
            <View className="gap-2">
              <Text variant="small" className="font-sans-bold uppercase">
                Từ vựng ({lookupData.vocab.length})
              </Text>
              {lookupData.vocab.slice(0, 6).map((v) => (
                <Card
                  key={v.id}
                  className="flex-row items-center justify-between p-3.5"
                >
                  <View className="flex-1 gap-0.5 pr-2">
                    <View className="flex-row items-center gap-2">
                      <Text className="font-jp-bold text-base">{v.word}</Text>
                      <Text variant="small" className="font-jp">
                        {v.reading}
                      </Text>
                      <Badge variant="matcha">
                        <Text>{v.level}</Text>
                      </Badge>
                    </View>
                    <Text variant="muted" className="text-xs">
                      {v.meaningVi}
                    </Text>
                  </View>
                  <SpeakButton text={v.word || v.reading} compact />
                </Card>
              ))}
            </View>
          )}

          {lookupData?.kanji && lookupData.kanji.length > 0 && (
            <View className="gap-2">
              <Text variant="small" className="font-sans-bold uppercase">
                Kanji ({lookupData.kanji.length})
              </Text>
              {lookupData.kanji.slice(0, 4).map((k) => (
                <Card key={k.id} className="flex-row items-center gap-3 p-3.5">
                  <View
                    className="h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: tokens.warmSand }}
                  >
                    <Text className="font-jp-bold text-2xl">{k.char}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-sans-bold text-sm">
                      {k.sinoVi} · {k.meaningVi}
                    </Text>
                    <Text variant="small" className="font-jp">
                      On: {k.onyomi || '—'} · Kun: {k.kunyomi || '—'}
                    </Text>
                  </View>
                </Card>
              ))}
            </View>
          )}

          {lookupData?.grammar && lookupData.grammar.length > 0 && (
            <View className="gap-2">
              <Text variant="small" className="font-sans-bold uppercase">
                Ngữ pháp ({lookupData.grammar.length})
              </Text>
              {lookupData.grammar.slice(0, 4).map((g) => (
                <Card key={g.id} className="gap-1 p-3.5">
                  <Text
                    className="font-jp-bold text-sm"
                    style={{ color: tokens.primary }}
                  >
                    {g.pattern}
                  </Text>
                  <Text className="font-sans-medium text-xs">
                    {g.meaningVi}
                  </Text>
                </Card>
              ))}
            </View>
          )}

          {debouncedQuery.length > 0 &&
            !isSearching &&
            !universalEntry?.found &&
            lookupData &&
            (lookupData.vocab?.length ?? 0) === 0 &&
            (lookupData.kanji?.length ?? 0) === 0 &&
            (lookupData.grammar?.length ?? 0) === 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">
                    Không tìm thấy kết quả
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Text variant="muted" className="text-xs">
                    Thử tìm theo kana, romaji hoặc từ khóa tiếng Việt ngắn hơn.
                  </Text>
                </CardContent>
              </Card>
            )}
        </View>
      </HaruBottomSheet>
    </SafeAreaView>
  );
}
