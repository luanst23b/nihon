import { useQueryClient } from '@tanstack/react-query';
import { Link, router } from 'expo-router';
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react-native';
import React, { useState } from 'react';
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
import { Button, Card, Text } from '@/src/components/ui';
import { hapticError, hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { useHaruTheme } from '@/src/theme/tokens';

export default function LoginScreen() {
  const { tokens } = useHaruTheme();
  const setSession = useAuthStore((s) => s.setSession);
  const queryClient = useQueryClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async () => {
    setErrorMsg(null);
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      hapticError();
      setErrorMsg('Vui lòng nhập đầy đủ email và mật khẩu.');
      return;
    }
    setLoading(true);
    try {
      const res = await haruApi.login(trimmedEmail, password);
      queryClient.clear();
      await setSession(res.user, res.accessToken, res.refreshToken);
      hapticSuccess();
      router.replace('/(tabs)');
    } catch (err) {
      hapticError();
      setErrorMsg(
        err instanceof Error ? err.message : 'Email hoặc mật khẩu không đúng.',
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

          <View className="my-auto gap-6 pb-6">
            {/* Hero Brand */}
            <View className="items-center gap-2.5">
              <HankoSeal size={60} />
              <Text
                className="mt-1 font-sans-bold text-[26px]"
                style={{ color: tokens.textPrimary }}
              >
                Haru Japanese
              </Text>
              <Text
                className="text-center text-sm"
                style={{ color: tokens.textSecondary }}
              >
                Thư phòng tự học tiếng Nhật chuẩn JLPT
              </Text>
            </View>

            {/* Login Form Card */}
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
                    placeholder="••••••••"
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
              </View>

              <Button
                variant="default"
                loading={loading}
                onPress={handleLogin}
                className="mt-1 rounded-full"
              >
                <Text>Đăng nhập</Text>
              </Button>

              <SocialAuthButtons mode="login" />

              <View className="flex-row items-center justify-center gap-1.5 pt-1">
                <ShieldCheck size={13} color={tokens.textSecondary} />
                <Text
                  className="text-[11px]"
                  style={{ color: tokens.textSecondary }}
                >
                  Tự khóa tạm 5 phút nếu nhập sai quá 5 lần để bảo vệ tài khoản
                </Text>
              </View>
            </Card>

            <View className="flex-row items-center justify-center gap-1.5">
              <Text className="text-sm" style={{ color: tokens.textSecondary }}>
                Chưa có tài khoản?
              </Text>
              <Link href="/(auth)/register" replace asChild>
                <Pressable>
                  <Text
                    className="font-sans-bold text-sm"
                    style={{ color: tokens.primary }}
                  >
                    Đăng ký miễn phí
                  </Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
