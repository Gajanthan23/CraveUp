import * as SecureStore from 'expo-secure-store';
import {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
} from '../../storage/tokenStorage';
import {
  loginAndPersistSession,
  logoutSession,
  restoreSession,
} from '../sessionManager';

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

const mockedSecureStore = jest.mocked(SecureStore);
const originalFetch = globalThis.fetch;

function createMockResponse(status: number, body: unknown): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: jest.fn().mockResolvedValue(body),
  } as unknown as Response;
}

const sampleUser = {
  id: 1,
  username: 'emilys',
  email: 'emily.johnson@x.dummyjson.com',
  firstName: 'Emily',
  lastName: 'Johnson',
  image: 'https://dummyjson.com/icon/emilys/128',
};

describe('sessionManager', () => {
  const mockFetch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    globalThis.fetch = mockFetch as unknown as typeof fetch;
  });

  afterAll(() => {
    globalThis.fetch = originalFetch;
  });

  it('returns unauthenticated when no tokens exist in SecureStore', async () => {
    mockedSecureStore.getItemAsync.mockResolvedValue(null);

    const result = await restoreSession();

    expect(result).toEqual({ status: 'unauthenticated' });
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('restores an authenticated session with sanitized user info when /auth/me succeeds', async () => {
    mockedSecureStore.getItemAsync.mockImplementation(async (key) => {
      if (key === ACCESS_TOKEN_KEY) return 'valid-access-token';
      if (key === REFRESH_TOKEN_KEY) return 'valid-refresh-token';
      return null;
    });
    mockFetch.mockResolvedValueOnce(
      createMockResponse(200, {
        ...sampleUser,
        accessToken: 'should-not-leak',
      }),
    );

    const result = await restoreSession();

    expect(result).toEqual({ status: 'authenticated', user: sampleUser });
    expect('accessToken' in (result.status === 'authenticated' ? result.user : {})).toBe(false);
    expect(mockFetch).toHaveBeenCalledWith(
      'https://dummyjson.com/auth/me',
      expect.objectContaining({
        method: 'GET',
        headers: { Authorization: 'Bearer valid-access-token' },
      }),
    );
  });

  it('refreshes an expired access token via /auth/refresh, updates SecureStore, and restores user', async () => {
    mockedSecureStore.getItemAsync.mockImplementation(async (key) => {
      if (key === ACCESS_TOKEN_KEY) return 'expired-access-token';
      if (key === REFRESH_TOKEN_KEY) return 'valid-refresh-token';
      return null;
    });
    mockedSecureStore.setItemAsync.mockResolvedValue(undefined);

    mockFetch
      .mockResolvedValueOnce(createMockResponse(401, { message: 'Token Expired!' }))
      .mockResolvedValueOnce(
        createMockResponse(200, {
          accessToken: 'new-access-token',
          refreshToken: 'new-refresh-token',
        }),
      )
      .mockResolvedValueOnce(createMockResponse(200, sampleUser));

    const result = await restoreSession();

    expect(result).toEqual({ status: 'authenticated', user: sampleUser });
    expect(mockedSecureStore.setItemAsync).toHaveBeenCalledWith(
      ACCESS_TOKEN_KEY,
      'new-access-token',
    );
    expect(mockedSecureStore.setItemAsync).toHaveBeenCalledWith(
      REFRESH_TOKEN_KEY,
      'new-refresh-token',
    );
    expect(mockedSecureStore.deleteItemAsync).not.toHaveBeenCalled();
  });

  it('clears SecureStore and returns session_expired when both access and refresh tokens are invalid', async () => {
    mockedSecureStore.getItemAsync.mockImplementation(async (key) => {
      if (key === ACCESS_TOKEN_KEY) return 'expired-access-token';
      if (key === REFRESH_TOKEN_KEY) return 'expired-refresh-token';
      return null;
    });
    mockedSecureStore.deleteItemAsync.mockResolvedValue(undefined);

    mockFetch
      .mockResolvedValueOnce(createMockResponse(401, { message: 'Token Expired!' }))
      .mockResolvedValueOnce(createMockResponse(401, { message: 'Invalid refresh token' }));

    const result = await restoreSession();

    expect(result).toEqual({ status: 'unauthenticated', notice: 'session_expired' });
    expect(mockedSecureStore.deleteItemAsync).toHaveBeenCalledWith(ACCESS_TOKEN_KEY);
    expect(mockedSecureStore.deleteItemAsync).toHaveBeenCalledWith(REFRESH_TOKEN_KEY);
  });

  it('preserves stored tokens and returns bootstrap_error on temporary network failure', async () => {
    mockedSecureStore.getItemAsync.mockImplementation(async (key) => {
      if (key === ACCESS_TOKEN_KEY) return 'valid-access-token';
      return null;
    });
    mockFetch.mockRejectedValueOnce(new TypeError('Network request failed'));

    const result = await restoreSession();

    expect(result.status).toBe('bootstrap_error');
    if (result.status === 'bootstrap_error') {
      expect(result.error.kind).toBe('network');
    }
    expect(mockedSecureStore.deleteItemAsync).not.toHaveBeenCalled();
  });

  it('returns bootstrap_error when SecureStore read fails', async () => {
    mockedSecureStore.getItemAsync.mockRejectedValueOnce(new Error('Keychain locked'));

    const result = await restoreSession();

    expect(result.status).toBe('bootstrap_error');
    if (result.status === 'bootstrap_error') {
      expect(result.error.kind).toBe('storage');
    }
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('fails login cleanly without faking success if SecureStore persistence fails', async () => {
    mockFetch.mockResolvedValueOnce(
      createMockResponse(200, {
        ...sampleUser,
        accessToken: 'fresh-access-token',
        refreshToken: 'fresh-refresh-token',
      }),
    );
    mockedSecureStore.setItemAsync.mockRejectedValueOnce(new Error('Keychain write failed'));

    await expect(
      loginAndPersistSession({ username: 'emilys', password: 'emilyspass' }),
    ).rejects.toMatchObject({ kind: 'storage' });
  });

  it('deletes both access and refresh tokens on logout', async () => {
    mockedSecureStore.deleteItemAsync.mockResolvedValue(undefined);

    await logoutSession();

    expect(mockedSecureStore.deleteItemAsync).toHaveBeenCalledWith(ACCESS_TOKEN_KEY);
    expect(mockedSecureStore.deleteItemAsync).toHaveBeenCalledWith(REFRESH_TOKEN_KEY);
  });

  it('throws a storage error on logout when SecureStore deletion fails', async () => {
    mockedSecureStore.deleteItemAsync.mockRejectedValueOnce(new Error('Keychain delete failed'));

    await expect(logoutSession()).rejects.toMatchObject({ kind: 'storage' });
  });
});
