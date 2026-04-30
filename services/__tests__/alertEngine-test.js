import {
  processMetrics,
  getAlerts,
  clearAlerts,
  resolveAlert,
  addAlertListener,
  getUnresolvedCount,
} from '../alertEngine';

describe('alertEngine', () => {
  beforeEach(() => {
    clearAlerts();
  });

  it('creates a critical alert on disconnection', () => {
    const alert = processMetrics({
      status: 'disconnected',
      server: { country: 'France', city: 'Paris', ip: '185.72.xxx.xxx', flag: '🇫🇷' },
      protocol: 'WireGuard',
      sessionStartTime: Date.now(),
      uploadBytes: 0,
      downloadBytes: 0,
      uploadSpeed: 0,
      downloadSpeed: 0,
      latencyMs: 0,
      packetLossPercent: 100,
      timestamp: Date.now(),
    });

    expect(alert).not.toBeNull();
    expect(getAlerts().length).toBeGreaterThan(0);
    expect(getUnresolvedCount()).toBeGreaterThan(0);
  });

  it('resolves an alert', () => {
    processMetrics({
      status: 'disconnected',
      server: { country: 'France', city: 'Paris', ip: '185.72.xxx.xxx', flag: '🇫🇷' },
      protocol: 'WireGuard',
      sessionStartTime: Date.now(),
      uploadBytes: 0,
      downloadBytes: 0,
      uploadSpeed: 0,
      downloadSpeed: 0,
      latencyMs: 0,
      packetLossPercent: 100,
      timestamp: Date.now(),
    });

    const current = getAlerts();
    expect(current.length).toBeGreaterThan(0);

    resolveAlert(current[0].id);
    expect(getAlerts()[0].resolved).toBe(true);
  });

  it('notifies listeners when alerts change', () => {
    const listener = jest.fn();
    const unsubscribe = addAlertListener(listener);

    processMetrics({
      status: 'disconnected',
      server: { country: 'France', city: 'Paris', ip: '185.72.xxx.xxx', flag: '🇫🇷' },
      protocol: 'WireGuard',
      sessionStartTime: Date.now(),
      uploadBytes: 0,
      downloadBytes: 0,
      uploadSpeed: 0,
      downloadSpeed: 0,
      latencyMs: 0,
      packetLossPercent: 100,
      timestamp: Date.now(),
    });

    expect(listener).toHaveBeenCalled();
    unsubscribe();
  });
});
