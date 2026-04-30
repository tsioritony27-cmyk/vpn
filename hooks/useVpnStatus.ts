import { useState, useEffect, useRef } from 'react';
import {
  VpnMetrics, startSimulation, stopSimulation, addListener,
  formatBytes, formatSpeed, formatDuration,
} from '../services/vpnSimulator';
import { processMetrics } from '../services/alertEngine';

function getFormattedMetrics(metrics: VpnMetrics | null) {
  if (!metrics) {
    return {
      formattedUpload: '0 o',
      formattedDownload: '0 o',
      formattedUploadSpeed: '0 o/s',
      formattedDownloadSpeed: '0 o/s',
      isConnected: false,
      isUnstable: false,
      isDisconnected: true,
    };
  }

  return {
    formattedUpload: formatBytes(metrics.uploadBytes),
    formattedDownload: formatBytes(metrics.downloadBytes),
    formattedUploadSpeed: formatSpeed(metrics.uploadSpeed),
    formattedDownloadSpeed: formatSpeed(metrics.downloadSpeed),
    isConnected: metrics.status === 'connected',
    isUnstable: metrics.status === 'unstable',
    isDisconnected: metrics.status === 'disconnected',
  };
}

export function useVpnStatus() {
  const [metrics, setMetrics] = useState<VpnMetrics | null>(null);
  const [sessionTime, setSessionTime] = useState('0s');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    startSimulation();
    const unsub = addListener((m) => {
      setMetrics(m);
      processMetrics(m);
    });

    // Update session timer every second
    timerRef.current = setInterval(() => {
      setMetrics(prev => {
        if (prev && prev.status !== 'disconnected') {
          setSessionTime(formatDuration(prev.sessionStartTime));
        }
        return prev;
      });
    }, 1000);

    return () => {
      unsub();
      stopSimulation();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const formattedStats = getFormattedMetrics(metrics);

  return {
    metrics,
    sessionTime,
    ...formattedStats,
  };
}
