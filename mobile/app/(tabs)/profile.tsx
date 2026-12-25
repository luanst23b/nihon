import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as ImagePicker from 'expo-image-picker';
import { router, type Href } from 'expo-router';
import {
  Award,
  BookOpen,
  Camera,
  Check,
  Crown,
  Edit3,
  KeyRound,
  LogIn,
  LogOut,
  Moon,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Trash2,
  Trophy,
} from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { Linking, Platform, Pressable, RefreshControl, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import {
  HARU_AVATAR_PRESETS,
  HaruAvatar,
} from '@/src/components/study/HaruAvatar';
import { StreakFireCalendar } from '@/src/components/study/StreakFireCalendar';
import {
  Badge,
  Button,
  Card,
  HaruBottomSheet,
  Input,
  Progress,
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
  const editProfileSheetRef = useRef<BottomSheetModal>(null);
  const avatarSheetRef = useRef<BottomSheetModal>(null);
  const passwordSheetRef = useRef<BottomSheetModal>(null);
  const policiesSheetRef = useRef<BottomSheetModal>(null);

  const [notice, setNotice] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editMemoryNote, setEditMemoryNote] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [refreshingProfile, setRefreshingProfile] = useState(false);

  const { data: progressSummary, refetch: refetchProfileProgress } = useQuery({
    queryKey: ['progress-summary', user?.id],
    queryFn: () => haruApi.getProgressSummary(),
    enabled: Boolean(user?.id),
  });

  const { data: accountRules, refetch: refetchAccountRules } = useQuery({
    queryKey: ['account-rules', user?.id],
    queryFn: () => haruApi.getAccountRules(),
    enabled: Boolean(user?.id),
    staleTime: 15_000,
  });

  const handleRefreshProfile = async () => {
    if (!user?.id) return;
    hapticLight();
    setRefreshingProfile(true);
    try {
      await Promise.all([refetchProfileProgress(), refetchAccountRules()]);
    } finally {
      setRefreshingProfile(false);
    }
  };

  const profileMutation = useMutation({
    mutationFn: () =>
      haruApi.updateProfile({
        name: editName.trim() || undefined,
        aiMemoryNote: editMemoryNote.trim() || null,
      }),
    onSuccess: (updated) => {
      hapticSuccess();
      if (user) {
        setUser({ ...user, name: updated.name ?? user.name });
      }
      void queryClient.invalidateQueries({ queryKey: ['account-rules'] });
      void queryClient.invalidateQueries({ queryKey: ['progress-summary'] });
      editProfileSheetRef.current?.dismiss();
      setNotice('Đã cập nhật hồ sơ & ghi chú cho Gia sư AI.');
    },
    onError: (err) => {
      hapticError();
      setNotice(
        err instanceof Error
          ? err.message
          : 'Không thể cập nhật thông tin lúc này.',
      );
    },
  });

  const passwordMutation = useMutation({
    mutationFn: () => haruApi.changePassword(currentPassword, newPassword),
    onSuccess: (res) => {
      hapticSuccess();
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordError(null);
      passwordSheetRef.current?.dismiss();
      setNotice(res.message || 'Đổi mật khẩu thành công.');
    },
    onError: (err) => {
      hapticError();
      setPasswordError(
        err instanceof Error ? err.message : 'Không thể đổi mật khẩu lúc này.',
      );
    },
  });

  const avatarMutation = useMutation({
    mutationFn: (avatarUrl: string | null) =>
      haruApi.updateProfile({ avatarUrl }),
    onSuccess: (updated) => {
      hapticSuccess();
      if (user) {
        setUser({ ...user, avatarUrl: updated.avatarUrl ?? null });
      }
      void queryClient.invalidateQueries({ queryKey: ['account-rules'] });
      void queryClient.invalidateQueries({ queryKey: ['progress-summary'] });
      void queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
      avatarSheetRef.current?.dismiss();
      setNotice('Đã cập nhật ảnh đại diện mới!');
    },
    onError: (err) => {
      hapticError();
      setNotice(
        err instanceof Error
          ? err.message
          : 'Không thể cập nhật ảnh đại diện.',
      );
    },
  });

  const handlePickPhotoAvatar = async () => {
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        setNotice('Vui lòng cấp quyền Thư viện ảnh để chọn ảnh đại diện.');
        return;
      }
      const picked = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.22,
        base64: true,
      });
      if (picked.canceled || !picked.assets?.[0]) return;
      const asset = picked.assets[0];
      if (!asset.base64) {
        setNotice('Không đọc được dữ liệu ảnh, hãy chọn ảnh khác hoặc chọn linh vật.');
        return;
      }
      const mime = asset.mimeType && /png|webp/i.test(asset.mimeType)
        ? asset.mimeType
        : 'image/jpeg';
      const dataUri = `data:${mime};base64,${asset.base64}`;
      if (dataUri.length > 96_000) {
        setNotice('Ảnh dung lượng vượt ~70 KB — hãy cắt sát khuôn mặt hơn hoặc chọn ảnh/linh vật nhẹ hơn.');
        return;
      }
      avatarMutation.mutate(dataUri);
    } catch {
      setNotice('Không thể mở thư viện ảnh trên thiết bị này.');
    }
  };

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
      queryClient.clear();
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

  const handleSignOut = async () => {
    hapticLight();
    await signOut();
    queryClient.clear();
    setNotice('Đã đăng xuất an toàn.');
  };

  const openEditProfileSheet = () => {
    hapticLight();
    setEditName(user?.name ?? accountRules?.account.name ?? '');
    setEditMemoryNote(accountRules?.account.aiMemoryNote ?? '');
    editProfileSheetRef.current?.present();
  };

  const handleSubmitPassword = () => {
    setPasswordError(null);
    if (!currentPassword.trim()) {
      setPasswordError('Vui lòng nhập mật khẩu hiện tại.');
      return;
    }
    if (
      newPassword.length < 8 ||
      !/[A-Za-z]/.test(newPassword) ||
      !/[0-9]/.test(newPassword)
    ) {
      setPasswordError(
        'Mật khẩu mới phải từ 8 ký tự, gồm ít nhất 1 chữ cái và 1 chữ số.',
      );
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Xác nhận mật khẩu mới chưa khớp.');
      return;
    }
    passwordMutation.mutate();
  };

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
        refreshControl={
          <RefreshControl
            refreshing={refreshingProfile}
            onRefresh={() => void handleRefreshProfile()}
            tintColor={tokens.primary}
            colors={[tokens.primary]}
          />
        }
        contentContainerStyle={{ padding: 16, paddingBottom: 112, gap: 16 }}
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

        {/* Profile Hero Card with Editable Avatar */}
        <Card className="gap-4 p-5">
          <View className="flex-row items-center justify-between gap-3">
            <View className="flex-1 flex-row items-center gap-3.5">
              <Pressable
                disabled={!user}
                onPress={() => {
                  hapticLight();
                  avatarSheetRef.current?.present();
                }}
                style={{ position: 'relative' }}
              >
                <HaruAvatar
                  avatarUrl={user?.avatarUrl ?? accountRules?.account.avatarUrl}
                  name={user?.name || user?.email}
                  size={60}
                  borderColor={tokens.primary}
                />
                {user && (
                  <View
                    style={{
                      position: 'absolute',
                      right: -2,
                      bottom: -2,
                      width: 22,
                      height: 22,
                      borderRadius: 11,
                      backgroundColor: tokens.primary,
                      borderWidth: 2,
                      borderColor: tokens.card,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Camera size={11} color="#FFFFFF" />
                  </View>
                )}
              </Pressable>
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
                {user && (
                  <Pressable
                    onPress={() => {
                      hapticLight();
                      avatarSheetRef.current?.present();
                    }}
                    className="mt-1 self-start"
                  >
                    <Text
                      className="font-sans-bold text-[11px]"
                      style={{ color: tokens.primary }}
                    >
                      Đổi ảnh đại diện →
                    </Text>
                  </Pressable>
                )}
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
                  void handleSignOut();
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

        {/* Daily Fire Streak Calendar + Badges */}
        {user && (
          <StreakFireCalendar
            dailyGoal={progressSummary?.dailyGoal}
            fallbackStreak={streakDays}
          />
        )}

        {user && progressSummary?.rewards && (
          <Card className="gap-3.5 p-5">
            <View className="flex-row items-center justify-between gap-2">
              <View className="flex-row items-center gap-2">
                <Award size={18} color={tokens.gold} />
                <Text
                  className="font-sans-bold text-base"
                  style={{ color: tokens.textPrimary }}
                >
                  Huy hiệu &amp; Thành tựu
                </Text>
              </View>
              <Badge variant="gold">
                <Text>
                  {progressSummary.rewards.unlockedCount}/
                  {progressSummary.rewards.totalBadges} huy hiệu
                </Text>
              </Badge>
            </View>

            <View className="flex-row items-center justify-between rounded-2xl px-3.5 py-2.5" style={{ backgroundColor: tokens.warmSand }}>
              <Text
                className="font-sans-bold text-xs"
                style={{ color: tokens.textPrimary }}
              >
                {progressSummary.rewards.rankTitle}
              </Text>
              <Text
                className="font-sans-bold text-xs"
                style={{ color: tokens.primary }}
              >
                {progressSummary.rewards.xp.toLocaleString('vi-VN')} XP ·{' '}
                {progressSummary.rewards.sakuraCoins} Sakura
              </Text>
            </View>

            <View className="flex-row flex-wrap justify-between gap-y-2.5">
              {progressSummary.rewards.badges.map((b) => (
                <View
                  key={b.id}
                  style={{
                    width: '48.5%',
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: b.unlocked ? tokens.primary : tokens.border,
                    backgroundColor: b.unlocked
                      ? tokens.primaryTint
                      : tokens.background,
                    padding: 11,
                    gap: 4,
                    opacity: b.unlocked ? 1 : 0.72,
                  }}
                >
                  <View className="flex-row items-center justify-between gap-1">
                    <Text
                      numberOfLines={1}
                      className="flex-1 font-sans-bold text-xs"
                      style={{
                        color: b.unlocked ? tokens.primary : tokens.textPrimary,
                      }}
                    >
                      {b.title}
                    </Text>
                    {b.unlocked && <Check size={13} color={tokens.primary} />}
                  </View>
                  <Text
                    numberOfLines={2}
                    className="text-[10px] leading-snug"
                    style={{ color: tokens.textSecondary }}
                  >
                    {b.desc}
                  </Text>
                  <Progress
                    value={Math.round(
                      (b.progress / Math.max(1, b.target)) * 100,
                    )}
                    className="h-1.5"
                  />
                </View>
              ))}
            </View>
          </Card>
        )}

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

        {/* AI Quotas & Account Rules */}
        <Card className="gap-3.5 p-5">
          <View className="flex-row items-center justify-between gap-2">
            <View className="flex-row items-center gap-2">
              <Sparkles size={18} color={tokens.primary} />
              <Text
                className="font-sans-bold text-base"
                style={{ color: tokens.textPrimary }}
              >
                Hạn mức AI &amp; Luật tài khoản
              </Text>
            </View>
            <Badge variant={isPro ? 'gold' : 'matcha'}>
              <Text>{isPro ? 'Haru Pro' : 'Miễn phí'}</Text>
            </Badge>
          </View>

          {user && accountRules?.quotas.aiChat && accountRules?.quotas.voiceTutor ? (
            <View className="gap-3">
              <View className="gap-1.5">
                <View className="flex-row items-center justify-between">
                  <Text
                    className="font-sans-medium text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    Hỏi đáp &amp; Phân tích AI hôm nay
                  </Text>
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.textPrimary }}
                  >
                    {accountRules.quotas.aiChat.used}/
                    {accountRules.quotas.aiChat.limit} lượt
                  </Text>
                </View>
                <Progress
                  value={
                    (accountRules.quotas.aiChat.used /
                      Math.max(1, accountRules.quotas.aiChat.limit)) *
                    100
                  }
                />
              </View>

              <View className="gap-1.5">
                <View className="flex-row items-center justify-between">
                  <Text
                    className="font-sans-medium text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    Gia sư AI luyện nói 1-1 hôm nay
                  </Text>
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.textPrimary }}
                  >
                    {accountRules.quotas.voiceTutor.used}/
                    {accountRules.quotas.voiceTutor.limit} lượt
                  </Text>
                </View>
                <Progress
                  indicatorColor={tokens.accent}
                  value={
                    (accountRules.quotas.voiceTutor.used /
                      Math.max(1, accountRules.quotas.voiceTutor.limit)) *
                    100
                  }
                />
              </View>

              <Text
                className="text-[11px]"
                style={{ color: tokens.textSecondary }}
              >
                {accountRules.rules.quotaResetNoteVi}
              </Text>
            </View>
          ) : (
            <Text
              className="text-xs leading-relaxed"
              style={{ color: tokens.textSecondary }}
            >
              Tài khoản Miễn phí có 30 lượt hỏi đáp AI và 5 lượt nói 1-1 mỗi
              ngày. Haru Pro mở khóa 300 lượt hỏi đáp và 60 lượt nói 1-1/ngày.
            </Text>
          )}

          <View
            className="gap-1.5 rounded-2xl p-3.5"
            style={{ backgroundColor: tokens.warmSand }}
          >
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.textPrimary }}
            >
              Quyền truy cập hiện tại
            </Text>
            <Text
              className="text-xs leading-relaxed"
              style={{ color: tokens.textSecondary }}
            >
              •{' '}
              {isPro
                ? (accountRules?.rules.proLessonAccessVi ??
                  'Mở khóa toàn bộ 80 bài học N5 → N1, 50 bài Đọc hiểu & AI chuyên sâu.')
                : (accountRules?.rules.freeLessonAccessVi ??
                  'Miễn phí trọn vẹn Bài 01–03 (N5), từ điển, Kanji & SRS.')}
            </Text>
            <Text
              className="text-xs leading-relaxed"
              style={{ color: tokens.textSecondary }}
            >
              • Bảo vệ đăng nhập: tự khóa tạm 5 phút sau 5 lần nhập sai mật
              khẩu liên tiếp.
            </Text>
          </View>

          <Pressable
            onPress={() => {
              hapticLight();
              policiesSheetRef.current?.present();
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: tokens.border,
              backgroundColor: tokens.card,
              paddingVertical: 10,
            }}
          >
            <BookOpen size={15} color={tokens.primary} />
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.primary }}
            >
              Xem Luật tài khoản &amp; Quyền riêng tư
            </Text>
          </Pressable>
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

        {/* Privacy & Account Controls */}
        <Card className="gap-3 p-5">
          <View className="flex-row items-center gap-2">
            <ShieldCheck size={19} color={tokens.textSecondary} />
            <Text
              className="font-sans-bold text-base"
              style={{ color: tokens.textPrimary }}
            >
              Bảo mật &amp; Tài khoản
            </Text>
          </View>

          <Text
            className="text-xs leading-relaxed"
            style={{ color: tokens.textSecondary }}
          >
            Cập nhật tên hiển thị, ghi chú cá nhân cho Gia sư AI, đổi mật khẩu
            hoặc quản lý quyền xóa dữ liệu.
          </Text>

          {user && (
            <View className="gap-2.5">
              {accountRules?.account.aiMemoryNote ? (
                <View
                  className="rounded-xl px-3.5 py-2.5"
                  style={{ backgroundColor: tokens.primaryTint }}
                >
                  <Text
                    className="font-sans-semibold text-[11px]"
                    style={{ color: tokens.primary }}
                  >
                    Ghi chú AI đang dùng: {accountRules.account.aiMemoryNote}
                  </Text>
                </View>
              ) : null}

              <View className="flex-row gap-2.5">
                <Pressable
                  onPress={openEditProfileSheet}
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: tokens.border,
                    backgroundColor: tokens.card,
                    paddingVertical: 11,
                  }}
                >
                  <Edit3 size={15} color={tokens.primary} />
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.textPrimary }}
                  >
                    Sửa tên &amp; AI
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => {
                    hapticLight();
                    setPasswordError(null);
                    passwordSheetRef.current?.present();
                  }}
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: tokens.border,
                    backgroundColor: tokens.card,
                    paddingVertical: 11,
                  }}
                >
                  <KeyRound size={15} color={tokens.primary} />
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.textPrimary }}
                  >
                    Đổi mật khẩu
                  </Text>
                </Pressable>
              </View>
            </View>
          )}

          <Pressable
            onPress={() => {
              hapticLight();
              router.push('/legal' as Href);
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: tokens.border,
              backgroundColor: tokens.exampleBg,
              paddingVertical: 11,
            }}
          >
            <ShieldCheck size={16} color={tokens.primary} />
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.primary }}
            >
              Chính sách Dữ liệu 91/2025/QH15 &amp; Rút lại đồng ý
            </Text>
          </Pressable>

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
        ref={editProfileSheetRef}
        snapPoints={['62%']}
        title="Cập nhật hồ sơ & Ghi chú AI"
        subtitle="Gia sư AI sẽ nhớ mục tiêu này khi trò chuyện cùng bạn"
      >
        <View className="gap-3.5">
          <View className="gap-1.5">
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.textPrimary }}
            >
              Tên hiển thị
            </Text>
            <Input
              value={editName}
              onChangeText={setEditName}
              placeholder="Ví dụ: Minh"
            />
          </View>

          <View className="gap-1.5">
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.textPrimary }}
            >
              Ghi chú cho Gia sư AI
            </Text>
            <Input
              value={editMemoryNote}
              onChangeText={setEditMemoryNote}
              placeholder="Ví dụ: Muốn luyện phỏng vấn IT, hay nhầm trợ từ に/で"
              multiline
              style={{ minHeight: 86, textAlignVertical: 'top' }}
            />
          </View>

          <Button
            loading={profileMutation.isPending}
            onPress={() => profileMutation.mutate()}
          >
            <Text>Lưu thay đổi</Text>
          </Button>
        </View>
      </HaruBottomSheet>

      <HaruBottomSheet
        ref={passwordSheetRef}
        snapPoints={['68%']}
        title="Đổi mật khẩu an toàn"
        subtitle="Tối thiểu 8 ký tự, gồm ít nhất 1 chữ cái và 1 chữ số"
      >
        <View className="gap-3">
          <View className="gap-1">
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.textPrimary }}
            >
              Mật khẩu hiện tại
            </Text>
            <Input
              value={currentPassword}
              onChangeText={setCurrentPassword}
              secureTextEntry
              placeholder="••••••••"
            />
          </View>

          <View className="gap-1">
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.textPrimary }}
            >
              Mật khẩu mới
            </Text>
            <Input
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
              placeholder="Ít nhất 8 ký tự, có chữ và số"
            />
          </View>

          <View className="gap-1">
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.textPrimary }}
            >
              Nhập lại mật khẩu mới
            </Text>
            <Input
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              placeholder="••••••••"
            />
          </View>

          {passwordError && (
            <View
              className="rounded-xl px-3.5 py-2.5"
              style={{ backgroundColor: tokens.accentTint }}
            >
              <Text
                className="font-sans-medium text-xs"
                style={{ color: tokens.accent }}
              >
                {passwordError}
              </Text>
            </View>
          )}

          <Button
            loading={passwordMutation.isPending}
            onPress={handleSubmitPassword}
          >
            <Text>Xác nhận đổi mật khẩu</Text>
          </Button>
        </View>
      </HaruBottomSheet>

      <HaruBottomSheet
        ref={policiesSheetRef}
        snapPoints={['72%']}
        title="Luật tài khoản & Chính sách Haru"
        subtitle="Áp dụng đồng bộ trên toàn bộ hệ thống"
      >
        <View className="gap-3">
          {(accountRules?.policies ?? [
            {
              id: 'security',
              title: 'Bảo mật đăng nhập & Phiên học',
              summary:
                'Mật khẩu dài tối thiểu 8 ký tự gồm chữ và số. Nhập sai 5 lần liên tiếp sẽ tự khóa tạm 5 phút.',
            },
            {
              id: 'privacy',
              title: 'Quyền riêng tư & Lộ trình JLPT',
              summary:
                'Tiến độ học, lịch ôn tập FSRS và kết quả test đầu vào dùng để cá nhân hóa bài học & Gia sư AI cho riêng bạn.',
            },
            {
              id: 'deletion',
              title: 'Quyền xóa tài khoản vĩnh viễn',
              summary:
                'Bạn có thể tự xóa toàn bộ tài khoản và dữ liệu học tập bất cứ lúc nào ngay trong mục Hồ sơ.',
            },
          ]).map((policy) => (
            <View
              key={policy.id}
              className="gap-1 rounded-2xl p-3.5"
              style={{ backgroundColor: tokens.warmSand }}
            >
              <Text
                className="font-sans-bold text-sm"
                style={{ color: tokens.textPrimary }}
              >
                {policy.title}
              </Text>
              <Text
                className="text-xs leading-relaxed"
                style={{ color: tokens.textSecondary }}
              >
                {policy.summary}
              </Text>
            </View>
          ))}
        </View>
      </HaruBottomSheet>

      <HaruBottomSheet
        ref={deleteSheetRef}
        snapPoints={['58%']}
        title="Xóa vĩnh viễn tài khoản?"
        subtitle="Thao tác này không thể hoàn tác"
      >
        <View className="gap-3.5">
          <Text variant="muted" className="text-sm leading-relaxed">
            Tài khoản, tiến độ 80 bài học, lịch ôn tập, điểm kiểm tra và hồ sơ
            cá nhân sẽ bị xóa vĩnh viễn khỏi hệ thống Haru Japanese.
          </Text>
          <View
            className="gap-2 rounded-2xl p-3.5"
            style={{
              backgroundColor: tokens.accentTint,
              borderWidth: 1,
              borderColor: tokens.accent,
            }}
          >
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.accent }}
            >
              Lưu ý về gói Pro tự gia hạn:
            </Text>
            <Text
              className="text-xs leading-relaxed"
              style={{ color: tokens.textPrimary }}
            >
              Xóa tài khoản app KHÔNG tự hủy gói đăng ký định kỳ trên{' '}
              {Platform.OS === 'ios' ? 'App Store' : 'Google Play'}. Hãy kiểm
              tra và tắt gia hạn trên cửa hàng để tránh phát sinh cước kỳ sau.
            </Text>
            {Platform.OS !== 'web' && (
              <Pressable
                onPress={() => {
                  const subUrl =
                    Platform.OS === 'ios'
                      ? 'https://apps.apple.com/account/subscriptions'
                      : 'https://play.google.com/store/account/subscriptions';
                  void Linking.openURL(subUrl);
                }}
              >
                <Text
                  className="font-sans-bold text-xs underline"
                  style={{ color: tokens.accent }}
                >
                  Mở trang Quản lý gói gia hạn cửa hàng →
                </Text>
              </Pressable>
            )}
          </View>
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

      {/* Avatar Picker Sheet */}
      <HaruBottomSheet
        ref={avatarSheetRef}
        snapPoints={['72%']}
        title="Thay đổi ảnh đại diện"
        subtitle="Chọn ảnh cá nhân hoặc linh vật Nhật Bản độc quyền"
      >
        <View className="gap-4">
          <Button
            className="rounded-full"
            loading={avatarMutation.isPending}
            onPress={() => void handlePickPhotoAvatar()}
          >
            <Camera size={17} color="#FFFFFF" />
            <Text>Chọn ảnh từ thư viện máy</Text>
          </Button>

          <Text
            className="font-sans-bold text-xs uppercase"
            style={{ color: tokens.textSecondary }}
          >
            Linh vật Haru &amp; Biểu tượng Nhật Bản
          </Text>

          <View className="flex-row flex-wrap justify-between gap-y-3">
            {HARU_AVATAR_PRESETS.map((preset) => {
              const selected =
                (user?.avatarUrl ?? accountRules?.account.avatarUrl) ===
                preset.uri;
              return (
                <Pressable
                  key={preset.id}
                  disabled={avatarMutation.isPending}
                  onPress={() => avatarMutation.mutate(preset.uri)}
                  style={{
                    width: '23.5%',
                    alignItems: 'center',
                    gap: 5,
                    borderRadius: 16,
                    borderWidth: selected ? 1.5 : 1,
                    borderColor: selected ? tokens.primary : tokens.border,
                    backgroundColor: selected
                      ? tokens.primaryTint
                      : tokens.card,
                    paddingVertical: 10,
                    paddingHorizontal: 4,
                  }}
                >
                  <HaruAvatar
                    avatarUrl={preset.uri}
                    name={preset.label}
                    size={48}
                  />
                  <Text
                    numberOfLines={1}
                    className="text-center font-sans-bold text-[10px]"
                    style={{
                      color: selected ? tokens.primary : tokens.textPrimary,
                    }}
                  >
                    {preset.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Button
            variant="outline"
            disabled={avatarMutation.isPending}
            onPress={() => avatarMutation.mutate(null)}
          >
            <Text>Khôi phục dấu triện mặc định</Text>
          </Button>
        </View>
      </HaruBottomSheet>
    </SafeAreaView>
  );
}
