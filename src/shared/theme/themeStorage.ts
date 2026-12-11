import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ThemeMode } from './theme';

export const THEME_STORAGE_KEY = 'craveup:theme';

let writeQueue: Promise<void> = Promise.resolve();

export function parseStoredThemeMode(raw: string | null): ThemeMode {
  return raw === 'dark' ? 'dark' : 'light';
}

/**
 * Loads the persisted appearance preference from AsyncStorage.
 * Defaults safely to `'light'` if absent, malformed, or unreadable.
 */
export async function loadThemePreference(): Promise<ThemeMode> {
  try {
    const stored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    return parseStoredThemeMode(stored);
  } catch {
    return 'light';
  }
}

/**
 * Persists the selected theme mode via a serialized queue so rapid toggles
 * never race out of order. Separate from SecureStore tokens and user-scoped favourites.
 */
export function saveThemePreference(mode: ThemeMode): Promise<void> {
  const nextWrite = writeQueue
    .catch(() => undefined)
    .then(async () => {
      try {
        await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch {
        throw new Error('Unable to save your appearance preference on this device.');
      }
    });

  writeQueue = nextWrite.catch(() => undefined);
  return nextWrite;
}
