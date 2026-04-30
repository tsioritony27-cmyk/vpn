import * as React from 'react';
import renderer from 'react-test-renderer';

import TabLayout from '../_layout';

jest.mock('expo-router', () => {
  const React = require('react');
  const Tabs = ({ children }) => <>{children}</>;
  Tabs.Screen = ({ children }) => <>{children ?? null}</>;
  return {
    Link: ({ children }) => <>{children}</>,
    Tabs,
  };
});

jest.mock('@expo/vector-icons/FontAwesome', () => {
  const React = require('react');
  return function FontAwesome() {
    return <></>;
  };
});

jest.mock('../../../components/useColorScheme', () => ({
  useColorScheme: () => 'dark',
}));

jest.mock('../../../components/useClientOnlyValue', () => ({
  useClientOnlyValue: (_serverValue, clientValue) => clientValue,
}));

describe('TabLayout', () => {
  it('renders correctly', () => {
    const tree = renderer.create(<TabLayout />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
