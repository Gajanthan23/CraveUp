# CraveUp — User Flows and Interaction States

> **Design Status:** Phase 02.3 interaction specification aligned with `DEC-001`–`DEC-004` in [technical-decisions.md](../planning/technical-decisions.md) and [navigation.md](./navigation.md). All flows describe planned behaviour and are not yet implemented.

---

## 1. Key Flow Diagrams

### 1.1 Startup and Session Restoration Flow

```mermaid
flowchart TD
    Launch["App Launch (SessionLoading)"] --> ReadToken["Read token from Expo SecureStore"]
    ReadToken -->|"No token"| Auth["AuthStack (Login)"]
    ReadToken -->|"Token exists"| Validate["GET /auth/me with Bearer token"]
    Validate -->|"200 OK"| Hydrate["Hydrate user + load user favourites"]
    Hydrate --> Main["MainStack (MainTabs -> Home)"]
    Validate -->|"401 / 403 Invalid or Expired"| ClearToken["Delete token from SecureStore"]
    ClearToken --> AuthExpired["AuthStack (Login + expired notice)"]
    Validate -->|"Network / Timeout / 5xx"| BootstrapErr["SessionLoading (Recoverable Error)"]
    BootstrapErr -->|"Retry"| Validate
    BootstrapErr -->|"Sign Out"| ClearToken
```

### 1.2 Smart Search Decision Flow (`DEC-002`)

```mermaid
flowchart TD
    Input["User types query or taps category chip"] --> Debounce["Debounce search input (400 ms)"]
    Debounce --> CheckQuery{"Trimmed query empty?"}
    CheckQuery -->|"Yes"| CheckCat{"Selected category is All?"}
    CheckCat -->|"Yes"| DefaultAPI["GET /search.php?s= (Default collection)"]
    CheckCat -->|"No"| CatAPI["GET /filter.php?c=category"]
    CheckQuery -->|"No"| SearchAPI["GET /search.php?s=query"]
    SearchAPI --> NormNull["Normalize null meals to empty list"]
    NormNull --> ClientFilter["If category != All, filter by strCategory"]
    DefaultAPI --> Render["Select data matching current query args"]
    CatAPI --> Render
    ClientFilter --> Render
    Render --> CheckLen{"Results length == 0?"}
    CheckLen -->|"Yes"| NoRes["No-Results State + Clear/Reset button"]
    CheckLen -->|"No"| List["Render Recipe Cards (FlatList)"]
```

---

## 2. End-to-End User Flows

### Flow 1 — Application Startup and Session Restoration
- **Trigger:** User launches or reloads CraveUp.
- **Preconditions:** None.
- **Main Interaction Steps:**
  1. `RootNavigator` mounts `SessionLoading` (`authStatus = 'checking'`).
  2. App reads any persisted token from Expo SecureStore (`expo-secure-store`).
  3. If a token is present, app validates it against DummyJSON `GET /auth/me` (never trusting token presence alone).
  4. On `200 OK`, Redux hydrates the authenticated user and loads that user's persisted favourites from `AsyncStorage` (`DEC-005`).
  5. `RootNavigator` switches to `MainStack` (`MainTabs` → `Home`).
- **Alternative / Error Paths:**
  - *No stored token:* Transitions immediately to `AuthStack` (`Login`).
  - *`401` / `403` invalid or expired token:* Deletes token from SecureStore, resets auth state, and opens `Login` with a session-expired notice.
  - *Temporary network/timeout/`5xx` error:* Keeps token in SecureStore and shows a recoverable `SessionLoading` error screen with **Retry** and **Sign Out** actions.
  - *SecureStore read failure:* Logs safely without crashing, treats session as unauthenticated, and opens `Login`.
- **Expected Result:** Valid sessions resume seamlessly; expired sessions reset safely; offline startups offer non-destructive retry.
- **Requirement IDs:** `AUTH-04`, `NAV-01`, `FAV-03`, `STATE-01`

