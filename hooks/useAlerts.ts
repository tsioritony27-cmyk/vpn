import { useState, useEffect } from 'react';
import {
  Alert, addAlertListener, resolveAlert, clearAlerts,
  getUnresolvedCount, generateDemoAlerts, getAlerts,
  AlertPriority,
} from '../services/alertEngine';

export function useAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filter, setFilter] = useState<AlertPriority | 'all'>('all');

  useEffect(() => {
    generateDemoAlerts();
    const unsub = addAlertListener(setAlerts);
    return unsub;
  }, []);

  const filteredAlerts = filter === 'all'
    ? alerts
    : alerts.filter(a => a.priority === filter);

  const unresolvedCount = alerts.filter(a => !a.resolved).length;
  const criticalCount = alerts.filter(a => a.priority === 'critical' && !a.resolved).length;

  return {
    alerts: filteredAlerts,
    allAlerts: alerts,
    unresolvedCount,
    criticalCount,
    filter,
    setFilter,
    resolveAlert,
    clearAlerts,
  };
}
