# CraveUp — Screen Specifications

> **Design Status:** Phase 02.5 – Phase 02.8 screen design contracts aligned with [design-system.md](./design-system.md), [component-specifications.md](./component-specifications.md), [navigation.md](./navigation.md), and `DEC-001`–`DEC-005`. These are pre-implementation design specifications only; **no React Native screens, Redux slices, storage services, or API integrations have been implemented yet**.

---

## Shared Authentication Screen Rules

- **Design System Reuse:** All surfaces, text, borders, states, and icons use the finalized Light and Dark semantic tokens from [design-system.md](./design-system.md) (`primary #BA4828` / `#F28A65`, `background #FAF7F2` / `#171512`, `onPrimary #FFFFFF` / `#171512`, `borderInteractive`, Feather icons only).
- **Layout & Keyboard Ergonomics:** Both screens render inside `ScreenContainer` (`scrollable`, `keyboardAware`, `screenPaddingHorizontal: 20`) with `SafeAreaView` insets, `KeyboardAvoidingView`, and `keyboardShouldPersistTaps="handled"` so software keyboards never obscure active inputs or submit actions.
- **Touch Targets & Scaling:** All buttons (`minHeight: 52`), inputs (`minHeight: 52`), back actions, password visibility toggles, and links satisfy ≥ `48 × 48` pt/dp minimum interactive targets and preserve native accessibility font scaling with always-visible input labels.
- **Scope Discipline:** No non-functional social login buttons (Google/Apple/Facebook) and no non-functional "Forgot password?" links are included.

---

## 1. Login Screen (`AuthStack.Login`)

### 1.1 Purpose & Layout Structure

Authenticates users against DummyJSON (`POST /auth/login`) and transitions verified sessions into `MainStack`.

Vertical content hierarchy (top to bottom, `sectionSpacing: 24`, form field gap `16`):

1. **Brand Header:** `CraveUp` wordmark (`display`, `32/700`, terracotta accent on `"Up"`) and tagline `"Discover. Cook. Enjoy."` (`bodySmall`, `textSecondary`), optionally paired with a restrained, compact culinary photography header band (`imagePlaceholder` fallback, `cardRadius: 16`, no decorative overlays or fabricated ratings).
2. **Welcome Intro:** Heading `"Welcome back"` (`h1`, `28/700`) and concise supporting text (`body`, `textSecondary`).
3. **Contextual Notice Banner *(conditional)*:** Maps the optional predefined `route.params?.notice` (`LoginNoticeCode`: `'registration_simulated' | 'session_expired'`) to static UI copy — rendering a `successSurface`/`success` banner after simulated registration or an `errorSurface`/`error` banner after an expired session. Never accepts credentials, tokens, or private user data via route params.
4. **Login Form (`AppTextInput`):**
   - **Username:** Visible label `"Username"`, `autoCapitalize="none"`, `autoCorrect={false}`, `returnKeyType="next"`, `textContentType="username"`.
   - **Password:** Visible label `"Password"`, `secureTextEntry` toggled via trailing Feather `eye` / `eye-off` button (`48 × 48` hit area), `returnKeyType="done"`, `textContentType="password"`.
5. **Form-Level Error Banner *(conditional)*:** `errorSurface` panel with Feather `alert-circle` (`20`, `error`) for invalid credentials or network failures.
6. **Primary Action:** Full-width `AppButton` (`variant="primary"`, label `"Sign in"`, `minHeight: 52`).
7. **Demo Account Helper Card:** Restrained `surfaceSubtle` card (`border` hairline, `cardRadius: 16`, Feather `info` icon) clearly presenting supported DummyJSON demo credentials (e.g., `emilys` / `emilyspass` — verified during Phase 04 against live DummyJSON docs) so examiners and users can test real login smoothly.
8. **Secondary Navigation:** Inline `"New to CraveUp?"` prompt with `"Create account"` `AppButton` (`variant="ghost"`, `minHeight: 48`) navigating to `Register`.

### 1.2 Login Validation Rules (`AUTH-03`)

- **Username:** Required and non-blank (`username.trim().length > 0`). Trimmed before validation and submission.
- **Password:** Required and non-empty (`password.length > 0`).
- **Explicit Login Constraints:**
  - Do **not** impose registration password-complexity rules (such as minimum 8 characters) on the Login form, since existing DummyJSON accounts may have different password lengths/rules.
  - Do **not** automatically trim leading/trailing spaces on passwords.

### 1.3 Login Interaction States

