export type RawTheMealDbMeal = {
  idMeal?: string | null;
  strMeal?: string | null;
  strCategory?: string | null;
  strArea?: string | null;
  strMealThumb?: string | null;
  strInstructions?: string | null;
  strSource?: string | null;
  strYoutube?: string | null;
  [key: string]: unknown;
};

export type RawTheMealDbMealsResponse = {
  meals: RawTheMealDbMeal[] | null;
};

export type RecipeSummary = {
  mealId: string;
  title: string;
  thumbnailUrl: string | null;
  category?: string;
  cuisine?: string;
};

export type RecipeIngredient = {
  name: string;
  measure: string | null;
};

export type RecipeDetails = {
  mealId: string;
  title: string;
  imageUrl: string | null;
  category?: string;
  cuisine?: string;
  ingredients: RecipeIngredient[];
  instructions: string[];
  sourceUrl?: string;
  youtubeUrl?: string;
};

export type RecipeLookupOutcome =
  | { kind: 'found'; recipe: RecipeDetails }
  | { kind: 'not_found' }
  | { kind: 'malformed' };
