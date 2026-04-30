import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';
import { AlertPriority } from '../../services/alertEngine';

interface BadgeProps {
  priority: AlertPriority;
  label: string;
}

const BADGE_COLORS: Record<AlertPriority, { bg: string; text: string }> = {
  critical: { bg: 'rgba(255,23,68,0.15)', text: Colors.critical },
  important: { bg: 'rgba(255,145,0,0.15)', text: Colors.warning },
  info: { bg: 'rgba(68,138,255,0.15)', text: Colors.info },
};

export function Badge({ priority, label }: BadgeProps) {
  const color = BADGE_COLORS[priority];
  return (
    <View style={[styles.badge, { backgroundColor: color.bg }]}>
      <Text style={[styles.text, { color: color.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
  },
});
