/**
 * Alert Engine Service
 * 3-level priority alert system for VPN monitoring
 */
import { VpnMetrics, VpnStatus } from './vpnSimulator';
import i18n from '../constants/i18n';

export type AlertPriority = 'critical' | 'important' | 'info';

export interface Alert {
  id: string;
  priority: AlertPriority;
  title: string;
  description: string;
  timestamp: number;
  resolved: boolean;
  icon: string;
}

let alerts: Alert[] = [];
let alertListeners: ((alerts: Alert[]) => void)[] = [];
let lastStatus: VpnStatus = 'connected';
let lastLatency = 0;
let disconnectAlertCooldown = 0;

function generateId(): string {
  return `alert_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
}

function emitAlerts(): void {
  alertListeners.forEach(l => l([...alerts]));
}

function addAlert(priority: AlertPriority, title: string, description: string, icon: string): Alert {
  const alert: Alert = {
    id: generateId(),
    priority,
    title,
    description,
    timestamp: Date.now(),
    resolved: false,
    icon,
  };
  alerts = [alert, ...alerts].slice(0, 100); // Keep last 100
  emitAlerts();
  return alert;
}

function checkDisconnectAlert(metrics: VpnMetrics, now: number): Alert | null {
  if (metrics.status === 'disconnected' && lastStatus !== 'disconnected' && now > disconnectAlertCooldown) {
    disconnectAlertCooldown = now + 30000; // 30s cooldown
    return addAlert('critical', i18n.t('vpnDisconnectedAlert'),
      'La connexion VPN a été interrompue. Vos données ne sont plus protégées.', '🔴');
  }
  return null;
}

function checkSuspiciousIpAlert(metrics: VpnMetrics): Alert | null {
  if (metrics.status === 'connected' && Math.random() < 0.003) {
    return addAlert('critical', i18n.t('suspiciousIp'),
      `Connexion suspecte détectée vers l'IP ${metrics.server.ip}. Vérification en cours.`, '⚠️');
  }
  return null;
}

function checkHighLatencyAlert(metrics: VpnMetrics): Alert | null {
  if (metrics.latencyMs > 300 && lastLatency <= 300) {
    return addAlert('important', 'Latence élevée détectée',
      `La latence a atteint ${metrics.latencyMs}ms. La connexion peut être instable.`, '🟡');
  }
  return null;
}

function checkUnstableConnectionAlert(metrics: VpnMetrics): Alert | null {
  if (metrics.status === 'unstable' && lastStatus === 'connected') {
    return addAlert('important', 'Connexion instable',
      'La qualité de la connexion VPN se dégrade. Surveillance en cours.', '🟠');
  }
  return null;
}

function checkPacketLossAlert(metrics: VpnMetrics): Alert | null {
  if (metrics.packetLossPercent > 10 && metrics.status !== 'disconnected') {
    return addAlert('important', 'Perte de paquets élevée',
      `${metrics.packetLossPercent}% des paquets sont perdus. Cela peut affecter votre connexion.`, '📉');
  }
  return null;
}

function checkLongSessionAlert(metrics: VpnMetrics): Alert | null {
  const sessionHours = (Date.now() - metrics.sessionStartTime) / 3600000;
  if (sessionHours > 0 && sessionHours % 4 < 0.002 && Math.random() < 0.01) {
    return addAlert('info', i18n.t('longSession'),
      `Votre session VPN est active depuis ${Math.floor(sessionHours)} heures.`, 'ℹ️');
  }
  return null;
}

export function processMetrics(metrics: VpnMetrics): Alert | null {
  const now = Date.now();
  let newAlert: Alert | null = null;

  newAlert = checkDisconnectAlert(metrics, now) || newAlert;
  newAlert = checkSuspiciousIpAlert(metrics) || newAlert;
  newAlert = checkHighLatencyAlert(metrics) || newAlert;
  newAlert = checkUnstableConnectionAlert(metrics) || newAlert;
  newAlert = checkPacketLossAlert(metrics) || newAlert;
  newAlert = checkLongSessionAlert(metrics) || newAlert;

  lastStatus = metrics.status;
  lastLatency = metrics.latencyMs;
  return newAlert;
}

export function getAlerts(): Alert[] {
  return [...alerts];
}

export function resolveAlert(id: string): void {
  alerts = alerts.map(a => a.id === id ? { ...a, resolved: true } : a);
  emitAlerts();
}

export function clearAlerts(): void {
  alerts = [];
  emitAlerts();
}

export function addAlertListener(callback: (alerts: Alert[]) => void): () => void {
  alertListeners.push(callback);
  callback([...alerts]);
  return () => {
    alertListeners = alertListeners.filter(l => l !== callback);
  };
}

export function removeAlertListener(callback: (alerts: Alert[]) => void): void {
  alertListeners = alertListeners.filter(l => l !== callback);
}

export function getUnresolvedCount(): number {
  return alerts.filter(a => !a.resolved).length;
}

export function getAlertsByPriority(priority: AlertPriority): Alert[] {
  return alerts.filter(a => a.priority === priority);
}

// Generate some initial demo alerts
export function generateDemoAlerts(): void {
  addAlert('info', 'Bienvenue sur VPN Monitor',
    'Votre surveillance VPN est maintenant active. Vous serez alerté en cas d\'anomalie.', '👋');
  addAlert('info', i18n.t('updateAvailable'),
    'Une nouvelle version de VPN Monitor est disponible.', '🔄');
}
