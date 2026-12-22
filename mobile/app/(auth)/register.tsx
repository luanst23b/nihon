import { Link, router } from 'expo-router';
import { Eye, EyeOff, Lock, Mail, User as UserIcon } from 'lucide-react-native';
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
import { HankoSeal } from '@/src/components/study/HankoSeal';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { SakuraBranch } from '@/src/components/study/SakuraBranch';
import { Button, Card, Text } from '@/src/components/ui';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import { hapticError, hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

export default function RegisterScreen() {
  const { tokens } = useHaruTheme();
  const setSession = useAuthStore((s) => s.setSession);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [jlptLevel, setJlptLevel] = useState<JlptLevel>('N5');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRegister = async () => {
    setErrorMsg(null);
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || password.length < 8) {
      hapticError();
      setErrorMsg(
        'Vui lòng nhập email hợp lệ và mật khẩu tối thiểu 8 ký tự (gồm chữ và số).',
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
        acceptedPrivacy: true,
      });
      await setSession(res.user, res.accessToken, res.refreshToken);
      hapticSuccess();
      router.replace('/(tabs)');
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

              <Button
                variant="default"
                loading={loading}
                onPress={handleRegister}
                className="mt-1 rounded-full"
              >
                <Text>Đăng ký miễn phí</Text>
              </Button>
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
    </SafeAreaView>
  );
}
