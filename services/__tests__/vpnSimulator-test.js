import {
  formatBytes,
  formatSpeed,
  formatDuration,
  startSimulation,
  stopSimulation,
  addListener,
  getCurrentMetrics,
} from '../vpnSimulator';

describe('vpnSimulator', () => {
  afterEach(() => {
    stopSimulation();
  });

  it('formats bytes correctly', () => {
    expect(formatBytes(512)).toBe('512 o');
    expect(formatBytes(2048)).toBe('2.0 Ko');
  });

  it('formats speed correctly', () => {
    expect(formatSpeed(100)).toBe('100 o/s');
    expect(formatSpeed(2048)).toBe('2.0 Ko/s');
  });

  it('formats duration correctly', () => {
    const start = Date.now() - 5000;
    expect(formatDuration(start)).toMatch(/^\d+s$/);
  });

  it('emits metrics when simulation starts', () => {
    const listener = jest.fn();
    const unsubscribe = addListener(listener);

    startSimulation();

    expect(getCurrentMetrics()).not.toBeNull();
    expect(listener).toHaveBeenCalled();

    unsubscribe();
  });
});
