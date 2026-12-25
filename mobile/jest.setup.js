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
