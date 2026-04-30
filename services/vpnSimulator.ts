/**
 * VPN Simulator Service
 * Generates realistic simulated VPN metrics for the MVP
 */

export type VpnStatus = "connected" | "disconnected" | "unstable";
export type VpnProtocol = "WireGuard" | "OpenVPN" | "IKEv2" | "PPTP";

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
  { country: "France", city: "Paris", ip: "185.72.xxx.xxx", flag: "🇫🇷" },
  { country: "Allemagne", city: "Francfort", ip: "194.55.xxx.xxx", flag: "🇩🇪" },
  {
    country: "États-Unis",
    city: "New York",
    ip: "104.238.xxx.xxx",
    flag: "🇺🇸",
  },
  { country: "Japon", city: "Tokyo", ip: "103.73.xxx.xxx", flag: "🇯🇵" },
  {
    country: "Royaume-Uni",
    city: "Londres",
    ip: "212.102.xxx.xxx",
    flag: "🇬🇧",
  },
  { country: "Canada", city: "Montréal", ip: "198.27.xxx.xxx", flag: "🇨🇦" },
  { country: "Suisse", city: "Zurich", ip: "185.156.xxx.xxx", flag: "🇨🇭" },
];

const PROTOCOLS: VpnProtocol[] = ["WireGuard", "OpenVPN", "IKEv2"];

let currentMetrics: VpnMetrics | null = null;
let sessionStart = Date.now();
let totalUpload = 0;
let totalDownload = 0;
let currentServer = SERVERS[0];
let currentProtocol: VpnProtocol = "WireGuard";
let currentStatus: VpnStatus = "connected";
let listeners: ((metrics: VpnMetrics) => void)[] = [];
let intervalId: ReturnType<typeof setInterval> | null = null;

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function applyStatusTransition(rand: number): void {
  if (currentStatus === "connected") {
    if (rand < 0.02) {
      currentStatus = "disconnected";
      return;
    }
    if (rand < 0.07) currentStatus = "unstable";
    return;
  }

  if (currentStatus === "disconnected") {
    if (rand < 0.3) {
      currentStatus = "connected";
      sessionStart = Date.now();
      totalUpload = 0;
      totalDownload = 0;
    }
    return;
  }

  if (rand < 0.4) {
    currentStatus = "connected";
    return;
  }
  if (rand < 0.45) currentStatus = "disconnected";
}

function getSpeeds(status: VpnStatus): {
  uploadSpeed: number;
  downloadSpeed: number;
} {
  if (status === "connected") {
    return {
      uploadSpeed: randomBetween(50000, 500000),
      downloadSpeed: randomBetween(200000, 5000000),
    };
  }
  if (status === "unstable") {
    return {
      uploadSpeed: randomBetween(5000, 100000),
      downloadSpeed: randomBetween(10000, 500000),
    };
  }
  return { uploadSpeed: 0, downloadSpeed: 0 };
}

function getNetworkQuality(status: VpnStatus): {
  latency: number;
  packetLoss: number;
} {
  if (status === "connected") {
    return {
      latency: randomBetween(15, 80),
      packetLoss: randomBetween(0, 1.5),
    };
  }
  if (status === "unstable") {
    return {
      latency: randomBetween(100, 500),
      packetLoss: randomBetween(5, 25),
    };
  }
  return { latency: 0, packetLoss: 100 };
}

function generateMetrics(): VpnMetrics {
  applyStatusTransition(Math.random());

  const { uploadSpeed, downloadSpeed } = getSpeeds(currentStatus);
  totalUpload += uploadSpeed * 2; // 2 sec interval
  totalDownload += downloadSpeed * 2;

  const { latency, packetLoss } = getNetworkQuality(currentStatus);

  currentMetrics = {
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

  return currentMetrics;
}

export function startSimulation(
  callback?: (metrics: VpnMetrics) => void,
): void {
  if (callback) listeners.push(callback);
  if (intervalId) return;

  currentStatus = "connected";
  sessionStart = Date.now();
  totalUpload = 0;
  totalDownload = 0;
  currentServer = SERVERS[Math.floor(Math.random() * SERVERS.length)];
  currentProtocol = PROTOCOLS[Math.floor(Math.random() * PROTOCOLS.length)];

  // Emit first metrics immediately
  const metrics = generateMetrics();
  listeners.forEach((l) => l(metrics));

  intervalId = setInterval(() => {
    const m = generateMetrics();
    listeners.forEach((l) => l(m));
  }, 2000);
}

export function stopSimulation(): void {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  listeners = [];
  currentStatus = "disconnected";
}

export function addListener(
  callback: (metrics: VpnMetrics) => void,
): () => void {
  listeners.push(callback);
  if (currentMetrics) callback(currentMetrics);
  return () => {
    listeners = listeners.filter((l) => l !== callback);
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
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} Go`;
}

export function formatSpeed(bytesPerSec: number): string {
  if (bytesPerSec < 1024) return `${Math.round(bytesPerSec)} o/s`;
  if (bytesPerSec < 1024 * 1024)
    return `${(bytesPerSec / 1024).toFixed(1)} Ko/s`;
  return `${(bytesPerSec / (1024 * 1024)).toFixed(1)} Mo/s`;
}

export function formatDuration(startMs: number): string {
  const diff = Date.now() - startMs;
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  if (hours > 0) return `${hours}h ${minutes.toString().padStart(2, "0")}min`;
  if (minutes > 0)
    return `${minutes}min ${seconds.toString().padStart(2, "0")}s`;
  return `${seconds}s`;
}
