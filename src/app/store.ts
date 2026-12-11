import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '../features/auth/store/authSlice';
import { mealApi } from '../shared/api/mealApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [mealApi.reducerPath]: mealApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(mealApi.middleware),
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
