import { create } from 'zustand';
import {
  apiClient,
  registerTokenRefreshHandler,
  setInMemoryAccessToken,
} from '../lib/api-client';
import { syncIapUserIdentity } from '../lib/iap-client';
import { secureStorage } from '../lib/storage';
import type { ApiEnvelope, JlptLevel } from '../types';

export interface MobileUser {
  id: string;
  email: string;
  name: string | null;
  avatarUrl: string | null;
  role: 'STUDENT' | 'ADMIN';
  plan: 'FREE' | 'PRO';
  proExpiresAt: string | null;
  jlptLevel: JlptLevel;
  streakDays: number;
}

interface AuthState {
  user: MobileUser | null;
  accessToken: string | null;
  hydrated: boolean;
  setSession: (
    user: MobileUser,
    accessToken: string,
    refreshToken?: string | null,
  ) => Promise<void>;
  setUser: (user: MobileUser | null) => void;
  signOut: () => Promise<void>;
  hydrate: () => Promise<void>;
}

let sessionExpiredHandler: (() => void) | null = null;
let lastExpiredHandledAt = 0;

export function registerSessionExpiredHandler(handler: (() => void) | null) {
  sessionExpiredHandler = handler;
}

export const useAuthStore = create<AuthState>((set, get) => {
  const clearAll = async (notifyIfWasLoggedIn = false) => {
    const hadSession = Boolean(get().user || get().accessToken);
    setInMemoryAccessToken(null);
    await secureStorage.clearTokens();
    set({ user: null, accessToken: null, hydrated: true });
    void syncIapUserIdentity(null);
    if (
      notifyIfWasLoggedIn &&
      hadSession &&
      sessionExpiredHandler &&
      Date.now() - lastExpiredHandledAt > 4000
    ) {
      lastExpiredHandledAt = Date.now();
      sessionExpiredHandler();
    }
  };

  registerTokenRefreshHandler(async () => {
    const rt = await secureStorage.getRefreshToken();
    if (!rt) {
      await clearAll(true);
      return null;
    }
    try {
      const res = await apiClient.post<
        ApiEnvelope<{
          accessToken: string;
          refreshToken?: string;
          user: MobileUser;
        }>
      >('/auth/refresh', { refreshToken: rt });
      const payload = res.data.data;
      setInMemoryAccessToken(payload.accessToken);
      await secureStorage.saveTokens(
        payload.accessToken,
        payload.refreshToken,
      );
      set({
        user: payload.user,
        accessToken: payload.accessToken,
        hydrated: true,
      });
      void syncIapUserIdentity(payload.user.id);
      return payload.accessToken;
    } catch {
      await clearAll(true);
      return null;
    }
  });

  return {
    user: null,
    accessToken: null,
    hydrated: false,
    setSession: async (user, accessToken, refreshToken) => {
      setInMemoryAccessToken(accessToken);
      await secureStorage.saveTokens(accessToken, refreshToken);
      set({ user, accessToken, hydrated: true });
      void syncIapUserIdentity(user.id);
    },
    setUser: (user) => set({ user }),
    signOut: async () => {
      const rt = await secureStorage.getRefreshToken();
      if (rt) {
        void apiClient
          .post('/auth/logout', { refreshToken: rt })
          .catch(() => undefined);
      }
      await clearAll();
    },
    hydrate: async () => {
      const token = await secureStorage.getAccessToken();
      if (!token) {
        setInMemoryAccessToken(null);
        set({ user: null, accessToken: null, hydrated: true });
        return;
      }

      setInMemoryAccessToken(token);
      set({ accessToken: token });
      try {
        const res = await apiClient.get<ApiEnvelope<MobileUser>>('/auth/me');
        set({ user: res.data.data, hydrated: true });
        void syncIapUserIdentity(res.data.data.id);
      } catch {
        // Interceptor tries token refresh automatically if expired; otherwise reset
        const currentToken = await secureStorage.getAccessToken();
        if (!currentToken) {
          await clearAll(false);
        } else {
          set({ hydrated: true });
        }
      }
    },
  };
});
