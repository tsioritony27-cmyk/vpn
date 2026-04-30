import * as React from 'react';
import { Text } from 'react-native';
import renderer from 'react-test-renderer';
import { GlassCard } from '../GlassCard';
import { useTheme } from '../../../hooks/useTheme';
import { Colors } from '../../../constants/theme';

jest.mock('../../../hooks/useTheme', () => ({
  useTheme: jest.fn(),
}));

describe('GlassCard', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly in light mode', () => {
    (useTheme as jest.Mock).mockReturnValue({
      mode: 'light',
      colors: Colors.light,
    });

    const tree = renderer.create(
      <GlassCard>
        <Text>Hello Light Mode</Text>
      </GlassCard>
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('renders correctly in dark mode', () => {
    (useTheme as jest.Mock).mockReturnValue({
      mode: 'dark',
      colors: Colors.dark,
    });

    const tree = renderer.create(
      <GlassCard>
        <Text>Hello Dark Mode</Text>
      </GlassCard>
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('removes padding when noPadding is true', () => {
    (useTheme as jest.Mock).mockReturnValue({
      mode: 'light',
      colors: Colors.light,
    });

    const tree = renderer.create(
      <GlassCard noPadding>
        <Text>No Padding Content</Text>
      </GlassCard>
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('applies custom style correctly', () => {
    (useTheme as jest.Mock).mockReturnValue({
      mode: 'light',
      colors: Colors.light,
    });

    const tree = renderer.create(
      <GlassCard style={{ marginTop: 20, opacity: 0.5 }}>
        <Text>Custom Style Content</Text>
      </GlassCard>
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
