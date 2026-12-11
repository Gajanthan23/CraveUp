import { mealApi } from '../../../shared/api/mealApi';
import type { RecipeLookupOutcome, RecipeSummary } from '../types';
import { normalizeRecipeDetailsResponse } from '../utils/normalizeRecipeDetails';
import { normalizeRecipeListResponse } from '../utils/normalizeRecipes';

export const recipesApi = mealApi.injectEndpoints({
  endpoints: (builder) => ({
    getInitialRecipes: builder.query<RecipeSummary[], void>({
      query: () => 'search.php?s=',
      transformResponse: (response: unknown): RecipeSummary[] =>
        normalizeRecipeListResponse(response),
    }),
    getRecipeDetailsById: builder.query<RecipeLookupOutcome, string>({
      query: (mealId) => `lookup.php?i=${encodeURIComponent(mealId.trim())}`,
      transformResponse: (response: unknown, _meta, mealId): RecipeLookupOutcome =>
        normalizeRecipeDetailsResponse(response, mealId),
    }),
  }),
});

export const { useGetInitialRecipesQuery, useGetRecipeDetailsByIdQuery } = recipesApi;
