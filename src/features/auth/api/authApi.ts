import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  AuthUser,
  DummyJsonLoginApiResponse,
  LoginRequest,
  RegisterRequest,
  RegisterResponse,
} from '../types';

export const DUMMYJSON_BASE_URL = 'https://dummyjson.com/';

type DummyJsonAddUserResponse = {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
};

/**
 * Separate DummyJSON RTK Query API slice.
 * Tokens are stripped from RTK Query responses so access/refresh tokens are never
 * exposed in Redux state or the RTK Query mutation cache. Sensitive login requests
 * that require returning a token for SecureStore persistence (Phase 05.B) use the
 * dedicated `requestDummyJsonLogin` function in `authService.ts`.
 */
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: DUMMYJSON_BASE_URL,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    loginUser: builder.mutation<AuthUser, LoginRequest>({
      query: ({ username, password, expiresInMins }) => ({
        url: 'auth/login',
        method: 'POST',
        body: {
          username: username.trim(),
          password,
          ...(expiresInMins !== undefined ? { expiresInMins } : {}),
        },
      }),
      transformResponse: (response: DummyJsonLoginApiResponse): AuthUser => ({
        id: response.id,
        username: response.username,
        email: response.email,
        firstName: response.firstName,
        lastName: response.lastName,
        image: response.image,
      }),
    }),
    registerUser: builder.mutation<RegisterResponse, Omit<RegisterRequest, 'password'>>({
      query: ({ firstName, lastName, username, email }) => ({
        url: 'users/add',
        method: 'POST',
        body: {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          username: username.trim(),
          email: email.trim(),
        },
      }),
      transformResponse: (response: DummyJsonAddUserResponse): RegisterResponse => ({
        id: response.id,
        firstName: response.firstName,
        lastName: response.lastName,
        username: response.username,
        email: response.email,
      }),
    }),
  }),
});

export const { useLoginUserMutation, useRegisterUserMutation } = authApi;
