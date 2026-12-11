import { ALL_CATEGORY, normalizeSearchQuery } from '../../search/utils/smartSearch';
import type { RecipeDetails, RecipeSummary } from '../types';

export const LOCAL_RECIPE_ID_PREFIX = 'local-sl-';

export type LocalCuratedRecipe = RecipeDetails & {
  source: 'local';
};

/**
 * Curated local Sri Lankan (Tamil and Sinhala) recipe dataset supplementing live
 * TheMealDB discovery where matching traditional dishes are absent from TheMealDB.
 * Every record uses a unique `local-sl-*` ID and is explicitly marked `source: 'local'`.
 * Images are Wikimedia Commons Creative Commons / Public Domain food photographs.
 */
export const SRI_LANKAN_RECIPES: readonly LocalCuratedRecipe[] = [
  // --- Tamil foods ---
  {
    mealId: 'local-sl-jaffna-crab-curry',
    source: 'local',
    title: 'Jaffna Crab Curry',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Caril_de_caranguejo.jpg',
    category: 'Seafood',
    cuisine: 'Sri Lankan Tamil',
    ingredients: [
      { name: 'Blue swimmer or mud crabs, cleaned and halved', measure: '1 kg' },
      { name: 'Jaffna roasted curry powder', measure: '3 tbsp' },
      { name: 'Thick coconut milk', measure: '1 cup' },
      { name: 'Thin coconut milk', measure: '1 1/2 cups' },
      { name: 'Red shallots, sliced', measure: '10' },
      { name: 'Garlic cloves, crushed', measure: '6' },
      { name: 'Fresh ginger, minced', measure: '1 tbsp' },
      { name: 'Fresh curry leaves', measure: '2 sprigs' },
      { name: 'Drumstick leaves (murunga) or pandan leaf', measure: '1 handful' },
      { name: 'Tamarind pulp', measure: '1 tbsp' },
      { name: 'Fennel seeds', measure: '1 tsp' },
      { name: 'Fenugreek seeds', measure: '1/2 tsp' },
      { name: 'Turmeric powder', measure: '1/2 tsp' },
      { name: 'Coconut oil', measure: '2 tbsp' },
      { name: 'Salt', measure: '1 1/2 tsp' },
    ],
    instructions: [
      'Wash the cleaned crab pieces thoroughly, crack the larger claws gently so the gravy penetrates, and marinate with turmeric powder and half the salt.',
      'Heat coconut oil in a wide clay pot or heavy saucepan over medium heat. Temper the fennel seeds, fenugreek seeds, and curry leaves until fragrant.',
      'Add sliced shallots, crushed garlic, and ginger, sautéing until soft and lightly golden.',
      'Stir in the Jaffna roasted curry powder and cook briefly until aromatic, then pour in the thin coconut milk and tamarind pulp, stirring to form a smooth base.',
      'Bring the gravy to a gentle simmer, add the marinated crab pieces, cover, and cook until the shells turn bright orange-red and the meat is cooked through.',
      'Pour in the thick coconut milk and add the drumstick leaves. Simmer uncovered on low heat for a few minutes until the curry thickens richly, adjust salt, and serve warm with steamed rice or string hoppers.',
    ],
  },
  {
    mealId: 'local-sl-jaffna-kool',
    source: 'local',
    title: 'Jaffna Kool',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Fisheadcurry.JPG/960px-Fisheadcurry.JPG',
    category: 'Seafood',
    cuisine: 'Sri Lankan Tamil',
    ingredients: [
      { name: 'Odiyal (palmyra root) flour', measure: '1 cup' },
      { name: 'Prawns, cleaned', measure: '250 g' },
      { name: 'Crabs, cleaned and halved', measure: '500 g' },
      { name: 'Firm white fish or cuttlefish, cubed', measure: '250 g' },
      { name: 'Long beans, cut into pieces', measure: '100 g' },
      { name: 'Manioc (cassava), cubed', measure: '150 g' },
      { name: 'Jackfruit seeds, peeled and halved', measure: '100 g' },
      { name: 'Spinach or drumstick leaves', measure: '1 cup' },
      { name: 'Tamarind paste', measure: '2 tbsp' },
      { name: 'Roasted chili powder', measure: '2 tbsp' },
      { name: 'Garlic cloves, crushed', measure: '6' },
      { name: 'Turmeric powder', measure: '1/2 tsp' },
      { name: 'Water', measure: '6 cups' },
      { name: 'Salt', measure: '2 tsp' },
    ],
    instructions: [
      'Soak the odiyal flour in 2 cups of water for at least 30 minutes, then strain through a fine cloth or sieve to remove any coarse fibers and set the smooth starchy liquid aside.',
      'Bring the remaining 4 cups of water to a boil in a large pot. Add the cubed manioc and jackfruit seeds with turmeric powder and simmer until nearly tender.',
      'Add the long beans, crab pieces, fish or cuttlefish, and prawns into the simmering broth along with crushed garlic, roasted chili powder, tamarind paste, and salt.',
      'Cook gently until the seafood is cooked through and the broth is deeply spiced and tangy.',
      'Stir the reserved odiyal flour liquid well and pour it slowly into the pot while stirring continuously so no lumps form.',
      'Add the leafy greens and simmer on low heat, stirring often until the kool thickens into a hearty, glossy seafood soup. Serve hot.',
    ],
  },
  {
    mealId: 'local-sl-idiyappam',
    source: 'local',
    title: 'Idiyappam (String Hoppers)',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Idiyappam.jpg/960px-Idiyappam.jpg',
    category: 'Breakfast',
    cuisine: 'Sri Lankan Tamil',
    ingredients: [
      { name: 'Roasted red or white rice flour', measure: '2 cups' },
      { name: 'Boiling water', measure: '1 3/4 cups' },
      { name: 'Salt', measure: '1 tsp' },
      { name: 'Coconut oil (for greasing)', measure: '1 tsp' },
    ],
    instructions: [
      'Place the roasted rice flour in a large heatproof bowl and mix evenly with the salt.',
      'Pour in the boiling water gradually while stirring with a wooden spoon until the flour comes together into a soft, pliable, non-sticky dough. Once cool enough to handle, knead briefly until smooth.',
      'Lightly grease the string hopper mats and fill an idiyappam press fitted with a fine perforated disc.',
      'Squeeze the dough in a circular motion onto each mat to form thin, lacy nested rounds.',
      'Stack the mats in a steamer over boiling water, cover tightly, and steam until the string hoppers are tender and no longer sticky to the touch.',
      'Lift gently off the mats and serve warm with kiri hodi, pol sambol, or curry.',
    ],
  },
  {
    mealId: 'local-sl-dosa',
    source: 'local',
    title: 'Dosa',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Masala_dosa_01.jpg/960px-Masala_dosa_01.jpg',
    category: 'Breakfast',
    cuisine: 'Sri Lankan Tamil',
    ingredients: [
      { name: 'Parboiled rice', measure: '2 cups' },
      { name: 'Whole skinned urad dal (ulundu)', measure: '1/2 cup' },
      { name: 'Fenugreek seeds', measure: '1 tsp' },
      { name: 'Salt', measure: '1 1/2 tsp' },
      { name: 'Water (for soaking and grinding)', measure: '2 cups' },
      { name: 'Vegetable or sesame oil (for cooking)', measure: '2 tbsp' },
    ],
    instructions: [
      'Rinse the parboiled rice, urad dal, and fenugreek seeds well, then soak them in plenty of water for 5 to 6 hours.',
      'Drain and grind the urad dal with cool water until light and airy, then grind the rice into a fine, smooth batter. Combine both in a large bowl, stir in salt, and cover.',
      'Leave the batter in a warm place overnight until naturally fermented, airy, and slightly risen.',
      'Stir the batter gently and adjust with a splash of water to reach a smooth pouring consistency.',
      'Heat a cast-iron tawa or non-stick griddle over medium heat, wipe lightly with oil, and pour a ladleful of batter in the center. Spread swiftly outward in concentric circles into a thin crepe.',
      'Drizzle a few drops of oil around the edges and cook until crisp and golden brown on the underside. Fold and serve hot with sambar and coconut chutney.',
    ],
  },
  {
    mealId: 'local-sl-pongal',
    source: 'local',
    title: 'Pongal',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Ven_pongal_with_sambar_and_chutney.jpg/960px-Ven_pongal_with_sambar_and_chutney.jpg',
    category: 'Breakfast',
    cuisine: 'Sri Lankan Tamil',
    ingredients: [
      { name: 'Raw white rice', measure: '1 cup' },
      { name: 'Split yellow moong dal', measure: '1/2 cup' },
      { name: 'Water', measure: '4 1/2 cups' },
      { name: 'Ghee', measure: '3 tbsp' },
      { name: 'Whole black peppercorns', measure: '1 tsp' },
      { name: 'Cumin seeds', measure: '1 tsp' },
      { name: 'Fresh ginger, finely grated', measure: '1 tbsp' },
      { name: 'Cashew nuts, halved', measure: '2 tbsp' },
      { name: 'Fresh curry leaves', measure: '1 sprig' },
      { name: 'Salt', measure: '1 1/4 tsp' },
    ],
    instructions: [
      'Dry-roast the moong dal in a saucepan over low heat until lightly fragrant without browning. Rinse together with the raw rice and drain.',
      'Combine the rice, roasted moong dal, water, and salt in a heavy pot. Bring to a boil, then simmer covered over low heat until the grains and lentils are very soft and creamy, stirring occasionally.',
      'Heat ghee in a small pan over medium-low heat and fry the cashew nuts until golden brown.',
      'Add whole black peppercorns, cumin seeds, grated ginger, and curry leaves to the ghee, letting them sizzle briefly until aromatic.',
      'Pour the fragrant ghee tempering over the cooked rice and lentil mixture, fold together gently, and serve warm with chutney or sambar.',
    ],
  },
  {
    mealId: 'local-sl-vadai',
    source: 'local',
    title: 'Vadai',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Medu_Vada.JPG/960px-Medu_Vada.JPG',
    category: 'Starter',
    cuisine: 'Sri Lankan Tamil',
    ingredients: [
      { name: 'Whole skinned urad dal (ulundu)', measure: '1 cup' },
      { name: 'Red onion, finely chopped', measure: '1 medium' },
      { name: 'Green chilies, finely chopped', measure: '2' },
      { name: 'Fresh ginger, finely minced', measure: '1 tsp' },
      { name: 'Fresh curry leaves, chopped', measure: '1 sprig' },
      { name: 'Crushed black peppercorns', measure: '1/2 tsp' },
      { name: 'Rice flour', measure: '1 tbsp' },
      { name: 'Salt', measure: '1 tsp' },
      { name: 'Oil for deep frying', measure: '2 cups' },
    ],
    instructions: [
      'Wash the urad dal thoroughly and soak in water for 3 to 4 hours, then drain completely so minimal moisture remains.',
      'Grind the dal using just a few tablespoons of cold water until thick, fluffy, and smooth. Whip briefly with a spoon so the batter holds air.',
      'Fold in the chopped onion, green chilies, minced ginger, curry leaves, crushed peppercorns, rice flour, and salt.',
      'Heat oil in a deep pan over medium heat. Dampen your fingers, take a lemon-sized portion of batter, flatten gently, and press a hole through the center.',
      'Slide carefully into the hot oil and fry in batches, turning until crisp and deep golden brown on both sides. Drain on paper towels and serve hot.',
    ],
  },

  // --- Sinhala foods ---
  {
    mealId: 'local-sl-kiribath',
    source: 'local',
    title: 'Kiribath (Milk Rice)',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Kiribath.jpg/960px-Kiribath.jpg',
    category: 'Breakfast',
    cuisine: 'Sri Lankan Sinhala',
    ingredients: [
      { name: 'Sri Lankan raw white or red kekulu rice', measure: '2 cups' },
      { name: 'Water', measure: '3 1/2 cups' },
      { name: 'Thick coconut milk', measure: '2 cups' },
      { name: 'Salt', measure: '1 1/4 tsp' },
      { name: 'Pandan leaf (rampe), knotted', measure: '1 piece' },
    ],
    instructions: [
      'Rinse the raw rice until the water runs mostly clear and drain well.',
      'Place the rice, water, and pandan leaf in a heavy-bottomed pot. Bring to a boil, then lower the heat and cook covered until the rice is soft and most of the water has been absorbed.',
      'Mix the salt into the thick coconut milk and pour it over the cooked rice. Stir gently over low heat until the coconut milk is fully absorbed and the rice becomes rich and cohesive.',
      'Remove the pandan leaf and transfer the hot milk rice onto a lightly moistened flat dish or banana leaf. Press firmly and evenly to about 2 cm thickness.',
      'Allow to cool briefly so it sets, then slice cleanly into traditional diamond shapes and serve with lunu miris or pol sambol.',
    ],
  },
  {
    mealId: 'local-sl-kottu-roti',
    source: 'local',
    title: 'Kottu Roti',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Chicken_Kottu.jpg/960px-Chicken_Kottu.jpg',
    category: 'Chicken',
    cuisine: 'Sri Lankan Sinhala',
    ingredients: [
      { name: 'Godamba roti or flatbread, finely chopped', measure: '400 g' },
      { name: 'Cooked Sri Lankan chicken curry with gravy', measure: '1 1/2 cups' },
      { name: 'Eggs', measure: '2' },
      { name: 'Carrot, grated or finely julienned', measure: '1 medium' },
      { name: 'Leeks, finely sliced', measure: '1 cup' },
      { name: 'Red onion, sliced', measure: '1 medium' },
      { name: 'Garlic cloves, minced', measure: '4' },
      { name: 'Fresh ginger, minced', measure: '1 tsp' },
      { name: 'Fresh curry leaves', measure: '1 sprig' },
      { name: 'Crushed red chili flakes', measure: '1 tsp' },
      { name: 'Soy sauce', measure: '1 tbsp' },
      { name: 'Vegetable oil', measure: '2 tbsp' },
      { name: 'Salt and black pepper', measure: '1/2 tsp' },
    ],
    instructions: [
      'Heat oil on a large flat griddle or wide wok over high heat. Add sliced onions, garlic, ginger, and curry leaves, stir-frying until fragrant.',
      'Add the grated carrots, sliced leeks, and chili flakes, tossing briskly so the vegetables stay slightly crisp.',
      'Push the vegetables to one side, crack in the eggs, and scramble them until just set before mixing back with the vegetables.',
      'Add the shredded godamba roti, cooked chicken pieces, soy sauce, and spoonfuls of the chicken curry gravy. Toss and chop briskly together so the flatbread absorbs the spiced gravy evenly.',
      'Season with salt and black pepper, stir-fry until steaming hot, and serve immediately with extra curry gravy on the side.',
    ],
  },
  {
    mealId: 'local-sl-pol-sambol',
    source: 'local',
    title: 'Pol Sambol',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Pol_Sambol.jpg/960px-Pol_Sambol.jpg',
    category: 'Side',
    cuisine: 'Sri Lankan Sinhala',
    ingredients: [
      { name: 'Freshly grated coconut', measure: '2 cups' },
      { name: 'Red shallots, finely sliced', measure: '6' },
      { name: 'Red chili flakes or chili powder', measure: '1 1/2 tbsp' },
      { name: 'Fresh lime juice', measure: '2 tbsp' },
      { name: 'Maldive fish flakes (optional)', measure: '1 tbsp' },
      { name: 'Freshly cracked black pepper', measure: '1/2 tsp' },
      { name: 'Salt', measure: '1 tsp' },
    ],
    instructions: [
      'Grind or pound the sliced shallots, chili flakes, Maldive fish flakes (if using), black pepper, and salt together in a mortar and pestle until bruised and aromatic.',
      'Add the freshly grated coconut and gently pound or rub everything together by hand so the coconut takes on a vibrant orange-red hue without turning pasty.',
      'Squeeze in the fresh lime juice, toss thoroughly, taste for salt and tang, and serve fresh alongside rice, hoppers, string hoppers, or kiribath.',
    ],
  },
  {
    mealId: 'local-sl-ambul-thiyal',
    source: 'local',
    title: 'Ambul Thiyal',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Meen_curry_2_%28cropped%29.JPG/960px-Meen_curry_2_%28cropped%29.JPG',
    category: 'Seafood',
    cuisine: 'Sri Lankan Sinhala',
    ingredients: [
      { name: 'Firm tuna or bonito fillets, cubed', measure: '750 g' },
      { name: 'Dried goraka (garcinia cambogia) segments', measure: '6 pieces' },
      { name: 'Freshly ground black pepper', measure: '2 tbsp' },
      { name: 'Roasted Sri Lankan curry powder', measure: '1 tbsp' },
      { name: 'Chili powder', measure: '1 tsp' },
      { name: 'Garlic cloves', measure: '5' },
      { name: 'Fresh ginger', measure: '1 tbsp' },
      { name: 'Fresh curry leaves', measure: '2 sprigs' },
      { name: 'Pandan leaf (rampe)', measure: '1 piece' },
      { name: 'Cinnamon stick', measure: '1 small piece' },
      { name: 'Salt', measure: '1 1/2 tsp' },
      { name: 'Water', measure: '1 cup' },
    ],
    instructions: [
      'Soak the dried goraka pieces in warm water until soft, then grind them with the black pepper, garlic, ginger, chili powder, curry powder, and salt into a thick dark spice paste.',
      'Coat the firm tuna cubes evenly with the goraka-pepper paste and let rest briefly so the flavors infuse.',
      'Line the bottom of a clay pot or heavy saucepan with the curry leaves, pandan leaf, and cinnamon stick, then arrange the coated fish pieces in a single layer on top.',
      'Pour water gently down the side of the pot, cover tightly, and simmer over low heat without stirring roughly (swirl the pot gently instead to keep the fish cubes intact).',
      'Cook slowly until the liquid reduces into a thick, dark, tangy glaze clinging to the fish. Serve with steamed rice and pol sambol.',
    ],
  },
  {
    mealId: 'local-sl-kokis',
    source: 'local',
    title: 'Kokis',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Kokis.JPG/960px-Kokis.JPG',
    category: 'Dessert',
    cuisine: 'Sri Lankan Sinhala',
    ingredients: [
      { name: 'Rice flour', measure: '2 cups' },
      { name: 'Thick coconut milk', measure: '1 1/2 cups' },
      { name: 'Egg', measure: '1' },
      { name: 'Turmeric powder', measure: '1/2 tsp' },
      { name: 'Salt', measure: '1/2 tsp' },
      { name: 'Sugar (optional)', measure: '1 tsp' },
      { name: 'Coconut oil for deep frying', measure: '2 cups' },
    ],
    instructions: [
      'Whisk the rice flour, turmeric powder, salt, and sugar together in a mixing bowl.',
      'Beat in the egg and gradually pour in the thick coconut milk, whisking until the batter is completely smooth and coats the back of a spoon without lumps.',
      'Heat coconut oil in a deep pan over medium heat and place the metal kokis mould directly inside the hot oil to preheat.',
      'Lift the hot mould, shake off excess oil, and dip it three-quarters of the way into the batter so the top edge stays uncovered.',
      'Lower the batter-coated mould into the hot oil; once the kokis begins to firm, gently shake or loosen it with a skewer so it slips off the mould.',
      'Fry until crisp and lightly golden, drain on paper towels, and cool completely before storing in an airtight container.',
    ],
  },
  {
    mealId: 'local-sl-hoppers',
    source: 'local',
    title: 'Hoppers (Appa)',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Appam_-_%E0%AE%85%E0%AE%AA%E0%AF%8D%E0%AE%AA%E0%AE%AE%E0%AF%8D.jpg/960px-Appam_-_%E0%AE%85%E0%AE%AA%E0%AF%8D%E0%AE%AA%E0%AE%AE%E0%AF%8D.jpg',
    category: 'Breakfast',
    cuisine: 'Sri Lankan Sinhala',
    ingredients: [
      { name: 'Raw white rice flour', measure: '2 cups' },
      { name: 'Thick coconut milk', measure: '1 cup' },
      { name: 'Warm water', measure: '1 1/2 cups' },
      { name: 'Instant dry yeast', measure: '1 tsp' },
      { name: 'Sugar', measure: '1 tbsp' },
      { name: 'Salt', measure: '1 tsp' },
      { name: 'Cooked rice (optional, blended smooth)', measure: '1/4 cup' },
    ],
    instructions: [
      'Dissolve the yeast and sugar in half a cup of warm water and let stand until frothy.',
      'Whisk the rice flour, blended cooked rice (if using), yeast mixture, and remaining warm water into a smooth batter. Cover and leave in a warm spot to ferment until bubbly.',
      'Just before cooking, stir in the thick coconut milk and salt until the batter reaches a light pouring consistency.',
      'Heat a seasoned hopper pan (appachatti) over medium-low heat and wipe lightly with an oiled cloth.',
      'Pour a ladleful of batter into the center and immediately tilt and swirl the pan in one smooth circle so a thin lacy rim forms around a thicker soft center.',
      'Cover with a lid and cook until the edges are crisp and golden brown and the center is set. Lift out carefully and serve warm with lunu miris or curry.',
    ],
  },
];

