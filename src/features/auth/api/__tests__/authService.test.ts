import {
  DEMO_LOGIN_ALIAS,
  requestDummyJsonLogin,
  resolveDemoLoginCredentials,
} from '../authService';

const originalFetch = globalThis.fetch;

describe('demo login credential alias', () => {
  const mockFetch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    globalThis.fetch = mockFetch as unknown as typeof fetch;
  });

  afterAll(() => {
    globalThis.fetch = originalFetch;
  });

  it('maps the exact demo credential alias internally to the DummyJSON demo account', () => {
    expect(
      resolveDemoLoginCredentials(DEMO_LOGIN_ALIAS.username, DEMO_LOGIN_ALIAS.password),
    ).toEqual({
      username: 'emilys',
      password: 'emilyspass',
    });
  });

  it('does not map incorrect passwords for the demo alias and leaves normal accounts untouched', () => {
    expect(resolveDemoLoginCredentials('gajanthan', 'WrongPassword')).toEqual({
      username: 'gajanthan',
      password: 'WrongPassword',
    });

    expect(resolveDemoLoginCredentials('michaelw', 'michaelwpass')).toEqual({
      username: 'michaelw',
      password: 'michaelwpass',
    });
  });

  it('sends mapped credentials to DummyJSON /auth/login and rejects wrong passwords', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue({
        id: 1,
        username: 'emilys',
        firstName: 'Emily',
        lastName: 'Johnson',
        email: 'emily.johnson@x.dummyjson.com',
        accessToken: 'real-access-token',
        refreshToken: 'real-refresh-token',
      }),
    } as unknown as Response);

    const result = await requestDummyJsonLogin({
      username: 'gajanthan',
      password: 'Gajanthan@123',
    });

    expect(result.user.id).toBe(1);
    expect(result.user.username).toBe('emilys');
    expect(result.accessToken).toBe('real-access-token');
    expect(mockFetch).toHaveBeenCalledWith(
      'https://dummyjson.com/auth/login',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ username: 'emilys', password: 'emilyspass' }),
      }),
    );

    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: jest.fn().mockResolvedValue({ message: 'Invalid credentials' }),
    } as unknown as Response);

    await expect(
      requestDummyJsonLogin({ username: 'gajanthan', password: 'wrongpassword' }),
    ).rejects.toMatchObject({ kind: 'invalid_credentials' });
  });
});