| State | Visual & Interactive Behaviour |
| :--- | :--- |
| **Default** | Clean inputs (`borderInteractive`), `"Sign in"` primary button enabled, Demo Account helper card visible, `"Create account"` link active. |
| **Focused Input** | Active `AppTextInput` border switches to `2px` `focusBorder` (`primary`); keyboard opens without hiding active field or submit button. |
| **Field Validation Errors** | Invalid fields show `1.5px` `error` border and inline `bodySmall` `error` text directly beneath each offending field; API call is not dispatched. |
| **Submitting** | `"Sign in"` button switches to loading spinner (`"Signing in..."`, `aria-busy` / `accessibilityState.busy`); inputs, visibility toggle, and `"Create account"` link are disabled to prevent duplicate requests. |
| **Invalid Credentials** | Loading stops; `errorSurface` banner renders clear copy (e.g., *"Invalid username or password. Please check your details and try again."*) while keeping inputs editable and preserving entered username. |
| **Network / API Error** | Loading stops; `errorSurface` banner renders connectivity-specific copy with Feather `wifi-off` / `alert-circle` (distinguished from invalid credentials) so user can tap `"Sign in"` to retry. |
| **Successful Authentication Transition** | Real `accessToken` is written exclusively to **Expo SecureStore** (`DEC-003`), Redux auth state hydrates user profile, and `RootNavigator` unmounts `AuthStack` and mounts `MainStack` (`MainTabs` → `Home`). |

---

## 2. Registration Screen (`AuthStack.Register`)

### 2.1 Purpose & Layout Structure

Provides a validated simulated registration workflow powered by DummyJSON `POST /users/add` while maintaining full transparency about DummyJSON's non-persistence (`DEC-003`).

Vertical scrollable hierarchy (top to bottom, `screenPaddingHorizontal: 20`, field gap `16`):

1. **Header Bar:** Back button (`48 × 48` target, Feather `arrow-left`, `accessibilityLabel="Back to Login"`) returning to `Login`.
2. **Screen Heading:** `"Create account"` (`h1`, `28/700`) and concise supporting text (`body`, `textSecondary`).
3. **Simulated Registration Notice:** Compact `surfaceSubtle` info banner (`border`, Feather `info` icon `20`) stating upfront that registration is simulated using DummyJSON and newly registered accounts are not permanently stored; real sign-in uses supported DummyJSON credentials.
4. **Registration Form (`AppTextInput`, all labels visible):**
   - **First name** (`autoCapitalize="words"`)
   - **Last name** (`autoCapitalize="words"`)
   - **Username** (`autoCapitalize="none"`, `autoCorrect={false}`)
   - **Email** (`keyboardType="email-address"`, `autoCapitalize="none"`, `autoCorrect={false}`)
   - **Password** (`secureTextEntry`, trailing Feather `eye` / `eye-off` toggle)
   - **Confirm password** (`secureTextEntry`, trailing Feather `eye` / `eye-off` toggle)
5. **API Error / Simulated Success Banner *(conditional)*:**
   - Error banner (`errorSurface` / `error`) if `POST /users/add` fails.
   - Simulated success confirmation (`successSurface` / `success`, Feather `check-circle`) reiterating that registration was simulated and is not persisted by DummyJSON, with direct action to return to Login.
6. **Primary Action:** Full-width `AppButton` (`variant="primary"`, label `"Create account"`, `minHeight: 52`).
7. **Return to Login:** `"Already have an account? Sign in"` ghost action (`minHeight: 48`) navigating back to `Login`.

### 2.2 Proposed Registration Validation Rules *(Proposed Application Rules)*

> **Classification Note:** The field constraints below are **proposed application validation rules** designed to satisfy `AUTH-03` cleanly during Phase 04 implementation.

| Field | Proposed Validation Rule | Example Inline Error |
| :--- | :--- | :--- |
| **First name** | Required, non-blank (`trim().length > 0`) | `"First name is required."` |
| **Last name** | Required, non-blank (`trim().length > 0`) | `"Last name is required."` |
| **Username** | Required; trimmed length `3–30` characters | `"Username must be between 3 and 30 characters."` |
| **Email** | Required; valid email format (`^[^\s@]+@[^\s@]+\.[^\s@]+$`) | `"Enter a valid email address."` |
| **Password** | Required; minimum `8` characters (do not auto-trim) | `"Password must be at least 8 characters."` |
| **Confirm password** | Required; must match Password exactly | `"Passwords do not match."` |

### 2.3 Registration Interaction States (`DEC-003`)

| State | Visual & Interactive Behaviour |
| :--- | :--- |
| **Default** | All six fields empty with visible labels, simulated registration limitation notice visible, `"Create account"` enabled. |
| **Focused Input** | Active field switches to `2px` `focusBorder`; scrollable `KeyboardAvoidingView` keeps focused input and next control accessible. |
| **Validation Errors** | Invalid fields highlight with `1.5px` `error` border and inline `bodySmall` error messages below each field; `POST /users/add` is blocked. |
| **Submitting** | `"Create account"` displays loading spinner (`"Creating account..."`); inputs and back/login links disabled while `POST /users/add` is in flight. |
| **API Error** | Loading stops; `errorSurface` banner shows clear network/API failure message while preserving entered values for easy retry. |
| **Successful Simulated Registration** | `POST /users/add` succeeds; **no artificial token** and **no fake authenticated session** are created (`DEC-003`). `successSurface` banner confirms simulated registration and clearly restates DummyJSON's non-persistence limitation. |
| **Return to Login** | User is returned to `AuthStack.Login` (automatically after confirmation or via `"Continue to Sign in"` CTA) with `{ notice: 'registration_simulated' }` reminding them to sign in using supported DummyJSON credentials. |

---

## 3. Home Screen (`MainTabs.Home`)

