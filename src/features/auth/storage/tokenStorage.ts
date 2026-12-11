import * as SecureStore from 'expo-secure-store';
import type { AuthRequestError, StoredSessionTokens } from '../types';

export const ACCESS_TOKEN_KEY = 'craveup.auth.access_token';
export const REFRESH_TOKEN_KEY = 'craveup.auth.refresh_token';

function createStorageError(message: string): AuthRequestError {
  return {
    kind: 'storage',
    message,
  };
}

/**
 * Persists access and refresh tokens exclusively in Expo SecureStore.
 * Never swallows storage failures or falsely reports success.
 */
export async function saveSessionTokens(tokens: {
  accessToken: string;
  refreshToken?: string;
}): Promise<void> {
  try {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, tokens.accessToken);
    if (tokens.refreshToken) {
      await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, tokens.refreshToken);
    } else {
      await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
    }
  } catch {
    throw createStorageError(
      'Unable to securely store your session on this device. Please try again.',
    );
  }
}

/**
 * Reads stored authentication tokens from Expo SecureStore.
 * Throws a storage error if secure storage cannot be accessed.
 */
export async function readSessionTokens(): Promise<StoredSessionTokens> {
  try {
    const [accessToken, refreshToken] = await Promise.all([
      SecureStore.getItemAsync(ACCESS_TOKEN_KEY),
      SecureStore.getItemAsync(REFRESH_TOKEN_KEY),
    ]);

    return {
      accessToken: accessToken && accessToken.trim().length > 0 ? accessToken : null,
      refreshToken: refreshToken && refreshToken.trim().length > 0 ? refreshToken : null,
    };
  } catch {
    throw createStorageError(
      'Unable to access secure session storage on this device. Try again or sign out.',
    );
  }
}

/**
 * Deletes both access and refresh tokens from Expo SecureStore.
 * Throws a storage error if either deletion fails so logout never falsely succeeds.
 */
export async function clearSessionTokens(): Promise<void> {
  try {
    await Promise.all([
      SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
      SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
    ]);
  } catch {
    throw createStorageError(
      'Unable to securely clear your saved session on this device. Please try again.',
    );
  }
}
