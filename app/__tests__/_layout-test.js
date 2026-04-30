import * as React from 'react';
import renderer from 'react-test-renderer';

import RootLayout from '../_layout';

jest.mock('expo-font', () => ({
  useFonts: () => [true, null],
}));

jest.mock('expo-splash-screen', () => ({
  preventAutoHideAsync: jest.fn(),
  hideAsync: jest.fn(),
}));

jest.mock('react-native-reanimated', () => ({}));

jest.mock('expo-router', () => {
  const React = require('react');
  const Stack = ({ children }) => <>{children}</>;
  Stack.Screen = ({ children }) => <>{children ?? null}</>;
  return {
    Stack,
    ErrorBoundary: () => null,
  };
});

jest.mock('@expo/vector-icons/FontAwesome', () => {
  const React = require('react');
  const Mock = () => <></>;
  Mock.font = {};
  return Mock;
});

jest.mock('../../components/useColorScheme', () => ({
  useColorScheme: () => 'dark',
}));

jest.mock('../../hooks/useTheme', () => ({
  ThemeProvider: ({ children }) => <>{children}</>,
}));

describe('RootLayout', () => {
  it('renders correctly', () => {
    const tree = renderer.create(<RootLayout />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