### Flow 2 — Successful Login
- **Trigger:** User enters credentials on `Login` and taps **Sign In**.
- **Preconditions:** User is unauthenticated (`AuthStack` → `Login`).
- **Main Interaction Steps:**
  1. Client-side validation checks non-empty username and password.
  2. Submit button enters loading state and dispatches DummyJSON `POST /auth/login`.
  3. On `200 OK`, app persists the returned `accessToken` in Expo SecureStore (never `AsyncStorage`), stores user profile in Redux, and loads the user's persisted favourites.
  4. `RootNavigator` unmounts `AuthStack` and mounts `MainStack` (`Home`), displaying the authenticated user's name.
- **Alternative / Error Paths:**
  - *Validation failure:* Blocks API call and renders inline field error messages.
  - *Network error / SecureStore write failure:* Displays a clear error banner while keeping user on `Login` so they can retry.
- **Expected Result:** User is authenticated, token is persisted securely, and `Home` displays their name.
- **Requirement IDs:** `AUTH-01`, `AUTH-03`, `AUTH-04`, `AUTH-06`, `NAV-01`, `STATE-01`

### Flow 3 — Invalid Login Credentials
- **Trigger:** User submits an invalid username/password combination on `Login`.
- **Preconditions:** Client-side validation passes; user is on `Login`.
- **Main Interaction Steps:**
  1. App submits credentials to DummyJSON `POST /auth/login`.
  2. API returns `400` / `401` (invalid credentials).
  3. Loading indicator stops; app renders a clear, readable error message (e.g., *"Invalid username or password. Please check your credentials and try again."*).
- **Alternative / Error Paths:**
  - *Network unavailable:* Displays connectivity-specific error message instead of an invalid-credentials message.
- **Expected Result:** No token is saved, user remains on `Login`, entered username stays editable, and error feedback is unambiguous.
- **Requirement IDs:** `AUTH-01`, `AUTH-03`

### Flow 4 — Simulated Registration and Return to Login (`DEC-003`)
- **Trigger:** User taps **Create Account** on `Login`, fills out `Register`, and taps **Register**.
- **Preconditions:** User is unauthenticated (`AuthStack`).
- **Main Interaction Steps:**
  1. Client-side validation checks required fields (e.g., first name, last name, username, email format, password length).
  2. App sends validated payload to DummyJSON `POST /users/add`.
  3. On simulated success (`200`/`201`), app creates **no artificial token** and **no simulated local authenticated session**.
  4. App redirects to `Login` passing only the predefined notice code `{ notice: 'registration_simulated' }` (never passing passwords, tokens, credentials, or private user fields in route params), prompting `Login` to display static guidance explaining DummyJSON's non-persistence and directing the user to sign in with supported DummyJSON credentials.
- **Alternative / Error Paths:**
  - *Validation failure:* Inline error messages prevent submission.
  - *Network/API failure:* Displays recoverable error on `Register` without clearing user inputs.
- **Expected Result:** Simulated registration completes honestly, user lands on `Login` with transparent limitation messaging, and SecureStore remains untouched.
- **Requirement IDs:** `AUTH-02`, `AUTH-03`, `NAV-01`

### Flow 5 — Recipe Discovery
- **Trigger:** Authenticated user lands on `Home` with empty search query and category `"All"`.
- **Preconditions:** User is authenticated (`MainStack` → `MainTabs` → `Home`).
- **Main Interaction Steps:**
  1. `Home` fetches categories (`GET /list.php?c=list` or `GET /categories.php`) and the default discovery collection (`GET /search.php?s=`) via RTK Query.
  2. Loading indicator displays during initial fetch.
  3. Category chips (starting with `"All"`) and recipe cards (thumbnail image, title, category/area metadata, Feather favourite button) render in a smooth `FlatList`.
- **Alternative / Error Paths:**
  - *API failure:* Renders Error state with working **Retry** button.
  - *Empty API payload:* Renders Empty state with refresh/retry option.
  - *Categories fetch fails while meals succeed:* Meals remain usable and category chip bar offers retry or falls back to `"All"`.
- **Expected Result:** User sees curated discovery recipes with clear metadata and responsive layout.
- **Requirement IDs:** `API-01`, `API-02`, `API-03`, `STATE-01`, `UI-01`, `UI-02`, `UI-03`

