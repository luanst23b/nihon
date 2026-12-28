import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import {
  Crown,
  Flame,
  Medal,
  MoreHorizontal,
  ShieldBan,
  Sparkles,
  Trophy,
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Ellipse, Polygon } from 'react-native-svg';
import { haruApi } from '@/src/api/haru-api';
import { HaruAvatar } from '@/src/components/study/HaruAvatar';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { Button, Card, Progress, Text } from '@/src/components/ui';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import {
  getBlockedLeaderboardUserIds,
  saveBlockedLeaderboardUserIds,
} from '@/src/lib/content-safety';
import { hapticLight, hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { useProPromptStore } from '@/src/stores/pro-prompt-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel, LeaderboardEntry } from '@/src/types';

type LevelFilter = 'ALL' | JlptLevel;

function PodiumCard({
  entry,
  tier,
  onMore,
}: {
  entry: LeaderboardEntry;
  tier: 1 | 2 | 3;
  onMore?: (entry: LeaderboardEntry) => void;
}) {
  const { tokens, isDark } = useHaruTheme();
  const isFirst = tier === 1;
  const accentColor =
    tier === 1 ? '#D49424' : tier === 2 ? '#7C8794' : '#B56B3D';
  const badgeBg =
    tier === 1
      ? isDark
        ? '#3E2E14'
        : '#FDF3DB'
      : tier === 2
        ? isDark
          ? '#262B31'
          : '#EEF1F4'
        : isDark
          ? '#352319'
          : '#F7EAE2';

  return (
    <View
      style={[
        {
          flex: 1,
          alignItems: 'center',
          borderRadius: 18,
          borderWidth: isFirst ? 1.5 : 1,
          borderColor: entry.isMe
            ? tokens.primary
            : isFirst
              ? accentColor
              : tokens.border,
          backgroundColor: entry.isMe ? tokens.chatMint : tokens.card,
          paddingHorizontal: 8,
          paddingVertical: isFirst ? 16 : 12,
          marginTop: isFirst ? 0 : 14,
          gap: 6,
        },
        isDark ? {} : HARU_CARD_SHADOW,
      ]}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 4,
          borderRadius: 9999,
          backgroundColor: badgeBg,
          paddingHorizontal: 8,
          paddingVertical: 3,
        }}
      >
        {isFirst ? (
          <Crown size={12} color={accentColor} fill={accentColor} />
        ) : (
          <Medal size={12} color={accentColor} />
        )}
        <Text
          className="font-sans-bold text-[11px]"
          style={{ color: accentColor }}
        >
          #{tier}
        </Text>
      </View>

      <HaruAvatar
        avatarUrl={entry.avatarUrl}
        name={entry.displayName}
        size={isFirst ? 54 : 44}
        borderColor={accentColor}
      />

      <Text
        numberOfLines={1}
        className="font-sans-bold text-xs"
        style={{ color: tokens.textPrimary }}
      >
        {entry.displayName}
      </Text>

      {entry.rankTitle ? (
        <View
          style={{
            borderRadius: 9999,
            backgroundColor: badgeBg,
            paddingHorizontal: 7,
            paddingVertical: 2,
          }}
        >
          <Text
            numberOfLines={1}
            className="font-sans-bold text-[9px]"
            style={{ color: accentColor }}
          >
            {entry.rankTitle}
          </Text>
        </View>
      ) : null}

      <Text
        className="font-sans-bold text-[13px]"
        style={{ color: tokens.primary }}
      >
        {(entry.masteryScore ?? entry.xp).toLocaleString('vi-VN')} điểm
      </Text>

      <View className="flex-row items-center gap-1">
        <Text
          className="font-sans-semibold text-[10px]"
          style={{ color: tokens.textSecondary }}
        >
          {entry.jlptLevel}
        </Text>
        {typeof entry.accuracyPct === 'number' && entry.accuracyPct > 0 ? (
          <>
            <Text className="text-[10px]" style={{ color: tokens.textSecondary }}>
              ·
            </Text>
            <Text
              className="font-sans-bold text-[10px]"
              style={{ color: tokens.primary }}
            >
              {entry.accuracyPct}%
            </Text>
          </>
        ) : null}
        <Text className="text-[10px]" style={{ color: tokens.textSecondary }}>
          ·
        </Text>
        <Flame size={11} color="#C47B1B" fill="#E89A35" />
        <Text
          className="font-sans-semibold text-[10px]"
          style={{ color: tokens.textSecondary }}
        >
          {entry.streakDays}d
        </Text>
      </View>

      {!entry.isMe && onMore && (
        <Pressable
          onPress={() => onMore(entry)}
          hitSlop={8}
          accessibilityLabel={`Báo cáo hoặc chặn ${entry.displayName}`}
          style={{ paddingTop: 2 }}
        >
          <MoreHorizontal size={15} color={tokens.textSecondary} />
        </Pressable>
      )}
    </View>
  );
}

