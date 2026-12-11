import type { RecipeSummary } from '../../recipes/types';

export const ALL_CATEGORY = 'All';
export const SEARCH_DEBOUNCE_MS = 400;

export function normalizeSearchQuery(raw: string): string {
  return raw.trim();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/**
 * Safely parses TheMealDB `list.php?c=list` payloads into deduplicated category names.
 */
export function normalizeCategoriesResponse(payload: unknown): string[] {
  if (!isRecord(payload) || !Array.isArray(payload.meals)) {
    return [];
  }

  const seen = new Set<string>([ALL_CATEGORY.toLowerCase()]);
  const categories: string[] = [];

  for (const item of payload.meals) {
    if (!isRecord(item) || typeof item.strCategory !== 'string') {
      continue;
    }
    const name = item.strCategory.trim();
    const key = name.toLowerCase();
    if (!name || seen.has(key)) {
      continue;
    }
    seen.add(key);
    categories.push(name);
  }

  return categories;
}

/**
 * Applies client-side category filtering for combined name search + category selection (DEC-002).
 */
export function filterRecipesByCategory(
  recipes: RecipeSummary[],
  selectedCategory: string,
): RecipeSummary[] {
  const trimmedCategory = selectedCategory.trim();
  if (!trimmedCategory || trimmedCategory.toLowerCase() === ALL_CATEGORY.toLowerCase()) {
    return recipes;
  }

  const target = trimmedCategory.toLowerCase();
  return recipes.filter((recipe) => recipe.category?.toLowerCase() === target);
}

export type ActiveQuerySnapshot = {
  currentData: RecipeSummary[] | undefined;
  isFetching: boolean;
  isError: boolean;
};

export type SmartSearchViewStatus =
  | 'loading'
  | 'error'
  | 'no_results'
  | 'empty_default'
  | 'ready';

export type SmartSearchViewState = {
  mode: 'search' | 'category';
  status: SmartSearchViewStatus;
  recipes: RecipeSummary[];
  sectionTitle: string;
  isPendingSearch: boolean;
  hasActiveFilters: boolean;
  showRefreshErrorBanner: boolean;
};

/**
 * Resolves the Home screen discovery view state strictly from RTK Query `currentData`
 * (never stale `data`) so rapid typing or category switches never display outdated
 * results under a misleading heading (DEC-002).
 */
export function resolveSmartSearchViewState(params: {
  rawQuery: string;
  debouncedQuery: string;
  selectedCategory: string;
  searchQueryState: ActiveQuerySnapshot;
  categoryQueryState: ActiveQuerySnapshot;
  supplementalRecipes?: RecipeSummary[];
}): SmartSearchViewState {
  const normalizedRaw = normalizeSearchQuery(params.rawQuery);
  const settledQuery = normalizeSearchQuery(params.debouncedQuery);
  const category = params.selectedCategory.trim() || ALL_CATEGORY;
  const isAllCategory = category.toLowerCase() === ALL_CATEGORY.toLowerCase();

  const mode: 'search' | 'category' =
    settledQuery.length === 0 && !isAllCategory ? 'category' : 'search';
  const activeQuery = mode === 'category' ? params.categoryQueryState : params.searchQueryState;

  const isDebouncing = normalizedRaw !== settledQuery;
  const isPendingSearch = isDebouncing || activeQuery.isFetching;
  const hasActiveFilters = settledQuery.length > 0 || !isAllCategory;

  let sectionTitle = 'Discover Recipes';
  if (settledQuery.length > 0 && !isAllCategory) {
    sectionTitle = `"${settledQuery}" in ${category}`;
  } else if (settledQuery.length > 0) {
    sectionTitle = `Results for "${settledQuery}"`;
  } else if (!isAllCategory) {
    sectionTitle = `${category} Recipes`;
  }

  if (activeQuery.currentData === undefined && activeQuery.isFetching) {
    return {
      mode,
      status: 'loading',
      recipes: [],
      sectionTitle,
      isPendingSearch: true,
      hasActiveFilters,
      showRefreshErrorBanner: false,
    };
  }

  if (activeQuery.isError && activeQuery.currentData === undefined) {
    return {
      mode,
      status: 'error',
      recipes: [],
      sectionTitle,
      isPendingSearch: isDebouncing,
      hasActiveFilters,
      showRefreshErrorBanner: false,
    };
  }

  const baseRecipes = activeQuery.currentData ?? [];
  const filteredApiRecipes =
    mode === 'search' ? filterRecipesByCategory(baseRecipes, category) : baseRecipes;

  const supplemental = params.supplementalRecipes ?? [];
  const seenIds = new Set<string>();
  const combinedRecipes: RecipeSummary[] = [];
  for (const recipe of [...supplemental, ...filteredApiRecipes]) {
    if (seenIds.has(recipe.mealId)) {
      continue;
    }
    seenIds.add(recipe.mealId);
    combinedRecipes.push(recipe);
  }

  if (combinedRecipes.length === 0) {
    return {
      mode,
      status: hasActiveFilters ? 'no_results' : 'empty_default',
      recipes: [],
      sectionTitle,
      isPendingSearch,
      hasActiveFilters,
      showRefreshErrorBanner: false,
    };
  }

  return {
    mode,
    status: 'ready',
    recipes: combinedRecipes,
    sectionTitle,
    isPendingSearch,
    hasActiveFilters,
    showRefreshErrorBanner: activeQuery.isError,
  };
}