### Flow 6 — Recipe Details Retrieval Using `mealId`
- **Trigger:** User taps a recipe card on `Home` (or `Favourites`).
- **Preconditions:** User is authenticated; tapped card has a valid `mealId` (`idMeal`).
- **Main Interaction Steps:**
  1. App calls `navigation.navigate('RecipeDetails', { mealId })` passing **only** `{ mealId: string }`.
  2. `RecipeDetails` mounts outside bottom tabs and triggers RTK Query `GET /lookup.php?i=<mealId>`.
  3. Loading state renders while retrieving the full recipe record.
  4. App parses non-empty `strIngredient1..20` and `strMeasure1..20` pairs and renders hero image, title, category/area tags, favourite toggle, Ingredients & Measurements list, and Cooking Instructions.
- **Alternative / Error Paths:**
  - *API returns `meals: null` / unknown ID:* Renders clear *"Recipe not found"* empty state with Back action.
  - *Network/API failure:* Renders Error state with **Retry** button re-running `lookup.php?i=<mealId>`.
- **Expected Result:** Full recipe data loads independently by `mealId` and back navigation returns cleanly to the originating tab.
- **Requirement IDs:** `NAV-04`, `NAV-05`, `API-03`, `API-04`, `API-05`, `UI-02`, `UI-03`

### Flow 7 — Debounced Recipe Search (`DEC-002`)
- **Trigger:** User types into the search bar on `Home`.
- **Preconditions:** User is on `Home`; category is `"All"`.
- **Main Interaction Steps:**
  1. Local search text updates immediately for responsive typing; clear (`x`) Feather icon appears when non-empty.
  2. A **400 ms debounce** delays committing the trimmed query string to the active RTK Query argument.
  3. Once debounced, app calls `GET /search.php?s=<trimmedQuery>` and normalizes `meals: null` to `[]`.
  4. UI selects strictly the response matching the **current** active query arguments (see Section 3 on stale-result protection).
- **Alternative / Error Paths:**
  - *User types rapidly across multiple terms:* Earlier debounced inputs are cancelled before firing; if two requests are in flight concurrently, the UI ignores stale response data and renders only data matching the latest query argument.
  - *User taps clear (`x`):* Resets search input and returns immediately to default discovery or active category collection.
- **Expected Result:** Smooth, low-noise search results matching the latest typed query.
- **Requirement IDs:** `SEARCH-01`, `SEARCH-04`, `API-03`, `STATE-01`

### Flow 8 — Category Filtering (`DEC-002`)
- **Trigger:** User taps a category chip (e.g., `"Seafood"`) on `Home` while search input is empty.
- **Preconditions:** Categories are loaded; search query is empty.
- **Main Interaction Steps:**
  1. Active category updates in Redux; tapped chip displays selected styling and `accessibilityState={{ selected: true }}`.
  2. App invokes `GET /filter.php?c=<category>` via RTK Query (skipping `search.php`).
  3. Returned summary items (`idMeal`, `strMeal`, `strMealThumb`) render as recipe cards displaying the active category label.
  4. Tapping `"All"` switches back to the default discovery collection (`GET /search.php?s=`).
- **Alternative / Error Paths:**
  - *API failure:* Displays Error state with **Retry** button for the active category.
  - *Empty / `null` category result:* Normalized to `[]` and rendered via Empty/No-Results state with reset option.
- **Expected Result:** Recipe list updates cleanly to recipes in the selected category.
- **Requirement IDs:** `SEARCH-02`, `API-02`, `API-03`, `STATE-02`

### Flow 9 — Combined Search and Category Filtering (`DEC-002`)
- **Trigger:** User has both a non-empty debounced search query and a specific category chip (`category !== 'All'`) active simultaneously (in either order).
- **Preconditions:** User is on `Home`.
- **Main Interaction Steps:**
  1. Because search is non-empty, app queries `GET /search.php?s=<trimmedQuery>` (which returns full meal records including `strCategory`) and skips `filter.php?c=...`.
  2. `meals: null` is normalized to `[]`.
  3. A pure selector/helper filters the returned meals client-side to include only items whose `strCategory` matches the selected category (case-insensitive exact match).
  4. Matching cards render immediately; changing the category chip while keeping the same query re-filters cached search results instantly without extra network calls.