### 3.1 Purpose & Layout Structure

Primary recipe discovery and Smart Search tab rendered inside `MainTabs` (`Home`, `Favourites`, `Profile`).

Vertical layout hierarchy inside `ScreenContainer` (`padded: true`, owning a single `FlatList` with `ListHeaderComponent` so the search header scrolls naturally with the collection):

1. **Brand & User Header:** Compact row displaying the `CraveUp` wordmark (`h2`, `22/600`, terracotta accent on `"Up"`) and authenticated user greeting (`"Hi, <firstName>"`, `bodySmall`, `textSecondary`), followed by the discovery heading `"What are you craving?"` (`h1`, `28/700`).
2. **SearchBar (`SEARCH-01`):** Full-width editorial search input (`minHeight: 52`, `inputRadius: 12`, leading Feather `search`, conditional trailing clear `x` button ≥ `48 × 48` when `rawQuery.length > 0`).
3. **Category Filter Chips (`SEARCH-02`):** Horizontally scrollable `FilterChip` strip (`minHeight: 48`, `gap: 8`) starting with **`"All"` selected by default**, followed by real category names fetched from TheMealDB (`GET /list.php?c=list` or `GET /categories.php`). No horizontal viewport overflow on compact phones.
4. **Results SectionHeader:** Displays contextual title (e.g., `"Discover Recipes"`, `"Seafood Recipes"`, `"Results for \"salmon\""`, or `"Salmon in Seafood"`) and actual item count (e.g., `"8 recipes"`) **only when displayed results correspond to the current settled query**.
5. **Responsive Recipe Collection (`FlatList`):**
   - **Compact / Regular Portrait Mobile (`< 600` pt/dp):** Single-column full-width `RecipeCard` stack (`cardGap: 12`).
   - **Wider Viewports (`≥ 600` pt/dp):** Responsive two-column `RecipeCard` grid (`numColumns={2}`, `cardGap: 12`).
   - Tapping a card navigates via `navigation.navigate('RecipeDetails', { mealId })` passing **only** `{ mealId: string }`.
   - *Optional UX Enhancement (not compulsory):* Lightweight pull-to-refresh (`RefreshControl`) may be added during Phase 06 to re-run the active query cleanly.
6. **Bottom Tab Navigation:** Persistent `MainTabs` bar with Feather icons (`Home` active in `primary`, `Favourites`, `Profile`), ≥ `48`-unit targets, and safe-area bottom inset.
7. **Explicit Scope Restraint:** No promotional hero carousels, ordering/cart controls, star ratings, cooking times, or calorie/nutrition badges unsupported by TheMealDB.

### 3.2 RecipeCard Behaviour on Home

Follows the `RecipeCard` contract in [component-specifications.md](./component-specifications.md#4-recipecard):

- **API Payload Awareness:** Full results from `search.php?s=...` display `strCategory` and `strArea` (e.g., `"Seafood · Japanese"`). Summary results from `filter.php?c=<category>` omit `strArea` and display the active category label cleanly without firing per-card `lookup.php` detail requests or inventing missing fields.
- **Photography & Failure Handling:** `16:10` `resizeMode="cover"` thumbnails over `imagePlaceholder`; missing/failed images fall back to a centered Feather `image` icon (`24`, `textSecondary`).
- **Favourite Isolation:** `FavouriteButton` (`48 × 48`, Feather `heart`) sits as a non-nested sibling to the card `Pressable` so saving/unsaving never triggers `RecipeDetails` navigation; long titles wrap up to 2 lines cleanly without colliding with the favourite slot.

### 3.3 Smart Search Interaction Design (`DEC-002`)

| Aspect | Specification |
| :--- | :--- |
| **Input & Normalization** | `rawQuery` updates immediately on every keystroke for zero typing lag. Trimmed empty or whitespace-only text (`rawQuery.trim() === ''`) is normalized to `""` (treated as no search). |
| **Debounce (`400 ms`)** | A `400 ms` debounce updates `debouncedQuery` from `rawQuery.trim()`. Tapping the clear (`x`) button immediately resets both `rawQuery` and `debouncedQuery` to `""` without waiting 400 ms. |
| **Query Routing** | 1) `debouncedQuery === '' && category === 'All'` → `GET /search.php?s=` (default discovery subset; free API is not a complete paginated catalogue).<br/>2) `debouncedQuery === '' && category !== 'All'` → `GET /filter.php?c=<category>`.<br/>3) `debouncedQuery !== ''` → `GET /search.php?s=<debouncedQuery>`, then filter returned meals client-side by `strCategory === category` when `category !== 'All'`. |
| **Category Chip Responsiveness** | Tapping a category chip while `debouncedQuery !== ''` immediately re-filters the active name-search results locally without triggering a new name-search network request. Tapping a chip while `debouncedQuery === ''` switches cleanly between `filter.php` and default `search.php?s=`. |
| **Null & Error Separation** | `transformResponse` normalizes TheMealDB `meals: null` into `[]`. Rejected network/HTTP errors (`isError`) render `ErrorState` + Retry — clearly separated from legitimate zero-match `[]` results (`EmptyState`). |
| **Recovery Actions** | `SearchBar` provides clear-search (`x`) to reset text only; `EmptyState` (no results) provides one-tap `"Clear Search & Filters"` resetting both search text and active category to `"All"`. |

