export const config = {
  api: {
    baseUrl: 'http://localhost:3001/api',
  },
  firebase: {
    // Replace with your Firebase project config
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_PROJECT.firebaseapp.com',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_PROJECT.appspot.com',
    messagingSenderId: 'YOUR_SENDER_ID',
    appId: 'YOUR_APP_ID',
  },
  abuseIpdb: {
    apiKey: 'PLACEHOLDER_KEY',
    baseUrl: 'https://api.abuseipdb.com/api/v2',
  },
  vpnSimulator: {
    updateIntervalMs: 2000,
    disconnectProbability: 0.02,
    unstableProbability: 0.05,
    maxLatencyMs: 200,
    baseLatencyMs: 25,
  },
  alerts: {
    bandwidthThresholdMB: 1024, // 1 Go/hour default
    longSessionHours: 8,
  },
} as const;
