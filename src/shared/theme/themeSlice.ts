import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppDispatch, RootState } from '../../app/store';
import type { ThemeMode } from './theme';
import { loadThemePreference, saveThemePreference } from './themeStorage';

export type ThemeState = {
  mode: ThemeMode;
  hydrated: boolean;
  persistenceError: string | null;
};

const initialState: ThemeState = {
  mode: 'light',
  hydrated: false,
  persistenceError: null,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
      state.persistenceError = null;
    },
    toggleThemeMode: (state) => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      state.persistenceError = null;
    },
    hydrateThemeCompleted: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
      state.hydrated = true;
    },
    setThemePersistenceError: (state, action: PayloadAction<string | null>) => {
      state.persistenceError = action.payload;
    },
  },
});

export const {
  setThemeMode,
  toggleThemeMode,
  hydrateThemeCompleted,
  setThemePersistenceError,
} = themeSlice.actions;

export const themeReducer = themeSlice.reducer;

export const selectThemeMode = (state: RootState): ThemeMode => state.theme.mode;
export const selectIsDarkMode = (state: RootState): boolean => state.theme.mode === 'dark';
export const selectIsThemeHydrated = (state: RootState): boolean => state.theme.hydrated;
export const selectThemePersistenceError = (state: RootState): string | null =>
  state.theme.persistenceError;

type ThemeThunk = (dispatch: AppDispatch, getState: () => RootState) => Promise<void>;

export function hydrateThemePreference(): ThemeThunk {
  return async (dispatch) => {
    const mode = await loadThemePreference();
    dispatch(hydrateThemeCompleted(mode));
  };
}

export function setAndPersistThemeMode(mode: ThemeMode): ThemeThunk {
  return async (dispatch) => {
    dispatch(setThemeMode(mode));
    try {
      await saveThemePreference(mode);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to save your appearance preference on this device.';
      dispatch(setThemePersistenceError(message));
    }
  };
}

export function toggleAndPersistThemeMode(): ThemeThunk {
  return async (dispatch, getState) => {
    const current = getState().theme.mode;
    const nextMode: ThemeMode = current === 'dark' ? 'light' : 'dark';
    await dispatch(setAndPersistThemeMode(nextMode));
  };
}
