import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import { secureStorage } from './storage';

export function enforceTlsInProduction(
  url: string,
  isDev = typeof __DEV__ !== 'undefined' ? __DEV__ : true,
): string {
  const cleaned = url.trim().replace(/\/+$/, '');
  if (isDev) return cleaned;
  const isLocalHost =
    /^https?:\/\/(localhost|127\.0\.0\.1|10\.0\.2\.2)(:\d+)?(\/|$)/i.test(
      cleaned,
    );
  if (!isLocalHost && /^http:\/\//i.test(cleaned)) {
    return cleaned.replace(/^http:\/\//i, 'https://');
  }
  return cleaned;
}

export function resolveApiBaseUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (fromEnv) return enforceTlsInProduction(fromEnv);

  const fromExtra = Constants.expoConfig?.extra?.apiBaseUrl as
    | string
    | undefined;
  if (fromExtra && !fromExtra.includes('localhost')) {
    return enforceTlsInProduction(fromExtra);
  }

  // In Expo Go / Dev Client on physical Wi-Fi devices, use the Metro host LAN IP automatically
  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.expoGoConfig?.debuggerHost ||
    '';
  const metroHost = hostUri.split(':')[0]?.trim();
  if (
    Platform.OS !== 'web' &&
    metroHost &&
    metroHost !== 'localhost' &&
    metroHost !== '127.0.0.1'
  ) {
    return `http://${metroHost}:3001/api`;
  }

  // Android emulator routes host localhost via 10.0.2.2
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:3001/api';
  }
  return 'http://localhost:3001/api';
}

export const API_BASE_URL = resolveApiBaseUrl();

export class ApiError extends Error {
  statusCode: number;
  code: string;
  data?: Record<string, unknown>;

  constructor(
    statusCode: number,
    message: string,
    code = 'API_ERROR',
    data?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
    this.data = data;
  }
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30_000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

let inMemoryAccessToken: string | null = null;
let refreshHandler: (() => Promise<string | null>) | null = null;
let refreshInFlight: Promise<string | null> | null = null;

export function setInMemoryAccessToken(token: string | null) {
  inMemoryAccessToken = token;
}

export function registerTokenRefreshHandler(
  handler: (() => Promise<string | null>) | null,
) {
  refreshHandler = handler;
}

const NON_SESSION_401_PATHS = [
  '/auth/login',
  '/auth/register',
  '/auth/oauth',
  '/auth/social/',
  '/auth/refresh',
  '/auth/logout',
  '/users/me/password',
];

const NON_SESSION_401_CODES = new Set([
  'INVALID_CREDENTIALS',
  'INVALID_CURRENT_PASSWORD',
]);

apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = inMemoryAccessToken ?? (await secureStorage.getAccessToken());
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string; code?: string }>) => {
    const original = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;

    const reqUrl = original?.url ?? '';
    const errCode = error.response?.data?.code ?? '';
    const hadAuthHeader = Boolean(
      original?.headers?.Authorization || inMemoryAccessToken,
    );
    const isCredentialChallenge =
      NON_SESSION_401_PATHS.some((p) => reqUrl.includes(p)) ||
      NON_SESSION_401_CODES.has(errCode);

    if (
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      refreshHandler &&
      hadAuthHeader &&
      !isCredentialChallenge
    ) {
      original._retry = true;
      try {
        if (!refreshInFlight) {
          refreshInFlight = refreshHandler().finally(() => {
            refreshInFlight = null;
          });
        }
        const newToken = await refreshInFlight;
        if (newToken) {
          original.headers.Authorization = `Bearer ${newToken}`;
          return apiClient(original);
        }
      } catch {
        // Fall through to typed ApiError
      }
    }

    const status = error.response?.status ?? 500;
    const rawData =
      error.response?.data && typeof error.response.data === 'object'
        ? (error.response.data as Record<string, unknown>)
        : undefined;
    const message =
      (typeof rawData?.message === 'string' ? rawData.message : undefined) ||
      error.message ||
      'Không thể kết nối đến máy chủ Haru API';
    const code =
      (typeof rawData?.code === 'string' ? rawData.code : undefined) ||
      'NETWORK_ERROR';
    return Promise.reject(new ApiError(status, message, code, rawData));
  },
);

