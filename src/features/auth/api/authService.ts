import type {
  AuthRequestError,
  AuthUser,
  DummyJsonLoginApiResponse,
  LoginRequest,
  LoginSuccessResult,
} from '../types';
import { DUMMYJSON_BASE_URL } from './authApi';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseLoginResponse(payload: unknown): LoginSuccessResult | null {
  if (!isRecord(payload)) {
    return null;
  }

  const { id, username, firstName, lastName, email, image, accessToken, refreshToken } =
    payload as Partial<DummyJsonLoginApiResponse>;

  if (
    typeof id !== 'number' ||
    typeof username !== 'string' ||
    typeof firstName !== 'string' ||
    typeof lastName !== 'string' ||
    typeof accessToken !== 'string' ||
    accessToken.trim().length === 0
  ) {
    return null;
  }

  const user: AuthUser = {
    id,
    username,
    firstName,
    lastName,
    ...(typeof email === 'string' && email.length > 0 ? { email } : {}),
    ...(typeof image === 'string' && image.length > 0 ? { image } : {}),
  };

  return {
    user,
    accessToken,
    ...(typeof refreshToken === 'string' && refreshToken.length > 0 ? { refreshToken } : {}),
  };
}

export function isAuthRequestError(error: unknown): error is AuthRequestError {
  return (
    isRecord(error) &&
    typeof error.kind === 'string' &&
    typeof error.message === 'string'
  );
}

/**
 * Dedicated DummyJSON login request that keeps credentials and returned tokens
 * completely outside Redux state and RTK Query mutation caches.
 * Task B consumes `accessToken` directly to persist it in Expo SecureStore.
 */
export async function requestDummyJsonLogin(payload: LoginRequest): Promise<LoginSuccessResult> {
  let response: Response;

  try {
    response = await fetch(`${DUMMYJSON_BASE_URL}auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: payload.username.trim(),
        password: payload.password,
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

  let parsedBody: unknown = null;
  try {
    parsedBody = await response.json();
  } catch {
    parsedBody = null;
  }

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
