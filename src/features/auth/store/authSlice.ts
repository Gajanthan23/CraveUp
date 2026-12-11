import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { LoginNoticeCode } from '../../../navigation/types';
import type { AuthUser } from '../types';

export type AuthStatus = 'checking' | 'authenticated' | 'unauthenticated' | 'bootstrap_error';

/**
 * Stores only sanitized user metadata and session lifecycle status.
 * Access tokens, refresh tokens, and credentials must never be stored in Redux.
 */
export type AuthState = {
  status: AuthStatus;
  user: AuthUser | null;
  bootstrapError: string | null;
  loginNotice: LoginNoticeCode | null;
};

const initialState: AuthState = {
  status: 'checking',
  user: null,
  bootstrapError: null,
  loginNotice: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    startSessionCheck: (state) => {
      state.status = 'checking';
      state.bootstrapError = null;
    },
    setAuthenticated: (state, action: PayloadAction<AuthUser>) => {
      state.status = 'authenticated';
      state.user = action.payload;
      state.bootstrapError = null;
      state.loginNotice = null;
    },
    setUnauthenticated: (state, action: PayloadAction<LoginNoticeCode | undefined>) => {
      state.status = 'unauthenticated';
      state.user = null;
      state.bootstrapError = null;
      state.loginNotice = action.payload ?? null;
    },
    setBootstrapError: (state, action: PayloadAction<string>) => {
      state.status = 'bootstrap_error';
      state.user = null;
      state.bootstrapError = action.payload;
    },
    clearLoginNotice: (state) => {
      state.loginNotice = null;
    },
  },
});

export const {
  startSessionCheck,
  setAuthenticated,
  setUnauthenticated,
  setBootstrapError,
  clearLoginNotice,
} = authSlice.actions;

export const authReducer = authSlice.reducer;