- **Alternative / Error Paths:**
  - *Search returns items, but none belong to the selected category:* Filtered list is `[]` → triggers Flow 10 (No-Results state).
  - *API failure:* Displays Error state with **Retry** button.
- **Expected Result:** Only recipes satisfying **both** keyword search and selected category are displayed.
- **Requirement IDs:** `SEARCH-01`, `SEARCH-02`, `SEARCH-03`, `SEARCH-04`, `STATE-02`

### Flow 10 — Empty Search Results and Filter Reset
- **Trigger:** Active search query and/or category filter yields `0` matching recipes (including `meals: null` normalized to `[]`).
- **Preconditions:** Active query has finished loading without error and filtered result count is `0`.
- **Main Interaction Steps:**
  1. `Home` renders a dedicated **No Results** view with Feather icon, message naming the active query and/or category, and a prominent **Clear Search & Filters** button.
  2. Tapping **Clear Search & Filters** clears the search input, cancels any pending debounce, resets category to `"All"`, and displays the default discovery recipes.
- **Alternative / Error Paths:**
  - *User manually edits the search text or taps `"All"` chip:* List updates automatically without needing the reset button.
- **Expected Result:** User never sees an unexplained blank screen and recovers to browsable recipes in one tap.
- **Requirement IDs:** `SEARCH-04`, `API-03`, `UI-02`

### Flow 11 — API Request Failure and Retry
- **Trigger:** Any TheMealDB or DummyJSON API request fails (offline device, DNS/timeout error, or HTTP `5xx`).
- **Preconditions:** User triggers a data fetch on `Home`, `RecipeDetails`, or `SessionLoading`.
- **Main Interaction Steps:**
  1. RTK Query captures the rejected status/error without throwing an unhandled exception.
  2. Screen renders a structured Error state with a Feather alert/wifi-off icon, user-friendly explanation, and a **Retry** button (minimum 44×44 pt touch target).
  3. Tapping **Retry** calls RTK Query `refetch()` (or re-runs the failed action), transitioning back to Loading and then Success once connectivity is restored.
- **Alternative / Error Paths:**
  - *Retry fails again:* Error state remains cleanly displayed so the user can retry again or navigate back.
- **Expected Result:** App stays resilient under poor mobile connectivity with clear recovery paths.
- **Requirement IDs:** `API-03`, `API-04`, `UI-02`, `UI-03`

### Flow 12 — Adding and Removing Favourites from Home and Details
- **Trigger:** User taps the Feather heart button on a `Home` recipe card or on `RecipeDetails`.
- **Preconditions:** User is authenticated; recipe summary (`mealId`, `title`, `thumbnail`, optional `category`) is available.
- **Main Interaction Steps:**
  1. Redux `favourites` slice toggles the recipe (adding a lightweight summary record if absent, or removing by `mealId` if already saved).
  2. Heart icon state and accessibility state update instantaneously on the current screen and stay synchronized across `Home`, `RecipeDetails`, and `Favourites`.
  3. Updated favourites list for the active `userId` is persisted asynchronously to `AsyncStorage` (`DEC-005`).
- **Alternative / Error Paths:**
  - *`AsyncStorage` write fails:* Do not report a persistent save; roll back to the last confirmed persisted state (or mark unsaved with Retry) and display a clear error notice while serializing async writes so stale writes never overwrite newer toggles.
- **Expected Result:** Immediate, synchronized bookmark toggling across all screens with persistent local storage.
- **Requirement IDs:** `FAV-01`, `FAV-03`, `STATE-01`, `STATE-02`, `UI-02`

### Flow 13 — Opening Details from Favourites
- **Trigger:** User switches to the `Favourites` bottom tab and taps a saved recipe card.
- **Preconditions:** Authenticated user has at least one saved favourite.
- **Main Interaction Steps:**
  1. `Favourites` tab renders saved recipe cards from Redux state with remove-favourite action.
  2. Tapping a card calls `navigation.navigate('RecipeDetails', { mealId })` passing **only** `mealId`.
  3. `RecipeDetails` loads full ingredients and instructions via `lookup.php?i=<mealId>`.
  4. Tapping Back returns directly to the `Favourites` tab.
