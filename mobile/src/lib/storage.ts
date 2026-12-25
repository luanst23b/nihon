import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const ACCESS_TOKEN_KEY = 'haru_access_token';
const REFRESH_TOKEN_KEY = 'haru_refresh_token';
const THEME_PREF_KEY = 'haru_theme_pref';

async function readKey(key: string): Promise<string | null> {
  if (Platform.OS === 'web') {
    try {
      return typeof window !== 'undefined'
        ? window.localStorage.getItem(key)
        : null;
    } catch {
      return null;
    }
  }
  try {
    return await SecureStore.getItemAsync(key);
  } catch {
    return null;
  }
}

async function writeKey(key: string, value: string): Promise<void> {
  if (Platform.OS === 'web') {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, value);
      }
    } catch {
      // Ignore web storage restrictions
    }
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

async function deleteKey(key: string): Promise<void> {
  if (Platform.OS === 'web') {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore
    }
    return;
  }
  try {
    await SecureStore.deleteItemAsync(key);
  } catch {
    // Ignore missing entry
  }
}

export const secureStorage = {
  getAccessToken: () => readKey(ACCESS_TOKEN_KEY),
  setAccessToken: (token: string) => writeKey(ACCESS_TOKEN_KEY, token),
  getRefreshToken: () => readKey(REFRESH_TOKEN_KEY),
  setRefreshToken: (token: string) => writeKey(REFRESH_TOKEN_KEY, token),
  getThemePref: () => readKey(THEME_PREF_KEY),
  setThemePref: (pref: string) => writeKey(THEME_PREF_KEY, pref),
  getCustomItem: (key: string) => readKey(key),
  setCustomItem: (key: string, value: string) => writeKey(key, value),
  async saveTokens(accessToken: string, refreshToken?: string | null) {
    await writeKey(ACCESS_TOKEN_KEY, accessToken);
    if (refreshToken) {
      await writeKey(REFRESH_TOKEN_KEY, refreshToken);
    }
  },
  async clearTokens() {
    await Promise.all([
      deleteKey(ACCESS_TOKEN_KEY),
      deleteKey(REFRESH_TOKEN_KEY),
    ]);
  },
};

