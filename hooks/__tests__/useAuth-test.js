import * as React from 'react';
import renderer, { act } from 'react-test-renderer';

import { useAuth } from '../useAuth';

const secureStoreMock = {
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
};

jest.mock('expo-secure-store', () => secureStoreMock);

function HookHarness({ onReady }) {
  const auth = useAuth();

  React.useEffect(() => {
    onReady(auth);
  }, [auth, onReady]);

  return null;
}

describe('useAuth', () => {
  beforeEach(() => {
    secureStoreMock.getItemAsync.mockResolvedValue(null);
    secureStoreMock.setItemAsync.mockResolvedValue(undefined);
    secureStoreMock.deleteItemAsync.mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('loads with no stored user', async () => {
    let hookValue;
    await act(async () => {
      renderer.create(<HookHarness onReady={(value) => { hookValue = value; }} />);
    });
    expect(hookValue.user).toBeNull();
  });

  it('logs in with valid credentials', async () => {
    let hookValue;
    await act(async () => {
      renderer.create(<HookHarness onReady={(value) => { hookValue = value; }} />);
    });

    let result = false;
    await act(async () => {
      result = await hookValue.login('user@example.com', '123456');
    });

    expect(result).toBe(true);
    expect(secureStoreMock.setItemAsync).toHaveBeenCalled();
  });
});
