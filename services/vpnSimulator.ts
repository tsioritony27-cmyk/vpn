/**
 * VPN Simulator Service
 * Generates realistic simulated VPN metrics for the MVP
 */

export type VpnStatus = 'connected' | 'disconnected' | 'unstable';
export type VpnProtocol = 'WireGuard' | 'OpenVPN' | 'IKEv2' | 'PPTP';

export interface VpnServer {
  country: string;
  city: string;
  ip: string;
  flag: string;
}

export interface VpnMetrics {
  status: VpnStatus;
  server: VpnServer;
  protocol: VpnProtocol;
  sessionStartTime: number;
  uploadBytes: number;
  downloadBytes: number;
  uploadSpeed: number; // bytes/s
  downloadSpeed: number; // bytes/s
  latencyMs: number;
  packetLossPercent: number;
  timestamp: number;
}

const SERVERS: VpnServer[] = [
  { country: 'France', city: 'Paris', ip: '185.72.xxx.xxx', flag: '🇫🇷' },
  { country: 'Allemagne', city: 'Francfort', ip: '194.55.xxx.xxx', flag: '🇩🇪' },
  { country: 'États-Unis', city: 'New York', ip: '104.238.xxx.xxx', flag: '🇺🇸' },
  { country: 'Japon', city: 'Tokyo', ip: '103.73.xxx.xxx', flag: '🇯🇵' },
  { country: 'Royaume-Uni', city: 'Londres', ip: '212.102.xxx.xxx', flag: '🇬🇧' },
  { country: 'Canada', city: 'Montréal', ip: '198.27.xxx.xxx', flag: '🇨🇦' },
  { country: 'Suisse', city: 'Zurich', ip: '185.156.xxx.xxx', flag: '🇨🇭' },
];

const PROTOCOLS: VpnProtocol[] = ['WireGuard', 'OpenVPN', 'IKEv2'];

let currentMetrics: VpnMetrics | null = null;
let sessionStart = Date.now();
let totalUpload = 0;
let totalDownload = 0;
let currentServer = SERVERS[0];
let currentProtocol: VpnProtocol = 'WireGuard';
let currentStatus: VpnStatus = 'connected';
let listeners: ((metrics: VpnMetrics) => void)[] = [];
let intervalId: ReturnType<typeof setInterval> | null = null;

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function generateMetrics(): VpnMetrics {
  const rand = Math.random();

  // 2% chance of disconnect, 5% chance of unstable
  if (currentStatus === 'connected') {
    if (rand < 0.02) {
      currentStatus = 'disconnected';
    } else if (rand < 0.07) {
      currentStatus = 'unstable';
    }
  } else if (currentStatus === 'disconnected') {
    // 30% chance to reconnect each tick
    if (rand < 0.3) {
      currentStatus = 'connected';
      sessionStart = Date.now();
      totalUpload = 0;
      totalDownload = 0;
    }
  } else if (currentStatus === 'unstable') {
    if (rand < 0.4) currentStatus = 'connected';
    else if (rand < 0.45) currentStatus = 'disconnected';
  }

  // Generate bandwidth (realistic patterns)
  const uploadSpeed = currentStatus === 'connected'
    ? randomBetween(50000, 500000)  // 50KB/s - 500KB/s
    : currentStatus === 'unstable'
    ? randomBetween(5000, 100000)
    : 0;

  const downloadSpeed = currentStatus === 'connected'
    ? randomBetween(200000, 5000000) // 200KB/s - 5MB/s
    : currentStatus === 'unstable'
    ? randomBetween(10000, 500000)
    : 0;

  totalUpload += uploadSpeed * 2; // 2 sec interval
  totalDownload += downloadSpeed * 2;

  const latency = currentStatus === 'connected'
    ? randomBetween(15, 80)
    : currentStatus === 'unstable'
    ? randomBetween(100, 500)
    : 0;

  const packetLoss = currentStatus === 'connected'
    ? randomBetween(0, 1.5)
    : currentStatus === 'unstable'
    ? randomBetween(5, 25)
    : 100;

  const metrics: VpnMetrics = {
    status: currentStatus,
    server: currentServer,
    protocol: currentProtocol,
    sessionStartTime: sessionStart,
    uploadBytes: totalUpload,
    downloadBytes: totalDownload,
    uploadSpeed,
    downloadSpeed,
    latencyMs: Math.round(latency),
    packetLossPercent: Math.round(packetLoss * 10) / 10,
    timestamp: Date.now(),
  };

  currentMetrics = metrics;
  return metrics;
}

export function startSimulation(callback?: (metrics: VpnMetrics) => void): void {
  if (callback) listeners.push(callback);
  if (intervalId) return;

  currentStatus = 'connected';
  sessionStart = Date.now();
  totalUpload = 0;
  totalDownload = 0;
  currentServer = SERVERS[Math.floor(Math.random() * SERVERS.length)];
  currentProtocol = PROTOCOLS[Math.floor(Math.random() * PROTOCOLS.length)];

  // Emit first metrics immediately
  const metrics = generateMetrics();
  listeners.forEach(l => l(metrics));

  intervalId = setInterval(() => {
    const m = generateMetrics();
    listeners.forEach(l => l(m));
  }, 2000);
}

export function stopSimulation(): void {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  listeners = [];
  currentStatus = 'disconnected';
}

export function addListener(callback: (metrics: VpnMetrics) => void): () => void {
  listeners.push(callback);
  if (currentMetrics) callback(currentMetrics);
  return () => {
    listeners = listeners.filter(l => l !== callback);
  };
}

export function getCurrentMetrics(): VpnMetrics | null {
  return currentMetrics;
}

export function getServers(): VpnServer[] {
  return SERVERS;
}

export function switchServer(index: number): void {
  if (index >= 0 && index < SERVERS.length) {
    currentServer = SERVERS[index];
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} Go`;
}

export function formatSpeed(bytesPerSec: number): string {
  if (bytesPerSec < 1024) return `${Math.round(bytesPerSec)} o/s`;
  if (bytesPerSec < 1024 * 1024) return `${(bytesPerSec / 1024).toFixed(1)} Ko/s`;
  return `${(bytesPerSec / (1024 * 1024)).toFixed(1)} Mo/s`;
}

export function formatDuration(startMs: number): string {
  const diff = Date.now() - startMs;
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  if (hours > 0) return `${hours}h ${minutes.toString().padStart(2, '0')}min`;
  if (minutes > 0) return `${minutes}min ${seconds.toString().padStart(2, '0')}s`;
  return `${seconds}s`;
}
