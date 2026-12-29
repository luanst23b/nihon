import '../global.css';

import { BeVietnamPro_400Regular } from '@expo-google-fonts/be-vietnam-pro/400Regular';
import { BeVietnamPro_500Medium } from '@expo-google-fonts/be-vietnam-pro/500Medium';
import { BeVietnamPro_600SemiBold } from '@expo-google-fonts/be-vietnam-pro/600SemiBold';
import { BeVietnamPro_700Bold } from '@expo-google-fonts/be-vietnam-pro/700Bold';
import { NotoSansJP_400Regular } from '@expo-google-fonts/noto-sans-jp/400Regular';
import { NotoSansJP_500Medium } from '@expo-google-fonts/noto-sans-jp/500Medium';
import { NotoSansJP_700Bold } from '@expo-google-fonts/noto-sans-jp/700Bold';
import { useFonts } from 'expo-font';
import { router, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Alert } from 'react-native';
import { configureReanimatedLogger } from 'react-native-reanimated';
import { GlobalDictionaryOverlay } from '@/src/components/study/GlobalDictionaryOverlay';
import { ProUpgradeModal } from '@/src/components/study/ProUpgradeModal';
import { registerMissingJapaneseVoiceHandler } from '@/src/lib/audio';
import { secureStorage } from '@/src/lib/storage';
import { AppProviders } from '@/src/providers/AppProviders';
import { registerSessionExpiredHandler } from '@/src/stores/auth-store';
import { useHaruTheme } from '@/src/theme/tokens';

configureReanimatedLogger({ strict: false });

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  anchor: '(tabs)',
};

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    BeVietnamPro_400Regular,
    BeVietnamPro_500Medium,
    BeVietnamPro_600SemiBold,
    BeVietnamPro_700Bold,
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  useEffect(() => {
    if (fontError) throw fontError;
  }, [fontError]);

  useEffect(() => {
    if (fontsLoaded) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}

function RootNavigator() {
  const { isDark } = useHaruTheme();

  useEffect(() => {
    registerSessionExpiredHandler(() => {
      Alert.alert(
        'Phiên đăng nhập đã hết hiệu lực',
        'Tài khoản đã được đăng xuất hoặc thay đổi mật khẩu từ thiết bị khác. Vui lòng đăng nhập lại.',
      );
      router.replace('/(auth)/login');
    });
    registerMissingJapaneseVoiceHandler(() => {
      const dismissNotice = () => {
        void secureStorage
          .setCustomItem('haru_ja_tts_notice_dismissed', '1')
          .catch(() => undefined);
      };
      Alert.alert(
        'Chưa có gói giọng đọc tiếng Nhật Offline',
        'Khi mất mạng, thiết bị cần gói giọng đọc tiếng Nhật (Google Speech Services trên Android hoặc Enhanced Japanese Voice trên iOS) để phát âm chuẩn.',
        [
          { text: 'Để sau', style: 'cancel', onPress: dismissNotice },
          { text: 'Đã hiểu', onPress: dismissNotice },
        ],
      );
    });
    return () => {
      registerSessionExpiredHandler(null);
      registerMissingJapaneseVoiceHandler(null);
    };
  }, []);

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="(auth)/login"
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen
          name="(auth)/register"
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen name="auth/social" options={{ headerShown: false }} />
        <Stack.Screen name="lesson-0" />
        <Stack.Screen name="lessons/[slug]" />
        <Stack.Screen name="ai-tutor" />
        <Stack.Screen name="conjugation" />
        <Stack.Screen name="handbook" />
        <Stack.Screen name="reading/index" />
        <Stack.Screen name="reading/[slug]" />
        <Stack.Screen name="reading/translate/[slug]" />
        <Stack.Screen name="video" />
        <Stack.Screen name="games" />
        <Stack.Screen name="ranking" />
        <Stack.Screen name="quiz/adaptive/[level]" />
        <Stack.Screen name="placement-test" />
        <Stack.Screen name="legal" />
        <Stack.Screen
          name="pricing"
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
      <GlobalDictionaryOverlay />
      <ProUpgradeModal />
    </>
  );
}
