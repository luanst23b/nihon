module.exports = {
  preset: 'jest-expo',
  testTimeout: 45000,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['**/__tests__/**/*.(test|spec).(ts|tsx)'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '\\.css$': '<rootDir>/__mocks__/styleMock.js',
  },
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|standard-navigation|@rn-primitives/.*|nativewind|react-native-css-interop|react-native-reanimated|react-native-gesture-handler|react-native-svg|css-select|css-what|domutils|domhandler|dom-serializer|domelementtype|boolbase|nth-check|entities|lucide-react-native|lucide-react)',
  ],
};

