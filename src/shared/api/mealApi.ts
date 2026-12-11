import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const MEALDB_BASE_URL = 'https://www.themealdb.com/api/json/v1/1/';

export const mealApi = createApi({
  reducerPath: 'mealApi',
  baseQuery: fetchBaseQuery({ baseUrl: MEALDB_BASE_URL }),
  endpoints: () => ({}),
});
