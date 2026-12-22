import { colorScheme } from 'nativewind';
import { create } from 'zustand';
import { secureStorage } from '../lib/storage';

export type ThemePreference = 'system' | 'light' | 'dark';

// Ensure initial mount uses warm Washi Light Mode cleanly without OS dark clash
try {
  colorScheme.set('light');
} catch {
  // Ignore on SSR/non-native environments
}

interface ThemeState {
  preference: ThemePreference;
  hydrated: boolean;
  setPreference: (pref: ThemePreference) => void;
  hydrate: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set) => ({
  preference: 'light',
  hydrated: false,
  setPreference: (preference) => {
    colorScheme.set(preference);
    void secureStorage.setThemePref(preference);
    set({ preference });
  },
  hydrate: async () => {
    const saved = await secureStorage.getThemePref();
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      colorScheme.set(saved);
      set({ preference: saved, hydrated: true });
      return;
    }
    colorScheme.set('light');
    set({ preference: 'light', hydrated: true });
  },
}));
