import * as React from 'react';
import renderer, { act } from 'react-test-renderer';

import { ThemeProvider, useTheme } from '../useTheme';

jest.mock('react-native', () => ({
  useColorScheme: () => 'dark',
}));

function Harness({ onReady }) {
  const value = useTheme();

  React.useEffect(() => {
    onReady(value);
  }, [value, onReady]);

  return null;
}

describe('useTheme', () => {
  it('provides default theme context values', () => {
    let themeValue;
    renderer.create(
      <ThemeProvider>
        <Harness onReady={(value) => { themeValue = value; }} />
      </ThemeProvider>
    );

    expect(themeValue).toBeDefined();
    expect(themeValue.mode).toBe('dark');
    expect(themeValue.colors).toBeDefined();
  });

  it('toggles theme mode', () => {
    let themeValue;
    renderer.create(
      <ThemeProvider>
        <Harness onReady={(value) => { themeValue = value; }} />
      </ThemeProvider>
    );

    act(() => {
      themeValue.toggleTheme();
    });

    expect(themeValue.mode).toBe('light');
  });
});
