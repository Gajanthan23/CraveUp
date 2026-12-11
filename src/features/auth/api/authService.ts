import type {
  AuthRequestError,
  AuthUser,
  DummyJsonLoginApiResponse,
  LoginRequest,
  LoginSuccessResult,
  RefreshTokenResult,
  RegisterRequest,
  RegisterResponse,
} from '../types';

export const DUMMYJSON_BASE_URL = 'https://dummyjson.com/';

/**
 * Demo credential alias for assignment demonstration only.
 * These are NOT newly registered DummyJSON credentials: this exact pair is mapped
 * internally to the public DummyJSON demo account (`emilys`) while retaining real
 * `POST /auth/login` authentication and rejecting any incorrect password.
 */
export const DEMO_LOGIN_ALIAS = {
  username: 'gajanthan',
  password: 'Gajanthan@123',
} as const;

const DUMMYJSON_DEMO_TARGET = {
  username: 'emilys',
  password: 'emilyspass',
} as const;

export function resolveDemoLoginCredentials(
  username: string,
  password: string,
): { username: string; password: string } {
  const trimmedUsername = username.trim();
  if (
    trimmedUsername === DEMO_LOGIN_ALIAS.username &&
    password === DEMO_LOGIN_ALIAS.password
  ) {
    return {
      username: DUMMYJSON_DEMO_TARGET.username,
      password: DUMMYJSON_DEMO_TARGET.password,
    };
  }

  return {
    username: trimmedUsername,
    password,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseAuthUser(payload: unknown): AuthUser | null {
  if (!isRecord(payload)) {
    return null;
  }

  const { id, username, firstName, lastName, email, image } = payload as Partial<AuthUser>;

  if (
    typeof id !== 'number' ||
    typeof username !== 'string' ||
    typeof firstName !== 'string' ||
    typeof lastName !== 'string'
  ) {
    return null;
  }

  return {
    id,
    username,
    firstName,
    lastName,
    ...(typeof email === 'string' && email.length > 0 ? { email } : {}),
    ...(typeof image === 'string' && image.length > 0 ? { image } : {}),
  };
}

function parseLoginResponse(payload: unknown): LoginSuccessResult | null {
  const user = parseAuthUser(payload);
  if (!user || !isRecord(payload)) {
    return null;
  }

  const { accessToken, refreshToken } = payload as Partial<DummyJsonLoginApiResponse>;

  if (typeof accessToken !== 'string' || accessToken.trim().length === 0) {
    return null;
  }

  return {
    user,
    accessToken,
    ...(typeof refreshToken === 'string' && refreshToken.trim().length > 0 ? { refreshToken } : {}),
  };
}

function parseRegisterResponse(payload: unknown): RegisterResponse | null {
  if (!isRecord(payload)) {
    return null;
  }

  const { id, firstName, lastName, username, email } = payload as Partial<RegisterResponse>;
  if (
    typeof id !== 'number' ||
    typeof firstName !== 'string' ||
    typeof lastName !== 'string' ||
    typeof username !== 'string' ||
    typeof email !== 'string'
  ) {
    return null;
  }

  return { id, firstName, lastName, username, email };
}

function parseRefreshResponse(payload: unknown): RefreshTokenResult | null {
  if (!isRecord(payload)) {
    return null;
  }

  const { accessToken, refreshToken } = payload as Partial<RefreshTokenResult>;
  if (typeof accessToken !== 'string' || accessToken.trim().length === 0) {
    return null;
  }

  return {
    accessToken,
    ...(typeof refreshToken === 'string' && refreshToken.trim().length > 0 ? { refreshToken } : {}),
  };
}

export function isAuthRequestError(error: unknown): error is AuthRequestError {
  return isRecord(error) && typeof error.kind === 'string' && typeof error.message === 'string';
}

async function parseJsonSafe(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

/**
 * Dedicated DummyJSON login request that keeps credentials and returned tokens
 * completely outside Redux actions, state, caches, and logs.
 */
export async function requestDummyJsonLogin(payload: LoginRequest): Promise<LoginSuccessResult> {
  const resolvedCredentials = resolveDemoLoginCredentials(payload.username, payload.password);
  let response: Response;

  try {
    response = await fetch(`${DUMMYJSON_BASE_URL}auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: resolvedCredentials.username,
        password: resolvedCredentials.password,
        ...(payload.expiresInMins !== undefined ? { expiresInMins: payload.expiresInMins } : {}),
      }),
    });
  } catch {
    const networkError: AuthRequestError = {
      kind: 'network',
      message: 'Unable to reach the sign-in service. Check your internet connection and try again.',
    };
    throw networkError;
  }

  const parsedBody = await parseJsonSafe(response);

  if (!response.ok) {
    if (response.status === 400 || response.status === 401) {
      const credentialsError: AuthRequestError = {
        kind: 'invalid_credentials',
        status: response.status,
        message: 'Invalid username or password. Please check your details and try again.',
      };
      throw credentialsError;
    }

    if (response.status >= 500) {
      const serverError: AuthRequestError = {
        kind: 'server',
        status: response.status,
        message: 'The sign-in service is temporarily unavailable. Please try again shortly.',
      };
      throw serverError;
    }

    const unexpectedError: AuthRequestError = {
      kind: 'unexpected',
      status: response.status,
      message: 'Unable to sign in right now. Please try again.',
    };
    throw unexpectedError;
  }

  const normalized = parseLoginResponse(parsedBody);
  if (!normalized) {
    const malformedError: AuthRequestError = {
      kind: 'unexpected',
      status: response.status,
      message: 'Received an unexpected response from the sign-in service. Please try again.',
    };
    throw malformedError;
  }

  return normalized;
}

/**
 * Dedicated simulated registration request (`POST /users/add`) keeping submitted
 * password fields outside Redux actions, state, and RTK Query mutation caches.
 */
export async function requestDummyJsonRegister(
  payload: RegisterRequest,
): Promise<RegisterResponse> {
  let response: Response;

  try {
    response = await fetch(`${DUMMYJSON_BASE_URL}users/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firstName: payload.firstName.trim(),
        lastName: payload.lastName.trim(),
        username: payload.username.trim(),
        email: payload.email.trim(),
        password: payload.password,
      }),
    });
  } catch {
    const networkError: AuthRequestError = {
      kind: 'network',
      message:
        'Unable to reach the registration service. Check your internet connection and try again.',
    };
    throw networkError;
  }

  const parsedBody = await parseJsonSafe(response);

  if (!response.ok) {
    if (response.status >= 500) {
      const serverError: AuthRequestError = {
        kind: 'server',
        status: response.status,
        message: 'The registration service is temporarily unavailable. Please try again shortly.',
      };
      throw serverError;
    }

    const unexpectedError: AuthRequestError = {
      kind: 'unexpected',
      status: response.status,
      message: 'Unable to complete simulated registration right now. Please try again.',
    };
    throw unexpectedError;
  }

  const normalized = parseRegisterResponse(parsedBody);
  if (!normalized) {
    const malformedError: AuthRequestError = {
      kind: 'unexpected',
      status: response.status,
      message: 'Received an unexpected response from the registration service. Please try again.',
    };
    throw malformedError;
  }

  return normalized;
}

