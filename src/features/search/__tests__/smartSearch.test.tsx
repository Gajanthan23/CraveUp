import { act, renderHook } from '@testing-library/react-native';
import type { RecipeSummary } from '../../recipes/types';
import { useDebouncedSearch } from '../hooks/useDebouncedSearch';
import {
  ALL_CATEGORY,
  filterRecipesByCategory,
  normalizeCategoriesResponse,
  resolveSmartSearchViewState,
  SEARCH_DEBOUNCE_MS,
} from '../utils/smartSearch';

const chickenRecipe: RecipeSummary = {
  mealId: '52772',
  title: 'Teriyaki Chicken Casserole',
  thumbnailUrl: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
  category: 'Chicken',
  cuisine: 'Japanese',
};

const seafoodRecipe: RecipeSummary = {
  mealId: '52959',
  title: 'Baked salmon with fennel & tomatoes',
  thumbnailUrl: 'https://www.themealdb.com/images/media/meals/1548772327.jpg',
  category: 'Seafood',
  cuisine: 'British',
};

describe('useDebouncedSearch', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('updates rawQuery immediately, debounces trimmed query by 400ms, and coalesces rapid edits', async () => {
    const { result } = await renderHook(() => useDebouncedSearch(SEARCH_DEBOUNCE_MS));

    await act(async () => {
      result.current.setRawQuery('ch');
    });
    expect(result.current.rawQuery).toBe('ch');
    expect(result.current.debouncedQuery).toBe('');
    expect(result.current.isDebouncing).toBe(true);

    await act(async () => {
      jest.advanceTimersByTime(250);
      result.current.setRawQuery('  chicken  ');
    });
    expect(result.current.debouncedQuery).toBe('');

    await act(async () => {
      jest.advanceTimersByTime(399);
    });
    expect(result.current.debouncedQuery).toBe('');

    await act(async () => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current.debouncedQuery).toBe('chicken');
    expect(result.current.isDebouncing).toBe(false);
  });

  it('clears rawQuery and debouncedQuery immediately and cancels pending timers', async () => {
    const { result } = await renderHook(() => useDebouncedSearch(SEARCH_DEBOUNCE_MS));

    await act(async () => {
      result.current.setRawQuery('salmon');
    });
    await act(async () => {
      jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS);
    });
    expect(result.current.debouncedQuery).toBe('salmon');

    await act(async () => {
      result.current.setRawQuery('pasta');
    });
    await act(async () => {
      jest.advanceTimersByTime(150);
      result.current.clearSearch();
    });

    expect(result.current.rawQuery).toBe('');
    expect(result.current.debouncedQuery).toBe('');
    expect(result.current.isDebouncing).toBe(false);

    // Ensure cancelled pending timer does not later restore 'pasta'.
    await act(async () => {
      jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS);
    });
    expect(result.current.debouncedQuery).toBe('');
  });
});

describe('smartSearch utilities and stale-result prevention', () => {
  it('normalizes category API responses and filters recipes by category case-insensitively', () => {
    const categories = normalizeCategoriesResponse({
      meals: [
        { strCategory: 'All' },
        { strCategory: ' Beef ' },
        { strCategory: 'beef' },
        { strCategory: '' },
        { strCategory: null },
        { strCategory: 'Seafood' },
      ],
    });
    expect(categories).toEqual(['Beef', 'Seafood']);

    expect(filterRecipesByCategory([chickenRecipe, seafoodRecipe], ALL_CATEGORY)).toEqual([
      chickenRecipe,
      seafoodRecipe,
    ]);
    expect(filterRecipesByCategory([chickenRecipe, seafoodRecipe], 'seafood')).toEqual([
      seafoodRecipe,
    ]);
  });

  it('routes category-only queries to categoryQueryState and combined queries to local category filtering', () => {
    const categoryOnly = resolveSmartSearchViewState({
      rawQuery: '   ',
      debouncedQuery: '',
      selectedCategory: 'Seafood',
      searchQueryState: { currentData: [chickenRecipe], isFetching: false, isError: false },
      categoryQueryState: { currentData: [seafoodRecipe], isFetching: false, isError: false },
    });

    expect(categoryOnly.mode).toBe('category');
    expect(categoryOnly.status).toBe('ready');
    expect(categoryOnly.recipes).toEqual([seafoodRecipe]);
    expect(categoryOnly.sectionTitle).toBe('Seafood Recipes');

    const combinedMatch = resolveSmartSearchViewState({
      rawQuery: 'teriyaki',
      debouncedQuery: 'teriyaki',
      selectedCategory: 'Chicken',
      searchQueryState: {
        currentData: [chickenRecipe, seafoodRecipe],
        isFetching: false,
        isError: false,
      },
      categoryQueryState: { currentData: undefined, isFetching: false, isError: false },
    });

    expect(combinedMatch.mode).toBe('search');
    expect(combinedMatch.status).toBe('ready');
    expect(combinedMatch.recipes).toEqual([chickenRecipe]);
    expect(combinedMatch.sectionTitle).toBe('"teriyaki" in Chicken');

    const combinedNoMatch = resolveSmartSearchViewState({
      rawQuery: 'teriyaki',
      debouncedQuery: 'teriyaki',
      selectedCategory: 'Dessert',
      searchQueryState: {
        currentData: [chickenRecipe],
        isFetching: false,
        isError: false,
      },
      categoryQueryState: { currentData: undefined, isFetching: false, isError: false },
    });

    expect(combinedNoMatch.status).toBe('no_results');
    expect(combinedNoMatch.recipes).toEqual([]);
  });

  it('prevents stale results when currentData is undefined during rapid transitions or pending debounce', () => {
    // Active argument changed -> RTK Query currentData is undefined while fetching.
    const transitioning = resolveSmartSearchViewState({
      rawQuery: 'pasta',
      debouncedQuery: 'pasta',
      selectedCategory: ALL_CATEGORY,
      searchQueryState: { currentData: undefined, isFetching: true, isError: false },
      categoryQueryState: { currentData: [seafoodRecipe], isFetching: false, isError: false },
    });

    expect(transitioning.status).toBe('loading');
    expect(transitioning.recipes).toEqual([]);
    expect(transitioning.isPendingSearch).toBe(true);

    // While debouncing a new rawQuery, heading stays bound to settled debouncedQuery.
    const debouncingState = resolveSmartSearchViewState({
      rawQuery: 'pasta',
      debouncedQuery: 'chicken',
      selectedCategory: ALL_CATEGORY,
      searchQueryState: { currentData: [chickenRecipe], isFetching: false, isError: false },
      categoryQueryState: { currentData: undefined, isFetching: false, isError: false },
    });

    expect(debouncingState.isPendingSearch).toBe(true);
    expect(debouncingState.sectionTitle).toBe('Results for "chicken"');

    // Network/API error remains distinct from no_results.
    const errorState = resolveSmartSearchViewState({
      rawQuery: 'pasta',
      debouncedQuery: 'pasta',
      selectedCategory: ALL_CATEGORY,
      searchQueryState: { currentData: undefined, isFetching: false, isError: true },
      categoryQueryState: { currentData: undefined, isFetching: false, isError: false },
    });

    expect(errorState.status).toBe('error');
    expect(errorState.recipes).toEqual([]);
  });
});
