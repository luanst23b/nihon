/* eslint-disable @typescript-eslint/no-require-imports */
jest.mock('lucide-react-native', () => {
  const mockReact = require('react');
  const { View: MockView } = require('react-native');
  return new Proxy(
    { __esModule: true },
    {
      get(_target, prop) {
        if (prop === '__esModule') return true;
        return function MockIcon(props) {
          return mockReact.createElement(MockView, {
            accessibilityLabel: String(prop),
            ...props,
          });
        };
      },
    },
  );
});

jest.mock('react-native-reanimated', () => {
  const mockReact = require('react');
  const { View: MockView } = require('react-native');
  const AnimatedView = ({ children, ...props }) =>
    mockReact.createElement(MockView, props, children);

  return {
    __esModule: true,
    default: {
      View: AnimatedView,
      Text: MockView,
      createAnimatedComponent: (Comp) => Comp,
    },
    FadeIn: { duration: () => ({}) },
    FadeOut: { duration: () => ({}) },
    Easing: {
      linear: (t) => t,
      ease: (t) => t,
      sin: (t) => t,
      exp: (t) => t,
      quad: (t) => t,
      cubic: (t) => t,
      in: (fn) => fn,
      out: (fn) => fn,
      inOut: (fn) => fn,
      bezier: () => (t) => t,
    },
    Extrapolation: { CLAMP: 'clamp', EXTEND: 'extend', IDENTITY: 'identity' },
    interpolate: (_val, _input, output) => output[0] ?? 0,
    runOnJS: (fn) => fn,
    useSharedValue: (init) => ({ value: init }),
    useAnimatedStyle: (fn) => {
      try {
        return fn() ?? {};
      } catch {
        return {};
      }
    },
    withRepeat: (v) => v,
    withSequence: (...vals) => vals[0],
    withSpring: (v) => v,
    withTiming: (v) => v,
    configureReanimatedLogger: jest.fn(),
  };
});

jest.mock('react-native-gesture-handler', () => {
  const makePan = () => {
    const chain = {
      enabled: () => chain,
      onUpdate: () => chain,
      onEnd: () => chain,
    };
    return chain;
  };
  return {
    Gesture: {
      Pan: makePan,
    },
    GestureDetector: ({ children }) => children ?? null,
  };
});

jest.mock('@gorhom/bottom-sheet', () => {
  const mockReact = require('react');
  const { View: MockView } = require('react-native');
  const MockSheet = ({ children, ...props }) =>
    mockReact.createElement(MockView, props, children);
  return {
    __esModule: true,
    BottomSheetModal: MockSheet,
    BottomSheetBackdrop: MockSheet,
    BottomSheetScrollView: MockSheet,
    BottomSheetView: MockSheet,
    BottomSheetModalProvider: ({ children }) => children ?? null,
  };
});

jest.mock('expo-audio', () => ({
  createAudioPlayer: jest.fn(() => ({
    play: jest.fn(),
    pause: jest.fn(),
    remove: jest.fn(),
    setPlaybackRate: jest.fn(),
    addListener: jest.fn(),
    isLoaded: true,
    playing: false,
    duration: 1,
    volume: 1,
    muted: false,
  })),
  setAudioModeAsync: jest.fn().mockResolvedValue(undefined),
  setIsAudioActiveAsync: jest.fn().mockResolvedValue(undefined),
  requestRecordingPermissionsAsync: jest
    .fn()
    .mockResolvedValue({ granted: true }),
}));

jest.mock('expo-speech', () => ({
  speak: jest.fn((_text, opts) => {
    if (opts && typeof opts.onDone === 'function') opts.onDone();
  }),
  stop: jest.fn().mockResolvedValue(undefined),
  isSpeakingAsync: jest.fn().mockResolvedValue(false),
}));

jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn().mockResolvedValue(undefined),
  notificationAsync: jest.fn().mockResolvedValue(undefined),
  selectionAsync: jest.fn().mockResolvedValue(undefined),
  ImpactFeedbackStyle: { Light: 'light', Medium: 'medium', Heavy: 'heavy' },
  NotificationFeedbackType: {
    Success: 'success',
    Warning: 'warning',
    Error: 'error',
  },
}));

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn().mockResolvedValue(null),
  setItemAsync: jest.fn().mockResolvedValue(undefined),
  deleteItemAsync: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('expo-file-system', () => {
  class MockFile {
    constructor(...parts) {
      this.uri = parts.join('/');
      this.exists = false;
      this.size = 0;
    }
    create() {}
    write() {}
    text() {
      return Promise.resolve('[]');
    }
    delete() {}
  }
  MockFile.downloadFileAsync = jest.fn();
  return {
    File: MockFile,
    Paths: { cache: 'file:///cache', document: 'file:///doc' },
  };
});

jest.mock('expo-crypto', () => ({
  CryptoDigestAlgorithm: {
    SHA256: 'SHA-256',
  },
  randomUUID: jest.fn(() => 'mock-uuid-1234'),
  digestStringAsync: jest.fn(async (_alg, input) => `sha256-${input}`),
  getRandomBytesAsync: jest.fn(async (len) => new Uint8Array(len)),
}));

jest.mock('expo-web-browser', () => ({
  maybeCompleteAuthSession: jest.fn(() => ({ type: 'dismiss' })),
  openAuthSessionAsync: jest.fn().mockResolvedValue({ type: 'cancel' }),
}));

jest.mock('expo-auth-session', () => ({
  makeRedirectUri: jest.fn(() => 'haru://auth/social'),
  ResponseType: {
    Code: 'code',
    IdToken: 'id_token',
    Token: 'token',
  },
}));

jest.mock('expo-auth-session/providers/google', () => ({
  useAuthRequest: jest.fn(() => [
    null,
    null,
    jest.fn().mockResolvedValue({ type: 'cancel' }),
  ]),
  useIdTokenAuthRequest: jest.fn(() => [
    null,
    null,
    jest.fn().mockResolvedValue({ type: 'cancel' }),
  ]),
}));

jest.mock('expo-apple-authentication', () => {
  const mockReact = require('react');
  const { Pressable: MockPressable, Text: MockText } = require('react-native');
  return {
    AppleAuthenticationButtonType: {
      SIGN_IN: 0,
      CONTINUE: 1,
      SIGN_UP: 2,
    },
    AppleAuthenticationButtonStyle: {
      WHITE: 0,
      WHITE_OUTLINE: 1,
      BLACK: 2,
    },
    AppleAuthenticationScope: {
      FULL_NAME: 0,
      EMAIL: 1,
    },
    isAvailableAsync: jest.fn().mockResolvedValue(true),
    signInAsync: jest.fn().mockRejectedValue({ code: 'ERR_REQUEST_CANCELED' }),
    AppleAuthenticationButton: ({ onPress, testID, style }) =>
      mockReact.createElement(
        MockPressable,
        { testID, onPress, style },
        mockReact.createElement(MockText, null, 'Sign in with Apple'),
      ),
  };
});

jest.mock('react-native-purchases', () => ({
  __esModule: true,
  default: {
    PURCHASES_ERROR_CODE: {
      PURCHASE_CANCELLED_ERROR: '1',
    },
    configure: jest.fn(),
    isConfigured: jest.fn().mockResolvedValue(false),
    isAnonymous: jest.fn().mockResolvedValue(true),
    logIn: jest.fn().mockResolvedValue({ customerInfo: { entitlements: { active: {} } } }),
    logOut: jest.fn().mockResolvedValue({ entitlements: { active: {} } }),
    getOfferings: jest.fn().mockResolvedValue({ current: { availablePackages: [] } }),
    getProducts: jest.fn().mockResolvedValue([]),
    purchasePackage: jest.fn(),
    purchaseStoreProduct: jest.fn(),
    restorePurchases: jest.fn().mockResolvedValue({ entitlements: { active: {} } }),
  },
}));
