import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import { mealApi } from '../../../shared/api/mealApi';
import { themeReducer } from '../../../shared/theme/themeSlice';
import { authReducer, setAuthenticated, setUnauthenticated } from '../../auth/store/authSlice';
import type { AuthUser } from '../../auth/types';
import type { RecipeSummary } from '../../recipes/types';
import { getFavouritesStorageKey } from '../storage/favouritesStorage';
import {
  addFavourite,
  clearInMemoryFavourites,
  favouritesReducer,
  selectFavouriteItems,
  selectFavouritesCount,
  selectFavouritesPersistenceError,
  selectFavouritesStatus,
  selectIsFavourite,
  toggleFavourite,
} from '../store/favouritesSlice';
import {
  hydrateFavouritesForUser,
  removeFavouriteAndPersist,
  toggleFavouriteAndPersist,
} from '../store/favouritesThunks';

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

const userOne: AuthUser = {
  id: 1,
  username: 'emilys',
  firstName: 'Emily',
  lastName: 'Johnson',
};

const userTwo: AuthUser = {
  id: 2,
  username: 'michaelw',
  firstName: 'Michael',
  lastName: 'Williams',
};

const recipeA: RecipeSummary = {
  mealId: '52772',
  title: 'Teriyaki Chicken Casserole',
  thumbnailUrl: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
  category: 'Chicken',
  cuisine: 'Japanese',
};

const recipeB: RecipeSummary = {
  mealId: '53322',
  title: 'Flan',
  thumbnailUrl: 'https://www.themealdb.com/images/media/meals/0s80wo1764374393.jpg',
  category: 'Dessert',
  cuisine: 'Uruguayan',
};