export function isLocalRecipeId(mealId: unknown): mealId is string {
  return typeof mealId === 'string' && mealId.trim().startsWith(LOCAL_RECIPE_ID_PREFIX);
}

export function toRecipeSummary(recipe: LocalCuratedRecipe): RecipeSummary {
  return {
    mealId: recipe.mealId,
    title: recipe.title,
    thumbnailUrl: recipe.imageUrl,
    ...(recipe.category ? { category: recipe.category } : {}),
    ...(recipe.cuisine ? { cuisine: recipe.cuisine } : {}),
  };
}

export function getAllLocalRecipeSummaries(): RecipeSummary[] {
  return SRI_LANKAN_RECIPES.map(toRecipeSummary);
}

export function getLocalRecipeDetailsById(mealId: string): RecipeDetails | null {
  const normalized = mealId.trim();
  const match = SRI_LANKAN_RECIPES.find((item) => item.mealId === normalized);
  if (!match) {
    return null;
  }

  return {
    mealId: match.mealId,
    title: match.title,
    imageUrl: match.imageUrl,
    ...(match.category ? { category: match.category } : {}),
    ...(match.cuisine ? { cuisine: match.cuisine } : {}),
    ingredients: match.ingredients,
    instructions: match.instructions,
    ...(match.sourceUrl ? { sourceUrl: match.sourceUrl } : {}),
    ...(match.youtubeUrl ? { youtubeUrl: match.youtubeUrl } : {}),
  };
}

export function getMatchingLocalRecipes(params: {
  query: string;
  category: string;
}): RecipeSummary[] {
  const normalizedQuery = normalizeSearchQuery(params.query).toLowerCase();
  const normalizedCategory = params.category.trim();
  const filterByCategory =
    normalizedCategory.length > 0 &&
    normalizedCategory.toLowerCase() !== ALL_CATEGORY.toLowerCase();

  return SRI_LANKAN_RECIPES.filter((recipe) => {
    if (filterByCategory && recipe.category?.toLowerCase() !== normalizedCategory.toLowerCase()) {
      return false;
    }

    if (normalizedQuery.length === 0) {
      return true;
    }

    const haystack = [recipe.title, recipe.cuisine ?? '', recipe.category ?? '']
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  }).map(toRecipeSummary);
}

export function mergeRecipesWithLocal(
  apiRecipes: RecipeSummary[],
  localRecipes: RecipeSummary[],
): RecipeSummary[] {
  const seen = new Set<string>();
  const merged: RecipeSummary[] = [];

  for (const item of [...localRecipes, ...apiRecipes]) {
    if (seen.has(item.mealId)) {
      continue;
    }
    seen.add(item.mealId);
    merged.push(item);
  }

  return merged;
}
