import type {
  RawTheMealDbMeal,
  RecipeDetails,
  RecipeIngredient,
  RecipeLookupOutcome,
} from '../types';

const MAX_INGREDIENT_SLOTS = 20;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function toOptionalTrimmedString(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function toValidHttpUrl(value: unknown): string | undefined {
  const trimmed = toOptionalTrimmedString(value);
  if (!trimmed) {
    return undefined;
  }

  return /^https?:\/\/\S+$/i.test(trimmed) ? trimmed : undefined;
}

export function isValidMealId(value: unknown): value is string {
  if (typeof value !== 'string') {
    return false;
  }
  return /^\d+$/.test(value.trim());
}

/**
 * Extracts index-matched ingredient and measurement pairs (`strIngredient1`–`20`
 * and `strMeasure1`–`20`). Ignores blank/null ingredient names and preserves valid
 * ingredients whose measurement is missing as `measure: null`.
 */
export function parseRecipeIngredients(raw: Record<string, unknown>): RecipeIngredient[] {
  const ingredients: RecipeIngredient[] = [];

  for (let index = 1; index <= MAX_INGREDIENT_SLOTS; index += 1) {
    const name = toOptionalTrimmedString(raw[`strIngredient${index}`]);
    if (!name) {
      continue;
    }

    const measure = toOptionalTrimmedString(raw[`strMeasure${index}`]) ?? null;
    ingredients.push({ name, measure });
  }

  return ingredients;
}

/**
 * Preserves meaningful instruction paragraphs from TheMealDB `strInstructions`
 * without fabricating numbered steps.
 */
export function parseInstructionParagraphs(rawInstructions: unknown): string[] {
  if (typeof rawInstructions !== 'string') {
    return [];
  }

  return rawInstructions
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);
}

/**
 * Normalizes a single raw TheMealDB detail record.
 * Returns null if required identifiers (`idMeal`, `strMeal`) are missing or blank.
 */
export function normalizeRecipeDetails(raw: unknown): RecipeDetails | null {
  if (!isRecord(raw)) {
    return null;
  }

  const candidate = raw as RawTheMealDbMeal;
  const mealId = toOptionalTrimmedString(candidate.idMeal);
  const title = toOptionalTrimmedString(candidate.strMeal);

  if (!mealId || !title) {
    return null;
  }

  const imageUrl = toValidHttpUrl(candidate.strMealThumb) ?? null;
  const category = toOptionalTrimmedString(candidate.strCategory);
  const cuisine = toOptionalTrimmedString(candidate.strArea);
  const sourceUrl = toValidHttpUrl(candidate.strSource);
  const youtubeUrl = toValidHttpUrl(candidate.strYoutube);

  return {
    mealId,
    title,
    imageUrl,
    ...(category ? { category } : {}),
    ...(cuisine ? { cuisine } : {}),
    ingredients: parseRecipeIngredients(raw),
    instructions: parseInstructionParagraphs(candidate.strInstructions),
    ...(sourceUrl ? { sourceUrl } : {}),
    ...(youtubeUrl ? { youtubeUrl } : {}),
  };
}

/**
 * Normalizes a TheMealDB `lookup.php?i=<mealId>` payload into a discriminated
 * outcome distinguishing legitimate not-found responses from malformed payloads.
 */
export function normalizeRecipeDetailsResponse(
  payload: unknown,
  expectedMealId?: string,
): RecipeLookupOutcome {
  if (!isRecord(payload) || !('meals' in payload)) {
    return { kind: 'malformed' };
  }

  if (payload.meals === null) {
    return { kind: 'not_found' };
  }

  if (!Array.isArray(payload.meals)) {
    return { kind: 'malformed' };
  }

  if (payload.meals.length === 0) {
    return { kind: 'not_found' };
  }

  const normalizedExpectedId = expectedMealId?.trim();
  let sawValidRecord = false;

  for (const entry of payload.meals) {
    const normalized = normalizeRecipeDetails(entry);
    if (!normalized) {
      continue;
    }

    sawValidRecord = true;
    if (!normalizedExpectedId || normalized.mealId === normalizedExpectedId) {
      return { kind: 'found', recipe: normalized };
    }
  }

  return sawValidRecord ? { kind: 'not_found' } : { kind: 'malformed' };
}
