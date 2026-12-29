import * as AppleAuthentication from 'expo-apple-authentication';
import * as AuthSession from 'expo-auth-session';
import * as Google from 'expo-auth-session/providers/google';
import Constants from 'expo-constants';
import * as Crypto from 'expo-crypto';
import * as WebBrowser from 'expo-web-browser';
import { router, type Href } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { AlertCircle, Check, ShieldCheck } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Platform,
  Pressable,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { haruApi, type AuthResponsePayload } from '@/src/api/haru-api';
import { Button, Card, Text } from '@/src/components/ui';
import { API_BASE_URL, ApiError } from '@/src/lib/api-client';
import { hapticError, hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

if (typeof WebBrowser.maybeCompleteAuthSession === 'function') {
  WebBrowser.maybeCompleteAuthSession();
}

export interface SocialAuthButtonsProps {
  mode: 'login' | 'register';
  acceptedPrivacy?: boolean;
  jlptLevel?: JlptLevel;
  googleClientIds?: {
    ios?: string;
    android?: string;
    web?: string;
  };
}

interface PendingConsentState {
  consentToken: string;
  provider: 'google' | 'apple';
  email?: string;
  name?: string;
}

function GoogleLogoIcon({ size = 18 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89Z"
      />
      <Path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3.02c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.27v3.12A12 12 0 0 0 12 24Z"
      />
      <Path
        fill="#FBBC05"
        d="M5.28 14.26A7.19 7.19 0 0 1 4.9 12c0-.79.14-1.55.38-2.26V6.62H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4.01-3.12Z"
      />
      <Path
        fill="#EA4335"
        d="M12 4.78c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4.01 3.12c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </Svg>
  );
}

function parseRedirectParams(urlStr: string): Record<string, string> {
  try {
    const parsed = new URL(urlStr);
    const params: Record<string, string> = {};
    parsed.searchParams.forEach((value, key) => {
      params[key] = value;
    });
    return params;
  } catch {
    const query = urlStr.split('?')[1]?.split('#')[0] ?? '';
    const params: Record<string, string> = {};
    for (const part of query.split('&')) {
      if (!part) continue;
      const eq = part.indexOf('=');
      if (eq < 0) continue;
      try {
        const key = decodeURIComponent(part.slice(0, eq));
        const value = decodeURIComponent(part.slice(eq + 1).replace(/\+/g, ' '));
        params[key] = value;
      } catch {
        // Ignore malformed query fragment
      }
    }
    return params;
  }
}

interface GoogleButtonViewProps {
  label: string;
  busy: boolean;
  onPress: () => void;
}

function GoogleButtonView({ label, busy, onPress }: GoogleButtonViewProps) {
  const { tokens } = useHaruTheme();

  return (
    <Pressable
      testID="google-signin-button"
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={busy}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        minHeight: 48,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: tokens.border,
        backgroundColor: tokens.isDark ? tokens.warmSand : '#FFFFFF',
        paddingHorizontal: 18,
        opacity: busy ? 0.65 : pressed ? 0.85 : 1,
      })}
    >
      {busy ? (
        <ActivityIndicator size="small" color={tokens.primary} />
      ) : (
        <GoogleLogoIcon size={18} />
      )}
      <Text
        className="font-sans-semibold text-sm"
        style={{ color: tokens.textPrimary }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

interface NativeGoogleButtonProps {
  label: string;
  iosClientId?: string;
  androidClientId?: string;
  webClientId?: string;
  busy: boolean;
  mode: 'login' | 'register';
  acceptedPrivacy?: boolean;
  jlptLevel?: JlptLevel;
  onStart: () => void;
  onFinish: () => void;
  onSuccessPayload: (payload: AuthResponsePayload) => Promise<void>;
  onError: (err: unknown) => void;
}

function NativeGoogleSignInButton({
  label,
  iosClientId,
  androidClientId,
  webClientId,
  busy,
  mode,
  acceptedPrivacy,
  jlptLevel,
  onStart,
  onFinish,
  onSuccessPayload,
  onError,
}: NativeGoogleButtonProps) {
  const handledKeyRef = useRef<string | null>(null);
  const callbacksRef = useRef({
    onStart,
    onFinish,
    onSuccessPayload,
    onError,
  });
  callbacksRef.current = { onStart, onFinish, onSuccessPayload, onError };

  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: iosClientId || undefined,
    androidClientId: androidClientId || undefined,
    webClientId: webClientId || undefined,
    selectAccount: true,
  });

  useEffect(() => {
    if (!response) return;
    if (response.type !== 'success') {
      if (response.type === 'error') {
        callbacksRef.current.onError(
          new Error(
            response.error?.message || 'Đăng nhập Google không thành công.',
          ),
        );
      }
      callbacksRef.current.onFinish();
      return;
    }

    const idToken =
      response.params?.id_token || response.authentication?.idToken;
    const code = !idToken ? response.params?.code : undefined;
    const key = `${idToken ?? ''}:${code ?? ''}`;
    if (!key || key === ':') {
      callbacksRef.current.onFinish();
      return;
    }
    if (handledKeyRef.current === key) {
      return;
    }
    handledKeyRef.current = key;

    let cancelled = false;
    void (async () => {
      try {
        const res = await haruApi.loginWithGoogle({
          idToken,
          code,
          codeVerifier: code ? request?.codeVerifier : undefined,
          redirectUri: code ? request?.redirectUri : undefined,
          acceptedPrivacy: mode === 'register' ? acceptedPrivacy : undefined,
          jlptLevel,
        });
        if (!cancelled) {
          await callbacksRef.current.onSuccessPayload(res);
        }
      } catch (err) {
        if (!cancelled) {
          callbacksRef.current.onError(err);
        }
      } finally {
        if (!cancelled) {
          callbacksRef.current.onFinish();
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    acceptedPrivacy,
    jlptLevel,
    mode,
    request?.codeVerifier,
    request?.redirectUri,
    response,
  ]);

  const handlePress = async () => {
    hapticSelection();
    onStart();
    try {
      const promptRes = await promptAsync();
      if (promptRes.type === 'cancel' || promptRes.type === 'dismiss') {
        onFinish();
      }
    } catch (err) {
      onError(err);
      onFinish();
    }
  };

  return (
    <GoogleButtonView
      label={label}
      busy={busy}
      onPress={() => void handlePress()}
    />
  );
}

export function SocialAuthButtons({
  mode,
  acceptedPrivacy,
  jlptLevel,
  googleClientIds,
}: SocialAuthButtonsProps) {
  const { tokens } = useHaruTheme();
  const setSession = useAuthStore((s) => s.setSession);
  const queryClient = useQueryClient();

  const [appleAvailable, setAppleAvailable] = useState(Platform.OS === 'ios');
  const [busyProvider, setBusyProvider] = useState<'google' | 'apple' | null>(
    null,
  );
  const [socialError, setSocialError] = useState<string | null>(null);
  const [pendingConsent, setPendingConsent] =
    useState<PendingConsentState | null>(null);
  const [consentChecked, setConsentChecked] = useState(false);
  const [consentSubmitting, setConsentSubmitting] = useState(false);
  const [consentError, setConsentError] = useState<string | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    let active = true;
    void AppleAuthentication.isAvailableAsync()
      .then((available) => {
        if (active && !available) {
          setAppleAvailable(false);
        }
      })
      .catch(() => {
        if (active) setAppleAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const extra = Constants.expoConfig?.extra as
    | Record<string, unknown>
    | undefined;
  const iosClientId =
    googleClientIds?.ios?.trim() ||
    process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID?.trim() ||
    (typeof extra?.googleIosClientId === 'string'
      ? extra.googleIosClientId.trim()
      : '');
  const androidClientId =
    googleClientIds?.android?.trim() ||
    process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID?.trim() ||
    (typeof extra?.googleAndroidClientId === 'string'
      ? extra.googleAndroidClientId.trim()
      : '');
  const webClientId =
    googleClientIds?.web?.trim() ||
    process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID?.trim() ||
    (typeof extra?.googleWebClientId === 'string'
      ? extra.googleWebClientId.trim()
      : '');
  const isExpoGo =
    Constants.appOwnership === 'expo' ||
    Constants.executionEnvironment === Constants.ExecutionEnvironment?.StoreClient;
  const nativeClientId =
    Platform.OS === 'ios'
      ? iosClientId
      : Platform.OS === 'android'
        ? androidClientId
        : webClientId;
  const useNativeGoogleHook = !isExpoGo && Boolean(nativeClientId);

  const googleLabel =
    mode === 'register' ? 'Tiếp tục với Google' : 'Đăng nhập với Google';

  const handleAuthSuccess = async (res: AuthResponsePayload) => {
    queryClient.clear();
    await setSession(res.user, res.accessToken, res.refreshToken);
    hapticSuccess();
    if (res.isNewUser || mode === 'register') {
      router.replace({
        pathname: '/(tabs)',
        params: { welcomeTest: '1' },
      });
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleSocialError = (err: unknown) => {
    if (
      err instanceof ApiError &&
      err.code === 'PRIVACY_CONSENT_REQUIRED' &&
      typeof err.data?.consentToken === 'string'
    ) {
      hapticSelection();
      setSocialError(null);
      setConsentChecked(false);
      setConsentError(null);
      setPendingConsent({
        consentToken: err.data.consentToken,
        provider: err.data.provider === 'apple' ? 'apple' : 'google',
        email: typeof err.data.email === 'string' ? err.data.email : undefined,
        name: typeof err.data.name === 'string' ? err.data.name : undefined,
      });
      return;
    }

    hapticError();
    setSocialError(
      err instanceof Error
        ? err.message
        : 'Không thể hoàn tất đăng nhập nhanh. Vui lòng thử lại.',
    );
  };

  const handleGoogleRelayPress = async () => {
    hapticSelection();
    setSocialError(null);
    setBusyProvider('google');
    try {
      const cfg = await haruApi.getSocialConfig();
      if (!cfg.googleRelayEnabled) {
        throw new Error(
          'Đăng nhập Google qua OAuth cần cấu hình GOOGLE_WEB_CLIENT_ID & GOOGLE_CLIENT_SECRET trên máy chủ backend.',
        );
      }

      const appRedirect = AuthSession.makeRedirectUri({
        scheme: 'haru',
        path: 'auth/social',
      });
      const privacyFlag =
        mode === 'register' && acceptedPrivacy ? '1' : '0';
      const startUrl = `${API_BASE_URL}/auth/social/google/start?appRedirect=${encodeURIComponent(
        appRedirect,
      )}&acceptedPrivacy=${privacyFlag}`;

      const result = await WebBrowser.openAuthSessionAsync(
        startUrl,
        appRedirect,
      );
      if (result.type !== 'success' || !('url' in result) || !result.url) {
        return;
      }

      const query = parseRedirectParams(result.url);
      if (query.socialError) {
        if (query.socialError === 'access_denied') {
          return;
        }
        throw new Error(
          'Xác thực Google chưa hoàn tất. Vui lòng kiểm tra tài khoản và thử lại.',
        );
      }
      if (!query.socialTicket) {
        throw new Error('Không nhận được mã phiên đăng nhập từ Google.');
      }

      const payload = await haruApi.exchangeSocialTicket({
        ticket: query.socialTicket,
        acceptedPrivacy: mode === 'register' ? acceptedPrivacy : undefined,
        jlptLevel,
      });
      await handleAuthSuccess(payload);
    } catch (err) {
      handleSocialError(err);
    } finally {
      setBusyProvider(null);
    }
  };

  const handleApplePress = async () => {
    hapticSelection();
    setSocialError(null);
    setBusyProvider('apple');
    try {
      const available = await AppleAuthentication.isAvailableAsync();
      if (!available) {
        throw new Error(
          'Sign in with Apple chỉ khả dụng trực tiếp trên thiết bị iOS 13+.',
        );
      }

      const rawNonce = Crypto.randomUUID();
      const hashedNonce = await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        rawNonce,
      );
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
        nonce: hashedNonce,
      });

      if (!credential.identityToken) {
        throw new Error('Apple ID không trả về mã xác thực (identityToken).');
      }

      const payload = await haruApi.loginWithApple({
        identityToken: credential.identityToken,
        nonce: rawNonce,
        fullName: credential.fullName
          ? {
              givenName: credential.fullName.givenName ?? null,
              familyName: credential.fullName.familyName ?? null,
            }
          : null,
        acceptedPrivacy: mode === 'register' ? acceptedPrivacy : undefined,
        jlptLevel,
      });
      await handleAuthSuccess(payload);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'ERR_REQUEST_CANCELED' || code === 'ERR_CANCELED') {
        return;
      }
      handleSocialError(err);
    } finally {
      setBusyProvider(null);
    }
  };

  const handleConfirmConsent = async () => {
    if (!pendingConsent) return;
    if (!consentChecked) {
      hapticError();
      setConsentError(
        'Vui lòng đánh dấu đồng ý Chính sách Quyền riêng tư trước khi tiếp tục.',
      );
      return;
    }

    setConsentError(null);
    setConsentSubmitting(true);
    try {
      const res = await haruApi.completeSocialConsent({
        consentToken: pendingConsent.consentToken,
        acceptedPrivacy: true,
        jlptLevel,
      });
      setPendingConsent(null);
      await handleAuthSuccess(res);
    } catch (err) {
      hapticError();
      setConsentError(
        err instanceof Error
          ? err.message
          : 'Không thể hoàn tất đồng ý. Vui lòng thử đăng nhập lại.',
      );
    } finally {
      setConsentSubmitting(false);
    }
  };

  return (
    <View className="mt-2 gap-3">
      <View className="flex-row items-center gap-3 py-1">
        <View
          style={{
            flex: 1,
            height: 1,
            backgroundColor: tokens.border,
          }}
        />
        <Text
          className="font-sans-semibold text-[11px]"
          style={{ color: tokens.textSecondary }}
        >
          HOẶC TIẾP TỤC NHANH BẰNG
        </Text>
        <View
          style={{
            flex: 1,
            height: 1,
            backgroundColor: tokens.border,
          }}
        />
      </View>

      {socialError ? (
        <View
          className="flex-row items-start gap-2 rounded-xl border p-3"
          style={{
            backgroundColor: tokens.accentTint,
            borderColor: tokens.accent + '44',
          }}
        >
          <AlertCircle size={16} color={tokens.accent} style={{ marginTop: 1 }} />
          <Text
            className="flex-1 text-xs leading-relaxed"
            style={{ color: tokens.accent }}
          >
            {socialError}
          </Text>
        </View>
      ) : null}

      <View className="gap-2.5">
        {useNativeGoogleHook ? (
          <NativeGoogleSignInButton
            label={googleLabel}
            iosClientId={iosClientId}
            androidClientId={androidClientId}
            webClientId={webClientId}
            busy={busyProvider !== null}
            mode={mode}
            acceptedPrivacy={acceptedPrivacy}
            jlptLevel={jlptLevel}
            onStart={() => {
              setSocialError(null);
              setBusyProvider('google');
            }}
            onFinish={() => setBusyProvider(null)}
            onSuccessPayload={handleAuthSuccess}
            onError={handleSocialError}
          />
        ) : (
          <GoogleButtonView
            label={googleLabel}
            busy={busyProvider === 'google'}
            onPress={() => void handleGoogleRelayPress()}
          />
        )}

        {appleAvailable ? (
          <View
            pointerEvents={busyProvider !== null ? 'none' : 'auto'}
            style={{ opacity: busyProvider === 'apple' ? 0.65 : 1 }}
          >
            <AppleAuthentication.AppleAuthenticationButton
              testID="apple-signin-button"
              buttonType={
                mode === 'register'
                  ? AppleAuthentication.AppleAuthenticationButtonType.CONTINUE
                  : AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN
              }
              buttonStyle={
                tokens.isDark
                  ? AppleAuthentication.AppleAuthenticationButtonStyle.WHITE
                  : AppleAuthentication.AppleAuthenticationButtonStyle.BLACK
              }
              cornerRadius={999}
              style={{ width: '100%', height: 48 }}
              onPress={() => void handleApplePress()}
            />
          </View>
        ) : (
          <Text
            className="text-center text-[11px]"
            style={{ color: tokens.textSecondary }}
          >
            Đăng nhập Apple ID khả dụng trực tiếp trên iPhone / iPad (iOS 13+)
          </Text>
        )}
      </View>

      <Modal
        visible={Boolean(pendingConsent)}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!consentSubmitting) setPendingConsent(null);
        }}
      >
        <View
          className="flex-1 items-center justify-center p-5"
          style={{ backgroundColor: 'rgba(28, 25, 23, 0.56)' }}
        >
          <Card className="w-full max-w-md gap-4 p-5">
            <View className="flex-row items-center gap-2.5">
              <View
                className="h-9 w-9 items-center justify-center rounded-full"
                style={{ backgroundColor: tokens.primaryTint }}
              >
                <ShieldCheck size={18} color={tokens.primary} />
              </View>
              <View className="flex-1">
                <Text
                  className="font-sans-bold text-base"
                  style={{ color: tokens.textPrimary }}
                >
                  Xác nhận đồng ý Quyền riêng tư
                </Text>
                <Text
                  className="text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Hoàn tất tạo tài khoản mới qua{' '}
                  {pendingConsent?.provider === 'apple' ? 'Apple ID' : 'Google'}
                </Text>
              </View>
            </View>

            {pendingConsent?.email ? (
              <View
                className="rounded-xl p-3"
                style={{ backgroundColor: tokens.warmSand }}
              >
                <Text
                  className="font-sans-semibold text-xs"
                  style={{ color: tokens.textPrimary }}
                >
                  {pendingConsent.name
                    ? `${pendingConsent.name} (${pendingConsent.email})`
                    : pendingConsent.email}
                </Text>
              </View>
            ) : null}

            {consentError ? (
              <Text
                className="text-xs font-sans-semibold"
                style={{ color: tokens.accent }}
              >
                {consentError}
              </Text>
            ) : null}

            <Pressable
              testID="social-privacy-consent-checkbox"
              accessibilityRole="checkbox"
              accessibilityState={{ checked: consentChecked }}
              onPress={() => {
                hapticSelection();
                setConsentChecked((v) => !v);
                setConsentError(null);
              }}
              className="flex-row items-start gap-2.5 rounded-xl border p-3"
              style={{
                borderColor: consentChecked ? tokens.primary : tokens.border,
                backgroundColor: consentChecked
                  ? tokens.primaryTint
                  : tokens.background,
              }}
            >
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 6,
                  borderWidth: 1.5,
                  borderColor: consentChecked ? tokens.primary : tokens.border,
                  backgroundColor: consentChecked
                    ? tokens.primary
                    : tokens.card,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 1,
                }}
              >
                {consentChecked ? <Check size={13} color="#FFFFFF" /> : null}
              </View>
              <Text
                className="flex-1 text-xs leading-relaxed"
                style={{ color: tokens.textSecondary }}
              >
                Tôi tự nguyện đồng ý với{' '}
                <Text
                  className="font-sans-bold text-xs underline"
                  style={{ color: tokens.primary }}
                  onPress={() => {
                    setPendingConsent(null);
                    router.push('/legal' as Href);
                  }}
                >
                  Điều khoản & Chính sách Bảo vệ Dữ liệu Cá nhân (Luật
                  91/2025/QH15)
                </Text>{' '}
                của Haru Japanese để tạo tài khoản học tập.
              </Text>
            </Pressable>

            <View className="flex-row gap-2.5">
              <Button
                variant="outline"
                className="flex-1 rounded-full"
                disabled={consentSubmitting}
                onPress={() => setPendingConsent(null)}
              >
                <Text>Hủy</Text>
              </Button>
              <Button
                testID="social-consent-submit-button"
                variant="default"
                className="flex-1 rounded-full"
                loading={consentSubmitting}
                disabled={!consentChecked || consentSubmitting}
                onPress={() => void handleConfirmConsent()}
              >
                <Text>Hoàn tất</Text>
              </Button>
            </View>
          </Card>
        </View>
      </Modal>
    </View>
  );
}
