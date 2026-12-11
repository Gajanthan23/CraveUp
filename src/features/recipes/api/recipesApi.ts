import { mealApi } from '../../../shared/api/mealApi';
import type { RecipeSummary } from '../types';
import { normalizeRecipeListResponse } from '../utils/normalizeRecipes';

export const recipesApi = mealApi.injectEndpoints({
  endpoints: (builder) => ({
    getInitialRecipes: builder.query<RecipeSummary[], void>({
      query: () => 'search.php?s=',
      transformResponse: (response: unknown): RecipeSummary[] =>
        normalizeRecipeListResponse(response),
    }),
  }),
});

export const { useGetInitialRecipesQuery } = recipesApi;
