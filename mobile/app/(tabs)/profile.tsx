import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import {
  Award,
  Crown,
  LogIn,
  LogOut,
  Moon,
  ShieldCheck,
  Smartphone,
  Sun,
  Trash2,
  Trophy,
} from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HankoSeal } from '@/src/components/study/HankoSeal';
import {
  Button,
  Card,
  HaruBottomSheet,
  Text,
} from '@/src/components/ui';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import {
  hapticError,
  hapticLight,
  hapticSelection,
  hapticSuccess,
  hapticWarning,
} from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import {
  type ThemePreference,
  useThemeStore,
} from '@/src/stores/theme-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

const THEME_OPTIONS: {
  value: ThemePreference;
  label: string;
  icon: typeof Sun;
}[] = [
  { value: 'light', label: 'Sáng', icon: Sun },
  { value: 'dark', label: 'Tối', icon: Moon },
  { value: 'system', label: 'Hệ thống', icon: Smartphone },
];

export default function ProfileTabScreen() {
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const signOut = useAuthStore((s) => s.signOut);
  const queryClient = useQueryClient();

  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);
  const deleteSheetRef = useRef<BottomSheetModal>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const { data: progressSummary } = useQuery({
    queryKey: ['progress-summary', user?.id],
    queryFn: () => haruApi.getProgressSummary(),
    enabled: Boolean(user?.id),
  });

  const levelMutation = useMutation({
    mutationFn: (jlptLevel: JlptLevel) => haruApi.updateProfile({ jlptLevel }),
    onSuccess: (updated) => {
      hapticSuccess();
      if (user) {
        setUser({ ...user, jlptLevel: updated.jlptLevel });
      }
      void queryClient.invalidateQueries({ queryKey: ['progress-summary'] });
      void queryClient.invalidateQueries({ queryKey: ['daily-plan'] });
      void queryClient.invalidateQueries({ queryKey: ['courses'] });
      void queryClient.invalidateQueries({ queryKey: ['readiness'] });
      setNotice(`Đã chuyển mục tiêu sang JLPT ${updated.jlptLevel}`);
    },
    onError: (err) => {
      hapticError();
      setNotice(
        err instanceof Error ? err.message : 'Vui lòng đăng nhập trước.',
      );
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => haruApi.deleteAccount(),
    onSuccess: async () => {
      hapticSuccess();
      deleteSheetRef.current?.dismiss();
      await signOut();
      router.replace('/(tabs)');
    },
    onError: (err) => {
      hapticError();
      setNotice(
        err instanceof Error
          ? err.message
          : 'Không thể xóa tài khoản lúc này.',
      );
    },
  });

  const activeGoal = user?.jlptLevel ?? 'N5';
  const defaultLessonTotal =
    activeGoal === 'N5' || activeGoal === 'N4' ? 25 : 10;
  const completedLessons = progressSummary?.completedLessons ?? 0;
  const totalLessons = progressSummary?.totalLessons ?? defaultLessonTotal;
  const streakDays = progressSummary?.streakDays ?? user?.streakDays ?? 0;
  const isPro = user?.plan === 'PRO' || user?.role === 'ADMIN';
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 36, gap: 16 }}
      >
        <View className="pt-1">
          <Text
            className="font-sans-bold text-[24px] tracking-tight"
            style={{ color: tokens.textPrimary }}
          >
            Hồ sơ &amp; Cài đặt
          </Text>
        </View>

        {notice && (
          <View
            className="rounded-2xl px-4 py-2.5"
            style={{
              backgroundColor: tokens.primaryTint,
              borderWidth: 1,
              borderColor: tokens.primary,
            }}
          >
            <Text
              className="font-sans-medium text-xs"
              style={{ color: tokens.primary }}
            >
              {notice}
            </Text>
          </View>
        )}

        {/* Profile Hero Card (Mockup #8) */}
        <Card className="gap-4 p-5">
          <View className="flex-row items-center justify-between gap-3">
            <View className="flex-1 flex-row items-center gap-3.5">
              <HankoSeal size={56} variant="circle" />
              <View className="flex-1">
                <Text
                  numberOfLines={1}
                  className="font-sans-bold text-[19px]"
                  style={{ color: tokens.textPrimary }}
                >
                  {user ? user.name || user.email.split('@')[0] : 'Chế độ Khách'}
                </Text>
                <Text
                  numberOfLines={1}
                  className="text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  {user ? user.email : 'Đăng nhập để đồng bộ tiến độ học tập'}
                </Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
                borderRadius: 9999,
                backgroundColor: isPro
                  ? isDark
                    ? '#4A3618'
                    : '#6F5123'
                  : tokens.warmSand,
                paddingHorizontal: 11,
                paddingVertical: 5,
              }}
            >
              <Crown
                size={12}
                color={isPro ? '#F7D277' : tokens.textSecondary}
              />
              <Text
                className="font-sans-bold text-[11px]"
                style={{
                  color: isPro ? '#FFF3D1' : tokens.textSecondary,
                }}
              >
                {isPro ? 'HARU PRO' : 'FREE'}
              </Text>
            </View>
          </View>

          {/* 3-Column Embedded Stats Bar */}
          <View className="flex-row items-center py-1">
            <View className="flex-1 items-center gap-0.5">
              <Text
                className="font-sans-bold text-base"
                style={{ color: tokens.textPrimary }}
              >
                {streakDays} ngày
              </Text>
              <Text className="text-xs" style={{ color: tokens.textSecondary }}>
                Chuỗi
              </Text>
            </View>

            <View
              style={{
                width: 1,
                height: 28,
                backgroundColor: tokens.border,
              }}
            />

            <View className="flex-1 items-center gap-0.5">
              <Text
                className="font-sans-bold text-base"
                style={{ color: tokens.textPrimary }}
              >
                JLPT {activeGoal}
              </Text>
              <Text className="text-xs" style={{ color: tokens.textSecondary }}>
                Mục tiêu
              </Text>
            </View>

            <View
              style={{
                width: 1,
                height: 28,
                backgroundColor: tokens.border,
              }}
            />

            <View className="flex-1 items-center gap-0.5">
              <Text
                className="font-sans-bold text-base"
                style={{ color: tokens.textPrimary }}
              >
                {completedLessons}/{totalLessons}
              </Text>
              <Text className="text-xs" style={{ color: tokens.textSecondary }}>
                Bài học
              </Text>
            </View>
          </View>

          {/* Two Rounded Action Buttons */}
          <View className="flex-row gap-3">
            {user ? (
              <Pressable
                onPress={() => {
                  hapticLight();
                  void signOut();
                }}
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 7,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: tokens.border,
                  backgroundColor: tokens.card,
                  paddingVertical: 11,
                }}
              >
                <LogOut size={16} color={tokens.textPrimary} />
                <Text
                  className="font-sans-bold text-sm"
                  style={{ color: tokens.textPrimary }}
                >
                  Đăng xuất
                </Text>
              </Pressable>
            ) : (
              <Pressable
                onPress={() => {
                  hapticLight();
                  router.push('/(auth)/login');
                }}
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 7,
                  borderRadius: 14,
                  backgroundColor: tokens.primary,
                  paddingVertical: 11,
                }}
              >
                <LogIn size={16} color="#FFFFFF" />
                <Text className="font-sans-bold text-sm text-white">
                  Đăng nhập
                </Text>
              </Pressable>
            )}

            <Pressable
              onPress={() => {
                hapticLight();
                router.push('/pricing');
              }}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 7,
                borderRadius: 14,
                backgroundColor: tokens.accent,
                paddingVertical: 11,
              }}
            >
              <Crown size={16} color="#FFFFFF" />
              <Text className="font-sans-bold text-sm text-white">
                Haru Pro
              </Text>
            </Pressable>
          </View>
        </Card>

        {/* Placement & JLPT Level Goal */}
        <Card className="gap-3.5 p-5">
          <View className="flex-row items-center justify-between gap-2">
            <Text
              className="font-sans-bold text-base"
              style={{ color: tokens.textPrimary }}
            >
              Cấp độ JLPT mục tiêu
            </Text>
            <View className="flex-row items-center gap-2">
              <Pressable
                onPress={() => {
                  hapticLight();
                  router.push('/ranking');
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4,
                  borderRadius: 9999,
                  backgroundColor: tokens.primaryTint,
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                }}
              >
                <Trophy size={13} color={tokens.primary} />
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: tokens.primary }}
                >
                  Xếp hạng
                </Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  hapticLight();
                  router.push('/placement-test');
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 5,
                  borderRadius: 9999,
                  backgroundColor: tokens.goldTint,
                  paddingHorizontal: 11,
                  paddingVertical: 5,
                }}
              >
                <Award size={13} color={tokens.gold} />
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: isDark ? '#F5C469' : '#6A4712' }}
                >
                  Test đầu vào
                </Text>
              </Pressable>
            </View>
          </View>

          <View className="flex-row gap-2">
            {ALL_JLPT_LEVELS.map((lvl) => {
              const active = activeGoal === lvl;
              return (
                <Pressable
                  key={lvl}
                  disabled={!user || levelMutation.isPending}
                  onPress={() => {
                    hapticSelection();
                    levelMutation.mutate(lvl);
                  }}
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    borderRadius: 9999,
                    borderWidth: active ? 0 : 1,
                    borderColor: tokens.border,
                    backgroundColor: active ? tokens.primary : tokens.warmSand,
                    paddingVertical: 9,
                    opacity: !user ? 0.6 : 1,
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
          </View>
        </Card>

        {/* Segmented Control Theme Switcher (Mockup #8) */}
        <Card className="gap-3.5 p-5">
          <Text
            className="font-sans-bold text-base"
            style={{ color: tokens.textPrimary }}
          >
            Giao diện thư phòng
          </Text>

          <View
            style={{
              flexDirection: 'row',
              borderRadius: 14,
              backgroundColor: tokens.warmSand,
              padding: 4,
              gap: 4,
            }}
          >
            {THEME_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = preference === opt.value;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => {
                    hapticSelection();
                    setPreference(opt.value);
                  }}
                  style={[
                    {
                      flex: 1,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      borderRadius: 11,
                      paddingVertical: 10,
                      backgroundColor: active ? tokens.card : 'transparent',
                    },
                    active ? cardShadow : undefined,
                  ]}
                >
                  <Icon
                    size={15}
                    color={active ? tokens.textPrimary : tokens.textSecondary}
                  />
                  <Text
                    className="font-sans-bold text-xs"
                    style={{
                      color: active ? tokens.textPrimary : tokens.textSecondary,
                    }}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Card>

        {/* Privacy & Account Deletion (Outline Vermilion Button) */}
        <Card className="gap-3 p-5">
          <View className="flex-row items-center gap-2">
            <ShieldCheck size={19} color={tokens.textSecondary} />
            <Text
              className="font-sans-bold text-base"
              style={{ color: tokens.textPrimary }}
            >
              Quyền riêng tư &amp; Tài khoản
            </Text>
          </View>

          <Text
            className="text-xs leading-relaxed"
            style={{ color: tokens.textSecondary }}
          >
            Quản lý dữ liệu học tập và quyền riêng tư của bạn.
          </Text>

          <Pressable
            disabled={!user}
            onPress={() => {
              hapticWarning();
              deleteSheetRef.current?.present();
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              borderRadius: 14,
              borderWidth: 1.3,
              borderColor: tokens.accent,
              backgroundColor: 'transparent',
              paddingVertical: 12,
              opacity: !user ? 0.45 : 1,
            }}
          >
            <Trash2 size={16} color={tokens.accent} />
            <Text
              className="font-sans-bold text-sm"
              style={{ color: tokens.accent }}
            >
              {user
                ? 'Xóa tài khoản vĩnh viễn'
                : 'Đăng nhập để sử dụng tính năng xóa'}
            </Text>
          </Pressable>
        </Card>
      </ScrollView>

      <HaruBottomSheet
        ref={deleteSheetRef}
        snapPoints={['44%']}
        title="Xóa vĩnh viễn tài khoản?"
        subtitle="Thao tác này không thể hoàn tác"
      >
        <View className="gap-4">
          <Text variant="muted" className="text-sm leading-relaxed">
            Tài khoản, tiến độ 80 bài học, lịch ôn tập, điểm kiểm tra và các
            gói đã đăng ký liên quan sẽ bị xóa khỏi hệ thống Haru Japanese.
          </Text>
          <View className="flex-row gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onPress={() => {
                hapticLight();
                deleteSheetRef.current?.dismiss();
              }}
            >
              <Text>Giữ tài khoản</Text>
            </Button>
            <Button
              variant="destructive"
              className="flex-1"
              loading={deleteMutation.isPending}
              onPress={() => deleteMutation.mutate()}
            >
              <Text>Xóa ngay</Text>
            </Button>
          </View>
        </View>
      </HaruBottomSheet>
    </SafeAreaView>
  );
}
