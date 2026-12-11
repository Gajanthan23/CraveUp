import {
  isAuthRequestError,
  requestDummyJsonCurrentUser,
  requestDummyJsonLogin,
  requestDummyJsonRefresh,
} from '../api/authService';
import {
  clearSessionTokens,
  readSessionTokens,
  saveSessionTokens,
} from '../storage/tokenStorage';
import type { AuthRequestError, AuthUser, LoginRequest, SessionRestoreResult } from '../types';

function toAuthRequestError(error: unknown, fallbackMessage: string): AuthRequestError {
  if (isAuthRequestError(error)) {
    return error;
  }

  return {
    kind: 'unexpected',
    message: fallbackMessage,
  };
}

/**
 * Authenticates via DummyJSON and persists the returned tokens exclusively in
 * Expo SecureStore. Returns only sanitized user information for Redux state.
 */
export async function loginAndPersistSession(payload: LoginRequest): Promise<AuthUser> {
  const result = await requestDummyJsonLogin(payload);

  await saveSessionTokens({
    accessToken: result.accessToken,
    refreshToken: result.refreshToken,
  });

  return result.user;
}

async function clearExpiredSessionOrError(): Promise<SessionRestoreResult> {
  try {
    await clearSessionTokens();
    return { status: 'unauthenticated', notice: 'session_expired' };
  } catch (error) {
    return {
      status: 'bootstrap_error',
      error: toAuthRequestError(
        error,
        'Your session expired, and secure storage could not be cleared. Please try again.',
      ),
    };
  }
}

async function refreshAndValidateSession(refreshToken: string): Promise<SessionRestoreResult> {
  let refreshed;
  try {
    refreshed = await requestDummyJsonRefresh(refreshToken);
  } catch (error) {
    const refreshError = toAuthRequestError(
      error,
      'Unable to refresh your session. Please try again.',
    );

    if (refreshError.kind === 'unauthorized') {
      return clearExpiredSessionOrError();
    }

    // Preserve stored tokens on temporary network/server failures so Retry can recover.
    return { status: 'bootstrap_error', error: refreshError };
  }

  try {
    await saveSessionTokens({
      accessToken: refreshed.accessToken,
      refreshToken: refreshed.refreshToken ?? refreshToken,
    });
  } catch (error) {
    return {
      status: 'bootstrap_error',
      error: toAuthRequestError(
        error,
        'Unable to securely save your refreshed session. Please try again.',
      ),
    };
  }

  try {
    const user = await requestDummyJsonCurrentUser(refreshed.accessToken);
    return { status: 'authenticated', user };
  } catch (error) {
    const meError = toAuthRequestError(
      error,
      'Unable to verify your refreshed session. Please try again.',
    );

    if (meError.kind === 'unauthorized') {
      return clearExpiredSessionOrError();
    }

    return { status: 'bootstrap_error', error: meError };
  }
}

/**
 * Restores an existing session from Expo SecureStore on startup:
 * - Validates stored access tokens via DummyJSON `/auth/me`.
 * - Refreshes expired access tokens via `/auth/refresh` and updates SecureStore.
 * - Clears invalid tokens and redirects with `session_expired` when auth is rejected.
 * - Preserves stored tokens and returns `bootstrap_error` on temporary network/storage failures.
 */
export async function restoreSession(): Promise<SessionRestoreResult> {
  let tokens;
  try {
    tokens = await readSessionTokens();
  } catch (error) {
    return {
      status: 'bootstrap_error',
      error: toAuthRequestError(
        error,
        'Unable to access secure session storage on this device.',
      ),
    };
  }

  const { accessToken, refreshToken } = tokens;

  if (!accessToken && !refreshToken) {
    return { status: 'unauthenticated' };
  }

  if (!accessToken && refreshToken) {
    return refreshAndValidateSession(refreshToken);
  }

  try {
    const user = await requestDummyJsonCurrentUser(accessToken as string);
    return { status: 'authenticated', user };
  } catch (error) {
    const validationError = toAuthRequestError(
      error,
      'Unable to verify your session. Please try again.',
    );

    if (validationError.kind !== 'unauthorized') {
      // Distinguish temporary network/server errors from invalid auth: keep tokens intact.
      return { status: 'bootstrap_error', error: validationError };
    }

    if (refreshToken) {
      return refreshAndValidateSession(refreshToken);
    }

    return clearExpiredSessionOrError();
  }
}

/**
 * Clears stored tokens from Expo SecureStore before callers reset Redux state.
 * Throws if SecureStore deletion fails so logout never falsely reports success.
 */
export async function logoutSession(): Promise<void> {
  await clearSessionTokens();
}
