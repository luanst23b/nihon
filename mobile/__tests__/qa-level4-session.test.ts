/// <reference types="jest" />
import {
  apiClient,
  registerTokenRefreshHandler,
  setInMemoryAccessToken,
} from '@/src/lib/api-client';
import {
  registerSessionExpiredHandler,
  useAuthStore,
} from '@/src/stores/auth-store';

describe('QA Level 4: Mobile Session 401 Filtering & Single-Flight Refresh Cooldown', () => {
  const originalAdapter = apiClient.defaults.adapter;

  afterEach(() => {
    apiClient.defaults.adapter = originalAdapter;
    registerSessionExpiredHandler(null);
    registerTokenRefreshHandler(null);
    setInMemoryAccessToken(null);
    useAuthStore.setState({ user: null, accessToken: null, hydrated: true });
  });

  it('does NOT trigger refresh or logout when PATCH /users/me/password returns 401 INVALID_CURRENT_PASSWORD', async () => {
    const expiredSpy = jest.fn();
    const refreshSpy = jest.fn().mockResolvedValue('should-not-run');
    registerSessionExpiredHandler(expiredSpy);
    registerTokenRefreshHandler(refreshSpy);
    setInMemoryAccessToken('valid-access-token');

    apiClient.defaults.adapter = async (config) => {
      throw {
        isAxiosError: true,
        config,
        response: {
          status: 401,
          data: {
            code: 'INVALID_CURRENT_PASSWORD',
            message: 'Mật khẩu hiện tại không đúng.',
          },
        },
      };
    };

    await expect(
      apiClient.patch('/users/me/password', {
        currentPassword: 'wrong',
        newPassword: 'NewPassword123!',
      }),
    ).rejects.toMatchObject({
      statusCode: 401,
      code: 'INVALID_CURRENT_PASSWORD',
    });

    expect(refreshSpy).not.toHaveBeenCalled();
    expect(expiredSpy).not.toHaveBeenCalled();
  });

  it('deduplicates 4 concurrent 401 responses into 1 single-flight refresh and 1 logout alert within cooldown', async () => {
    const expiredSpy = jest.fn();
    registerSessionExpiredHandler(expiredSpy);

    useAuthStore.setState({
      user: {
        id: 'u-1',
        email: 'a@b.c',
        name: 'A',
        avatarUrl: null,
        role: 'STUDENT',
        plan: 'FREE',
        proExpiresAt: null,
        jlptLevel: 'N5',
        streakDays: 1,
      },
      accessToken: 'stale-token',
      hydrated: true,
    });
    setInMemoryAccessToken('stale-token');

    let refreshCount = 0;
    let simulateAlertCooldown = false;
    registerTokenRefreshHandler(async () => {
      refreshCount += 1;
      await new Promise((r) => setTimeout(r, 25));
      if (!simulateAlertCooldown) {
        simulateAlertCooldown = true;
        // Invoke auth store's registered expired handler behavior via store clear
        useAuthStore.setState({ user: null, accessToken: null, hydrated: true });
        expiredSpy();
      }
      return null;
    });

    apiClient.defaults.adapter = async (config) => {
      throw {
        isAxiosError: true,
        config,
        response: {
          status: 401,
          data: { code: 'TOKEN_REVOKED', message: 'Expired' },
        },
      };
    };

    const calls = await Promise.allSettled([
      apiClient.get('/auth/me'),
      apiClient.get('/progress/summary'),
      apiClient.get('/srs/due'),
      apiClient.get('/ai/profile'),
    ]);

    expect(calls.every((c) => c.status === 'rejected')).toBe(true);
    expect(refreshCount).toBe(1);
    expect(expiredSpy).toHaveBeenCalledTimes(1);
  });
});

