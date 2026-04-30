import * as React from 'react';
import renderer from 'react-test-renderer';
import DashboardScreen from '../index';
import { useVpnStatus } from '@/hooks/useVpnStatus';
import { useTheme } from '@/hooks/useTheme';

jest.mock('@/hooks/useVpnStatus', () => ({
  useVpnStatus: jest.fn(),
}));

jest.mock('@/hooks/useTheme', () => ({
  useTheme: jest.fn(),
}));

jest.mock('@/constants/i18n', () => ({
  default: {
    t: (key: string) => key,
  }
}));

describe('DashboardScreen', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: {
        text: '#000',
        textSecondary: '#666',
        textTertiary: '#999',
        card: '#fff',
        border: '#ccc',
      },
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly when VPN is connected', () => {
    (useVpnStatus as jest.Mock).mockReturnValue({
      metrics: {
        server: { flag: '🇫🇷', city: 'Paris' },
        protocol: 'OpenVPN',
        latencyMs: 45,
        packetLossPercent: 0,
      },
      sessionTime: '01:23:45',
      formattedUpload: '1.2 MB',
      formattedDownload: '5.4 MB',
      formattedUploadSpeed: '12 KB/s',
      formattedDownloadSpeed: '54 KB/s',
      isConnected: true,
      isUnstable: false,
    });

    const tree = renderer.create(<DashboardScreen />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('renders correctly when VPN is unstable', () => {
    (useVpnStatus as jest.Mock).mockReturnValue({
      metrics: {
        server: { flag: '🇺🇸', city: 'New York' },
        protocol: 'WireGuard',
        latencyMs: 250,
        packetLossPercent: 12,
      },
      sessionTime: '00:05:12',
      formattedUpload: '100 KB',
      formattedDownload: '500 KB',
      formattedUploadSpeed: '1 KB/s',
      formattedDownloadSpeed: '5 KB/s',
      isConnected: false,
      isUnstable: true,
    });

    const tree = renderer.create(<DashboardScreen />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('renders correctly when VPN is disconnected (no metrics)', () => {
    (useVpnStatus as jest.Mock).mockReturnValue({
      metrics: null,
      sessionTime: '00:00:00',
      formattedUpload: '0 B',
      formattedDownload: '0 B',
      formattedUploadSpeed: '0 B/s',
      formattedDownloadSpeed: '0 B/s',
      isConnected: false,
      isUnstable: false,
    });

    const tree = renderer.create(<DashboardScreen />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
