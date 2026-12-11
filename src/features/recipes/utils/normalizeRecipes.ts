import type { RawTheMealDbMeal, RecipeSummary } from '../types';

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

function toValidImageUrl(value: unknown): string | null {
  const trimmed = toOptionalTrimmedString(value);
  if (!trimmed) {
    return null;
  }

  return /^https?:\/\/\S+$/i.test(trimmed) ? trimmed : null;
}

/**
 * Normalizes a single raw TheMealDB meal object into a clean RecipeSummary.
 * Returns null if required identifiers (`idMeal`, `strMeal`) are missing or blank.
 */
export function normalizeRecipeSummary(
  raw: unknown,
  fallbackCategory?: string,
): RecipeSummary | null {
  if (!isRecord(raw)) {
    return null;
  }

  const candidate = raw as RawTheMealDbMeal;
  const mealId = toOptionalTrimmedString(candidate.idMeal);
  const title = toOptionalTrimmedString(candidate.strMeal);

  if (!mealId || !title) {
    return null;
  }

  const category =
    toOptionalTrimmedString(candidate.strCategory) ?? toOptionalTrimmedString(fallbackCategory);
  const cuisine = toOptionalTrimmedString(candidate.strArea);
  const thumbnailUrl = toValidImageUrl(candidate.strMealThumb);

  return {
    mealId,
    title,
    thumbnailUrl,
    ...(category ? { category } : {}),
    ...(cuisine ? { cuisine } : {}),
  };
}

/**
 * Normalizes a TheMealDB list payload (`{ meals: [...] | null }`) safely.
 * - `{ meals: null }` and `{ meals: [] }` normalize to `[]`.
 * - Malformed root shapes and invalid meal items are skipped safely without throwing.
 * - Duplicate meal IDs are deduplicated preserving first-seen order.
 */
export function normalizeRecipeListResponse(
  payload: unknown,
  fallbackCategory?: string,
): RecipeSummary[] {
  if (!isRecord(payload) || !Array.isArray(payload.meals)) {
    return [];
  }

  const seenIds = new Set<string>();
  const recipes: RecipeSummary[] = [];

  for (const item of payload.meals) {
    const normalized = normalizeRecipeSummary(item, fallbackCategory);
    if (!normalized || seenIds.has(normalized.mealId)) {
      continue;
    }
    seenIds.add(normalized.mealId);
    recipes.push(normalized);
  }

  return recipes;
}
