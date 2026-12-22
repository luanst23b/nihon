import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { PortalHost } from '@rn-primitives/portal';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuthStore } from '../stores/auth-store';
import { useThemeStore } from '../stores/theme-store';
import {
  HARU_DARK_NAV_THEME,
  HARU_LIGHT_NAV_THEME,
  useHaruTheme,
} from '../theme/tokens';

function InnerThemeWrapper({ children }: { children: React.ReactNode }) {
  const { isDark } = useHaruTheme();
  const navTheme = isDark ? HARU_DARK_NAV_THEME : HARU_LIGHT_NAV_THEME;

  return (
    <ThemeProvider value={navTheme}>
      <BottomSheetModalProvider>
        {children}
        <PortalHost />
      </BottomSheetModalProvider>
    </ThemeProvider>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const hydrateTheme = useThemeStore((s) => s.hydrate);
  const hydrateAuth = useAuthStore((s) => s.hydrate);

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            gcTime: 10 * 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  useEffect(() => {
    void hydrateTheme();
    void hydrateAuth();
  }, [hydrateTheme, hydrateAuth]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <InnerThemeWrapper>{children}</InnerThemeWrapper>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