/**
 * Validates an access token against DummyJSON `GET /auth/me` and returns only
 * sanitized user details.
 */
export async function requestDummyJsonCurrentUser(accessToken: string): Promise<AuthUser> {
  let response: Response;

  try {
    response = await fetch(`${DUMMYJSON_BASE_URL}auth/me`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  } catch {
    const networkError: AuthRequestError = {
      kind: 'network',
      message: 'Unable to verify your session. Check your internet connection and try again.',
    };
    throw networkError;
  }

  const parsedBody = await parseJsonSafe(response);

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      const unauthorizedError: AuthRequestError = {
        kind: 'unauthorized',
        status: response.status,
        message: 'Your session has expired. Please sign in again.',
      };
      throw unauthorizedError;
    }

    if (response.status >= 500) {
      const serverError: AuthRequestError = {
        kind: 'server',
        status: response.status,
        message: 'The authentication service is temporarily unavailable. Please try again shortly.',
      };
      throw serverError;
    }

    const unexpectedError: AuthRequestError = {
      kind: 'unexpected',
      status: response.status,
      message: 'Unable to verify your session right now. Please try again.',
    };
    throw unexpectedError;
  }

  const user = parseAuthUser(parsedBody);
  if (!user) {
    const malformedError: AuthRequestError = {
      kind: 'unexpected',
      status: response.status,
      message: 'Received an unexpected session profile response. Please try again.',
    };
    throw malformedError;
  }

  return user;
}

/**
 * Exchanges a stored refresh token for a fresh token pair via DummyJSON `POST /auth/refresh`.
 */
export async function requestDummyJsonRefresh(refreshToken: string): Promise<RefreshTokenResult> {
  let response: Response;

  try {
    response = await fetch(`${DUMMYJSON_BASE_URL}auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });
  } catch {
    const networkError: AuthRequestError = {
      kind: 'network',
      message: 'Unable to refresh your session. Check your internet connection and try again.',
    };
    throw networkError;
  }

  const parsedBody = await parseJsonSafe(response);

  if (!response.ok) {
    if (response.status === 400 || response.status === 401 || response.status === 403) {
      const unauthorizedError: AuthRequestError = {
        kind: 'unauthorized',
        status: response.status,
        message: 'Your session has expired. Please sign in again.',
      };
      throw unauthorizedError;
    }

    if (response.status >= 500) {
      const serverError: AuthRequestError = {
        kind: 'server',
        status: response.status,
        message: 'The authentication service is temporarily unavailable. Please try again shortly.',
      };
      throw serverError;
    }

    const unexpectedError: AuthRequestError = {
      kind: 'unexpected',
      status: response.status,
      message: 'Unable to refresh your session right now. Please try again.',
    };
    throw unexpectedError;
  }

  const refreshed = parseRefreshResponse(parsedBody);
  if (!refreshed) {
    const malformedError: AuthRequestError = {
      kind: 'unexpected',
      status: response.status,
      message: 'Received an unexpected refresh response. Please try again.',
    };
    throw malformedError;
  }

  return refreshed;
}
