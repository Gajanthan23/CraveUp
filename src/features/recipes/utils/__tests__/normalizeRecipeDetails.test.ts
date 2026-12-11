import {
  isValidMealId,
  normalizeRecipeDetailsResponse,
  parseInstructionParagraphs,
  parseRecipeIngredients,
} from '../normalizeRecipeDetails';

describe('parseRecipeIngredients', () => {
  it('pairs strIngredient1-20 with strMeasure1-20, trims whitespace, and skips blank ingredients', () => {
    const ingredients = parseRecipeIngredients({
      strIngredient1: ' soy sauce ',
      strMeasure1: ' 3/4 cup ',
      strIngredient2: '   ',
      strMeasure2: '1 tbsp',
      strIngredient3: null,
      strMeasure3: '2 cups',
      strIngredient4: 'brown sugar',
      strMeasure4: '1/2 cup',
      strIngredient20: 'sesame seeds',
      strMeasure20: '1 tsp',
    });

    expect(ingredients).toEqual([
      { name: 'soy sauce', measure: '3/4 cup' },
      { name: 'brown sugar', measure: '1/2 cup' },
      { name: 'sesame seeds', measure: '1 tsp' },
    ]);
  });

  it('preserves valid ingredients with missing or blank measurements as null without inventing values', () => {
    const ingredients = parseRecipeIngredients({
      strIngredient1: 'Salt',
      strMeasure1: '',
      strIngredient2: 'Black pepper',
      strMeasure2: null,
      strIngredient3: 'Olive oil',
      strMeasure3: '   ',
    });

    expect(ingredients).toEqual([
      { name: 'Salt', measure: null },
      { name: 'Black pepper', measure: null },
      { name: 'Olive oil', measure: null },
    ]);
  });
});

describe('parseInstructionParagraphs', () => {
  it('preserves meaningful paragraphs across CRLF and LF breaks without inventing step numbers', () => {
    const paragraphs = parseInstructionParagraphs(
      '  Preheat oven to 180C.\r\n\r\nMix the soy sauce and water in a bowl.\n\nBake for 30 minutes.  ',
    );

    expect(paragraphs).toEqual([
      'Preheat oven to 180C.',
      'Mix the soy sauce and water in a bowl.',
      'Bake for 30 minutes.',
    ]);
  });

  it('returns an empty array for null or blank instructions', () => {
    expect(parseInstructionParagraphs(null)).toEqual([]);
    expect(parseInstructionParagraphs('   \r\n  ')).toEqual([]);
  });
});

describe('normalizeRecipeDetailsResponse', () => {
  it('normalizes a full matching recipe with valid HTTP(S) links and omits invalid links', () => {
    const outcome = normalizeRecipeDetailsResponse(
      {
        meals: [
          {
            idMeal: '52772',
            strMeal: ' Teriyaki Chicken Casserole ',
            strCategory: ' Chicken ',
            strArea: ' Japanese ',
            strMealThumb: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
            strInstructions: 'First paragraph.\r\n\r\nSecond paragraph.',
            strIngredient1: 'soy sauce',
            strMeasure1: '3/4 cup',
            strIngredient2: 'ginger',
            strMeasure2: '',
            strSource: 'javascript:alert(1)',
            strYoutube: 'https://www.youtube.com/watch?v=4aZr5hZXP_s',
          },
        ],
      },
      '52772',
    );

    expect(outcome).toEqual({
      kind: 'found',
      recipe: {
        mealId: '52772',
        title: 'Teriyaki Chicken Casserole',
        imageUrl: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
        category: 'Chicken',
        cuisine: 'Japanese',
        ingredients: [
          { name: 'soy sauce', measure: '3/4 cup' },
          { name: 'ginger', measure: null },
        ],
        instructions: ['First paragraph.', 'Second paragraph.'],
        youtubeUrl: 'https://www.youtube.com/watch?v=4aZr5hZXP_s',
      },
    });
    if (outcome.kind === 'found') {
      expect(outcome.recipe).not.toHaveProperty('sourceUrl');
    }
  });

  it('returns not_found for null meals, empty arrays, and non-matching meal IDs', () => {
    expect(normalizeRecipeDetailsResponse({ meals: null }, '52772')).toEqual({
      kind: 'not_found',
    });
    expect(normalizeRecipeDetailsResponse({ meals: [] }, '52772')).toEqual({
      kind: 'not_found',
    });
    expect(
      normalizeRecipeDetailsResponse(
        { meals: [{ idMeal: '99999', strMeal: 'Other Meal' }] },
        '52772',
      ),
    ).toEqual({ kind: 'not_found' });
  });

  it('returns malformed for unexpected root payloads or records missing required fields', () => {
    expect(normalizeRecipeDetailsResponse(null, '52772')).toEqual({ kind: 'malformed' });
    expect(normalizeRecipeDetailsResponse({}, '52772')).toEqual({ kind: 'malformed' });
    expect(normalizeRecipeDetailsResponse({ meals: 'unexpected' }, '52772')).toEqual({
      kind: 'malformed',
    });
    expect(
      normalizeRecipeDetailsResponse({ meals: [{ idMeal: '52772', strMeal: '  ' }] }, '52772'),
    ).toEqual({ kind: 'malformed' });
  });
});

describe('isValidMealId', () => {
  it('accepts numeric IDs and rejects blank or non-numeric strings', () => {
    expect(isValidMealId('52772')).toBe(true);
    expect(isValidMealId(' 53322 ')).toBe(true);
    expect(isValidMealId('')).toBe(false);
    expect(isValidMealId('abc')).toBe(false);
    expect(isValidMealId(undefined)).toBe(false);
  });
});
