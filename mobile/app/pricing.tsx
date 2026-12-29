import { useQuery, useQueryClient } from '@tanstack/react-query';
import { router, type Href } from 'expo-router';
import { ArrowRight, Check, X } from 'lucide-react-native';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HankoSeal } from '@/src/components/study/HankoSeal';
import { Card, Text } from '@/src/components/ui';
import { hapticError, hapticLight, hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import {
  fetchIapOfferings,
  isIapNativeAvailable,
  purchaseProViaIap,
  restoreProViaIap,
  type LiveIapOfferPrice,
} from '@/src/lib/iap-client';
import { useAuthStore } from '@/src/stores/auth-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

const HIGHLIGHTS = [
  'Trọn bộ 80 bài học chuẩn từ N5 đến N1',
  'Gia sư AI Sensei luyện nói không giới hạn',
  '2.161 chữ Kanji tập viết & AI chấm dịch',
  'Thi thử JLPT thích ứng & học ngoại tuyến',
];

export default function PricingScreen() {
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const queryClient = useQueryClient();
  const [selectedCode, setSelectedCode] = useState<
    'PRO_YEARLY' | 'PRO_MONTHLY'
  >('PRO_YEARLY');
  const [purchasing, setPurchasing] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);
  const [liveOffers, setLiveOffers] = useState<LiveIapOfferPrice[]>([]);

  useEffect(() => {
    if (!isIapNativeAvailable()) return;
    let active = true;
    void fetchIapOfferings(user?.id)
      .then((offers) => {
        if (active && offers.length > 0) {
          setLiveOffers(offers);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [user?.id]);

  const { data: plans = [], isLoading: loadingPlans } = useQuery({
    queryKey: ['billing-plans'],
    queryFn: () => haruApi.getPlans(),
  });

  const { data: entitlement } = useQuery({
    queryKey: ['billing-entitlement', user?.id],
    queryFn: () => haruApi.getMobileEntitlement(),
    enabled: Boolean(user?.id),
  });

  const orderedPlans = useMemo(() => {
    return [...plans].sort((a, b) =>
      a.code === 'PRO_YEARLY' ? -1 : b.code === 'PRO_YEARLY' ? 1 : 0,
    );
  }, [plans]);

  const activePlan =
    orderedPlans.find((p) => p.code === selectedCode) ?? orderedPlans[0];

  const syncAfterStoreTransaction = async (fallbackNotice: string) => {
    try {
      const synced = await haruApi.syncMobileBilling();
      const latestUser = await haruApi.getMe().catch(() => null);
      if (latestUser) {
        setUser(latestUser);
      }
      if (user?.id) {
        void queryClient.invalidateQueries({
          queryKey: ['billing-entitlement', user.id],
        });
      }
      void queryClient.invalidateQueries({ queryKey: ['lessons'] });
      void queryClient.invalidateQueries({ queryKey: ['courses'] });
      void queryClient.invalidateQueries({ queryKey: ['progress-summary'] });

      if (synced.isPro || latestUser?.plan === 'PRO') {
        hapticSuccess();
        setNoticeMsg(
          'Kích hoạt Haru Pro thành công! Toàn bộ 80 bài học N5–N1 và Gia sư AI đã được mở khóa.',
        );
      } else {
        setNoticeMsg(fallbackNotice);
      }
    } catch {
      setNoticeMsg(fallbackNotice);
    }
  };

  const handleCheckout = async () => {
    if (purchasing || restoring) return;
    if (!user) {
      hapticSelection();
      setNoticeMsg(
        'Vui lòng đăng nhập tài khoản Haru trước khi nâng cấp để lưu quyền lợi Pro lâu dài.',
      );
      router.push('/(auth)/login' as Href);
      return;
    }

    hapticLight();
    setPurchasing(true);
    try {
      const code = activePlan?.code ?? selectedCode;
      const label =
        activePlan?.name ??
        (code === 'PRO_YEARLY' ? 'Haru Pro Năm' : 'Haru Pro Tháng');
      const liveOffer = liveOffers.find((o) => o.planCode === code);
      const productId =
        liveOffer?.productId ||
        (code === 'PRO_YEARLY'
          ? entitlement?.products.yearly || 'haru_pro_yearly'
          : entitlement?.products.monthly || 'haru_pro_monthly');

      const res = await purchaseProViaIap({
        planCode: code,
        productId,
        label,
        userId: user.id,
      });

      if (res.status === 'purchased') {
        await syncAfterStoreTransaction(res.messageVi);
      } else {
        if (res.status === 'error') hapticError();
        setNoticeMsg(res.messageVi);
      }
    } finally {
      setPurchasing(false);
    }
  };

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      {/* Top Bar: X + Khôi phục */}
      <View className="flex-row items-center justify-between px-4 pb-2 pt-2">
        <Pressable
          onPress={() => {
            hapticLight();
            router.back();
          }}
          style={[
            {
              width: 40,
              height: 40,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: tokens.border,
              backgroundColor: tokens.card,
              alignItems: 'center',
              justifyContent: 'center',
            },
            cardShadow,
          ]}
        >
          <X size={20} color={tokens.textPrimary} />
        </Pressable>

        <Pressable
          testID="restore-purchases-button"
          disabled={restoring || purchasing}
          onPress={async () => {
            hapticLight();
            if (!user) {
              setNoticeMsg(
                'Vui lòng đăng nhập tài khoản đã mua để khôi phục và đồng bộ quyền lợi Haru Pro.',
              );
              return;
            }
            setRestoring(true);
            try {
              const storeRes = await restoreProViaIap(user.id);
              const latest = await haruApi.syncMobileBilling();
              const refreshedUser = await haruApi.getMe().catch(() => null);
              if (refreshedUser) {
                setUser(refreshedUser);
              }
              void queryClient.invalidateQueries({
                queryKey: ['billing-entitlement', user.id],
              });
              if (latest.isPro || storeRes.activePro) {
                hapticSuccess();
                setNoticeMsg(
                  'Đã khôi phục thành công gói Haru Pro trên tài khoản này.',
                );
              } else if (
                storeRes.status === 'needs-dev-build' ||
                storeRes.status === 'needs-config'
              ) {
                setNoticeMsg(
                  'Chưa phát hiện gói Haru Pro đang hoạt động cho tài khoản này.',
                );
              } else {
                setNoticeMsg(storeRes.messageVi);
              }
            } catch {
              setNoticeMsg(
                'Không thể kết nối máy chủ cửa hàng lúc này. Vui lòng thử lại sau.',
              );
            } finally {
              setRestoring(false);
            }
          }}
        >
          <Text
            className="font-sans-semibold text-sm"
            style={{ color: tokens.textSecondary }}
          >
            {restoring ? 'Đang khôi phục...' : 'Khôi phục'}
          </Text>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 18, paddingBottom: 36, gap: 16 }}
      >
        {/* Centered Hero: Hanko Seal + Crown */}
        <View className="items-center gap-2.5 pt-1">
          <HankoSeal size={64} withCrown />
          <Text
            className="mt-1 text-center font-sans-bold text-[26px]"
            style={{ color: tokens.textPrimary }}
          >
            Mở khóa Haru Pro
          </Text>
          <Text
            className="text-center text-sm"
            style={{ color: tokens.textSecondary }}
          >
            Chinh phục JLPT N5 đến N1 cùng Gia sư AI 24/7
          </Text>
        </View>

        {entitlement?.isPro && (
          <View
            className="rounded-2xl px-4 py-3"
            style={{
              backgroundColor: tokens.primaryTint,
              borderWidth: 1,
              borderColor: tokens.primary,
            }}
          >
            <Text
              className="text-center font-sans-bold text-xs"
              style={{ color: tokens.primary }}
            >
              Tài khoản đang mở khóa toàn bộ quyền lợi Haru Pro!
            </Text>
          </View>
        )}

        {noticeMsg && (
          <View
            className="rounded-2xl px-4 py-3"
            style={{
              backgroundColor: tokens.goldTint,
              borderWidth: 1,
              borderColor: tokens.gold,
            }}
          >
            <Text
              className="text-xs leading-relaxed"
              style={{ color: tokens.textPrimary }}
            >
              {noticeMsg}
            </Text>
          </View>
        )}

        {/* Feature Checklist Card */}
        <Card className="gap-3.5 p-5">
          {HIGHLIGHTS.map((item) => (
            <View key={item} className="flex-row items-center gap-3">
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: tokens.primaryTint,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Check size={14} color={tokens.primary} strokeWidth={2.5} />
              </View>
              <Text
                className="flex-1 text-sm font-sans-medium"
                style={{ color: tokens.textPrimary }}
              >
                {item}
              </Text>
            </View>
          ))}
        </Card>

        {/* Radio Selectable Pricing Tiers */}
        {loadingPlans ? (
          <ActivityIndicator size="large" color={tokens.primary} />
        ) : (
          <View className="gap-3 pt-1">
            {orderedPlans.map((plan) => {
              const isSelected = plan.code === (activePlan?.code ?? selectedCode);
              const isYearly = plan.code === 'PRO_YEARLY';
              const approxMonthly = isYearly
                ? `~${Math.round(plan.priceVnd / 12).toLocaleString('vi-VN')}đ / tháng`
                : 'Hủy bất cứ lúc nào';

              return (
                <Pressable
                  key={plan.code}
                  onPress={() => {
                    hapticSelection();
                    setSelectedCode(plan.code);
                  }}
                  style={[
                    {
                      position: 'relative',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderRadius: 18,
                      borderWidth: isSelected ? 2 : 1,
                      borderColor: isSelected ? tokens.primary : tokens.border,
                      backgroundColor: isSelected
                        ? isDark
                          ? '#162821'
                          : '#F5FAF7'
                        : tokens.card,
                      paddingHorizontal: 16,
                      paddingVertical: 16,
                    },
                    cardShadow,
                  ]}
                >
                  {isYearly && (
                    <View
                      style={{
                        position: 'absolute',
                        top: -11,
                        right: 16,
                        borderRadius: 9999,
                        backgroundColor: tokens.accent,
                        paddingHorizontal: 10,
                        paddingVertical: 3,
                      }}
                    >
                      <Text className="font-sans-bold text-[10px] text-white">
                        {plan.badge || 'Tiết kiệm 50%'}
                      </Text>
                    </View>
                  )}

                  <View className="flex-row items-center gap-3 flex-1 pr-2">
                    <View
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 11,
                        borderWidth: 2,
                        borderColor: isSelected
                          ? tokens.primary
                          : tokens.border,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {isSelected && (
                        <View
                          style={{
                            width: 12,
                            height: 12,
                            borderRadius: 6,
                            backgroundColor: tokens.primary,
                          }}
                        />
                      )}
                    </View>
                    <View className="flex-1">
                      <Text
                        className="font-sans-bold text-sm"
                        style={{ color: tokens.textPrimary }}
                      >
                        {plan.name}
                      </Text>
                      <Text
                        className="text-xs"
                        style={{ color: tokens.textSecondary }}
                      >
                        {approxMonthly}
                      </Text>
                    </View>
                  </View>

                  <View className="items-end">
                    <Text
                      className="font-sans-bold text-base"
                      style={{ color: tokens.textPrimary }}
                    >
                      {liveOffers.find((o) => o.planCode === plan.code)
                        ?.priceString ||
                        `${plan.priceVnd.toLocaleString('vi-VN')}đ`}
                    </Text>
                    <Text
                      className="text-[11px]"
                      style={{ color: tokens.textSecondary }}
                    >
                      / {plan.durationDays >= 360 ? 'năm' : 'tháng'}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}

        {/* Primary CTA Pill */}
        <Pressable
          disabled={purchasing || restoring}
          onPress={() => void handleCheckout()}
          style={{
            marginTop: 4,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            borderRadius: 9999,
            backgroundColor: tokens.primary,
            opacity: purchasing || restoring ? 0.65 : 1,
            paddingVertical: 16,
          }}
        >
          <Text className="font-sans-bold text-base text-white">
            {purchasing ? 'Đang kết nối cửa hàng...' : 'Nâng cấp Haru Pro'}
          </Text>
          <ArrowRight size={18} color="#FFFFFF" strokeWidth={2.2} />
        </Pressable>

        <Text
          className="text-center text-[11px] leading-relaxed"
          style={{ color: tokens.textSecondary }}
        >
          Thanh toán được tính qua tài khoản Apple ID / Google Play khi xác nhận
          mua. Gói tự động gia hạn trừ khi hủy ít nhất 24 giờ trước khi hết hạn
          trong phần Cài đặt tài khoản cửa hàng.
        </Text>

        <View className="flex-row items-center justify-center gap-4 pb-2">
          <Pressable
            onPress={() => {
              hapticLight();
              router.push('/legal' as Href);
            }}
          >
            <Text
              className="font-sans-bold text-xs underline"
              style={{ color: tokens.primary }}
            >
              Chính sách Bảo mật
            </Text>
          </Pressable>
          <Text className="text-xs" style={{ color: tokens.textSecondary }}>
            ·
          </Text>
          <Pressable
            onPress={() => {
              hapticLight();
              router.push('/legal' as Href);
            }}
          >
            <Text
              className="font-sans-bold text-xs underline"
              style={{ color: tokens.primary }}
            >
              Điều khoản Sử dụng IAP
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
