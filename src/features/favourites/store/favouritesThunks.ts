import type { AppDispatch, RootState } from '../../../app/store';
import type { RecipeSummary } from '../../recipes/types';
import {
  loadUserFavourites,
  normalizeSavedRecipeSummary,
  saveUserFavourites,
} from '../storage/favouritesStorage';
import {
  applyOptimisticFavourites,
  commitFavouritesPersistence,
  hydrationFailed,
  hydrationStarted,
  hydrationSucceeded,
  rollbackFavouritesPersistence,
  setPersistenceError,
} from './favouritesSlice';

type ThunkAction = (dispatch: AppDispatch, getState: () => RootState) => Promise<void>;

/**
 * Restores persisted favourites for the authenticated user ID (`craveup:favourites:<userId>`).
 * Guards against stale completions if the active user changes while loading.
 */
export function hydrateFavouritesForUser(userId: number): ThunkAction {
  return async (dispatch, getState) => {
    dispatch(hydrationStarted(userId));

    try {
      const result = await loadUserFavourites(userId);
      const currentAuthUserId = getState().auth.user?.id;
      const currentOwnerId = getState().favourites.ownerUserId;

      if (currentAuthUserId !== userId || currentOwnerId !== userId) {
        return;
      }

      dispatch(
        hydrationSucceeded({
          userId,
          items: result.items,
          recoveredFromMalformed: result.recoveredFromMalformed,
        }),
      );
    } catch (error) {
      const currentOwnerId = getState().favourites.ownerUserId;
      if (currentOwnerId !== userId) {
        return;
      }

      const message =
        error instanceof Error
          ? error.message
          : 'Unable to load your saved favourites from device storage. Please try again.';
      dispatch(hydrationFailed({ userId, message }));
    }
  };
}

async function persistFavouritesUpdate(
  dispatch: AppDispatch,
  getState: () => RootState,
  computeNextItems: (currentItems: RecipeSummary[]) => RecipeSummary[] | null,
): Promise<void> {
  const state = getState();
  const userId = state.auth.user?.id;

  if (userId === undefined || state.auth.status !== 'authenticated') {
    return;
  }

  // Prevent silently overwriting persisted favourites when hydration failed or is still loading.
  if (state.favourites.ownerUserId !== userId || state.favourites.status !== 'ready') {
    dispatch(
      setPersistenceError(
        state.favourites.status === 'error'
          ? 'Saved favourites could not be loaded. Retry loading favourites before making changes.'
          : 'Favourites are still loading. Please try again in a moment.',
      ),
    );
    return;
  }

  const nextItems = computeNextItems(state.favourites.items);
  if (!nextItems) {
    return;
  }

  const nextRevision = state.favourites.revision + 1;
  dispatch(
    applyOptimisticFavourites({
      userId,
      items: nextItems,
      revision: nextRevision,
    }),
  );

  try {
    await saveUserFavourites(userId, nextItems);
    dispatch(commitFavouritesPersistence({ userId, items: nextItems }));
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Unable to save your favourites on this device. Please try again.';
    dispatch(
      rollbackFavouritesPersistence({
        userId,
        revision: nextRevision,
        message,
      }),
    );
  }
}

export function toggleFavouriteAndPersist(recipe: RecipeSummary): ThunkAction {
  return async (dispatch, getState) => {
    const normalized = normalizeSavedRecipeSummary(recipe);
    if (!normalized) {
      return;
    }

    await persistFavouritesUpdate(dispatch, getState, (currentItems) => {
      const exists = currentItems.some((item) => item.mealId === normalized.mealId);
      if (exists) {
        return currentItems.filter((item) => item.mealId !== normalized.mealId);
      }
      return [normalized, ...currentItems];
    });
  };
}

export function removeFavouriteAndPersist(mealId: string): ThunkAction {
  return async (dispatch, getState) => {
    const trimmedId = mealId.trim();
    if (!trimmedId) {
      return;
    }

    await persistFavouritesUpdate(dispatch, getState, (currentItems) => {
      const next = currentItems.filter((item) => item.mealId !== trimmedId);
      return next.length === currentItems.length ? null : next;
    });
  };
}
