/// <reference types="jest" />
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react-native';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Google from 'expo-auth-session/providers/google';
import Constants from 'expo-constants';
import * as Crypto from 'expo-crypto';
import * as WebBrowser from 'expo-web-browser';
import { router } from 'expo-router';
import React from 'react';
import { haruApi, type AuthResponsePayload } from '@/src/api/haru-api';
import { SocialAuthButtons } from '@/src/components/auth/SocialAuthButtons';
import { ApiError } from '@/src/lib/api-client';
import { useAuthStore, type MobileUser } from '@/src/stores/auth-store';

jest.mock('expo-router', () => ({
  DefaultTheme: { dark: false, colors: {}, fonts: {} },
  DarkTheme: { dark: true, colors: {}, fonts: {} },
  router: {
    back: jest.fn(),
    push: jest.fn(),
    replace: jest.fn(),
  },
}));

const BASE_USER: MobileUser = {
  id: 'u-social-1',
  email: 'tanaka@haru.jp',
  name: 'Tanaka',
  avatarUrl: null,
  role: 'STUDENT',
  plan: 'FREE',
  proExpiresAt: null,
  jlptLevel: 'N5',
  streakDays: 0,
};

async function renderWithQuery(ui: React.ReactElement) {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  const rendered = await render(
    <QueryClientProvider client={qc}>{ui}</QueryClientProvider>,
  );
  return {
    qc,
    ...rendered,
  };
}

