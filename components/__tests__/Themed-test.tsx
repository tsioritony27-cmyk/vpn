import * as React from 'react';
import renderer from 'react-test-renderer';

import { Text, View } from '../Themed';
import { useColorScheme } from '../useColorScheme';

// Mock the color scheme hook to control theme during tests
jest.mock('../useColorScheme', () => ({
  useColorScheme: jest.fn(),
}));

describe('Themed Components', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Text component', () => {
    it('renders with default light theme color', () => {
      (useColorScheme as jest.Mock).mockReturnValue('light');
      
      const tree = renderer.create(<Text>Light Theme Text</Text>).toJSON();
      expect(tree).toMatchSnapshot();
    });

    it('renders with default dark theme color', () => {
      (useColorScheme as jest.Mock).mockReturnValue('dark');
      
      const tree = renderer.create(<Text>Dark Theme Text</Text>).toJSON();
      expect(tree).toMatchSnapshot();
    });

    it('renders with explicit light and dark props', () => {
      (useColorScheme as jest.Mock).mockReturnValue('light');
      
      const tree = renderer.create(
        <Text lightColor="red" darkColor="blue">
          Custom Color Text
        </Text>
      ).toJSON();
      expect(tree).toMatchSnapshot();
      
      // The styles logic itself handles applying 'red' when 'light' is the active theme,
      // which will be verified via the snapshot.
    });
  });

  describe('View component', () => {
    it('renders with default light theme background color', () => {
      (useColorScheme as jest.Mock).mockReturnValue('light');
      
      const tree = renderer.create(<View />).toJSON();
      expect(tree).toMatchSnapshot();
    });

    it('renders with default dark theme background color', () => {
      (useColorScheme as jest.Mock).mockReturnValue('dark');
      
      const tree = renderer.create(<View />).toJSON();
      expect(tree).toMatchSnapshot();
    });

    it('renders with explicit light and dark props', () => {
      (useColorScheme as jest.Mock).mockReturnValue('dark');
      
      const tree = renderer.create(
        <View lightColor="yellow" darkColor="purple" />
      ).toJSON();
      expect(tree).toMatchSnapshot();
    });
  });
});
