import type { LoginNoticeCode } from '../../navigation/types';

export type AuthUser = {
  id: number;
  username: string;
  email?: string;
  firstName: string;
  lastName: string;
  image?: string;
};

export type LoginRequest = {
  username: string;
  password: string;
  expiresInMins?: number;
};

export type DummyJsonLoginApiResponse = {
  id: number;
  username: string;
  email?: string;
  firstName: string;
  lastName: string;
  image?: string;
  accessToken: string;
  refreshToken?: string;
};

export type LoginSuccessResult = {
  user: AuthUser;
  accessToken: string;
  refreshToken?: string;
};

export type RefreshTokenResult = {
  accessToken: string;
  refreshToken?: string;
};

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
};

export type RegisterResponse = {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
};

export type StoredSessionTokens = {
  accessToken: string | null;
  refreshToken: string | null;
};

export type AuthErrorKind =
  | 'invalid_credentials'
  | 'unauthorized'
  | 'network'
  | 'server'
  | 'storage'
  | 'unexpected';

export type AuthRequestError = {
  kind: AuthErrorKind;
  message: string;
  status?: number;
};

export type SessionRestoreResult =
  | { status: 'authenticated'; user: AuthUser }
  | { status: 'unauthenticated'; notice?: LoginNoticeCode }
  | { status: 'bootstrap_error'; error: AuthRequestError };
