import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { haruApi } from '@/src/api/haru-api';
import { Text } from '@/src/components/ui';
import { hapticError, hapticSuccess } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { useHaruTheme } from '@/src/theme/tokens';

/**
 * Fallback deep-link receiver for `haru://auth/social` / Expo Go redirects
 * when Chrome Custom Tabs or iOS Universal Links route back into Expo Router.
 */
export default function SocialAuthCallbackScreen() {
  const { tokens } = useHaruTheme();
  const params = useLocalSearchParams<{
    socialTicket?: string;
    socialError?: string;
  }>();
  const accessToken = useAuthStore((s) => s.accessToken);
  const setSession = useAuthStore((s) => s.setSession);
  const queryClient = useQueryClient();

  useEffect(() => {
    let active = true;

    const completeDeepLink = async () => {
      if (accessToken) {
        router.replace('/(tabs)');
        return;
      }

      const ticket =
        typeof params.socialTicket === 'string'
          ? params.socialTicket.trim()
          : '';
      if (!ticket) {
        if (active) {
          if (params.socialError) {
            hapticError();
          }
          router.replace('/(auth)/login');
        }
        return;
      }

      try {
        const res = await haruApi.exchangeSocialTicket({ ticket });
        if (!active) return;
        queryClient.clear();
        await setSession(res.user, res.accessToken, res.refreshToken);
        hapticSuccess();
        router.replace(
          res.isNewUser
            ? { pathname: '/(tabs)', params: { welcomeTest: '1' } }
            : '/(tabs)',
        );
      } catch {
        if (active) {
          router.replace('/(auth)/login');
        }
      }
    };

    void completeDeepLink();
    return () => {
      active = false;
    };
  }, [
    accessToken,
    params.socialError,
    params.socialTicket,
    queryClient,
    setSession,
  ]);

  return (
    <View
      className="flex-1 items-center justify-center gap-3 px-6"
      style={{ backgroundColor: tokens.background }}
    >
      <ActivityIndicator size="large" color={tokens.primary} />
      <Text
        className="font-sans-medium text-sm"
        style={{ color: tokens.textSecondary }}
      >
        Đang hoàn tất đăng nhập...
      </Text>
    </View>
  );
}

