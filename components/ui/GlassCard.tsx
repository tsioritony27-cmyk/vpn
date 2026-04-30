import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { BorderRadius, Spacing } from '../../constants/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  noPadding?: boolean;
}

export function GlassCard({ children, style, noPadding }: GlassCardProps) {
  const { mode, colors } = useTheme();
  const isDark = mode === 'dark';

  return (
    <View style={[
      styles.card,
      {
        backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : colors.card,
        borderColor: isDark ? 'rgba(255,255,255,0.08)' : colors.border,
      },
      !noPadding && styles.padding,
      style,
    ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  padding: {
    padding: Spacing.base,
  },
});
