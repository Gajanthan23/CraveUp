export type RawTheMealDbMeal = {
  idMeal?: string | null;
  strMeal?: string | null;
  strCategory?: string | null;
  strArea?: string | null;
  strMealThumb?: string | null;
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
