import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import { authReducer, setAuthenticated, setUnauthenticated } from '../../../features/auth/store/authSlice';
import {
  clearInMemoryFavourites,
  favouritesReducer,
} from '../../../features/favourites/store/favouritesSlice';
import { mealApi } from '../../api/mealApi';
import { darkTheme, lightTheme } from '../theme';
import {
  hydrateThemePreference,
  selectIsDarkMode,
  selectIsThemeHydrated,
  selectThemeMode,
  selectThemePersistenceError,
  setAndPersistThemeMode,
  themeReducer,
  toggleAndPersistThemeMode,
} from '../themeSlice';
import { THEME_STORAGE_KEY } from '../themeStorage';
import { getThemeForMode } from '../useAppTheme';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
}));

const mockedAsyncStorage = jest.mocked(AsyncStorage);

function createTestStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
      favourites: favouritesReducer,
      theme: themeReducer,
      [mealApi.reducerPath]: mealApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(mealApi.middleware),
  });
}

describe('theme slice and AsyncStorage persistence', () => {
  const storageBacking = new Map<string, string>();

  beforeEach(() => {
    jest.clearAllMocks();
    storageBacking.clear();

    mockedAsyncStorage.getItem.mockImplementation(async (key) => storageBacking.get(key) ?? null);
    mockedAsyncStorage.setItem.mockImplementation(async (key, value) => {
      storageBacking.set(key, value);
    });
  });

  it('defaults to light mode and resolves matching light/dark theme tokens', () => {
    const store = createTestStore();

    expect(selectThemeMode(store.getState())).toBe('light');
    expect(selectIsDarkMode(store.getState())).toBe(false);
    expect(selectIsThemeHydrated(store.getState())).toBe(false);
    expect(getThemeForMode('light')).toBe(lightTheme);
    expect(getThemeForMode('dark')).toBe(darkTheme);
  });

  it('restores saved dark mode on startup and defaults safely to light for absent, malformed, or failed reads', async () => {
    const storeDark = createTestStore();
    storageBacking.set(THEME_STORAGE_KEY, 'dark');
    await storeDark.dispatch(hydrateThemePreference());
    expect(selectThemeMode(storeDark.getState())).toBe('dark');
    expect(selectIsThemeHydrated(storeDark.getState())).toBe(true);

    const storeMalformed = createTestStore();
    storageBacking.set(THEME_STORAGE_KEY, 'sepia');
    await storeMalformed.dispatch(hydrateThemePreference());
    expect(selectThemeMode(storeMalformed.getState())).toBe('light');
    expect(selectIsThemeHydrated(storeMalformed.getState())).toBe(true);

    const storeReadError = createTestStore();
    mockedAsyncStorage.getItem.mockRejectedValueOnce(new Error('Storage unavailable'));
    await storeReadError.dispatch(hydrateThemePreference());
    expect(selectThemeMode(storeReadError.getState())).toBe('light');
    expect(selectIsThemeHydrated(storeReadError.getState())).toBe(true);
  });

  it('toggles theme mode, persists to AsyncStorage, and preserves preference after logout', async () => {
    const store = createTestStore();
    store.dispatch(
      setAuthenticated({
        id: 1,
        username: 'emilys',
        firstName: 'Emily',
        lastName: 'Johnson',
      }),
    );
    await store.dispatch(hydrateThemePreference());

    await store.dispatch(toggleAndPersistThemeMode());
    expect(selectThemeMode(store.getState())).toBe('dark');
    expect(storageBacking.get(THEME_STORAGE_KEY)).toBe('dark');

    // Logout must preserve the chosen appearance preference in Redux and AsyncStorage.
    store.dispatch(clearInMemoryFavourites());
    store.dispatch(setUnauthenticated());
    expect(selectThemeMode(store.getState())).toBe('dark');
    expect(storageBacking.get(THEME_STORAGE_KEY)).toBe('dark');

    await store.dispatch(toggleAndPersistThemeMode());
    expect(selectThemeMode(store.getState())).toBe('light');
    expect(storageBacking.get(THEME_STORAGE_KEY)).toBe('light');
  });

  it('records a non-blocking persistence error if AsyncStorage write fails', async () => {
    const store = createTestStore();
    mockedAsyncStorage.setItem.mockRejectedValueOnce(new Error('Disk full'));

    await store.dispatch(setAndPersistThemeMode('dark'));

    expect(selectThemeMode(store.getState())).toBe('dark');
    expect(selectThemePersistenceError(store.getState())).toBe(
      'Unable to save your appearance preference on this device.',
    );
  });
});
