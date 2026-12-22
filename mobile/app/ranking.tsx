import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Crown, Flame, Medal, Trophy } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HankoSeal } from '@/src/components/study/HankoSeal';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { Button, Card, Text } from '@/src/components/ui';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import { hapticSelection } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel, LeaderboardEntry } from '@/src/types';

type LevelFilter = 'ALL' | JlptLevel;

function PodiumCard({
  entry,
  tier,
}: {
  entry: LeaderboardEntry;
  tier: 1 | 2 | 3;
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

  const initial = entry.displayName.trim().charAt(0).toUpperCase() || 'H';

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

      <View
        style={{
          width: isFirst ? 50 : 42,
          height: isFirst ? 50 : 42,
          borderRadius: isFirst ? 25 : 21,
          backgroundColor: isFirst ? tokens.accent : tokens.primaryTint,
          borderWidth: 2,
          borderColor: accentColor,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          className="font-sans-bold"
          style={{
            fontSize: isFirst ? 19 : 16,
            color: isFirst ? '#FFFFFF' : tokens.primary,
          }}
        >
          {initial}
        </Text>
      </View>

      <Text
        numberOfLines={1}
        className="font-sans-bold text-xs"
        style={{ color: tokens.textPrimary }}
      >
        {entry.displayName}
      </Text>

      <Text
        className="font-sans-bold text-[13px]"
        style={{ color: tokens.primary }}
      >
        {entry.xp.toLocaleString('vi-VN')} XP
      </Text>

      <View className="flex-row items-center gap-1">
        <Text
          className="font-sans-semibold text-[10px]"
          style={{ color: tokens.textSecondary }}
        >
          {entry.jlptLevel}
        </Text>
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
    </View>
  );
}

export default function RankingScreen() {
  const { tokens, isDark } = useHaruTheme();
  const user = useAuthStore((s) => s.user);
  const [level, setLevel] = useState<LevelFilter>('ALL');

  const { data: board, isLoading } = useQuery({
    queryKey: ['leaderboard', level, user?.id],
    queryFn: () => haruApi.getLeaderboard(level),
  });

  const entries = board?.entries ?? [];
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
        contentContainerStyle={{ padding: 16, paddingBottom: 38, gap: 15 }}
      >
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
                  <HankoSeal size={46} variant="circle" />
                  <View className="flex-1">
                    <Text
                      className="font-sans-bold text-xs uppercase"
                      style={{ color: tokens.primary }}
                    >
                      Thứ hạng của bạn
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
                    {board.myRank.xp.toLocaleString('vi-VN')} XP
                  </Text>
                </View>
              </View>

              <View className="flex-row items-center gap-4 pt-0.5">
                <Text
                  className="text-xs font-sans-medium"
                  style={{ color: tokens.textSecondary }}
                >
                  Chuỗi: {board.myRank.streakDays} ngày
                </Text>
                <Text
                  className="text-xs font-sans-medium"
                  style={{ color: tokens.textSecondary }}
                >
                  Bài học: {board.myRank.completedLessons}
                </Text>
                <Text
                  className="text-xs font-sans-medium"
                  style={{ color: tokens.textSecondary }}
                >
                  Từ SRS: {board.myRank.learnedVocab}
                </Text>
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
            {/* Top 3 Podium */}
            <View className="flex-row items-end gap-2.5">
              {second ? (
                <PodiumCard entry={second} tier={2} />
              ) : (
                <View className="flex-1" />
              )}
              {first ? <PodiumCard entry={first} tier={1} /> : null}
              {third ? (
                <PodiumCard entry={third} tier={3} />
              ) : (
                <View className="flex-1" />
              )}
            </View>

            {/* Remaining Ranked Rows */}
            {restEntries.length > 0 && (
              <View className="gap-2.5 pt-1">
                {restEntries.map((item) => {
                  const initial =
                    item.displayName.trim().charAt(0).toUpperCase() || 'H';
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

                      <View
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 19,
                          backgroundColor: item.isMe
                            ? tokens.primary
                            : tokens.warmSand,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Text
                          className="font-sans-bold text-sm"
                          style={{
                            color: item.isMe ? '#FFFFFF' : tokens.textPrimary,
                          }}
                        >
                          {initial}
                        </Text>
                      </View>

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
                        <View className="flex-row items-center gap-2">
                          <Text
                            className="font-sans-semibold text-[11px]"
                            style={{ color: tokens.textSecondary }}
                          >
                            JLPT {item.jlptLevel} · {item.completedLessons} bài
                          </Text>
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
                          {item.xp.toLocaleString('vi-VN')} XP
                        </Text>
                      </View>
                    </View>
                  );
                })}
              </View>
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

