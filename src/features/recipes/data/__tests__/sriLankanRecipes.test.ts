import { ALL_CATEGORY, resolveSmartSearchViewState } from '../../../search/utils/smartSearch';
import {
  getLocalRecipeDetailsById,
  getMatchingLocalRecipes,
  isLocalRecipeId,
  SRI_LANKAN_RECIPES,
} from '../sriLankanRecipes';

describe('sriLankanRecipes dataset and Smart Search integration', () => {
  it('contains all 12 required Tamil and Sinhala dishes with unique local IDs and complete details', () => {
    const titles = SRI_LANKAN_RECIPES.map((r) => r.title);
    expect(titles).toEqual([
      'Jaffna Crab Curry',
      'Jaffna Kool',
      'Idiyappam (String Hoppers)',
      'Dosa',
      'Pongal',
      'Vadai',
      'Kiribath (Milk Rice)',
      'Kottu Roti',
      'Pol Sambol',
      'Ambul Thiyal',
      'Kokis',
      'Hoppers (Appa)',
    ]);

    const uniqueIds = new Set(SRI_LANKAN_RECIPES.map((r) => r.mealId));
    expect(uniqueIds.size).toBe(12);

    for (const recipe of SRI_LANKAN_RECIPES) {
      expect(recipe.source).toBe('local');
      expect(isLocalRecipeId(recipe.mealId)).toBe(true);
      expect(recipe.ingredients.length).toBeGreaterThanOrEqual(4);
      expect(recipe.instructions.length).toBeGreaterThanOrEqual(3);
      expect(recipe.imageUrl).toMatch(/^https:\/\//);
    }
  });

  it('filters local Sri Lankan recipes by search query, category, and combined filters', () => {
    const jaffnaMatches = getMatchingLocalRecipes({ query: 'jaffna', category: ALL_CATEGORY });
    expect(jaffnaMatches.map((r) => r.title)).toEqual(['Jaffna Crab Curry', 'Jaffna Kool']);

    const seafoodMatches = getMatchingLocalRecipes({ query: '', category: 'Seafood' });
    expect(seafoodMatches.map((r) => r.title)).toEqual([
      'Jaffna Crab Curry',
      'Jaffna Kool',
      'Ambul Thiyal',
    ]);

    const combinedNoMatch = getMatchingLocalRecipes({ query: 'kottu', category: 'Dessert' });
    expect(combinedNoMatch).toEqual([]);
  });

  it('resolves local recipe details by ID and integrates with live API results without hiding API errors', () => {
    const details = getLocalRecipeDetailsById('local-sl-kottu-roti');
    expect(details?.title).toBe('Kottu Roti');
    expect(details?.ingredients.length).toBeGreaterThan(0);
    expect(getLocalRecipeDetailsById('local-sl-unknown')).toBeNull();

    const mergedState = resolveSmartSearchViewState({
      rawQuery: 'kottu',
      debouncedQuery: 'kottu',
      selectedCategory: ALL_CATEGORY,
      searchQueryState: { currentData: [], isFetching: false, isError: false },
      categoryQueryState: { currentData: undefined, isFetching: false, isError: false },
      supplementalRecipes: getMatchingLocalRecipes({ query: 'kottu', category: ALL_CATEGORY }),
    });
    expect(mergedState.status).toBe('ready');
    expect(mergedState.recipes.map((r) => r.title)).toEqual(['Kottu Roti']);

    // Live API errors must still be surfaced rather than masked by local data.
    const errorState = resolveSmartSearchViewState({
      rawQuery: '',
      debouncedQuery: '',
      selectedCategory: ALL_CATEGORY,
      searchQueryState: { currentData: undefined, isFetching: false, isError: true },
      categoryQueryState: { currentData: undefined, isFetching: false, isError: false },
      supplementalRecipes: getMatchingLocalRecipes({ query: '', category: ALL_CATEGORY }),
    });
    expect(errorState.status).toBe('error');
  });
});
