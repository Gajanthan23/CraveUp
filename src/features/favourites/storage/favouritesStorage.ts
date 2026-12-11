import AsyncStorage from '@react-native-async-storage/async-storage';
import type { RecipeSummary } from '../../recipes/types';

export const FAVOURITES_KEY_PREFIX = 'craveup:favourites:';

export function getFavouritesStorageKey(userId: number): string {
  return `${FAVOURITES_KEY_PREFIX}${userId}`;
}

export type LoadFavouritesResult = {
  items: RecipeSummary[];
  recoveredFromMalformed: boolean;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function toOptionalTrimmedString(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function toValidThumbnailUrl(value: unknown): string | null {
  const trimmed = toOptionalTrimmedString(value);
  if (!trimmed) {
    return null;
  }
  return /^https?:\/\/\S+$/i.test(trimmed) ? trimmed : null;
}

export function normalizeSavedRecipeSummary(raw: unknown): RecipeSummary | null {
  if (!isRecord(raw)) {
    return null;
  }

  const mealId = toOptionalTrimmedString(raw.mealId);
  const title = toOptionalTrimmedString(raw.title);

  if (!mealId || !title) {
    return null;
  }

  const category = toOptionalTrimmedString(raw.category);
  const cuisine = toOptionalTrimmedString(raw.cuisine);
  const thumbnailUrl = toValidThumbnailUrl(raw.thumbnailUrl);

  return {
    mealId,
    title,
    thumbnailUrl,
    ...(category ? { category } : {}),
    ...(cuisine ? { cuisine } : {}),
  };
}

// Per-user serialized write queue prevents slower earlier AsyncStorage writes
// from overwriting newer toggles (DEC-005).
const userWriteQueues = new Map<number, Promise<void>>();

/**
 * Loads a user's persisted favourites from `craveup:favourites:<userId>`.
 * Distinguishes malformed stored JSON (recovered safely to valid items) from
 * temporary AsyncStorage read failures (re-thrown without overwriting disk).
 */
export async function loadUserFavourites(userId: number): Promise<LoadFavouritesResult> {
  const key = getFavouritesStorageKey(userId);
  let raw: string | null;

  try {
    raw = await AsyncStorage.getItem(key);
  } catch {
    throw new Error('Unable to load your saved favourites from device storage. Please try again.');
  }

  if (raw === null) {
    return { items: [], recoveredFromMalformed: false };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { items: [], recoveredFromMalformed: true };
  }

  if (!Array.isArray(parsed)) {
    return { items: [], recoveredFromMalformed: true };
  }

  const seenIds = new Set<string>();
  const items: RecipeSummary[] = [];
  let recoveredFromMalformed = false;

  for (const entry of parsed) {
    const normalized = normalizeSavedRecipeSummary(entry);
    if (!normalized) {
      recoveredFromMalformed = true;
      continue;
    }
    if (seenIds.has(normalized.mealId)) {
      recoveredFromMalformed = true;
      continue;
    }
    seenIds.add(normalized.mealId);
    items.push(normalized);
  }

  return { items, recoveredFromMalformed };
}

/**
 * Persists a user's favourite collection through a per-user serialized queue.
 * Rejects on storage failure so callers can roll back honestly without silently
 * claiming persistence succeeded.
 */
export function saveUserFavourites(userId: number, items: RecipeSummary[]): Promise<void> {
  const key = getFavouritesStorageKey(userId);
  const payload = JSON.stringify(items);

  const previous = userWriteQueues.get(userId) ?? Promise.resolve();
  const nextWrite = previous
    .catch(() => undefined)
    .then(async () => {
      try {
        await AsyncStorage.setItem(key, payload);
      } catch {
        throw new Error('Unable to save your favourites on this device. Please try again.');
      }
    });

  // Track the tail without leaving an unhandled rejection on the map reference.
  const queueTail = nextWrite.catch(() => undefined);
  userWriteQueues.set(userId, queueTail);

  void queueTail.finally(() => {
    if (userWriteQueues.get(userId) === queueTail) {
      userWriteQueues.delete(userId);
    }
  });

  return nextWrite;
}