- **Alternative / Error Paths:**
  - *No saved favourites:* Displays clear Empty state with Feather icon and prompt/button to browse `Home`.
  - *User removes the recipe while on `RecipeDetails` and goes back:* The `Favourites` list immediately reflects the removal (or Empty state if it was the last item).
- **Expected Result:** Seamless round-trip from `Favourites` to `RecipeDetails` and back.
- **Requirement IDs:** `NAV-02`, `NAV-05`, `FAV-01`, `FAV-02`, `API-04`

### Flow 14 — Favourites Restoration After Application Restart
- **Trigger:** User force-closes Expo Go and reopens CraveUp.
- **Preconditions:** User previously logged in and saved one or more favourite recipes.
- **Main Interaction Steps:**
  1. Startup Flow 1 validates the stored SecureStore token via `GET /auth/me` and obtains the authenticated `userId`.
  2. App reads persisted favourites scoped to `userId` from `AsyncStorage` and hydrates the Redux `favourites` slice.
  3. Both the `Favourites` tab and heart icons on `Home`/`RecipeDetails` reflect all previously saved recipes.
- **Alternative / Error Paths:**
  - *Corrupted JSON or `AsyncStorage` read failure:* Safely falls back to an empty array `[]` without crashing, preserving app usability.
- **Expected Result:** Saved favourites survive full restarts intact.
- **Requirement IDs:** `FAV-02`, `FAV-03`, `AUTH-04`, `STATE-01`

### Flow 15 — Logout
- **Trigger:** User opens the `Profile` tab and taps **Logout**.
- **Preconditions:** User is authenticated (`MainStack`).
- **Main Interaction Steps:**
  1. App deletes the authentication token from **Expo SecureStore**.
  2. App resets Redux auth state (`unauthenticated`, `user = null`), clears active in-memory user-specific state (in-memory favourites array and active search/filter state), and resets RTK Query auth cache while leaving the persisted user-keyed favourites entry intact in `AsyncStorage` (`DEC-005`).
  3. `RootNavigator` unmounts `MainStack` and mounts `AuthStack` (`Login`).
- **Alternative / Error Paths:**
  - *SecureStore delete throws an error:* Do **not** fake a successful logout while the token may remain stored; stay on `Profile` with a clear logout-error banner and a **Retry Sign Out** action.
- **Expected Result:** User lands on `Login`, back navigation cannot return to authenticated screens, and restarting the app remains logged out.
- **Requirement IDs:** `AUTH-05`, `NAV-01`, `NAV-03`

### Flow 16 — Persistent Dark Mode *(Optional Bonus — `DEC-004`, Phase 11 — Persistent Dark Mode)*
- **Trigger:** User opens the `Profile` tab and toggles the **Dark Mode** appearance switch.
- **Preconditions:** Compulsory features are complete and verified (Phase 11 gate per `DEC-004`); user is on `Profile`.
- **Main Interaction Steps:**
  1. Redux `theme` slice flips mode (`light` ↔ `dark`), updating centralized theme tokens across all screens, cards, inputs, Feather icons, status bar style, and React Navigation `Theme` container.
  2. Preference is persisted to `AsyncStorage` (separate from SecureStore).
  3. On future app restarts, saved theme preference hydrates during bootstrap so the chosen appearance persists immediately.
- **Alternative / Error Paths:**
  - *`AsyncStorage` read/write error:* Defaults gracefully to `light` mode without crashing.
- **Expected Result:** Consistent Light/Dark appearance across every screen that survives restarts.
- **Requirement IDs:** `BONUS-01`, `UI-01`, `NAV-03`

---

## 3. Smart Search Stale-Result Protection (`DEC-002`)

RTK Query caches responses per serialized query argument, **but RTK Query caching alone does not guarantee stale-free UI rendering**:

- In RTK Query hooks (`useSearchMealsQuery`, `useGetMealsByCategoryQuery`), the `data` field intentionally retains the **previous** argument's result while a new argument is fetching. Reading `data` blindly can therefore display outdated meals beneath a newer query or category label during rapid user input.
- **Required Phase 06 Implementation Safeguards:**
  1. Read **`currentData`** (which is `undefined` until the response for the *exact current* `(debouncedQuery, selectedCategory)` argument resolves) alongside `isFetching` so outdated query results are never presented as matches for a newer query.
  2. Derive the displayed list purely from the currently active mode (`empty + All`, `empty + category`, or `non-empty + client-side category filter`) rather than mutating a shared imperative `results` array in component state.
  3. Explicitly verify rapid query changes (e.g., typing `"chicken"` → immediately editing to `"pasta"` → tapping a category chip) during automated tests and manual iPhone QA to confirm older responses never overwrite newer results.

---

## 4. Favourite Ownership (`DEC-005`)

> **Status:** Approved Planning Decision — **Not Yet Implemented** (planned for **Phase 08 — Favourites and Persistence**).

- **User-Scoped Persistence Key:** Persist favourites in `AsyncStorage` keyed by the authenticated DummyJSON user's ID (`craveup:favourites:<userId>`), rather than a single global key shared across accounts.
- **Logout Behaviour:** On confirmed Logout, clear the **in-memory** Redux `favourites` slice (so no user-specific data remains active in memory or leaks to another user), while keeping the saved `AsyncStorage` record under `craveup:favourites:<userId>` intact so the user's favourites return if they log back in later.
- **Strict Token Isolation:** Authentication tokens are **never** stored alongside favourites in `AsyncStorage`; tokens remain strictly isolated in **Expo SecureStore** (`DEC-003`).

---

## 5. Application Screen-State Matrix

| State | Affected Screens | Visual / UI Representation | User Recovery / Next Action |
| :--- | :--- | :--- | :--- |
| **Loading** | `SessionLoading`, `Home`, `RecipeDetails`, `Login`, `Register` | Centered `ActivityIndicator` (or disabled button spinner on forms) using theme tokens; prevents duplicate submissions | Wait for completion; on `Home`, user can still edit search or switch category |
| **Success** | All screens | Populated recipe cards, full recipe details, saved favourites list, authenticated profile, or successful login transition | Browse, search, filter, open details, toggle favourites, or logout |
| **Validation Failure** | `Login`, `Register` | Inline error text beneath invalid fields with clear corrective phrasing; API call is not dispatched | Correct highlighted input fields and resubmit |
| **Network / API Failure** | `SessionLoading`, `Login`, `Register`, `Home`, `RecipeDetails` | Error container with Feather alert/wifi-off icon and plain-language message (distinguishing invalid auth from connectivity errors) | Tap **Retry** button (or adjust credentials on `Login`, or **Sign Out** on `SessionLoading`) |
| **Retry** | `SessionLoading`, `Home`, `RecipeDetails` | Transitions immediately from Error state back to Loading indicator while re-executing RTK Query `refetch()` or `/auth/me` | Automatically renders Success on recovery or returns cleanly to Error if still offline |
| **Empty Collection** | `Home` (default), `Favourites`, `RecipeDetails` (not found) | Friendly empty-state view with Feather icon and concise guidance | On `Favourites`, tap action to browse `Home`; on `RecipeDetails`, navigate Back; on `Home`, tap Retry/Refresh |
| **No Search Results** | `Home` (Smart Search active) | Dedicated no-results view referencing active search query and/or category chip | Tap one-tap **Clear Search & Filters** button (or edit search / tap `"All"` chip) |
| **Session Restoration** | `SessionLoading` | Branded loading state while reading SecureStore and validating `GET /auth/me` | Automatic transition to `MainStack` (valid) or `AuthStack` (missing/expired token); **Retry** / **Sign Out** on temporary network failure |
| **Local Storage Failure** | `SessionLoading`, `Login`, `Home`, `RecipeDetails`, `Favourites`, `Profile` | Graceful non-crashing fallback: SecureStore failure falls back to `Login` with error message; `AsyncStorage` failure falls back to in-memory `[]` / `light` theme with non-blocking notice | Retry login, continue browsing, or retry saving favourite without app crash |