#### Stale-Result Protection (`currentData`, `isFetching`, and `rawQuery` vs. `debouncedQuery`)

Neither a `400 ms` debounce nor RTK Query caching alone automatically prevents every stale-UI scenario:

1. **Pending Debounce Gap (`isDebouncing = rawQuery.trim() !== debouncedQuery`):** Immediately after the user edits text, the previous query's results are still in memory while the 400 ms timer is counting down. Never relabel old cards or old result counts under the new `rawQuery` string; show a subtle pending/searching indicator or keep labels bound strictly to settled results until the debounced query resolves.
2. **In-Flight Argument Transition (`currentData` vs. `data`):** In RTK Query hooks (`useSearchMealsQuery`, `useGetMealsByCategoryQuery`), `data` retains the *previous* argument's cached payload while a new argument is loading, whereas **`currentData`** is `undefined` until the exact active argument resolves. Home must derive displayed recipes from **`currentData`** (not `data`): whenever `currentData === undefined && isFetching`, render the search-loading state rather than showing old meals under a new search heading or category chip.
3. **Rapid Query Verification:** Phase 06 implementation and QA must explicitly verify rapid text edits and fast category switching to confirm older responses never overwrite newer results.

### 3.4 Home Screen-State Matrix

| # | State | Condition | UI Presentation & Recovery |
| :-: | :--- | :--- | :--- |
| 1 | **Initial Loading** | First Home load with no settled `currentData` (`isLoading`) | `SearchBar` and header remain anchored; centered `LoadingState` (`"Loading recipes..."`) occupies the list region. |
| 2 | **Default Recipe Results** | `debouncedQuery === ''`, `category === 'All'`, `currentData.length > 0` | `"All"` chip active; `SectionHeader` (`"Discover Recipes"` + count); responsive `RecipeCard` list. |
| 3 | **Debouncing / Search Pending** | `rawQuery.trim() !== debouncedQuery` | Subtle inline pending indicator (`SearchBar` or results status caption `"Searching..."`); never displays a misleading new query heading over old cards. |
| 4 | **Search Loading** | `isFetching && currentData === undefined` for active search/category | Search bar and category chips stay interactive; compact `LoadingState` replaces stale cards until exact `currentData` resolves. |
| 5 | **Search Results** | `debouncedQuery !== ''`, `category === 'All'`, `currentData.length > 0` | `SectionHeader` shows query + count; cards display full `strCategory` / `strArea` metadata; clear (`x`) available. |
| 6 | **Selected Category Results** | `debouncedQuery === ''`, `category !== 'All'`, `currentData.length > 0` | Active category chip highlighted (`selectedChipBackground` / `selectedChipText`); summary cards show active category label cleanly. |
| 7 | **Combined Search & Category** | `debouncedQuery !== ''`, `category !== 'All'`, filtered `currentData.length > 0` | Both search text and active chip visibly set; `SectionHeader` shows `"<query> in <category>"` + filtered count. |
| 8 | **No Matching Recipes** | Settled query (`debouncedQuery !== ''` or `category !== 'All'`) yields `0` items | `EmptyState` (`search` icon, active query/category copy, one-tap `"Clear Search & Filters"` button restoring default list). |
| 9 | **Empty Default Collection** | Settled default discovery (`''` + `'All'`) returns `0` items without error | `EmptyState` (`book-open` icon, `"No recipes available right now"`, `"Refresh"` action calling `refetch()`). |
| 10 | **Network / API Error & Retry** | Active query rejects (`isError`) | `ErrorState` (`wifi-off` / `alert-circle` icon, plain-language connectivity message, `"Try Again"` button calling `refetch()`); clearly distinct from Empty/No-Results. |
| 11 | **Failed Recipe Image** | Card `strMealThumb` missing or triggers `onError` | Card stays intact; `16:10` image slot renders `imagePlaceholder` with centered Feather `image` icon (`24`, `textSecondary`). |
| 12 | **Favourite Persistence Failure** | `AsyncStorage` write rejects during `FavouriteButton` toggle | Do not report a persistent save; roll back to last persisted state (or mark unsaved with Retry) and display a clear inline `errorSurface` notice so UI and storage remain truthful and consistent. |

---

## 4. Recipe Details Screen (`MainStack.RecipeDetails`)

### 4.1 Purpose & Layout Structure

Displays complete, independently fetched recipe details in a **continuous vertical scrolling** editorial layout with clearly separated **Ingredients** and **Instructions** sections (no redundant sub-tabs or internal section navigation).

Vertical layout hierarchy inside `ScreenContainer` (`scrollable: true`, safe-area-aware):