describe('Google Sign-In & Sign in with Apple (OIDC + PDPL Consent)', () => {
  const origEnv = { ...process.env };
  const origAppOwnership = Constants.appOwnership;

  beforeEach(() => {
    process.env = { ...origEnv };
    delete process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
    delete process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;
    delete process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    jest.clearAllMocks();
    jest
      .spyOn(useAuthStore.getState(), 'setSession')
      .mockResolvedValue(undefined);
  });

  afterEach(() => {
    process.env = { ...origEnv };
    (Constants as { appOwnership: unknown }).appOwnership = origAppOwnership;
    jest.restoreAllMocks();
  });

  it('completes Google OAuth relay flow in Expo Go and routes returning user to Home', async () => {
    jest.spyOn(haruApi, 'getSocialConfig').mockResolvedValue({
      googleEnabled: true,
      googleRelayEnabled: true,
      googleWebClientId: 'google-web-123',
      googleRelayStartUrl:
        'https://tunnel.example.com/api/auth/social/google/start',
      appleEnabled: true,
    });
    const browserSpy = jest
      .spyOn(WebBrowser, 'openAuthSessionAsync')
      .mockResolvedValue({
        type: 'success',
        url: 'haru://auth/social?socialTicket=ticket-relay-999',
      });
    const exchangeSpy = jest
      .spyOn(haruApi, 'exchangeSocialTicket')
      .mockResolvedValue({
        accessToken: 'acc-tok-1',
        refreshToken: 'ref-tok-1',
        user: BASE_USER,
        isNewUser: false,
        provider: 'google',
      });

    const { unmount, qc } = await renderWithQuery(
      <SocialAuthButtons mode="login" />,
    );

    await fireEvent.press(screen.getByTestId('google-signin-button'));

    await waitFor(() => {
      expect(router.replace).toHaveBeenCalledWith('/(tabs)');
    });
    expect(browserSpy).toHaveBeenCalledWith(
      expect.stringContaining(
        'https://tunnel.example.com/api/auth/social/google/start?',
      ),
      'haru://auth/social',
    );
    expect(exchangeSpy).toHaveBeenCalledWith({
      ticket: 'ticket-relay-999',
      acceptedPrivacy: undefined,
      jlptLevel: undefined,
    });

    unmount();
    qc.clear();
  });

  it('shows friendly non-technical notice when server Google OAuth is not yet enabled', async () => {
    jest.spyOn(haruApi, 'getSocialConfig').mockResolvedValue({
      googleEnabled: false,
      googleRelayEnabled: false,
      googleWebClientId: null,
      appleEnabled: true,
    });

    const { unmount, qc } = await renderWithQuery(
      <SocialAuthButtons mode="login" />,
    );

    await fireEvent.press(screen.getByTestId('google-signin-button'));

    const notice = await screen.findByText(/chưa được kích hoạt/i);
    expect(notice).toBeTruthy();
    expect(screen.queryByText(/GOOGLE_WEB_CLIENT_ID/)).toBeNull();

    unmount();
    qc.clear();
  });

  it('completes Sign in with Apple on iOS with SHA-256 nonce and redirects new users to placement welcome', async () => {
    jest.spyOn(AppleAuthentication, 'isAvailableAsync').mockResolvedValue(true);
    jest.spyOn(Crypto, 'randomUUID').mockReturnValue('raw-apple-nonce-abc');
    jest
      .spyOn(Crypto, 'digestStringAsync')
      .mockResolvedValue('hashed-sha256-nonce-hex');
    jest.spyOn(AppleAuthentication, 'signInAsync').mockResolvedValue({
      user: 'apple-user-001',
      identityToken: 'apple-id-jwt-token',
      authorizationCode: 'apple-auth-code',
      fullName: {
        givenName: 'Haru',
        familyName: 'Sato',
        middleName: null,
        namePrefix: null,
        nameSuffix: null,
        nickname: null,
      },
      email: 'relay@privaterelay.appleid.com',
      realUserStatus: 1,
      state: null,
    });

    const appleLoginSpy = jest
      .spyOn(haruApi, 'loginWithApple')
      .mockResolvedValue({
        accessToken: 'apple-acc-1',
        refreshToken: 'apple-ref-1',
        user: { ...BASE_USER, name: 'Haru Sato' },
        isNewUser: true,
        provider: 'apple',
      });

    const { unmount, qc } = await renderWithQuery(
      <SocialAuthButtons mode="login" />,
    );

    await fireEvent.press(screen.getByTestId('apple-signin-button'));

    await waitFor(() => {
      expect(router.replace).toHaveBeenCalledWith({
        pathname: '/(tabs)',
        params: { welcomeTest: '1' },
      });
    });

    expect(AppleAuthentication.signInAsync).toHaveBeenCalledWith({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
      nonce: 'hashed-sha256-nonce-hex',
    });
    expect(appleLoginSpy).toHaveBeenCalledWith({
      identityToken: 'apple-id-jwt-token',
      nonce: 'raw-apple-nonce-abc',
      fullName: { givenName: 'Haru', familyName: 'Sato' },
      acceptedPrivacy: undefined,
      jlptLevel: undefined,
    });

    unmount();
    qc.clear();
  });

  it('requires unchecked PDPL 91/2025/QH15 consent modal when social user is brand new', async () => {
    jest.spyOn(haruApi, 'getSocialConfig').mockResolvedValue({
      googleEnabled: true,
      googleRelayEnabled: true,
      googleWebClientId: 'google-web-123',
      appleEnabled: true,
    });
    jest.spyOn(WebBrowser, 'openAuthSessionAsync').mockResolvedValue({
      type: 'success',
      url: 'haru://auth/social?socialTicket=ticket-first-time',
    });
    jest.spyOn(haruApi, 'exchangeSocialTicket').mockRejectedValue(
      new ApiError(
        403,
        'Vui lòng đồng ý Chính sách Quyền riêng tư trước khi tạo tài khoản.',
        'PRIVACY_CONSENT_REQUIRED',
        {
          code: 'PRIVACY_CONSENT_REQUIRED',
          consentToken: 'signed-consent-tok-55',
          provider: 'google',
          email: 'newlearner@haru.jp',
          name: 'New Learner',
        },
      ),
    );
    const completeSpy = jest
      .spyOn(haruApi, 'completeSocialConsent')
      .mockResolvedValue({
        accessToken: 'new-acc-99',
        refreshToken: 'new-ref-99',
        user: { ...BASE_USER, email: 'newlearner@haru.jp' },
        isNewUser: true,
        provider: 'google',
      } satisfies AuthResponsePayload);

    const { unmount, qc } = await renderWithQuery(
      <SocialAuthButtons mode="login" />,
    );

    await fireEvent.press(screen.getByTestId('google-signin-button'));

    const consentCheckbox = await screen.findByTestId(
      'social-privacy-consent-checkbox',
    );
    expect(consentCheckbox.props.accessibilityState?.checked).toBe(false);

    await fireEvent.press(consentCheckbox);
    await waitFor(() => {
      expect(
        screen.getByTestId('social-privacy-consent-checkbox').props
          .accessibilityState?.checked,
      ).toBe(true);
    });

    await fireEvent.press(screen.getByTestId('social-consent-submit-button'));

    await waitFor(() => {
      expect(router.replace).toHaveBeenCalledWith({
        pathname: '/(tabs)',
        params: { welcomeTest: '1' },
      });
    });

    expect(completeSpy).toHaveBeenCalledWith({
      consentToken: 'signed-consent-tok-55',
      acceptedPrivacy: true,
      jlptLevel: undefined,
    });

    unmount();
    qc.clear();
  });

  it('uses native Google.useAuthRequest on standalone builds when native Client ID is configured', async () => {
    (Constants as { appOwnership: unknown }).appOwnership = null;
    process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID =
      '123456-ios.apps.googleusercontent.com';
    process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID =
      '123456-android.apps.googleusercontent.com';
    process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID =
      '123456-web.apps.googleusercontent.com';

    const promptMock = jest.fn().mockResolvedValue({ type: 'success' });
    (Google.useAuthRequest as jest.Mock).mockReturnValue([
      { codeVerifier: 'pkce-verifier-1', redirectUri: 'haru://redirect' },
      {
        type: 'success',
        params: { id_token: 'native-google-id-jwt' },
        authentication: null,
      },
      promptMock,
    ]);

    const googleLoginSpy = jest
      .spyOn(haruApi, 'loginWithGoogle')
      .mockResolvedValue({
        accessToken: 'native-acc',
        refreshToken: 'native-ref',
        user: BASE_USER,
        isNewUser: false,
        provider: 'google',
      });

    const { unmount, qc } = await renderWithQuery(
      <SocialAuthButtons
        mode="login"
        googleClientIds={{
          ios: '123456-ios.apps.googleusercontent.com',
          android: '123456-android.apps.googleusercontent.com',
          web: '123456-web.apps.googleusercontent.com',
        }}
      />,
    );

    await waitFor(() => {
      expect(router.replace).toHaveBeenCalledWith('/(tabs)');
    });
    expect(googleLoginSpy).toHaveBeenCalledWith({
      idToken: 'native-google-id-jwt',
      code: undefined,
      codeVerifier: undefined,
      redirectUri: undefined,
      acceptedPrivacy: undefined,
      jlptLevel: undefined,
    });

    unmount();
    qc.clear();
  });
});
