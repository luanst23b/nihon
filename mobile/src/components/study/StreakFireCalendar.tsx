import { Flame } from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Card, Progress, Text } from '@/src/components/ui';
import { hapticSelection } from '@/src/lib/haptics';
import { useHaruTheme } from '@/src/theme/tokens';
import type { ProgressSummary } from '@/src/types';

export function StreakFireCalendar({
  dailyGoal,
  fallbackStreak = 0,
}: {
  dailyGoal?: ProgressSummary['dailyGoal'];
  fallbackStreak?: number;
}) {
  const { tokens, isDark } = useHaruTheme();
  const [expanded, setExpanded] = useState(false);

  const streakDays = dailyGoal?.streakDays ?? fallbackStreak;
  const todayMinutes = dailyGoal?.todayMinutes ?? 0;
  const targetMinutes = dailyGoal?.targetMinutes ?? 120;
  const todayActive =
    dailyGoal?.todayActive ?? (todayMinutes > 0 || (dailyGoal?.weekDays.some((d) => d.isToday && d.done) ?? false));

  const weekDays =
    dailyGoal?.weekDays ??
    ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((label, i) => ({
      label,
      dayOfMonth: i + 1,
      dateKey: `d-${i}`,
      done: false,
      isToday: false,
    }));

  const calendarDays = dailyGoal?.streakCalendar ?? weekDays;
  const displayedDays = expanded ? calendarDays : weekDays;
  const litCount = calendarDays.filter((d) => d.done).length;
  const pct = Math.min(
    100,
    Math.round((todayMinutes / Math.max(1, targetMinutes)) * 100),
  );

  return (
    <Card className="gap-3.5 p-4">
      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-row items-center gap-2.5 flex-1">
          <View
            style={{
              width: 42,
              height: 42,
              borderRadius: 21,
              backgroundColor: todayActive
                ? isDark
                  ? '#452A12'
                  : '#FFE9D2'
                : tokens.warmSand,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Flame
              size={22}
              color={todayActive ? '#D95D1F' : tokens.textSecondary}
              fill={todayActive ? '#F49D37' : 'transparent'}
            />
          </View>

          <View className="flex-1">
            <View className="flex-row items-center gap-2">
              <Text
                className="font-sans-bold text-[15px]"
                style={{ color: tokens.textPrimary }}
              >
                Lửa học tập: {streakDays} ngày
              </Text>
              <View
                style={{
                  borderRadius: 9999,
                  backgroundColor: todayActive
                    ? tokens.primaryTint
                    : tokens.goldTint,
                  paddingHorizontal: 8,
                  paddingVertical: 2.5,
                }}
              >
                <Text
                  className="font-sans-bold text-[10px]"
                  style={{
                    color: todayActive ? tokens.primary : tokens.gold,
                  }}
                >
                  {todayActive ? 'Đã thắp lửa!' : 'Chưa thắp hôm nay'}
                </Text>
              </View>
            </View>
            <Text
              className="text-[11px]"
              style={{ color: tokens.textSecondary }}
            >
              {expanded
                ? `14 ngày gần đây: đã giữ lửa ${litCount} ngày`
                : `Hôm nay: ${todayMinutes}/${targetMinutes} phút mục tiêu`}
            </Text>
          </View>
        </View>

        <Pressable
          onPress={() => {
            hapticSelection();
            setExpanded((e) => !e);
          }}
          style={{
            borderRadius: 9999,
            backgroundColor: tokens.warmSand,
            paddingHorizontal: 10,
            paddingVertical: 5,
          }}
        >
          <Text
            className="font-sans-bold text-[11px]"
            style={{ color: tokens.primary }}
          >
            {expanded ? '7 ngày' : '14 ngày'}
          </Text>
        </Pressable>
      </View>

      {/* Daily Fire Badges Row / 14-day Grid */}
      <View
        className="flex-row flex-wrap justify-between gap-y-2"
        style={{ paddingVertical: 2 }}
      >
        {displayedDays.map((day) => {
          const lit = day.done;
          return (
            <View
              key={day.dateKey}
              style={{
                width: expanded ? '13.5%' : '13.2%',
                alignItems: 'center',
                borderRadius: 12,
                paddingVertical: 7,
                borderWidth: day.isToday ? 1.5 : 1,
                borderColor: day.isToday
                  ? tokens.accent
                  : lit
                    ? isDark
                      ? '#5A3A1B'
                      : '#F2CFA6'
                    : tokens.border,
                backgroundColor: lit
                  ? isDark
                    ? '#352212'
                    : '#FFF3E4'
                  : tokens.background,
                gap: 3,
              }}
            >
              <Text
                className="font-sans-bold text-[10px]"
                style={{
                  color: day.isToday
                    ? tokens.accent
                    : lit
                      ? '#C2591C'
                      : tokens.textSecondary,
                }}
              >
                {day.label}
              </Text>
              <Flame
                size={16}
                color={lit ? '#D95D1F' : tokens.border}
                fill={lit ? '#F5A13B' : 'transparent'}
              />
              <Text
                className="font-sans-semibold text-[10px]"
                style={{
                  color: lit ? '#8F4314' : tokens.textSecondary,
                }}
              >
                {day.dayOfMonth}
              </Text>
            </View>
          );
        })}
      </View>

      <Progress
        value={pct}
        indicatorColor={todayActive ? '#E26E27' : tokens.primary}
      />
    </Card>
  );
}