1. **Navigation Header (Safe-Area Aware):** Top bar anchored cleanly below the top safe area containing an accessible Feather `arrow-left` back button (`48 × 48` target, `accessibilityLabel="Go back"`) on the left and a sibling `FavouriteButton` (`48 × 48`, Feather `heart`) on the right. Bottom tabs are hidden because `RecipeDetails` lives on `MainStack` outside `MainTabs`.
2. **Hero Recipe Image:** Full-width `4:3` (or `16:10` on wider viewports) authentic TheMealDB photograph (`resizeMode="cover"`, `cardRadius: 16` or full-bleed top frame) over `imagePlaceholder`. If `imageUrl` is null or `onError` fires, renders a centered Feather `image` icon (`24`, `textSecondary`) with fallback copy inside `imagePlaceholder`.
3. **Title & Factual Metadata:** Dish title (`h2`, `22/600`, wraps cleanly across multiple lines without clipping) followed by optional `category` and `cuisine` (`strArea`) pills/subtitle rendered **only when supplied** by TheMealDB.
4. **Favourite Persistence Notice *(conditional)*:** Non-blocking inline `errorSurface`/`error` notice if `AsyncStorage` fails while persisting a favourite toggle.
5. **Ingredients Section:** `SectionHeader` (`"Ingredients"` + item count when present) followed by structured two-column rows (`surface` card with subtle `border` dividers) pairing each ingredient name (`flex: 1`, `body`, `textPrimary`) with its corresponding measurement (`textSecondary`, right-aligned on wide rows or cleanly wrapped beneath/beside on narrow screens so long ingredient and measurement strings never overflow horizontally).
6. **Instructions Section:** `SectionHeader` (`"Instructions"`) followed by preserved meaningful paragraphs rendered in comfortable `body` typography (`16/400`, `lineHeight: 24`, paragraph gap `12–16`).
7. **Optional Source Link:** Shown only when `sourceUrl` is a valid `http:` or `https:` URL returned by TheMealDB; styled as a secondary/ghost `AppButton` with Feather `external-link` (`minHeight: 48`) opening the URL externally via `Linking.openURL`.
8. **Explicit Scope Restraint:** Never invent cooking times, calories, ratings, difficulty levels, nutritional values, or serving sizes; do not add cooking timers, shopping lists, meal planners, or social sharing feeds.

### 4.2 Navigation & Data Contracts (`DEC-001`, `NAV-05`, `API-04`)

- **Route Contract:** Strictly `RecipeDetails: { mealId: string }` on `MainStack`, reachable from both `Home` and `Favourites`. Bottom tabs stay hidden; native back navigation returns directly to the originating tab without resetting tab state.
- **Endpoint & Caching:** Independently requests `GET https://www.themealdb.com/api/json/v1/1/lookup.php?i=<mealId>` via RTK Query (`useGetMealByIdQuery(mealId, { skip: !isValidMealId })`). RTK Query may reuse a valid cached entry for the same `mealId` without re-fetching unnecessarily.
- **Error & Edge-Case Distinction:**

| Condition | Classification | Planned Handling |
| :--- | :--- | :--- |
| Missing, blank, or non-numeric `mealId` | Invalid / Missing ID | Skip API request; render **Recipe Not Found** state with Go Back button. |
| `{ meals: null }`, `{ meals: [] }`, or no returned record with `idMeal === mealId` | Legitimate Not Found | Render **Recipe Not Found** `EmptyState` (`book-open` icon, `"Recipe not found"`, Go Back action) — distinct from network errors. |
| Non-object JSON or missing required `idMeal` / `strMeal` | Unexpected Malformed Payload | Treat as data error (not legitimate not-found); render `ErrorState` explaining unexpected data format with Retry and Go Back. |
| Offline, timeout, DNS, or HTTP `5xx` failure | Temporary Network / API Error | Render `ErrorState` (`wifi-off` / `alert-circle` icon) with working **Retry** (`refetch()`) and Go Back. |
| Missing optional fields (`strCategory`, `strArea`, `strSource`, empty ingredients/instructions) | Partial Valid Recipe | Render available fields cleanly; omit absent metadata/source; display concise missing-ingredients or missing-instructions fallback notices where applicable. |

### 4.3 Recipe Normalization Contract (Documentation Only — Planned for Phase 07)

```ts
// Documentation-only normalized model (planned implementation: Phase 07)
export type RecipeIngredient = {
  name: string;
  measure: string | null;
};

export type NormalizedRecipeDetails = {
  id: string;
  name: string;
  imageUrl: string | null;
  category?: string;
  cuisine?: string;
  ingredients: RecipeIngredient[];
  instructions: string[];
  sourceUrl?: string;
};
```

- **Ingredient & Measurement Rules (`strIngredient1`–`20` & `strMeasure1`–`20`):**
  1. Iterate indices `1` through `20`, strictly preserving index-matched `(strIngredientN, strMeasureN)` pairings.
  2. Ignore any slot where `strIngredientN` is `null`, `undefined`, or whitespace-only after trimming.
  3. Trim leading and trailing whitespace from both ingredient names and measurements.
  4. Preserve valid ingredients whose corresponding measurement is `null`, `undefined`, or blank (`measure: null`); **never invent missing measurements** (e.g., never inject `"to taste"`).
- **Instructions & Metadata Rules:**
  - Normalize `\r\n` to `\n`, split into meaningful non-empty trimmed paragraphs (`instructions: string[]`), and **do not arbitrarily split paragraphs into fabricated numbered steps**.
  - Trim optional `strCategory`, `strArea`, and `strSource`; omit blank values and accept `sourceUrl` only if it starts with `http://` or `https://`.
