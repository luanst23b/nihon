import { DarkTheme, DefaultTheme, type ThemeProvider } from 'expo-router';
import { useColorScheme } from 'nativewind';
import type React from 'react';
import { useColorScheme as useSystemColorScheme, type ViewStyle } from 'react-native';
import { useThemeStore } from '@/src/stores/theme-store';

type NavTheme = React.ComponentProps<typeof ThemeProvider>['value'];

export interface HaruThemeTokens {
  isDark: boolean;
  background: string;
  card: string;
  border: string;
  primary: string;
  primaryTint: string;
  primaryText: string;
  accent: string;
  accentTint: string;
  warmSand: string;
  exampleBg: string;
  formulaBg: string;
  chatMint: string;
  gold: string;
  goldTint: string;
  textPrimary: string;
  textSecondary: string;
  tabBarBg: string;
  tabBarBorder: string;
  tabActive: string;
  tabInactive: string;
  iconCircleGreenBg: string;
  iconCircleBlueBg: string;
  iconCircleAmberBg: string;
  iconCircleRoseBg: string;
}

export const HARU_LIGHT_TOKENS: HaruThemeTokens = {
  isDark: false,
  background: '#FAF8F4',
  card: '#FFFFFF',
  border: '#ECE7DE',
  primary: '#1F5E4B',
  primaryTint: '#E8F2EE',
  primaryText: '#FFFFFF',
  accent: '#C83E37',
  accentTint: '#FDF2F1',
  warmSand: '#F4EFE6',
  exampleBg: '#F7F4EE',
  formulaBg: '#EFF6F3',
  chatMint: '#EDF5F1',
  gold: '#9E6C19',
  goldTint: '#FDF3DB',
  textPrimary: '#1C1917',
  textSecondary: '#6B655E',
  tabBarBg: '#FFFFFF',
  tabBarBorder: '#ECE7DE',
  tabActive: '#1F5E4B',
  tabInactive: '#8C857B',
  iconCircleGreenBg: '#E6F1EB',
  iconCircleBlueBg: '#E6EEF2',
  iconCircleAmberBg: '#F8EFE0',
  iconCircleRoseBg: '#FCEBE9',
};

export const HARU_DARK_TOKENS: HaruThemeTokens = {
  isDark: true,
  background: '#141618',
  card: '#1C2024',
  border: '#2C3138',
  primary: '#3BB28B',
  primaryTint: '#1A352C',
  primaryText: '#0F1A15',
  accent: '#EA5E56',
  accentTint: '#381E1D',
  warmSand: '#25292E',
  exampleBg: '#212529',
  formulaBg: '#192B24',
  chatMint: '#1B3128',
  gold: '#E5B95C',
  goldTint: '#332917',
  textPrimary: '#F4EFE6',
  textSecondary: '#A7A095',
  tabBarBg: '#1C2024',
  tabBarBorder: '#2C3138',
  tabActive: '#3BB28B',
  tabInactive: '#848C96',
  iconCircleGreenBg: '#1B332A',
  iconCircleBlueBg: '#1C2B33',
  iconCircleAmberBg: '#33291A',
  iconCircleRoseBg: '#361E1D',
};

export const HARU_CARD_SHADOW: ViewStyle = {
  shadowColor: '#1C1917',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.04,
  shadowRadius: 8,
  elevation: 1,
};

export function useHaruTheme(): {
  isDark: boolean;
  tokens: HaruThemeTokens;
} {
  const preference = useThemeStore((s) => s.preference);
  const { colorScheme: nwScheme } = useColorScheme();
  const sysScheme = useSystemColorScheme();

  const resolvedScheme =
    preference === 'system'
      ? (nwScheme ?? sysScheme ?? 'light')
      : preference;
  const isDark = resolvedScheme === 'dark';

  return {
    isDark,
    tokens: isDark ? HARU_DARK_TOKENS : HARU_LIGHT_TOKENS,
  };
}

export const HARU_LIGHT_NAV_THEME: NavTheme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: HARU_LIGHT_TOKENS.primary,
    background: HARU_LIGHT_TOKENS.background,
    card: HARU_LIGHT_TOKENS.tabBarBg,
    text: HARU_LIGHT_TOKENS.textPrimary,
    border: HARU_LIGHT_TOKENS.border,
    notification: HARU_LIGHT_TOKENS.accent,
  },
};

export const HARU_DARK_NAV_THEME: NavTheme = {
  ...DarkTheme,
  dark: true,
  colors: {
    ...DarkTheme.colors,
    primary: HARU_DARK_TOKENS.primary,
    background: HARU_DARK_TOKENS.background,
    card: HARU_DARK_TOKENS.tabBarBg,
    text: HARU_DARK_TOKENS.textPrimary,
    border: HARU_DARK_TOKENS.border,
    notification: HARU_DARK_TOKENS.accent,
  },
};

