export const Colors = {
  primary: '#6C63FF',
  primaryLight: '#8B85FF',
  primaryDark: '#4A42DB',
  connected: '#00C853',
  connectedLight: '#69F0AE',
  warning: '#FF9100',
  warningLight: '#FFB74D',
  critical: '#FF1744',
  criticalLight: '#FF5252',
  info: '#448AFF',
  infoLight: '#82B1FF',
  dark: {
    background: '#0D1117',
    surface: '#161B22',
    surfaceLight: '#1C2333',
    card: '#21262D',
    border: '#30363D',
    text: '#F0F6FC',
    textSecondary: '#8B949E',
    textTertiary: '#6E7681',
  },
  light: {
    background: '#F6F8FA',
    surface: '#FFFFFF',
    surfaceLight: '#F0F2F5',
    card: '#FFFFFF',
    border: '#D0D7DE',
    text: '#1F2328',
    textSecondary: '#656D76',
    textTertiary: '#8C959F',
  },
  glass: {
    background: 'rgba(255,255,255,0.05)',
    border: 'rgba(255,255,255,0.1)',
  },
} as const;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const Typography = {
  sizes: { xs: 11, sm: 13, base: 15, md: 17, lg: 20, xl: 24, '2xl': 28, '3xl': 34 },
  weights: { regular: '400' as const, medium: '500' as const, semibold: '600' as const, bold: '700' as const },
} as const;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const Spacing = { xs: 4, sm: 8, md: 12, base: 16, lg: 20, xl: 24, '2xl': 32, '3xl': 40 } as const;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const BorderRadius = { sm: 8, md: 12, lg: 16, xl: 20, full: 9999 } as const;

export type ThemeMode = 'dark' | 'light';
export function getThemeColors(mode: ThemeMode) {
  return mode === 'dark' ? Colors.dark : Colors.light;
}