- **Planned Independently Testable Utility (Phase 07 — Not Yet Implemented):**
  - Implement normalization as a pure TypeScript module isolated from React Native UI so Jest can test it directly.
  - Planned automated test cases: (1) valid paired ingredients/measurements, (2) skipping `null`/`undefined`/whitespace-only ingredient slots, (3) preserving valid ingredients with missing/blank measurements as `measure: null`, (4) trimming messy whitespace on names/measurements, (5) preserving meaningful instruction paragraphs without inventing numbered steps, and (6) graceful handling of missing optional category/cuisine/source URL fields.

### 4.4 Favourite Interactions (`DEC-005`)

- **Single Shared Source of Truth:** `RecipeDetails` reads `isFavourite` from the shared Redux `favourites` slice (by `mealId`) and dispatches add/remove actions directly to Redux — **never** maintaining an independent local component favourite state as the source of truth.
- **Duplicate Prevention & Sync:** Adding a favourite checks `mealId` uniqueness in the slice; toggling updates `Home`, `RecipeDetails`, and `Favourites` instantaneously.
- **User-Scoped Persistence:** Persisted under the authenticated user's ID in `AsyncStorage` (`Phase 08`, `DEC-005`), completely separate from SecureStore auth tokens.
- **Accessibility & Failure Feedback:** `FavouriteButton` (`48 × 48`) announces `accessibilityRole="button"`, `accessibilityState={{ selected: isFavourite }}`, and dynamic `accessibilityLabel` (`"Add <name> to favourites"` / `"Remove <name> from favourites"`). If `AsyncStorage` persistence fails, session state stays safe and a non-blocking warning banner notifies the user without crashing.

### 4.5 Recipe Details Screen-State Matrix

| # | State | Condition | UI Presentation & Recovery |
| :-: | :--- | :--- | :--- |
| 1 | **Initial Loading** | `lookup.php?i=<mealId>` in flight with no cached `currentData` | Header with active Back button + centered `LoadingState` (`"Loading recipe..."`); `FavouriteButton` hidden/disabled until recipe resolves. |
| 2 | **Successful Recipe Retrieval** | Normalized recipe resolved with valid `id` and `name` | Hero image, title, optional category/cuisine, active `FavouriteButton`, Ingredients list, Instructions paragraphs, optional Source link. |
| 3 | **Network / API Error with Retry** | Lookup rejects due to offline/timeout/`5xx` (or malformed payload) | Header with Back button + `ErrorState` (`wifi-off`/`alert-circle`, clear message, `"Try Again"` calling `refetch()`). |
| 4 | **Recipe Not Found** | Invalid `mealId`, `{ meals: null }`, `[]`, or no matching `idMeal` | Header with Back button + `EmptyState` (`book-open`, `"Recipe not found"`, `"Go Back"` button) — visually distinct from API errors. |
| 5 | **Missing Ingredients** | Valid recipe whose normalized `ingredients` array is `[]` | Ingredients section renders a calm inline empty notice (`"Ingredient details are not available for this recipe."`) while still showing Instructions. |
| 6 | **Missing Instructions** | Valid recipe whose normalized `instructions` array is `[]` | Instructions section renders a calm inline empty notice (`"Cooking instructions are not available for this recipe."`) while still showing Ingredients. |
| 7 | **Failed Recipe Image** | `imageUrl` is null or image `onError` fires | Hero frame keeps its aspect ratio with `imagePlaceholder` background and centered Feather `image` icon (`24`, `textSecondary`) — zero layout jump. |
| 8 | **Saved Favourite** | `mealId` present in Redux `favourites` slice | Header `FavouriteButton` shows filled/accented Feather `heart` (`favouriteActive`) with `surfaceSubtle` ring and `selected: true`. |
| 9 | **Unsaved Favourite** | `mealId` absent from Redux `favourites` slice | Header `FavouriteButton` shows outlined Feather `heart` (`textPrimary`) with `selected: false`. |
| 10 | **Favourite Persistence Failure** | `AsyncStorage` write fails after toggling favourite | Do not claim the save persisted; roll back to last persisted state (or surface an explicit Retry action) with an `errorSurface` notice keeping Redux state and storage consistent. |

---

## 5. Favourites Screen (`MainTabs.Favourites`)

### 5.1 Purpose & Layout Structure

Displays the authenticated user's saved recipes in a calm, distraction-free collection reusing `Home`'s visual rhythm and `RecipeCard` contract.

Vertical layout hierarchy inside `ScreenContainer` (`padded: true`, owning a single `FlatList`):

