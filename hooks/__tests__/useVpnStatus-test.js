import * as React from 'react';
import renderer, { act } from 'react-test-renderer';

import { useVpnStatus } from '../useVpnStatus';

const simulatorMock = {
  startSimulation: jest.fn(),
  stopSimulation: jest.fn(),
  addListener: jest.fn(),
  formatBytes: jest.fn((v) => `${v} o`),
  formatSpeed: jest.fn((v) => `${v} o/s`),
  formatDuration: jest.fn(() => '1s'),
};

const alertEngineMock = {
  processMetrics: jest.fn(),
};

jest.mock('../../services/vpnSimulator', () => simulatorMock);
jest.mock('../../services/alertEngine', () => alertEngineMock);

function HookHarness({ onReady }) {
  const value = useVpnStatus();

  React.useEffect(() => {
    onReady(value);
  }, [value, onReady]);

  return null;
}

describe('useVpnStatus', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('starts and stops simulation lifecycle', async () => {
    simulatorMock.addListener.mockImplementation((cb) => {
      cb({
        status: 'connected',
        server: { country: 'France', city: 'Paris', ip: 'x', flag: '🇫🇷' },
        protocol: 'WireGuard',
        sessionStartTime: Date.now(),
        uploadBytes: 100,
        downloadBytes: 200,
        uploadSpeed: 10,
        downloadSpeed: 20,
        latencyMs: 50,
        packetLossPercent: 0,
        timestamp: Date.now(),
      });
      return () => {};
    });

    let hookValue;
    let tree;
    await act(async () => {
      tree = renderer.create(<HookHarness onReady={(value) => { hookValue = value; }} />);
    });

    expect(simulatorMock.startSimulation).toHaveBeenCalled();
    expect(alertEngineMock.processMetrics).toHaveBeenCalled();
    expect(hookValue.isConnected).toBe(true);

    await act(async () => {
      tree.unmount();
    });

    expect(simulatorMock.stopSimulation).toHaveBeenCalled();
  });
});
