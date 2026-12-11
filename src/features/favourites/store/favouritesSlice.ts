import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../../app/store';
import type { RecipeSummary } from '../../recipes/types';
import { normalizeSavedRecipeSummary } from '../storage/favouritesStorage';

export type FavouritesLoadStatus = 'idle' | 'loading' | 'ready' | 'error';

export type FavouritesState = {
  ownerUserId: number | null;
  items: RecipeSummary[];
  persistedItems: RecipeSummary[];
  status: FavouritesLoadStatus;
  loadError: string | null;
  persistenceError: string | null;
  malformedRecoveryNotice: string | null;
  revision: number;
};

const initialState: FavouritesState = {
  ownerUserId: null,
  items: [],
  persistedItems: [],
  status: 'idle',
  loadError: null,
  persistenceError: null,
  malformedRecoveryNotice: null,
  revision: 0,
};

function normalizeOrNull(recipe: RecipeSummary): RecipeSummary | null {
  return normalizeSavedRecipeSummary(recipe);
}

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    addFavourite: (state, action: PayloadAction<RecipeSummary>) => {
      const normalized = normalizeOrNull(action.payload);
      if (!normalized) {
        return;
      }
      const exists = state.items.some((item) => item.mealId === normalized.mealId);
      if (!exists) {
        state.items.unshift(normalized);
        state.revision += 1;
      }
    },
    removeFavourite: (state, action: PayloadAction<string>) => {
      const mealId = action.payload.trim();
      const next = state.items.filter((item) => item.mealId !== mealId);
      if (next.length !== state.items.length) {
        state.items = next;
        state.revision += 1;
      }
    },
    toggleFavourite: (state, action: PayloadAction<RecipeSummary>) => {
      const normalized = normalizeOrNull(action.payload);
      if (!normalized) {
        return;
      }
      const existingIndex = state.items.findIndex((item) => item.mealId === normalized.mealId);
      if (existingIndex >= 0) {
        state.items.splice(existingIndex, 1);
      } else {
        state.items.unshift(normalized);
      }
      state.revision += 1;
    },
    hydrationStarted: (state, action: PayloadAction<number>) => {
      const userId = action.payload;
      if (state.ownerUserId !== userId) {
        state.items = [];
        state.persistedItems = [];
      }
      state.ownerUserId = userId;
      state.status = 'loading';
      state.loadError = null;
      state.persistenceError = null;
      state.malformedRecoveryNotice = null;
      state.revision += 1;
    },
    hydrationSucceeded: (
      state,
      action: PayloadAction<{
        userId: number;
        items: RecipeSummary[];
        recoveredFromMalformed: boolean;
      }>,
    ) => {
      if (state.ownerUserId !== action.payload.userId) {
        return;
      }
      state.items = action.payload.items;
      state.persistedItems = action.payload.items;
      state.status = 'ready';
      state.loadError = null;
      state.persistenceError = null;
      state.malformedRecoveryNotice = action.payload.recoveredFromMalformed
        ? 'Some corrupted saved favourite entries were skipped during restoration.'
        : null;
      state.revision += 1;
    },
    hydrationFailed: (state, action: PayloadAction<{ userId: number; message: string }>) => {
      if (state.ownerUserId !== action.payload.userId) {
        return;
      }
      state.status = 'error';
      state.loadError = action.payload.message;
    },
    applyOptimisticFavourites: (
      state,
      action: PayloadAction<{ userId: number; items: RecipeSummary[]; revision: number }>,
    ) => {
      if (state.ownerUserId !== action.payload.userId) {
        return;
      }
      state.items = action.payload.items;
      state.revision = action.payload.revision;
      state.persistenceError = null;
    },
    commitFavouritesPersistence: (
      state,
      action: PayloadAction<{ userId: number; items: RecipeSummary[] }>,
    ) => {
      if (state.ownerUserId !== action.payload.userId) {
        return;
      }
      state.persistedItems = action.payload.items;
      state.persistenceError = null;
    },
    rollbackFavouritesPersistence: (
      state,
      action: PayloadAction<{ userId: number; revision: number; message: string }>,
    ) => {
      if (state.ownerUserId !== action.payload.userId) {
        return;
      }
      // Only roll back if no newer operation superseded this failed write (DEC-005).
      if (state.revision === action.payload.revision) {
        state.items = state.persistedItems;
        state.persistenceError = action.payload.message;
      }
    },
    setPersistenceError: (state, action: PayloadAction<string>) => {
      state.persistenceError = action.payload;
    },
    dismissPersistenceError: (state) => {
      state.persistenceError = null;
    },
    dismissMalformedNotice: (state) => {
      state.malformedRecoveryNotice = null;
    },
    clearInMemoryFavourites: (state) => {
      state.ownerUserId = null;
      state.items = [];
      state.persistedItems = [];
      state.status = 'idle';
      state.loadError = null;
      state.persistenceError = null;
      state.malformedRecoveryNotice = null;
      state.revision += 1;
    },
  },
});

export const {
  addFavourite,
  removeFavourite,
  toggleFavourite,
  hydrationStarted,
  hydrationSucceeded,
  hydrationFailed,
  applyOptimisticFavourites,
  commitFavouritesPersistence,
  rollbackFavouritesPersistence,
  setPersistenceError,
  dismissPersistenceError,
  dismissMalformedNotice,
  clearInMemoryFavourites,
} = favouritesSlice.actions;

export const favouritesReducer = favouritesSlice.reducer;

export const selectFavouriteItems = (state: RootState): RecipeSummary[] => state.favourites.items;
export const selectFavouritesCount = (state: RootState): number => state.favourites.items.length;
export const selectIsFavourite = (state: RootState, mealId: string): boolean =>
  state.favourites.items.some((item) => item.mealId === mealId);
export const selectFavouritesStatus = (state: RootState): FavouritesLoadStatus =>
  state.favourites.status;
export const selectFavouritesLoadError = (state: RootState): string | null =>
  state.favourites.loadError;
export const selectFavouritesPersistenceError = (state: RootState): string | null =>
  state.favourites.persistenceError;
export const selectFavouritesMalformedNotice = (state: RootState): string | null =>
  state.favourites.malformedRecoveryNotice;
