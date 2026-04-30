import { ScrollView, StyleSheet, Text, View } from "react-native";
import i18n from "@/constants/i18n";
import { Colors, Spacing, Typography } from "@/constants/theme";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useAlerts } from "@/hooks/useAlerts";
import { useTheme } from "@/hooks/useTheme";

export default function AlertsScreen() {
  const { colors } = useTheme();
  const { alerts, unresolvedCount, resolveAlert, clearAlerts } = useAlerts();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          {i18n.t("alerts")}
        </Text>
        <Text style={styles.counter}>{unresolvedCount} actifs</Text>
      </View>

      <Button
        title="Effacer"
        variant="outline"
        onPress={clearAlerts}
        accessibilityLabel="Effacer toutes les alertes"
      />

      {alerts.length === 0 ? (
        <GlassCard>
          <Text style={[styles.empty, { color: colors.textSecondary }]}>
            {i18n.t("noAlerts")}
          </Text>
        </GlassCard>
      ) : (
        alerts.map((alert) => (
          <GlassCard key={alert.id} style={styles.alertCard}>
            <View style={styles.row}>
              <Text style={[styles.alertTitle, { color: colors.text }]}>
                {alert.icon} {alert.title}
              </Text>
              <Badge priority={alert.priority} label={alert.priority} />
            </View>
            <Text style={[styles.alertDesc, { color: colors.textSecondary }]}>
              {alert.description}
            </Text>
            {!alert.resolved && (
              <View style={styles.action}>
                <Button
                  title={i18n.t("markResolved")}
                  size="small"
                  variant="secondary"
                  onPress={() => resolveAlert(alert.id)}
                  accessibilityLabel={`Résoudre l'alerte ${alert.title}`}
                />
              </View>
            )}
          </GlassCard>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.base,
    gap: Spacing.base,
    paddingBottom: Spacing["3xl"],
    minHeight: "100%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
  },
  counter: {
    color: Colors.warningLight,
    fontSize: Typography.sizes.sm,
  },
  empty: {
    fontSize: Typography.sizes.base,
  },
  alertCard: {
    gap: Spacing.sm,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: Spacing.sm,
  },
  alertTitle: {
    fontWeight: Typography.weights.semibold,
    flex: 1,
  },
  alertDesc: {
    fontSize: Typography.sizes.sm,
  },
  action: {
    marginTop: Spacing.xs,
    alignItems: "flex-start",
  },
});
