import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import {
  AlertTriangle,
  ExternalLink,
  FileText,
  Lock,
  ShieldCheck,
  Trash2,
  UserX,
} from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, Linking, Platform, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { Badge, Button, Card, Text } from '@/src/components/ui';
import { resolveApiBaseUrl } from '@/src/lib/api-client';
import { hapticError, hapticLight, hapticSuccess, hapticWarning } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

export default function LegalComplianceScreen() {
  const { tokens, isDark } = useHaruTheme();
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const queryClient = useQueryClient();
  const [notice, setNotice] = useState<string | null>(null);

  const apiBase = resolveApiBaseUrl().replace(/\/+$/, '');
  const privacyWebUrl = `${apiBase}/legal/privacy-policy`;
  const termsWebUrl = `${apiBase}/legal/terms`;
  const deletionWebUrl = `${apiBase}/legal/account-deletion`;

  const withdrawMutation = useMutation({
    mutationFn: () => haruApi.withdrawConsent(),
    onSuccess: (res) => {
      hapticSuccess();
      void queryClient.invalidateQueries({ queryKey: ['account-rules'] });
      setNotice(res.message);
    },
    onError: (err) => {
      hapticError();
      setNotice(
        err instanceof Error
          ? err.message
          : 'Không thể cập nhật trạng thái đồng ý lúc này.',
      );
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => haruApi.deleteAccount(),
    onSuccess: async () => {
      hapticSuccess();
      await signOut();
      queryClient.clear();
      router.replace('/(tabs)');
    },
    onError: (err) => {
      hapticError();
      setNotice(
        err instanceof Error ? err.message : 'Không thể xóa tài khoản lúc này.',
      );
    },
  });

  const openExternalLegalUrl = async (url: string) => {
    hapticLight();
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        setNotice(`Đường dẫn công khai: ${url}`);
      }
    } catch {
      setNotice(`Đường dẫn công khai: ${url}`);
    }
  };

  const confirmDeleteInApp = () => {
    hapticWarning();
    const storeName = Platform.OS === 'ios' ? 'App Store' : 'Google Play';
    Alert.alert(
      'Xóa vĩnh viễn tài khoản?',
      `Mọi dữ liệu cá nhân, tiến độ 80 bài học, thẻ SRS và lịch sử kiểm tra sẽ bị xóa hoàn toàn và không thể khôi phục.\n\nLưu ý gói Pro tự gia hạn: Xóa tài khoản app KHÔNG tự hủy đăng ký định kỳ trên ${storeName}. Hãy kiểm tra và tắt gia hạn trên ${storeName} để tránh phát sinh cước kỳ sau.`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa vĩnh viễn',
          style: 'destructive',
          onPress: () => deleteMutation.mutate(),
        },
      ],
    );
  };

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <View
        className="flex-row items-center gap-3 px-4 pb-3 pt-2"
        style={{
          borderBottomWidth: 1,
          borderBottomColor: tokens.border,
          backgroundColor: tokens.background,
        }}
      >
        <HaruBackButton />
        <View className="flex-1">
          <Text
            className="font-sans-bold text-[18px]"
            style={{ color: tokens.textPrimary }}
          >
            Quyền riêng tư &amp; Pháp lý
          </Text>
          <Text className="text-xs" style={{ color: tokens.textSecondary }}>
            Minh bạch dữ liệu · Luật 91/2025/QH15 · App Store &amp; Google Play
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 38, gap: 14 }}
      >
        {notice && (
          <View
            className="rounded-2xl px-4 py-3"
            style={{
              backgroundColor: tokens.primaryTint,
              borderWidth: 1,
              borderColor: tokens.primary,
            }}
          >
            <Text
              className="font-sans-semibold text-xs leading-relaxed"
              style={{ color: tokens.primary }}
            >
              {notice}
            </Text>
          </View>
        )}

        <Card className="gap-3 p-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <ShieldCheck size={19} color={tokens.primary} />
              <Text variant="h3">Bảo vệ Dữ liệu Cá nhân (2025)</Text>
            </View>
            <Badge variant="matcha">
              <Text>91/2025/QH15</Text>
            </Badge>
          </View>
          <Text
            className="text-xs leading-relaxed"
            style={{ color: tokens.textSecondary }}
          >
            • <Text className="font-sans-bold">Dữ liệu thu thập:</Text> Email,
            tên hiển thị, ảnh đại diện (tùy chọn), mục tiêu JLPT, lịch ôn FSRS
            và âm thanh khi bạn bấm thu âm luyện nói AI (chỉ dùng phân tích
            phát âm, không nghe lén nền).
            {'\n'}• <Text className="font-sans-bold">Không theo dõi ATT:</Text>{' '}
            Ứng dụng không tích hợp SDK quảng cáo (AdMob) và không theo dõi mã
            định danh quảng cáo đa ứng dụng.
            {'\n'}• <Text className="font-sans-bold">Quyền thiết bị:</Text> Chỉ
            hỏi quyền Micro khi luyện phát âm và quyền Thư viện ảnh khi bạn tự
            chọn đổi ảnh đại diện.
            {'\n'}• <Text className="font-sans-bold">Ứng phó sự cố 72h:</Text>{' '}
            Khi xảy ra sự cố rò rỉ dữ liệu cá nhân, hệ thống có quy trình khắc
            phục và thông báo cơ quan chức năng + người dùng trong vòng tối đa 72
            giờ.
          </Text>
        </Card>

        <Card className="gap-3 p-4">
          <View className="flex-row items-center gap-2">
            <Lock size={18} color={tokens.gold} />
            <Text variant="h3">Thanh toán Số (IAP) &amp; An toàn AI</Text>
          </View>
          <Text
            className="text-xs leading-relaxed"
            style={{ color: tokens.textSecondary }}
          >
            • Toàn bộ gói Haru Pro trong ứng dụng di động sử dụng hệ thống thanh
            toán chính thức Apple StoreKit / Google Play Billing; không chứa
            cổng chuyển khoản ngoài app.
            {'\n'}• Mọi hội thoại Gia sư AI đều qua bộ lọc nội dung xấu và có
            nút Báo cáo; Bảng xếp hạng cộng đồng hỗ trợ Báo cáo và Chặn người
            dùng vi phạm.
          </Text>
        </Card>

        {/* Public Web Links Required by Stores */}
        <Card className="gap-2.5 p-4">
          <Text variant="h3">Liên kết Công khai (Web URL)</Text>
          {[
            {
              title: 'Chính sách Quyền riêng tư công khai',
              sub: privacyWebUrl,
              onPress: () => void openExternalLegalUrl(privacyWebUrl),
            },
            {
              title: 'Điều khoản Sử dụng & Gia hạn IAP',
              sub: termsWebUrl,
              onPress: () => void openExternalLegalUrl(termsWebUrl),
            },
            {
              title: 'Cổng Yêu cầu Xóa Tài khoản từ Web (Google Play)',
              sub: deletionWebUrl,
              onPress: () => void openExternalLegalUrl(deletionWebUrl),
            },
          ].map((link) => (
            <Pressable
              key={link.title}
              onPress={link.onPress}
              style={[
                {
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: tokens.border,
                  backgroundColor: tokens.exampleBg,
                  paddingHorizontal: 13,
                  paddingVertical: 11,
                  gap: 10,
                },
                cardShadow,
              ]}
            >
              <FileText size={16} color={tokens.primary} />
              <View className="flex-1">
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: tokens.textPrimary }}
                >
                  {link.title}
                </Text>
                <Text
                  numberOfLines={1}
                  className="text-[11px]"
                  style={{ color: tokens.textSecondary }}
                >
                  {link.sub}
                </Text>
              </View>
              <ExternalLink size={15} color={tokens.primary} />
            </Pressable>
          ))}
        </Card>

        {/* Data Control Actions */}
        {user ? (
          <Card className="gap-3 p-4">
            <View className="flex-row items-center gap-2">
              <AlertTriangle size={17} color={tokens.accent} />
              <Text variant="h3">Quyền Rút lại Đồng ý &amp; Xóa Dữ liệu</Text>
            </View>
            <Button
              variant="outline"
              loading={withdrawMutation.isPending}
              onPress={() => withdrawMutation.mutate()}
            >
              <UserX size={16} color={tokens.textPrimary} />
              <Text>Rút lại đồng ý cá nhân hóa AI</Text>
            </Button>

            <View
              className="gap-1.5 rounded-2xl p-3"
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
              <Text className="text-xs leading-relaxed" style={{ color: tokens.textPrimary }}>
                Xóa tài khoản app KHÔNG tự hủy gói gia hạn trên{' '}
                {Platform.OS === 'ios' ? 'App Store' : 'Google Play'}. Hãy kiểm
                tra và tắt gia hạn trực tiếp trên cửa hàng nếu bạn đang đăng ký.
              </Text>
            </View>

            <Button
              variant="destructive"
              loading={deleteMutation.isPending}
              onPress={confirmDeleteInApp}
            >
              <Trash2 size={16} color="#FFFFFF" />
              <Text>Xóa tài khoản vĩnh viễn ngay</Text>
            </Button>
          </Card>
        ) : (
          <Card className="items-center gap-2.5 p-4">
            <Text className="text-center text-xs" style={{ color: tokens.textSecondary }}>
              Đăng nhập để quản lý quyền rút lại đồng ý dữ liệu hoặc xóa tài khoản trực tiếp trong ứng dụng.
            </Text>
            <Button
              variant="outline"
              size="sm"
              onPress={() => router.push('/(auth)/login')}
            >
              <Text>Đăng nhập</Text>
            </Button>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

