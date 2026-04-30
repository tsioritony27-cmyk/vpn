import { ScrollView, StyleSheet, Text, View } from 'react-native';
import i18n from '@/constants/i18n';
import { Spacing, Typography } from '@/constants/theme';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { useVpnStatus } from '@/hooks/useVpnStatus';
import { useTheme } from '@/hooks/useTheme';

export default function DashboardScreen() {
  const { colors } = useTheme();
  const {
    metrics,
    sessionTime,
    formattedUpload,
    formattedDownload,
    formattedUploadSpeed,
    formattedDownloadSpeed,
    isConnected,
    isUnstable,
  } = useVpnStatus();

  let statusLabel = i18n.t('vpnDisconnected');
  let statusPriority: 'critical' | 'important' | 'info' = 'critical';

  if (isConnected) {
    statusLabel = i18n.t('vpnConnected');
    statusPriority = 'info';
  } else if (isUnstable) {
    statusLabel = i18n.t('vpnUnstable');
    statusPriority = 'important';
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>{i18n.t('dashboard')}</Text>

      <GlassCard style={styles.mainCard}>
        <View style={styles.rowBetween}>
          <Text style={styles.statusText}>{statusLabel}</Text>
          <Badge priority={statusPriority} label={statusLabel} />
        </View>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>
          {i18n.t('server')}: {metrics?.server.flag} {metrics?.server.city ?? '-'} ({metrics?.protocol ?? '-'})
        </Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>
          {i18n.t('session')}: {sessionTime}
        </Text>
      </GlassCard>

      <View style={styles.grid}>
        <GlassCard style={styles.statCard}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>{i18n.t('sent')}</Text>
          <Text style={[styles.value, { color: colors.text }]}>{formattedUpload}</Text>
          <Text style={[styles.speed, { color: colors.textTertiary }]}>{formattedUploadSpeed}</Text>
        </GlassCard>
        <GlassCard style={styles.statCard}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>{i18n.t('received')}</Text>
          <Text style={[styles.value, { color: colors.text }]}>{formattedDownload}</Text>
          <Text style={[styles.speed, { color: colors.textTertiary }]}>{formattedDownloadSpeed}</Text>
        </GlassCard>
      </View>

      <GlassCard>
        <View style={styles.rowBetween}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>{i18n.t('latency')}</Text>
          <Text style={[styles.value, { color: colors.text }]}>{metrics?.latencyMs ?? 0} ms</Text>
        </View>
        <View style={styles.rowBetween}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>{i18n.t('packetLoss')}</Text>
          <Text style={[styles.value, { color: colors.text }]}>{metrics?.packetLossPercent ?? 0}%</Text>
        </View>
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.base,
    gap: Spacing.base,
    paddingBottom: Spacing['3xl'],
    minHeight: '100%',
  },
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
  },
  mainCard: {
    gap: Spacing.sm,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  meta: {
    fontSize: Typography.sizes.sm,
  },
  statusText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
  },
  grid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    minHeight: 96,
  },
  label: {
    fontSize: Typography.sizes.sm,
    marginBottom: Spacing.xs,
  },
  value: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
  },
  speed: {
    marginTop: Spacing.xs,
    fontSize: Typography.sizes.xs,
  },
});
