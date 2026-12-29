import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useQueryClient } from '@tanstack/react-query';
import { Link, router, type Href } from 'expo-router';
import {
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { SocialAuthButtons } from '@/src/components/auth/SocialAuthButtons';
import { HankoSeal } from '@/src/components/study/HankoSeal';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { SakuraBranch } from '@/src/components/study/SakuraBranch';
import { Button, Card, HaruBottomSheet, Text } from '@/src/components/ui';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import { hapticError, hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

export default function RegisterScreen() {
  const { tokens } = useHaruTheme();
  const setSession = useAuthStore((s) => s.setSession);
  const queryClient = useQueryClient();
  const rulesSheetRef = useRef<BottomSheetModal>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [jlptLevel, setJlptLevel] = useState<JlptLevel>('N5');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const hasMinLen = password.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasDigit = /\d/.test(password);
  const passwordsMatch =
    confirmPassword.length === 0 || password === confirmPassword;

  const handleRegister = async () => {
    setErrorMsg(null);
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      hapticError();
      setErrorMsg('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    if (!hasMinLen || !hasLetter || !hasDigit) {
      hapticError();
      setErrorMsg(
        'Mật khẩu phải tối thiểu 8 ký tự, gồm ít nhất 1 chữ cái và 1 chữ số.',
      );
      return;
    }
    if (password !== confirmPassword) {
      hapticError();
      setErrorMsg('Mật khẩu xác nhận chưa trùng khớp.');
      return;
    }
    if (!acceptedPrivacy) {
      hapticError();
      setErrorMsg(
        'Bạn cần đồng ý Điều khoản Sử dụng & Luật tài khoản để đăng ký.',
      );
      return;
    }
    setLoading(true);
    try {
      const res = await haruApi.register({
        email: trimmedEmail,
        password,
        name: name.trim() || undefined,
        jlptLevel,
        acceptedPrivacy,
      });
      queryClient.clear();
      await setSession(res.user, res.accessToken, res.refreshToken);
      hapticSuccess();
      router.replace({
        pathname: '/(tabs)',
        params: { welcomeTest: '1' },
      });
    } catch (err) {
      hapticError();
      setErrorMsg(
        err instanceof Error ? err.message : 'Không thể tạo tài khoản mới.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <SakuraBranch />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ padding: 20, flexGrow: 1 }}
        >
          <HaruBackButton style={{ marginBottom: 12 }} />

          <View className="my-auto gap-5 pb-6">
            <View className="items-center gap-2">
              <HankoSeal size={54} />
              <Text
                className="mt-1 font-sans-bold text-[24px]"
                style={{ color: tokens.textPrimary }}
              >
                Tạo tài khoản Haru
              </Text>
              <Text
                className="text-center text-xs"
                style={{ color: tokens.textSecondary }}
              >
                Bắt đầu lộ trình tiếng Nhật chuẩn JLPT của riêng bạn
              </Text>
            </View>

            <Card className="gap-4 p-5" style={{ borderRadius: 22 }}>
              {errorMsg && (
                <View
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: tokens.accentTint,
                    borderWidth: 1,
                    borderColor: tokens.accent,
                  }}
                >
                  <Text
                    className="font-sans-medium text-xs"
                    style={{ color: tokens.accent }}
                  >
                    {errorMsg}
                  </Text>
                </View>
              )}

              <View className="gap-1.5">
                <Text
                  className="font-sans-semibold text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Tên hiển thị
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: tokens.border,
                    backgroundColor: tokens.background,
                    paddingHorizontal: 14,
                    minHeight: 48,
                  }}
                >
                  <UserIcon size={17} color={tokens.textSecondary} />
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Ví dụ: Minh Anh"
                    placeholderTextColor={tokens.textSecondary}
                    style={{
                      flex: 1,
                      fontSize: 15,
                      color: tokens.textPrimary,
                      paddingVertical: 10,
                    }}
                  />
                </View>
              </View>

              <View className="gap-1.5">
                <Text
                  className="font-sans-semibold text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Email
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: tokens.border,
                    backgroundColor: tokens.background,
                    paddingHorizontal: 14,
                    minHeight: 48,
                  }}
                >
                  <Mail size={17} color={tokens.textSecondary} />
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="tenban@example.com"
                    placeholderTextColor={tokens.textSecondary}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    style={{
                      flex: 1,
                      fontSize: 15,
                      color: tokens.textPrimary,
                      paddingVertical: 10,
                    }}
                  />
                </View>
              </View>

              <View className="gap-1.5">
                <Text
                  className="font-sans-semibold text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Mật khẩu
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: tokens.border,
                    backgroundColor: tokens.background,
                    paddingHorizontal: 14,
                    minHeight: 48,
                  }}
                >
                  <Lock size={17} color={tokens.textSecondary} />
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Ít nhất 8 ký tự gồm chữ & số"
                    placeholderTextColor={tokens.textSecondary}
                    secureTextEntry={!showPassword}
                    style={{
                      flex: 1,
                      fontSize: 15,
                      color: tokens.textPrimary,
                      paddingVertical: 10,
                    }}
                  />
                  <Pressable
                    onPress={() => {
                      hapticSelection();
                      setShowPassword((v) => !v);
                    }}
                    hitSlop={10}
                  >
                    {showPassword ? (
                      <EyeOff size={18} color={tokens.textSecondary} />
                    ) : (
                      <Eye size={18} color={tokens.textSecondary} />
                    )}
                  </Pressable>
                </View>

                {/* Live Password Rule Pills */}
                <View className="flex-row flex-wrap gap-1.5 pt-1">
                  {[
                    { ok: hasMinLen, label: '8+ ký tự' },
                    { ok: hasLetter, label: 'Có chữ cái' },
                    { ok: hasDigit, label: 'Có chữ số' },
                  ].map((rule) => (
                    <View
                      key={rule.label}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 4,
                        borderRadius: 9999,
                        backgroundColor: rule.ok
                          ? tokens.primaryTint
                          : tokens.warmSand,
                        paddingHorizontal: 9,
                        paddingVertical: 3,
                      }}
                    >
                      <Check
                        size={11}
                        color={rule.ok ? tokens.primary : tokens.textSecondary}
                      />
                      <Text
                        className="font-sans-semibold text-[10px]"
                        style={{
                          color: rule.ok ? tokens.primary : tokens.textSecondary,
                        }}
                      >
                        {rule.label}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              <View className="gap-1.5">
                <Text
                  className="font-sans-semibold text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Xác nhận mật khẩu
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: passwordsMatch ? tokens.border : tokens.accent,
                    backgroundColor: tokens.background,
                    paddingHorizontal: 14,
                    minHeight: 48,
                  }}
                >
                  <Lock size={17} color={tokens.textSecondary} />
                  <TextInput
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Nhập lại mật khẩu phía trên"
                    placeholderTextColor={tokens.textSecondary}
                    secureTextEntry={!showPassword}
                    style={{
                      flex: 1,
                      fontSize: 15,
                      color: tokens.textPrimary,
                      paddingVertical: 10,
                    }}
                  />
                </View>
                {!passwordsMatch && (
                  <Text
                    className="text-[11px]"
                    style={{ color: tokens.accent }}
                  >
                    Mật khẩu xác nhận chưa khớp.
                  </Text>
                )}
              </View>

              <View className="gap-2">
                <Text
                  className="font-sans-semibold text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Mục tiêu JLPT hiện tại
                </Text>
                <View className="flex-row gap-2">
                  {ALL_JLPT_LEVELS.map((lvl) => {
                    const active = lvl === jlptLevel;
                    return (
                      <Pressable
                        key={lvl}
                        onPress={() => {
                          hapticSelection();
                          setJlptLevel(lvl);
                        }}
                        style={{
                          flex: 1,
                          alignItems: 'center',
                          borderRadius: 9999,
                          borderWidth: active ? 0 : 1,
                          borderColor: tokens.border,
                          backgroundColor: active
                            ? tokens.primary
                            : tokens.warmSand,
                          paddingVertical: 8,
                        }}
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
              </View>

              {/* Terms & Account Rules Consent */}
              <View className="flex-row items-start gap-2.5 pt-1">
                <Pressable
                  testID="privacy-consent-checkbox"
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: acceptedPrivacy }}
                  onPress={() => {
                    hapticSelection();
                    setAcceptedPrivacy((v) => !v);
                  }}
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 6,
                    borderWidth: 1.5,
                    borderColor: acceptedPrivacy ? tokens.primary : tokens.border,
                    backgroundColor: acceptedPrivacy
                      ? tokens.primary
                      : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 1,
                  }}
                >
                  {acceptedPrivacy && (
                    <Check size={14} color="#FFFFFF" strokeWidth={2.5} />
                  )}
                </Pressable>
                <View className="flex-1">
                  <Text
                    className="text-xs leading-relaxed"
                    style={{ color: tokens.textSecondary }}
                  >
                    Tôi tự nguyện đồng ý với{' '}
                    <Text
                      className="font-sans-bold text-xs underline"
                      style={{ color: tokens.primary }}
                      onPress={() => rulesSheetRef.current?.present()}
                    >
                      Chính sách Bảo vệ Dữ liệu Cá nhân (Luật 91/2025/QH15) &amp;
                      Điều khoản Haru
                    </Text>
                    . Bạn có thể rút lại đồng ý hoặc xóa dữ liệu bất kỳ lúc nào.
                  </Text>
                </View>
              </View>

              <Button
                variant="default"
                loading={loading}
                onPress={handleRegister}
                className="mt-1 rounded-full"
              >
                <Text>Đăng ký miễn phí</Text>
              </Button>

              <SocialAuthButtons
                mode="register"
                acceptedPrivacy={acceptedPrivacy}
                jlptLevel={jlptLevel}
              />
            </Card>

            <View className="flex-row items-center justify-center gap-1.5">
              <Text className="text-sm" style={{ color: tokens.textSecondary }}>
                Đã có tài khoản?
              </Text>
              <Link href="/(auth)/login" replace asChild>
                <Pressable>
                  <Text
                    className="font-sans-bold text-sm"
                    style={{ color: tokens.primary }}
                  >
                    Đăng nhập
                  </Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <HaruBottomSheet
        ref={rulesSheetRef}
        snapPoints={['65%']}
        title="Luật Tài khoản & Quyền riêng tư"
        subtitle="Minh bạch quy định sử dụng trên Haru Japanese"
      >
        <View className="gap-3.5 pb-6">
          {[
            {
              title: '1. Quy tắc mật khẩu & Khóa bảo vệ',
              body: 'Mật khẩu dài tối thiểu 8 ký tự gồm cả chữ cái và chữ số, được mã hóa một chiều. Nhập sai mật khẩu quá 5 lần liên tiếp sẽ tự khóa tạm 5 phút để chống dò mật khẩu.',
            },
            {
              title: '2. Kiểm tra đầu vào 4 kỹ năng & Đồng bộ AI',
              body: 'Ngay sau khi đăng ký, bạn có thể làm bài test 25 câu + Viết/Nói để AI phân tích trình độ thật (N5→N1) và đồng bộ tự động Toàn app, Gia sư AI và Lộ trình học.',
            },
            {
              title: '3. Hạn mức học & Gia sư AI mỗi ngày',
              body: 'Tài khoản Miễn phí được học trọn vẹn Bài 01–03 N5, Từ điển, Kanji, SRS và 30 lượt Chat AI + 5 lượt Luyện nói giọng thật mỗi ngày (reset 00:00). Gói Pro nâng hạn mức lên 300 Chat AI + 60 Luyện nói/ngày và mở toàn bộ 80 bài.',
            },
            {
              title: '4. Luật Bảo vệ Dữ liệu Cá nhân 91/2025/QH15',
              body: 'Bạn có quyền tự nguyện đánh dấu đồng ý (không gài sẵn), quyền rút lại đồng ý cá nhân hóa AI, quyền xóa vĩnh viễn tài khoản ngay trong app hoặc qua web, và được bảo vệ với quy trình ứng phó/thông báo sự cố dữ liệu trong 72 giờ.',
            },
          ].map((rule) => (
            <Card key={rule.title} className="gap-1.5 p-3.5">
              <View className="flex-row items-center gap-1.5">
                <ShieldCheck size={14} color={tokens.primary} />
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: tokens.textPrimary }}
                >
                  {rule.title}
                </Text>
              </View>
              <Text
                className="text-xs leading-relaxed"
                style={{ color: tokens.textSecondary }}
              >
                {rule.body}
              </Text>
            </Card>
          ))}
          <Button
            variant="outline"
            onPress={() => {
              rulesSheetRef.current?.dismiss();
              router.push('/legal' as Href);
            }}
          >
            <Text>Xem toàn bộ Chính sách Quyền riêng tư</Text>
          </Button>
        </View>
      </HaruBottomSheet>
    </SafeAreaView>
  );
}
