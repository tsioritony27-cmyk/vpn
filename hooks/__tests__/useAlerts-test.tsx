import * as React from 'react';
import renderer, { act } from 'react-test-renderer';
import { useAlerts } from '../useAlerts';

// Mock alert engine
jest.mock('../../services/alertEngine', () => {
  let listeners: any[] = [];
  return {
    generateDemoAlerts: jest.fn(),
    addAlertListener: jest.fn((cb) => {
      listeners.push(cb);
      return () => {
        listeners = listeners.filter((l) => l !== cb);
      };
    }),
    resolveAlert: jest.fn(),
    clearAlerts: jest.fn(),
    // Helper to simulate alert changes in test
    __triggerListener: (alerts: any) => {
      listeners.forEach(cb => cb(alerts));
    }
  };
});

describe('useAlerts', () => {
  it('initializes, listens to alerts, and filters correctly', () => {
    let hookResult: any;

    function TestComponent() {
      hookResult = useAlerts();
      return null;
    }

    act(() => {
      renderer.create(<TestComponent />);
    });

    // Mock an alert being received
    act(() => {
      const mockAlertEngine = require('../../services/alertEngine');
      mockAlertEngine.__triggerListener([
        { id: '1', priority: 'critical', resolved: false },
        { id: '2', priority: 'info', resolved: true },
      ]);
    });

    expect(hookResult.allAlerts.length).toBe(2);
    expect(hookResult.unresolvedCount).toBe(1);
    expect(hookResult.criticalCount).toBe(1);
    expect(hookResult.filter).toBe('all');

    // Test priority filter
    act(() => {
      hookResult.setFilter('critical');
    });

    expect(hookResult.filter).toBe('critical');
    expect(hookResult.alerts.length).toBe(1);
    expect(hookResult.alerts[0].id).toBe('1');
  });
});
