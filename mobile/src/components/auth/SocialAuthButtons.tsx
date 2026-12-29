import * as AppleAuthentication from 'expo-apple-authentication';
import * as AuthSession from 'expo-auth-session';
import * as Google from 'expo-auth-session/providers/google';
import Constants from 'expo-constants';
import * as Crypto from 'expo-crypto';
import * as WebBrowser from 'expo-web-browser';
import { router, type Href } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { AlertCircle, Check, Info, ShieldCheck } from 'lucide-react-native';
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
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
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

interface FeedbackNotice {
  tone: 'info' | 'error';
  message: string;
}

function GoogleLogoIcon({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <Path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <Path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <Path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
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
  const { tokens, isDark } = useHaruTheme();
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      testID="google-signin-button"
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={busy}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={{ width: '100%' }}
    >
      <View
        style={[
          {
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            height: 52,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: isDark ? '#323841' : '#DFD8CC',
            backgroundColor: isDark ? '#22272D' : '#FFFFFF',
            paddingHorizontal: 18,
            opacity: busy ? 0.65 : pressed ? 0.85 : 1,
          },
          isDark ? undefined : HARU_CARD_SHADOW,
        ]}
      >
        <View
          style={{
            width: 26,
            height: 26,
            borderRadius: 13,
            backgroundColor: isDark ? '#FFFFFF' : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {busy ? (
            <ActivityIndicator size="small" color={tokens.primary} />
          ) : (
            <GoogleLogoIcon size={20} />
          )}
        </View>
        <Text
          className="font-sans-semibold text-[15px]"
          style={{ color: tokens.textPrimary }}
        >
          {label}
        </Text>
      </View>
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
      if (
        promptRes.type === 'cancel' ||
        promptRes.type === 'dismiss' ||
        promptRes.type === 'locked'
      ) {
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
  const [notice, setNotice] = useState<FeedbackNotice | null>(null);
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
    mode === 'register' ? 'Tiếp tục với Google' : 'Đăng nhập bằng Google';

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
      setNotice(null);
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
    if (
      err instanceof ApiError &&
      err.code === 'GOOGLE_AUTH_NOT_CONFIGURED'
    ) {
      setNotice({
        tone: 'info',
        message:
          'Đăng nhập bằng Google chưa được kích hoạt trên máy chủ này. Vui lòng dùng Email hoặc Apple ID.',
      });
      return;
    }

    setNotice({
      tone: 'error',
      message:
        err instanceof Error
          ? err.message
          : 'Không thể kết nối xác thực. Vui lòng thử lại.',
    });
  };

  const handleGoogleRelayPress = async () => {
    hapticSelection();
    setNotice(null);
    setBusyProvider('google');
    try {
      const cfg = await haruApi.getSocialConfig();
      if (!cfg.googleRelayEnabled) {
        setNotice({
          tone: 'info',
          message:
            'Đăng nhập Google chưa được kích hoạt trên máy chủ này. Vui lòng dùng Apple ID hoặc Email ở trên.',
        });
        return;
      }

      const appRedirect = AuthSession.makeRedirectUri({
        scheme: 'haru',
        path: 'auth/social',
      });
      const privacyFlag = mode === 'register' && acceptedPrivacy ? '1' : '0';
      const relayStartBase =
        cfg.googleRelayStartUrl?.trim() ||
        `${API_BASE_URL}/auth/social/google/start`;
      const startUrl = `${relayStartBase}?appRedirect=${encodeURIComponent(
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
        if (query.socialError === 'google_not_configured') {
          setNotice({
            tone: 'info',
            message:
              'Đăng nhập bằng Google chưa được kích hoạt trên máy chủ này.',
          });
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
    setNotice(null);
    setBusyProvider('apple');
    try {
      const available = await AppleAuthentication.isAvailableAsync();
      if (!available) {
        setNotice({
          tone: 'info',
          message: 'Sign in with Apple chỉ khả dụng trên thiết bị iOS 13+.',
        });
        return;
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
        throw new Error('Apple ID không trả về mã xác thực.');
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
    <View className="gap-3">
      <View className="flex-row items-center gap-3 px-1">
        <View
          style={{
            flex: 1,
            height: 1,
            backgroundColor: tokens.border,
          }}
        />
        <Text
          className="font-sans-medium text-xs"
          style={{ color: tokens.textSecondary }}
        >
          Hoặc tiếp tục với
        </Text>
        <View
          style={{
            flex: 1,
            height: 1,
            backgroundColor: tokens.border,
          }}
        />
      </View>

      {notice ? (
        <View
          className="flex-row items-start gap-2.5 rounded-2xl border p-3.5"
          style={{
            backgroundColor:
              notice.tone === 'info' ? tokens.warmSand : tokens.accentTint,
            borderColor:
              notice.tone === 'info'
                ? tokens.gold + '55'
                : tokens.accent + '44',
          }}
        >
          {notice.tone === 'info' ? (
            <Info size={16} color={tokens.gold} style={{ marginTop: 1 }} />
          ) : (
            <AlertCircle
              size={16}
              color={tokens.accent}
              style={{ marginTop: 1 }}
            />
          )}
          <Text
            className="flex-1 text-xs leading-relaxed"
            style={{
              color:
                notice.tone === 'info' ? tokens.textPrimary : tokens.accent,
            }}
          >
            {notice.message}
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
              setNotice(null);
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
              cornerRadius={16}
              style={{ width: '100%', height: 52 }}
              onPress={() => void handleApplePress()}
            />
          </View>
        ) : null}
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
              style={{ width: '100%' }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  gap: 10,
                  borderRadius: 12,
                  borderWidth: 1,
                  padding: 12,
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
              </View>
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
