import * as React from 'react';
import renderer from 'react-test-renderer';

import { Button } from '../Button';

jest.mock('../../../hooks/useTheme', () => ({
  useTheme: () => ({
    colors: {
      surfaceLight: '#1C2333',
      text: '#F0F6FC',
    },
  }),
}));

jest.mock('expo-linear-gradient', () => ({
  LinearGradient: ({ children }) => children,
}));

describe('Button', () => {
  it('renders primary variant correctly', () => {
    const tree = renderer.create(<Button title="Test" onPress={() => {}} />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('renders outline variant correctly', () => {
    const tree = renderer
      .create(<Button title="Outline" variant="outline" onPress={() => {}} />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('renders loading state correctly', () => {
    const tree = renderer.create(<Button title="Loading" isLoading onPress={() => {}} />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