export default function RankingScreen() {
  const { tokens, isDark } = useHaruTheme();
  const user = useAuthStore((s) => s.user);
  const openProPrompt = useProPromptStore((s) => s.openProPrompt);
  const [level, setLevel] = useState<LevelFilter>('ALL');
  const [blockedIds, setBlockedIds] = useState<string[]>([]);
  const [safetyNotice, setSafetyNotice] = useState<string | null>(null);

  useEffect(() => {
    void getBlockedLeaderboardUserIds().then(setBlockedIds);
  }, []);

  const {
    data: board,
    isLoading,
    isRefetching,
    refetch,
  } = useQuery({
    queryKey: ['leaderboard', level, user?.id],
    queryFn: () => haruApi.getLeaderboard(level),
  });

  const handleReportUser = async (entry: LeaderboardEntry, reason: string) => {
    try {
      if (user) {
        const res = await haruApi.reportSafety({
          targetType: 'USER',
          targetId: entry.id,
          reason,
          excerpt: entry.displayName,
        });
        setSafetyNotice(res.message);
      } else {
        setSafetyNotice(
          `Đã ghi nhận báo cáo đối với "${entry.displayName}".`,
        );
      }
      hapticSuccess();
    } catch {
      setSafetyNotice(`Đã ghi nhận báo cáo đối với "${entry.displayName}".`);
    }
  };

  const handleBlockUser = async (entry: LeaderboardEntry) => {
    const next = Array.from(new Set([...blockedIds, entry.id]));
    setBlockedIds(next);
    await saveBlockedLeaderboardUserIds(next);
    hapticSuccess();
    if (user) {
      void haruApi.blockUser(entry.id).catch(() => undefined);
    }
    setSafetyNotice(`Đã chặn và ẩn ${entry.displayName} khỏi Bảng xếp hạng.`);
  };

  const openUserSafetyMenu = (entry: LeaderboardEntry) => {
    hapticLight();
    Alert.alert(
      entry.displayName,
      'Tùy chọn an toàn cộng đồng trên Bảng xếp hạng',
      [
        {
          text: 'Báo cáo tên/ảnh vi phạm',
          onPress: () =>
            void handleReportUser(entry, 'Tên hiển thị hoặc ảnh không phù hợp'),
        },
        {
          text: 'Chặn & Ẩn người dùng này',
          style: 'destructive',
          onPress: () => void handleBlockUser(entry),
        },
        { text: 'Hủy', style: 'cancel' },
      ],
    );
  };

  const entries = (board?.entries ?? []).filter(
    (e) => e.isMe || !blockedIds.includes(e.id),
  );
  const first = entries[0];
  const second = entries[1];
  const third = entries[2];
  const restEntries = entries.slice(3);
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  const filters: { value: LevelFilter; label: string }[] = [
    { value: 'ALL', label: 'Tất cả' },
    ...ALL_JLPT_LEVELS.map((l) => ({ value: l, label: l })),
  ];

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      {/* Top Bar */}
      <View
        className="px-4 pb-3 pt-2"
        style={{
          borderBottomWidth: 1,
          borderBottomColor: tokens.border,
          backgroundColor: tokens.background,
        }}
      >
        <View className="flex-row items-center justify-between gap-3">
          <HaruBackButton />
          <View className="flex-1">
            <Text
              className="font-sans-bold text-[19px]"
              style={{ color: tokens.textPrimary }}
            >
              Bảng xếp hạng
            </Text>
            <Text className="text-xs" style={{ color: tokens.textSecondary }}>
              Thi đua tích lũy XP &amp; giữ chuỗi ngày
            </Text>
          </View>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: tokens.goldTint,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Trophy size={19} color={tokens.gold} />
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingTop: 12 }}
        >
          {filters.map((f) => {
            const active = f.value === level;
            return (
              <Pressable
                key={f.value}
                onPress={() => {
                  hapticSelection();
                  setLevel(f.value);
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
                  {f.label}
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
        contentContainerStyle={{ padding: 16, paddingBottom: 148, gap: 15 }}
      >
        {safetyNotice && (
          <View
            className="rounded-2xl px-4 py-3"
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
              {safetyNotice}
            </Text>
          </View>
        )}

        {/* My Rank Highlight Card */}
        {user ? (
          board?.myRank && (
            <Card
              className="gap-3 p-4"
              style={{
                backgroundColor: isDark ? '#162821' : '#F3FAF6',
                borderColor: tokens.primary,
              }}
            >
              <View className="flex-row items-center justify-between gap-3">
                <View className="flex-row items-center gap-3 flex-1">
                  <HaruAvatar
                    avatarUrl={user.avatarUrl ?? board.myRank.avatarUrl}
                    name={board.myRank.displayName}
                    size={48}
                    borderColor={tokens.primary}
                  />
                  <View className="flex-1">
                    <Text
                      className="font-sans-bold text-xs uppercase"
                      style={{ color: tokens.primary }}
                    >
                      {board.myRank.rankTitle
                        ? `Danh hiệu: ${board.myRank.rankTitle}`
                        : 'Thứ hạng của bạn'}
                    </Text>
                    <Text
                      numberOfLines={1}
                      className="font-sans-bold text-base"
                      style={{ color: tokens.textPrimary }}
                    >
                      #{board.myRank.rank} · {board.myRank.displayName}
                    </Text>
                  </View>
                </View>

                <View
                  style={{
                    borderRadius: 9999,
                    backgroundColor: tokens.primary,
                    paddingHorizontal: 13,
                    paddingVertical: 6,
                  }}
                >
                  <Text className="font-sans-bold text-xs text-white">
                    {(board.myRank.masteryScore ?? board.myRank.xp).toLocaleString('vi-VN')} đ
                  </Text>
                </View>
              </View>

              <View className="flex-row flex-wrap items-center justify-between gap-2 pt-0.5">
                <View className="flex-row items-center gap-3">
                  <Text
                    className="text-xs font-sans-medium"
                    style={{ color: tokens.textSecondary }}
                  >
                    Chuỗi: {board.myRank.streakDays}d
                  </Text>
                  <Text
                    className="text-xs font-sans-medium"
                    style={{ color: tokens.textSecondary }}
                  >
                    Bài: {board.myRank.completedLessons}
                  </Text>
                  {typeof board.myRank.accuracyPct === 'number' && (
                    <Text
                      className="text-xs font-sans-bold"
                      style={{ color: tokens.primary }}
                    >
                      Chính xác: {board.myRank.accuracyPct}%
                    </Text>
                  )}
                </View>

                {user.plan !== 'PRO' && (
                  <Pressable
                    onPress={() =>
                      openProPrompt({
                        featureTag: 'HARU PRO · ĐẤU TRƯỜNG',
                        title: 'Tăng tốc leo Top cùng chế độ Khó & 1.000+ câu',
                        description:
                          'Mở khóa toàn bộ Mini-game Khó nhân x1.5 điểm, kho 80 bài học N5–N1 và AI phân tích bứt phá thứ hạng.',
                      })
                    }
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 4,
                      borderRadius: 9999,
                      backgroundColor: tokens.goldTint,
                      borderWidth: 1,
                      borderColor: tokens.gold,
                      paddingHorizontal: 9,
                      paddingVertical: 3,
                    }}
                  >
                    <Crown size={11} color={tokens.gold} />
                    <Text
                      className="font-sans-bold text-[10px]"
                      style={{ color: tokens.gold }}
                    >
                      Leo Top Pro
                    </Text>
                  </Pressable>
                )}
              </View>
            </Card>
          )
        ) : (
          <Card className="flex-row items-center justify-between gap-3 p-4">
            <View className="flex-1">
              <Text
                className="font-sans-bold text-sm"
                style={{ color: tokens.textPrimary }}
              >
                Đăng nhập để ghi danh
              </Text>
              <Text
                className="text-xs"
                style={{ color: tokens.textSecondary }}
              >
                Tích lũy XP từ bài học, SRS và bài kiểm tra mỗi ngày.
              </Text>
            </View>
            <Button
              size="sm"
              className="rounded-full"
              onPress={() => router.push('/(auth)/login')}
            >
              <Text>Đăng nhập</Text>
            </Button>
          </Card>
        )}

        {isLoading ? (
          <View className="items-center py-14">
            <ActivityIndicator size="large" color={tokens.primary} />
          </View>
        ) : entries.length === 0 ? (
          <Card className="items-center gap-2 p-6">
            <Text variant="h3">Chưa có dữ liệu xếp hạng</Text>
            <Text variant="muted" className="text-center text-xs">
              Hãy bắt đầu hoàn thành bài học đầu tiên để dẫn đầu bảng!
            </Text>
          </Card>
        ) : (
          <>
            {/* Festive Illustrated Festival Hero Header */}
            <Card
              className="overflow-hidden p-4"
              style={{
                backgroundColor: isDark ? '#272017' : '#FFF7E8',
                borderColor: tokens.gold,
              }}
            >
              <View className="flex-row items-center justify-between gap-3">
                <View className="flex-1 gap-1.5">
                  <View className="flex-row items-center gap-1.5">
                    <Sparkles size={14} color={tokens.gold} />
                    <Text
                      className="font-sans-bold text-[11px] uppercase tracking-wider"
                      style={{ color: tokens.gold }}
                    >
                      Đấu trường Samurai Haru
                    </Text>
                  </View>
                  <Text
                    className="font-sans-bold text-base"
                    style={{ color: tokens.textPrimary }}
                  >
                    Top 3 Tinh Anh JLPT ({level === 'ALL' ? 'Toàn hệ thống' : level})
                  </Text>
                  <Text
                    className="text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    {board?.totalUsers ?? entries.length} học viên đang tích lũy
                    XP &amp; giữ lửa mỗi ngày.
                  </Text>
                  {board?.myRank && first && board.myRank.rank > 1 && (
                    <View className="gap-1 pt-1">
                      <Progress
                        value={Math.min(
                          100,
                          Math.round(
                            (board.myRank.xp / Math.max(1, first.xp)) * 100,
                          ),
                        )}
                        indicatorColor={tokens.gold}
                        className="h-2"
                      />
                      <Text
                        className="text-[10px]"
                        style={{ color: tokens.textSecondary }}
                      >
                        Còn {(first.xp - board.myRank.xp).toLocaleString('vi-VN')} XP để chạm ngôi #1
                      </Text>
                    </View>
                  )}
                </View>

                <Svg width={74} height={74} viewBox="0 0 80 80">
                  <Circle cx={40} cy={40} r={34} fill="#FDE6B8" />
                  <Polygon points="14,62 33,30 47,30 66,62" fill="#234B6E" />
                  <Polygon points="29,37 33,30 47,30 51,37 44,40 40,36 35,40" fill="#FFFFFF" />
                  <Circle cx={58} cy={22} r={7} fill="#D94B43" />
                  <Ellipse cx={20} cy={20} rx={3} ry={5} fill="#F29CB0" transform="rotate(24 20 20)" />
                </Svg>
              </View>
            </Card>

            {/* Top 3 Podium */}
            <View className="flex-row items-end gap-2.5">
              {second ? (
                <PodiumCard
                  entry={second}
                  tier={2}
                  onMore={openUserSafetyMenu}
                />
              ) : (
                <View className="flex-1" />
              )}
              {first ? (
                <PodiumCard
                  entry={first}
                  tier={1}
                  onMore={openUserSafetyMenu}
                />
              ) : null}
              {third ? (
                <PodiumCard
                  entry={third}
                  tier={3}
                  onMore={openUserSafetyMenu}
                />
              ) : (
                <View className="flex-1" />
              )}
            </View>

            {/* Remaining Ranked Rows */}
            {restEntries.length > 0 && (
              <View className="gap-2.5 pt-1">
                {restEntries.map((item) => {
                  return (
                    <View
                      key={item.id}
                      style={[
                        {
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          borderRadius: 16,
                          borderWidth: item.isMe ? 1.5 : 1,
                          borderColor: item.isMe
                            ? tokens.primary
                            : tokens.border,
                          backgroundColor: item.isMe
                            ? tokens.chatMint
                            : tokens.card,
                          paddingHorizontal: 14,
                          paddingVertical: 12,
                          gap: 12,
                        },
                        cardShadow,
                      ]}
                    >
                      <View className="w-7 items-center">
                        <Text
                          className="font-sans-bold text-sm"
                          style={{ color: tokens.textSecondary }}
                        >
                          {item.rank}
                        </Text>
                      </View>

                      <HaruAvatar
                        avatarUrl={item.avatarUrl}
                        name={item.displayName}
                        size={40}
                        borderColor={item.isMe ? tokens.primary : undefined}
                      />

                      <View className="flex-1 gap-0.5">
                        <View className="flex-row items-center gap-1.5">
                          <Text
                            numberOfLines={1}
                            className="font-sans-bold text-sm"
                            style={{ color: tokens.textPrimary }}
                          >
                            {item.displayName}
                          </Text>
                          {item.isPro && (
                            <Crown size={12} color={tokens.gold} />
                          )}
                        </View>
                        <View className="flex-row flex-wrap items-center gap-1.5">
                          {item.rankTitle ? (
                            <Text
                              className="font-sans-bold text-[11px]"
                              style={{ color: tokens.gold }}
                            >
                              {item.rankTitle} ·
                            </Text>
                          ) : null}
                          <Text
                            className="font-sans-semibold text-[11px]"
                            style={{ color: tokens.textSecondary }}
                          >
                            JLPT {item.jlptLevel} · {item.completedLessons} bài
                          </Text>
                          {typeof item.accuracyPct === 'number' &&
                          item.accuracyPct > 0 ? (
                            <Text
                              className="font-sans-bold text-[11px]"
                              style={{ color: tokens.primary }}
                            >
                              · {item.accuracyPct}%
                            </Text>
                          ) : null}
                          <View className="flex-row items-center gap-0.5">
                            <Flame size={11} color="#C47B1B" fill="#E89A35" />
                            <Text
                              className="text-[11px]"
                              style={{ color: tokens.textSecondary }}
                            >
                              {item.streakDays}d
                            </Text>
                          </View>
                        </View>
                      </View>

                      <View
                        style={{
                          borderRadius: 9999,
                          backgroundColor: tokens.primaryTint,
                          paddingHorizontal: 10,
                          paddingVertical: 5,
                        }}
                      >
                        <Text
                          className="font-sans-bold text-xs"
                          style={{ color: tokens.primary }}
                        >
                          {(item.masteryScore ?? item.xp).toLocaleString('vi-VN')} đ
                        </Text>
                      </View>

                      {!item.isMe && (
                        <Pressable
                          onPress={() => openUserSafetyMenu(item)}
                          hitSlop={8}
                          accessibilityLabel={`Báo cáo hoặc chặn ${item.displayName}`}
                        >
                          <MoreHorizontal
                            size={16}
                            color={tokens.textSecondary}
                          />
                        </Pressable>
                      )}
                    </View>
                  );
                })}
              </View>
            )}

            {blockedIds.length > 0 && (
              <Pressable
                onPress={async () => {
                  hapticLight();
                  setBlockedIds([]);
                  await saveBlockedLeaderboardUserIds([]);
                  setSafetyNotice('Đã bỏ chặn toàn bộ người dùng đã ẩn.');
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: tokens.border,
                  backgroundColor: tokens.card,
                  paddingVertical: 10,
                }}
              >
                <ShieldBan size={14} color={tokens.textSecondary} />
                <Text
                  className="font-sans-semibold text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Đang ẩn {blockedIds.length} người dùng · Chạm để bỏ chặn
                </Text>
              </Pressable>
            )}

            {board?.formulaVi && (
              <Card className="p-4">
                <Text
                  className="text-center text-[11px] leading-relaxed"
                  style={{ color: tokens.textSecondary }}
                >
                  {board.formulaVi}
                </Text>
              </Card>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

