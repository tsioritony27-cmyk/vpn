import { useState, useEffect, useRef, useCallback } from 'react';
import {
  VpnMetrics, startSimulation, stopSimulation, addListener,
  formatBytes, formatSpeed, formatDuration,
} from '../services/vpnSimulator';
import { processMetrics } from '../services/alertEngine';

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

  const formattedUpload = metrics ? formatBytes(metrics.uploadBytes) : '0 o';
  const formattedDownload = metrics ? formatBytes(metrics.downloadBytes) : '0 o';
  const formattedUploadSpeed = metrics ? formatSpeed(metrics.uploadSpeed) : '0 o/s';
  const formattedDownloadSpeed = metrics ? formatSpeed(metrics.downloadSpeed) : '0 o/s';

  return {
    metrics,
    sessionTime,
    formattedUpload,
    formattedDownload,
    formattedUploadSpeed,
    formattedDownloadSpeed,
    isConnected: metrics?.status === 'connected',
    isUnstable: metrics?.status === 'unstable',
    isDisconnected: metrics?.status === 'disconnected' || !metrics,
  };
}