1. **Screen Header:** Heading **`"Your favourites"`** (`h1`, `28/700`), concise supporting text (`body`, `textSecondary`, e.g., *"Saved recipes ready whenever you cook."*), and actual saved-recipe count (e.g., `"3 saved recipes"`, shown when populated).
2. **Persistence Error Banner *(conditional)*:** Clear `errorSurface`/`error` notice with Feather `alert-circle` and **Retry** action if reading or writing favourites fails.
3. **Responsive Saved Collection (`FlatList`):** Reuses `RecipeCard` with the exact same responsive layout as `Home` (single-column `< 600` pt/dp, two-column `≥ 600` pt/dp, `cardGap: 12`):
   - Authentic `16:10` recipe image over `imagePlaceholder` with Feather `image` failed-image fallback.
   - Dish title (2-line wrap) and available factual metadata (`category` / `cuisine` only).
   - Non-nested sibling `FavouriteButton` (`48 × 48`, Feather `heart`) removing the recipe from the saved collection without triggering Details navigation.
   - Tapping the card pressable region navigates to `RecipeDetails({ mealId })` passing strictly `{ mealId: string }`.
4. **Bottom Tab Navigation:** Persistent `MainTabs` bar with `Favourites` selected (`primary`).
5. **Explicit Scope Restraint:** Do **not** add search inputs, sorting dropdowns, custom collections/folders, or extra filtering controls inside `Favourites`.

### 5.2 Favourites Data & Persistence Contract (`DEC-005` — Planned for Phase 08)

```ts
// Documentation-only summary model (planned implementation: Phase 08)
export type SavedRecipeSummary = {
  mealId: string;
  name: string;
  imageUrl: string | null;
  category?: string;
  cuisine?: string;
};
```

- **Why Summary Data Is Stored:** Persisting `SavedRecipeSummary` allows `Favourites` to render immediately after an app restart without issuing `N` individual `lookup.php?i=<mealId>` API calls. Opening any card still passes strictly `{ mealId }` to `RecipeDetails` for full ingredient/instruction retrieval.
- **Single Source of Truth & Storage Key:** A single shared Redux `favourites` slice drives `Home`, `RecipeDetails`, and `Favourites`. Persistence uses `@react-native-async-storage/async-storage` under the user-scoped key **`craveup:favourites:<userId>`** (strictly isolated per authenticated user ID; authentication tokens are **never** stored alongside favourites).
- **Operational Guarantees:**
  - *Add / Remove & Duplicate Prevention:* Adding checks `mealId` uniqueness before inserting; removing filters by `mealId`; all three screens stay instantaneously synchronized.
  - *Startup Restoration & User Isolation:* After `/auth/me` validates the session and resolves `userId`, the app hydrates `craveup:favourites:<userId>`. Switching accounts loads only the newly signed-in user's collection.
  - *Logout Preservation:* Logout clears active **in-memory** Redux favourites without deleting `craveup:favourites:<userId>` on disk, so signing back into the same account restores saved recipes.
  - *Malformed Data vs. Temporary Storage Read Failures:* Absent keys initialize cleanly to `[]`. Distinguish **malformed stored data** (corrupted JSON or invalid schema → safely recover/normalize to `[]` without crashing, with a non-blocking recovery notice) from **temporary storage read failures** (`AsyncStorage.getItem` I/O exception → do **not** overwrite the stored key with `[]`; surface a retryable `ErrorState` so persisted favourites remain intact).
  - *Honest Persistence Failure Handling:* Never report a successful persistent save when `AsyncStorage.setItem` fails. Apply a revision-tracked **rollback-with-retry** strategy: revert only if the failed write still corresponds to the latest pending revision, ensuring a failed earlier write **never** overwrites or rolls back a newer successful operation, while surfacing a clear error notice with a **Retry** action.
  - *Stale Async Write Prevention:* Serialize `AsyncStorage.setItem` operations per user (in-order write queue with monotonic revision counter) so a slower earlier write cannot overwrite a newer favourite toggle.

### 5.3 Favourites Screen-State Matrix

| State | Condition | UI Presentation & Recovery |
| :--- | :--- | :--- |
| **Populated Collection** | Hydrated, `items.length > 0` | `"Your favourites"` heading, supporting text, live count, responsive `RecipeCard` list with active `FavouriteButton` removal and `mealId` navigation. |
| **Empty Collection** | Hydrated, `items.length === 0` | `EmptyState` (Feather `heart` icon, guidance copy, `"Explore recipes"` `AppButton` switching to `Home` tab). |
| **Restoring / Loading** | Initial `AsyncStorage` hydration in progress | Centered `LoadingState` (`"Loading your favourites..."`) without flashing the empty state prematurely. |
| **Local Storage Failure** | `AsyncStorage.getItem` or `setItem` rejects | Read error shows `ErrorState` with `"Try Again"` re-reading `craveup:favourites:<userId>`; write error rolls back to last persisted state and displays an `errorSurface` notice with Retry. |
| **Failed Recipe Image** | Saved `imageUrl` missing or fails `onError` | Card stays intact; `16:10` image area renders `imagePlaceholder` + centered Feather `image` icon (`24`). |

---

## 6. Profile Screen (`MainTabs.Profile`)

### 6.1 Purpose & Layout Structure

Displays read-only authenticated user identity, optional appearance settings (`DEC-004`), and secure session sign-out.

Vertical layout hierarchy inside `ScreenContainer` (`scrollable: true`, `padded: true`, `sectionSpacing: 24`):

