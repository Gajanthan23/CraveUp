import { mealApi } from '../../../shared/api/mealApi';
import { normalizeCategoriesResponse } from '../../search/utils/smartSearch';
import type { RecipeLookupOutcome, RecipeSummary } from '../types';
import { normalizeRecipeDetailsResponse } from '../utils/normalizeRecipeDetails';
import { normalizeRecipeListResponse } from '../utils/normalizeRecipes';

export const recipesApi = mealApi.injectEndpoints({
  endpoints: (builder) => ({
    searchRecipes: builder.query<RecipeSummary[], string>({
      query: (searchTerm) => `search.php?s=${encodeURIComponent(searchTerm.trim())}`,
      transformResponse: (response: unknown): RecipeSummary[] =>
        normalizeRecipeListResponse(response),
    }),
    getCategories: builder.query<string[], void>({
      query: () => 'list.php?c=list',
      transformResponse: (response: unknown): string[] => normalizeCategoriesResponse(response),
    }),
    getRecipesByCategory: builder.query<RecipeSummary[], string>({
      query: (category) => `filter.php?c=${encodeURIComponent(category.trim())}`,
      transformResponse: (response: unknown, _meta, category): RecipeSummary[] =>
        normalizeRecipeListResponse(response, category.trim()),
    }),
    getRecipeDetailsById: builder.query<RecipeLookupOutcome, string>({
      query: (mealId) => `lookup.php?i=${encodeURIComponent(mealId.trim())}`,
      transformResponse: (response: unknown, _meta, mealId): RecipeLookupOutcome =>
        normalizeRecipeDetailsResponse(response, mealId),
    }),
  }),
});

export const {
  useSearchRecipesQuery,
  useGetCategoriesQuery,
  useGetRecipesByCategoryQuery,
  useGetRecipeDetailsByIdQuery,
} = recipesApi;
