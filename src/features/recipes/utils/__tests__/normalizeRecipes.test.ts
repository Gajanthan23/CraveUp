import { normalizeRecipeListResponse, normalizeRecipeSummary } from '../normalizeRecipes';

describe('normalizeRecipeSummary', () => {
  it('normalizes a valid TheMealDB meal and trims fields', () => {
    const result = normalizeRecipeSummary({
      idMeal: ' 53322 ',
      strMeal: ' Flan ',
      strCategory: ' Dessert ',
      strArea: ' Uruguayan ',
      strMealThumb: ' https://www.themealdb.com/images/media/meals/sample.jpg ',
    });

    expect(result).toEqual({
      mealId: '53322',
      title: 'Flan',
      category: 'Dessert',
      cuisine: 'Uruguayan',
      thumbnailUrl: 'https://www.themealdb.com/images/media/meals/sample.jpg',
    });
  });

  it('omits missing optional metadata and falls back to null thumbnail for invalid URLs', () => {
    const result = normalizeRecipeSummary({
      idMeal: '52772',
      strMeal: 'Teriyaki Chicken Casserole',
      strCategory: null,
      strArea: '   ',
      strMealThumb: 'not-a-url',
    });

    expect(result).toEqual({
      mealId: '52772',
      title: 'Teriyaki Chicken Casserole',
      thumbnailUrl: null,
    });
    expect(result).not.toHaveProperty('category');
    expect(result).not.toHaveProperty('cuisine');

    expect(
      normalizeRecipeSummary({
        idMeal: '52773',
        strMeal: 'Bare Scheme Meal',
        strMealThumb: 'https://',
      })?.thumbnailUrl,
    ).toBeNull();

    expect(
      normalizeRecipeSummary({
        idMeal: '52774',
        strMeal: 'Whitespace URL Meal',
        strMealThumb: 'https://example.com/bad url.jpg',
      })?.thumbnailUrl,
    ).toBeNull();
  });

  it('returns null when required idMeal or strMeal is missing or blank', () => {
    expect(normalizeRecipeSummary({ idMeal: '', strMeal: 'Flan' })).toBeNull();
    expect(normalizeRecipeSummary({ idMeal: '53322', strMeal: '   ' })).toBeNull();
    expect(normalizeRecipeSummary(null)).toBeNull();
  });
});

describe('normalizeRecipeListResponse', () => {
  it('normalizes { meals: null } and { meals: [] } into empty arrays', () => {
    expect(normalizeRecipeListResponse({ meals: null })).toEqual([]);
    expect(normalizeRecipeListResponse({ meals: [] })).toEqual([]);
  });

  it('handles malformed root payloads safely without throwing', () => {
    expect(normalizeRecipeListResponse(null)).toEqual([]);
    expect(normalizeRecipeListResponse(undefined)).toEqual([]);
    expect(normalizeRecipeListResponse('unexpected')).toEqual([]);
    expect(normalizeRecipeListResponse({})).toEqual([]);
    expect(normalizeRecipeListResponse({ meals: 'invalid' })).toEqual([]);
  });

  it('skips malformed items and deduplicates repeated meal IDs', () => {
    const result = normalizeRecipeListResponse({
      meals: [
        {
          idMeal: '52772',
          strMeal: 'Teriyaki Chicken Casserole',
          strCategory: 'Chicken',
          strArea: 'Japanese',
          strMealThumb: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
        },
        null,
        { idMeal: '', strMeal: 'Missing ID' },
        { idMeal: '52772', strMeal: 'Duplicate Entry' },
        {
          idMeal: '52959',
          strMeal: 'Baked salmon with fennel & tomatoes',
          strCategory: 'Seafood',
          strArea: null,
          strMealThumb: null,
        },
      ],
    });

    expect(result).toEqual([
      {
        mealId: '52772',
        title: 'Teriyaki Chicken Casserole',
        category: 'Chicken',
        cuisine: 'Japanese',
        thumbnailUrl: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
      },
      {
        mealId: '52959',
        title: 'Baked salmon with fennel & tomatoes',
        category: 'Seafood',
        thumbnailUrl: null,
      },
    ]);
  });
});