1. **Screen Header:** Heading **`"Profile"`** (`h1`, `28/700`).
2. **Account Identity Card (`surface`, `border`, `cardRadius: 16`):**
   - **Avatar:** Circular `64 × 64` API-provided avatar image (`user.image`) over `imagePlaceholder`; if missing or `onError` fires, renders an accessible **initials fallback** circle (e.g., `"EJ"` derived from `firstName` + `lastName`, `surfaceSubtle`/`primary` high-contrast styling).
   - **Identity Copy:** Authenticated user's display name (`h2`, `22/600`), `@username` (`bodySmall`, `textSecondary`), and read-only account fields supplied by DummyJSON (e.g., email when present). Never invent missing profile attributes and **never display authentication tokens, passwords, or unnecessary personal information**.
3. **Appearance Section (`DEC-004` — Optional Bonus Deferred to Phase 11):**
   - `SectionHeader` (`"Appearance"`).
   - Accessible Dark Mode toggle row (`surface`, `border`, `cardRadius: 16`, `minHeight: 52`) with Feather `moon`/`sun` icon (`20`), `"Dark Mode"` label, supporting caption, and accessible switch (`accessibilityRole="switch"`, `accessibilityState={{ checked: isDark }}`).
4. **Session / Sign-Out Action:**
   - Optional logout-error banner (`errorSurface`/`error`) if SecureStore token clearing fails.
   - Full-width destructive `AppButton` (`variant="destructive"`, label `"Sign out"`, Feather `log-out`, `minHeight: 52`).
5. **Footer Branding:** Restrained `CraveUp` wordmark (`h3` / `body`) and tagline `"Discover. Cook. Enjoy."` (`bodySmall`, `textSecondary`).
6. **Bottom Tab Navigation:** Persistent `MainTabs` bar with `Profile` selected (`primary`).
7. **Explicit Scope Restraint:** Do **not** include non-functional profile editing, password-reset forms, or notification settings.

### 6.2 Authentication & Logout Consistency (`DEC-003`, `DEC-005`)

- **Logout Confirmation:** Tapping `"Sign out"` opens a clear confirmation prompt (`"Sign out of CraveUp?"` with `"Cancel"` and `"Sign out"` actions) to prevent accidental sign-outs.
- **Confirmed Logout Sequence:**
  1. Enter **Logout In Progress** state (`"Signing out..."`, controls disabled).
  2. Delete the stored token from **Expo SecureStore** (`SecureStore.deleteItemAsync`).
  3. **If SecureStore deletion fails:** Do **not** fake a successful logout or transition away while the token may remain stored. Exit loading into a clear **Logout Error** banner explaining that secure session clearing failed, offering **Retry Sign Out**.
  4. **Once SecureStore deletion succeeds:** Clear active Redux auth state (`unauthenticated`, `user = null`), clear active in-memory user-specific favourites (while preserving `craveup:favourites:<userId>` in `AsyncStorage`), reset auth API cache, and let `RootNavigator` unmount `MainStack` and mount `AuthStack` (`Login`) — preventing back-navigation into any authenticated screen.
- **Implementation Phasing:** Core authentication and logout implementation belong to **Phase 05**; favourites-specific in-memory clearing and persistence integration complete in **Phase 08**.

### 6.3 Appearance Settings (`DEC-004` — Optional Bonus, Phase 11)

- Switches cleanly between the verified Light and Dark semantic palettes in [design-system.md](./design-system.md) across all screens, cards, inputs, icons, status bar, and React Navigation chrome.
- Persists user preference in `AsyncStorage` (e.g., `craveup:theme`, separate from SecureStore) and restores it at startup, defaulting safely to `light` if storage is empty or unreadable.
- **Status:** Deferred to **Phase 11 — Persistent Dark Mode** after all compulsory functionality is complete and verified; **not implemented**.

### 6.4 Profile Screen-State Matrix

| State | Condition | UI Presentation & Recovery |
| :--- | :--- | :--- |
| **Authenticated Default** | Valid session in Redux | Displays user avatar (or initials fallback), display name, `@username`, read-only email, Appearance section, `"Sign out"` button, and CraveUp branding. |
| **Avatar Fallback** | `user.image` absent or fails `onError` | Clean circular initials badge (`firstName` + `lastName` initials, or first letter of username) with zero broken-image icon clutter. |
| **Dark Mode Toggle *(Phase 11 Bonus)*** | User toggles Appearance switch | Updates theme tokens immediately across the UI and persists preference to `AsyncStorage`. |
| **Logout Confirmation** | User taps `"Sign out"` | Confirmation dialog with `"Cancel"` (dismisses safely) and `"Sign out"` (starts secure sign-out). |
| **Logout In Progress** | SecureStore token deletion executing | `"Sign out"` shows loading spinner (`"Signing out..."`), preventing duplicate taps or tab switching. |
| **Logout Failure** | `SecureStore.deleteItemAsync` throws | Stays on `Profile`, shows `errorSurface` banner explaining session clearing failed, and provides `"Retry Sign Out"` — never fabricating a successful logout. |
| **Signed Out** | SecureStore cleared & Redux reset | `MainStack` unmounts and `AuthStack` (`Login`) mounts cleanly; back gesture cannot return to `Profile`. |