describe('favourites slice, persistence, and user isolation', () => {
  const storageBacking = new Map<string, string>();

  beforeEach(() => {
    jest.clearAllMocks();
    storageBacking.clear();

    mockedAsyncStorage.getItem.mockImplementation(async (key) => storageBacking.get(key) ?? null);
    mockedAsyncStorage.setItem.mockImplementation(async (key, value) => {
      storageBacking.set(key, value);
    });
    mockedAsyncStorage.removeItem.mockImplementation(async (key) => {
      storageBacking.delete(key);
    });
  });

  it('prevents duplicate entries by mealId and supports toggling via typed selectors', () => {
    const store = createTestStore();

    store.dispatch(addFavourite(recipeA));
    store.dispatch(addFavourite({ ...recipeA, title: 'Duplicate Title' }));

    expect(selectFavouritesCount(store.getState())).toBe(1);
    expect(selectIsFavourite(store.getState(), recipeA.mealId)).toBe(true);
    expect(selectFavouriteItems(store.getState())[0].title).toBe(recipeA.title);

    store.dispatch(toggleFavourite(recipeA));
    expect(selectFavouritesCount(store.getState())).toBe(0);
    expect(selectIsFavourite(store.getState(), recipeA.mealId)).toBe(false);
  });

  it('persists favourites under craveup:favourites:<userId>, clears memory on logout, and restores on re-login', async () => {
    const store = createTestStore();
    store.dispatch(setAuthenticated(userOne));
    await store.dispatch(hydrateFavouritesForUser(userOne.id));

    await store.dispatch(toggleFavouriteAndPersist(recipeA));

    const userKey = getFavouritesStorageKey(userOne.id);
    expect(userKey).toBe('craveup:favourites:1');
    expect(JSON.parse(storageBacking.get(userKey) ?? '[]')).toEqual([recipeA]);
    expect(selectIsFavourite(store.getState(), recipeA.mealId)).toBe(true);

    // Logout clears in-memory state while preserving persisted collection on disk.
    store.dispatch(clearInMemoryFavourites());
    store.dispatch(setUnauthenticated());
    expect(selectFavouritesCount(store.getState())).toBe(0);
    expect(storageBacking.has(userKey)).toBe(true);

    // Re-login restores saved favourites from AsyncStorage.
    store.dispatch(setAuthenticated(userOne));
    await store.dispatch(hydrateFavouritesForUser(userOne.id));
    expect(selectFavouriteItems(store.getState())).toEqual([recipeA]);
  });

  it('isolates favourites strictly per authenticated user ID without cross-account leakage', async () => {
    const store = createTestStore();

    store.dispatch(setAuthenticated(userOne));
    await store.dispatch(hydrateFavouritesForUser(userOne.id));
    await store.dispatch(toggleFavouriteAndPersist(recipeA));

    // Switch to User 2.
    store.dispatch(clearInMemoryFavourites());
    store.dispatch(setAuthenticated(userTwo));
    await store.dispatch(hydrateFavouritesForUser(userTwo.id));

    expect(selectFavouritesCount(store.getState())).toBe(0);
    expect(selectIsFavourite(store.getState(), recipeA.mealId)).toBe(false);

    await store.dispatch(toggleFavouriteAndPersist(recipeB));

    expect(JSON.parse(storageBacking.get('craveup:favourites:1') ?? '[]')).toEqual([recipeA]);
    expect(JSON.parse(storageBacking.get('craveup:favourites:2') ?? '[]')).toEqual([recipeB]);
  });

  it('handles storage read errors without overwriting persisted data', async () => {
    const store = createTestStore();
    storageBacking.set('craveup:favourites:1', JSON.stringify([recipeA]));
    mockedAsyncStorage.getItem.mockRejectedValueOnce(new Error('Disk I/O error'));

    store.dispatch(setAuthenticated(userOne));
    await store.dispatch(hydrateFavouritesForUser(userOne.id));

    expect(selectFavouritesStatus(store.getState())).toBe('error');
    expect(mockedAsyncStorage.setItem).not.toHaveBeenCalled();

    // Attempting to toggle while hydration failed must not overwrite disk with partial data.
    await store.dispatch(toggleFavouriteAndPersist(recipeB));
    expect(mockedAsyncStorage.setItem).not.toHaveBeenCalled();
    expect(selectFavouritesPersistenceError(store.getState())).toBeTruthy();
    expect(JSON.parse(storageBacking.get('craveup:favourites:1') ?? '[]')).toEqual([recipeA]);
  });

  it('rolls back honestly on storage write failure and prevents an earlier failed write from overwriting a newer success', async () => {
    const store = createTestStore();
    store.dispatch(setAuthenticated(userOne));
    await store.dispatch(hydrateFavouritesForUser(userOne.id));

    // Single write failure rolls back to last persisted state.
    mockedAsyncStorage.setItem.mockRejectedValueOnce(new Error('Quota exceeded'));
    await store.dispatch(toggleFavouriteAndPersist(recipeA));

    expect(selectFavouriteItems(store.getState())).toEqual([]);
    expect(selectFavouritesPersistenceError(store.getState())).toBeTruthy();

    // Rapid consecutive writes: first fails, second succeeds -> newer state must survive.
    mockedAsyncStorage.setItem
      .mockRejectedValueOnce(new Error('Transient write failure'))
      .mockImplementationOnce(async (key, value) => {
        storageBacking.set(key, value);
      });

    const firstOp = store.dispatch(toggleFavouriteAndPersist(recipeA));
    const secondOp = store.dispatch(toggleFavouriteAndPersist(recipeB));
    await Promise.all([firstOp, secondOp]);

    expect(selectFavouriteItems(store.getState())).toEqual([recipeB, recipeA]);
    expect(selectFavouritesPersistenceError(store.getState())).toBeNull();

    // Removal persists updated collection.
    await store.dispatch(removeFavouriteAndPersist(recipeA.mealId));
    expect(selectFavouriteItems(store.getState())).toEqual([recipeB]);
    expect(JSON.parse(storageBacking.get('craveup:favourites:1') ?? '[]')).toEqual([recipeB]);
  });
});
