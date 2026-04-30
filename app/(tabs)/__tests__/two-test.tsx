import * as React from 'react';
import renderer from 'react-test-renderer';
import AlertsScreen from '../two';

// Mock hooks to avoid errors during rendering
jest.mock('@/hooks/useTheme', () => ({
  useTheme: () => ({
    colors: {
      text: '#fff',
      textSecondary: '#ccc',
    },
  }),
}));

jest.mock('@/hooks/useAlerts', () => ({
  useAlerts: () => ({
    alerts: [
      {
        id: '1',
        title: 'Test Alert',
        description: 'Test Description',
        priority: 'info',
        resolved: false,
        icon: 'ℹ️',
      },
      {
        id: '2',
        title: 'Resolved Alert',
        description: 'Resolved Description',
        priority: 'important',
        resolved: true,
        icon: '✅',
      }
    ],
    unresolvedCount: 1,
    resolveAlert: jest.fn(),
    clearAlerts: jest.fn(),
  }),
}));

jest.mock('@/constants/i18n', () => ({
  default: {
    t: (key: string) => key,
  }
}));

describe('AlertsScreen', () => {
  it('renders correctly with alerts', () => {
    const tree = renderer.create(<AlertsScreen />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
