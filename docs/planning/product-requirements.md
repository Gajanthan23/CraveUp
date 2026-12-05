# CraveUp — Product Requirements Document (PRD)

## 1. Project and Assignment Information

| Field | Details |
| :--- | :--- |
| **Application Name** | CraveUp |
| **Project Slug** | `craveup` |
| **Module** | IN3210 Mobile Applications Development |
| **Assignment** | Assignment 2 — Build Your Own Discovery App |
| **Student Index** | 234065 |
| **Submission Deadline** | December 13, 2026, 11:59 PM |
| **Assigned Domain** | Food & Recipes |
| **Compulsory Twist** | Smart Search |
| **Framework & Language** | React Native with Expo (SDK 58) and TypeScript |
| **Primary Testing Target** | Physical iPhone via Expo Go |
| **Repository URL** | https://github.com/Gajanthan23/CraveUp.git |
| **Current Project Phase** | Phase 02.2 — Target Users, PACT Analysis & Technical Decisions |

### Requirement Classification Key

Throughout this document, requirements are tagged to clearly separate compulsory assignment criteria from proposed enhancements, optional bonus work, and engineering implementation decisions:

- **`[Compulsory]`** — Explicitly required by the IN3210 Assignment 2 specification and official marking rubric.
- **`[Proposed Enhancement]`** — Product or UX improvement proposed to deliver a cohesive, polished mobile experience without expanding into out-of-scope domains.
- **`[Optional Bonus]`** — Single selected bonus feature eligible for up to 5 additional rubric marks (only implemented if core scope is complete and verified).
- **`[Technical Decision]`** — Architectural or tooling decision chosen to satisfy requirements cleanly within Expo Go and TypeScript constraints.

---

## 2. Product Vision

CraveUp is a fast, uncluttered mobile food and recipe discovery application built for everyday home cooks. It enables users to sign in securely, browse curated meal ideas from around the world, narrow recipes quickly with debounced keyword search and category filtering (Smart Search), inspect clear ingredients and step-by-step preparation instructions, and bookmark favourite dishes that persist reliably across app sessions.

---

## 3. Problem Statement

Home cooks frequently struggle to decide what to prepare when browsing cluttered recipe websites filled with pop-ups, long blog stories, and slow filtering. Finding a meal that matches both a specific craving (keyword) and a meal category (e.g., Seafood, Vegetarian, Dessert) often requires navigating through multiple pages and manually saving bookmarks that are easily lost. CraveUp solves this by offering a mobile-first, focused discovery workflow where users can search, filter by category simultaneously, view clean ingredient measurements and instructions, and save personal favourites in one tap.

---

## 4. Proposed Target Audience `[Proposed Enhancement]`

- **Primary Users:** University students, young professionals, and busy everyday home cooks who want quick meal inspiration on their smartphone without navigating ad-heavy recipe blogs.
- **Usage Context:** Short, task-focused mobile sessions — deciding what to cook before grocery shopping, checking ingredient measurements in the kitchen, or revisiting saved favourite recipes.
- **Device & Platform Profile:** Mobile-first users running iOS (verified physically on iPhone via Expo Go) with cross-platform React Native compatibility.

---

## 5. Product Objectives

1. **Deliver a secure, reliable authentication flow** with input validation, meaningful feedback, and encrypted token persistence via Expo SecureStore. `[Compulsory]`
2. **Enable effortless recipe discovery** using TheMealDB API with clear loading, error/retry, and empty states. `[Compulsory]`
3. **Implement a responsive Smart Search experience** combining debounced text search with interactive category filter chips and a helpful no-results state. `[Compulsory]`
4. **Provide trustworthy personal bookmarking** allowing users to toggle favourites from both discovery and detail screens with persistence across restarts. `[Compulsory]`
5. **Maintain production-grade mobile engineering practices** using TypeScript, Redux Toolkit + RTK Query, feature-based architecture, centralized design tokens, ESLint compliance, automated tests, and transparent Git/AI documentation. `[Compulsory]`
6. **Support comfortable low-light kitchen viewing** through an optional persistent dark mode built on centralized theme tokens. `[Optional Bonus]`

---

## 6. Functional Requirements

### 6.1 Authentication and Session Management

| ID | Classification | Requirement Description |
| :--- | :--- | :--- |
| `AUTH-01` | `[Compulsory]` | Users can log in with username and password using the DummyJSON authentication API (`POST /auth/login`). |
| `AUTH-02` | `[Compulsory]` | Users can access a registration screen to create an account using DummyJSON's non-persistent `POST /users/add` endpoint. After simulated registration succeeds, the app clearly informs users that newly registered accounts are not permanently stored by DummyJSON and redirects to Login; no artificial tokens or simulated local sessions are created (see `DEC-003` in [technical-decisions.md](./technical-decisions.md)). |
| `AUTH-03` | `[Compulsory]` | Login and registration forms perform client-side input validation (required fields, minimum length/format rules) and render clear, human-readable error messages for both validation failures and API authentication errors (e.g., invalid credentials or network failure). |
| `AUTH-04` | `[Compulsory]` | Upon successful authentication, the access token (and session metadata as needed) is securely persisted using **Expo SecureStore** (`expo-secure-store`) so the user remains signed in across app restarts. |
| `AUTH-05` | `[Compulsory]` | Users can log out at any time, clearing all persisted tokens from Expo SecureStore, resetting authentication state in Redux, and immediately returning to the unauthenticated navigation flow. |
| `AUTH-06` | `[Compulsory]` | The authenticated user's name (returned by DummyJSON upon login) is displayed within the authenticated interface. |

### 6.2 Navigation and Typed Routing

| ID | Classification | Requirement Description |
| :--- | :--- | :--- |
| `NAV-01` | `[Compulsory]` | Authentication screens (`Login`, `Register`) live in a separate navigation flow isolated from the authenticated main application screens, driven declaratively by Redux authentication state. |
| `NAV-02` | `[Compulsory]` | The authenticated experience provides a bottom tab navigator containing **Home** and **Favourites** tabs. |
| `NAV-03` | `[Proposed Enhancement]` | The bottom tab navigator includes a dedicated **Profile** tab displaying the authenticated user's name/account details, app settings (including the optional dark mode switch), and the **Logout** control. |
| `NAV-04` | `[Compulsory]` | All navigation routes and route parameters are strictly typed with TypeScript so invalid route names or mismatched parameter types fail at compile time. |
| `NAV-05` | `[Compulsory]` | Navigating to the **Recipe Details** screen passes **only** the `recipeId` parameter (never the full recipe object); the Details screen independently retrieves the full recipe record using that ID. |

### 6.3 Recipe Discovery and Details (API Integration)

| ID | Classification | Requirement Description |
| :--- | :--- | :--- |
| `API-01` | `[Compulsory]` | The Home screen discovers and displays recipes retrieved from **TheMealDB** public API. |
| `API-02` | `[Compulsory]` | Each recipe card displays the recipe image, recipe title, and concise supporting metadata/status (such as category, cuisine/area, or a short snippet/status indicator). |
| `API-03` | `[Compulsory]` | All asynchronous API screens implement explicit **Loading**, **Error** (with a working **Retry** button), and **Empty** states. |
| `API-04` | `[Compulsory]` | The Recipe Details screen independently fetches full recipe details from TheMealDB (`lookup.php?i=<recipeId>`) using the passed `recipeId`, with its own loading, error/retry, and not-found handling. |
| `API-05` | `[Compulsory]` | The Recipe Details screen parses and clearly displays the recipe's hero image, title, metadata (category/area), complete list of **ingredients with measurements**, and readable **cooking instructions**. |

### 6.4 State Management and Persistence

| ID | Classification | Requirement Description |
| :--- | :--- | :--- |
| `STATE-01` | `[Compulsory]` | Application state is managed with **Redux Toolkit** (`@reduxjs/toolkit`, `react-redux`) and **RTK Query** for API data fetching, caching, loading, and error states. |
| `STATE-02` | `[Technical Decision]` | Server state (TheMealDB recipe queries, categories, recipe lookup, DummyJSON auth mutations) is separated in RTK Query API slices, while client state (auth session hydration, favourites collection, active search/filter state, and optional theme preference) is managed in focused Redux Toolkit slices. |

### 6.5 Favourites

| ID | Classification | Requirement Description |
| :--- | :--- | :--- |
| `FAV-01` | `[Compulsory]` | Users can add or remove any recipe from Favourites directly from both the **Home** recipe cards and the **Recipe Details** screen, with immediate visual state synchronization across all screens. |
| `FAV-02` | `[Compulsory]` | The **Favourites** tab lists all saved recipes, supports navigating to Recipe Details (passing only `recipeId`) and removing recipes, and renders a clear empty state with guidance when no favourites exist. |
| `FAV-03` | `[Compulsory]` | Saved favourites persist across complete application restarts (using `AsyncStorage` synchronized with Redux state). |

### 6.6 Compulsory Twist — Smart Search

| ID | Classification | Requirement Description |
| :--- | :--- | :--- |
| `SEARCH-01` | `[Compulsory]` | The Home screen provides a **debounced** recipe search input (**400 ms** debounce per `DEC-002`) so API requests are not fired on every keystroke, along with a quick clear-query button. |
| `SEARCH-02` | `[Compulsory]` | Interactive **category filter chips** (populated from TheMealDB categories, plus an `"All"` option) allow users to filter recipes by meal category with clear active/inactive styling. |
| `SEARCH-03` | `[Compulsory]` | **Combined search and category filtering** work seamlessly together: entering a search keyword while a category chip is selected (or selecting a category while a search query is active) returns only recipes matching both criteria. |
| `SEARCH-04` | `[Compulsory]` | When no recipes match the active search query and/or category filter, a meaningful **no-results state** is displayed explaining why no items matched and offering a one-tap action to clear the search and filters. |

### 6.7 UI/UX, Design System, and Optional Bonus

| ID | Classification | Requirement Description |
| :--- | :--- | :--- |
| `UI-01` | `[Compulsory]` | Colours, typography scales, border radii, and spacing values are defined in centralized design tokens (`src/theme/`) rather than hardcoded ad-hoc values across screens. |
| `UI-02` | `[Compulsory]` | **Feather icons** (`@expo/vector-icons/Feather`) are used consistently across navigation tabs, search controls, favourite buttons, error/empty states, and profile actions. |
| `UI-03` | `[Compulsory]` | Layouts are responsive across mobile screen widths, respect iOS/Android safe areas (notch/Dynamic Island and home indicator), and provide accessible touch targets (at least 44×44 pt on iOS and 48×48 dp on Android). |
| `UI-04` | `[Proposed Enhancement]` | Forms (Login, Register) and Search inputs handle the iOS software keyboard gracefully (`KeyboardAvoidingView`, dismiss-on-scroll/tap) and images handle loading/fallback cleanly without layout shift. |
| `BONUS-01` | `[Optional Bonus]` | **Persistent Dark Mode:** Users can toggle between Light and Dark themes (accessible from the Profile tab), applied consistently across all screens, cards, inputs, icons, and navigation bars using centralized theme tokens, and persisted across app restarts. |

### 6.8 Code Quality, Architecture, Testing, and Deliverables

| ID | Classification | Requirement Description |
| :--- | :--- | :--- |
| `QUALITY-01` | `[Compulsory]` | Strict TypeScript is used throughout the codebase (`npx tsc --noEmit` passes with zero errors, typed API responses, typed Redux hooks, and typed navigation params). |
| `QUALITY-02` | `[Compulsory]` | Codebase follows a clean **feature-based architecture** (grouping screens, components, slices, and helpers by feature such as `auth`, `recipes`, `favourites`, `profile` alongside shared `store`, `theme`, and `navigation` modules). |
| `QUALITY-03` | `[Compulsory]` | **ESLint** is configured for Expo/TypeScript and passes with zero errors. |
| `QUALITY-04` | `[Compulsory]` | At least **three meaningful automated tests** pass reliably, verifying real application behavior (e.g., auth validation logic, favourites Redux slice/toggle behavior, and ingredient parsing or combined search/category filtering). |
| `DOC-01` | `[Compulsory]` | Code is hosted in a public GitHub repository (`https://github.com/Gajanthan23/CraveUp.git`) with genuine, incremental, feature-based commits and pull requests. |
| `DOC-02` | `[Compulsory]` | `README.md` documents local setup instructions, project architecture, app screenshots from the device, state-management justification, and at least three **Key Decisions** written in the student's own words. |
| `DOC-03` | `[Compulsory]` | `AI_USAGE.md` truthfully documents how AI assistance was used throughout development and records at least one genuine correction example once one occurs. |
| `DEMO-01` | `[Compulsory]` | A narrated demo video (strictly **no longer than 3 minutes**) walks through the working application on device, covering authentication, discovery, Smart Search, recipe details, favourites persistence, and any implemented bonus feature. |

---

## 7. Non-Functional Requirements

- **Performance:** Recipe list scrolling must remain smooth (`FlatList` with stable `keyExtractor` and memoized item rendering where appropriate); search requests must be debounced (400 ms per `DEC-002`) and RTK Query caching must avoid redundant network fetches when revisiting already-loaded recipes or categories.
- **Reliability & Fault Tolerance:** All external network calls (DummyJSON and TheMealDB) must gracefully handle offline conditions, HTTP errors, malformed/empty payloads, and missing optional fields (such as empty ingredient slots or missing area tags) without crashing.
- **Maintainability:** Clear separation of concerns via feature-based folders, typed API adapters/parsers (e.g., transforming TheMealDB's `strIngredient1..20` and `strMeasure1..20` into a typed array), and centralized design tokens.
- **Platform Compatibility:** Full compatibility with **Expo Go (SDK 58)** on a physical iPhone without requiring custom native modules, ejected `ios/`/`android/` folders, or local Xcode builds.
- **Testability:** Pure business logic (validation rules, recipe ingredient parser, combined search/category filter logic, Redux slices) must be isolated from native UI dependencies so automated unit/integration tests run cleanly in Node/Jest.

---

## 8. Security Requirements

- **Encrypted Token Storage:** Authentication tokens must be stored exclusively in **Expo SecureStore** (`expo-secure-store`) — never in unencrypted `AsyncStorage`, plain JSON files, or source code. `[Compulsory]`
- **Complete Session Cleanup:** Logging out must delete stored tokens from SecureStore and clear sensitive user/session data from Redux memory. `[Compulsory]`
- **Transport Security:** All external API requests must use HTTPS endpoints (`https://dummyjson.com` and `https://www.themealdb.com`).
- **No Committed Secrets:** `.gitignore` must exclude `.env`, `.env.*`, keystores, certificates, and credential files so no secrets or signing artifacts are ever committed to the public GitHub repository.
- **Safe Error Handling:** Authentication and API error messages shown to users must be clear and helpful without exposing raw stack traces or sensitive token data in UI or production logs.

---

## 9. Accessibility Requirements

- **Touch Target Size:** Interactive elements (tab icons, favourite heart buttons, category filter chips, retry/clear buttons, form submit buttons) must provide a minimum tappable area of **44×44 pt on iOS** and **48×48 dp on Android** (using padding or `hitSlop` where icons are visually smaller). `[Compulsory]`
- **Contrast & Readability:** Text and interactive controls must maintain clear contrast ratios (targeting WCAG 2.1 AA: ≥ 4.5:1 for normal text, ≥ 3:1 for large text/icons) across Light Mode and optional Dark Mode.
- **Screen Reader Semantics:** Icon-only controls (such as favourite toggles, clear search button, and back buttons) must define meaningful `accessibilityRole`, `accessibilityLabel`, and `accessibilityState` attributes (e.g., indicating whether a recipe is currently favourited or a category chip is selected).
- **Dynamic Text & Layout Resilience:** Text containers must avoid fixed clipping heights that break when longer recipe titles wrap across two lines or when system font sizes increase.
- **Form Feedback:** Validation errors must be visually associated with the relevant input fields and phrased clearly so users know exactly how to resolve them.

---

## 10. Project Scope

### In Scope

- **Compulsory Assignment Features:** DummyJSON login + simulated registration with validation and SecureStore persistence; separate Auth vs Main navigation with typed routes (`Home`, `Favourites`, `Recipe Details` receiving only `recipeId`); TheMealDB recipe discovery, details (ingredients, measurements, instructions), loading/error/retry/empty states; persistent Favourites toggled from Home and Details; Redux Toolkit + RTK Query; Smart Search (debounced search + category filter chips + combined filtering + no-results state); centralized design tokens + Feather icons + responsive accessible UI; strict TypeScript + feature-based architecture + ESLint + ≥ 3 automated tests; public GitHub history, README (with Key Decisions), truthful `AI_USAGE.md`, and ≤ 3-minute narrated demo video.
- **Proposed Enhancements:** Dedicated `Profile` bottom tab for user identity display, settings, and Logout; keyboard-aware form handling and clean image fallback treatment.
- **Optional Bonus (Single Selection):** Persistent Dark Mode powered by centralized theme tokens and persisted across restarts.

### Explicitly Excluded Features

To keep CraveUp focused, realistic, and strictly aligned with IN3210 Assignment 2 scope, the following are **explicitly excluded**:

- Food ordering, shopping carts, delivery tracking, or restaurant menus.
- Payments, subscriptions, or in-app purchases.
- Social networking features (user profiles for other users, followers, comments, ratings, or community feeds).
- AI-generated recipes, chatbots, or LLM integrations inside the mobile app.
- Custom backend servers, custom authentication databases, or cloud database hosting.
- Push notifications, offline image caching databases, or user-submitted recipe uploads.
- Custom native builds, bare React Native workflow, or Xcode-dependent native modules.

---

## 11. External API Dependencies

### 11.1 DummyJSON Authentication API (`https://dummyjson.com`)

- **Primary Endpoints:**
  - `POST https://dummyjson.com/auth/login` — Authenticates an existing DummyJSON user and returns `accessToken`, `refreshToken`, and user profile fields (`id`, `username`, `firstName`, `lastName`, `email`, `image`).
  - `GET https://dummyjson.com/auth/me` — *(Optional validation)* Retrieves the authenticated user profile using a Bearer token.
  - `POST https://dummyjson.com/users/add` — Simulated registration endpoint (`DEC-003`) returning a mock created-user response without writing to a persistent database.
- **Critical Registration Note (`DEC-003`):** **DummyJSON registration is simulated.** Newly registered accounts are **not** permanently created or stored by the public DummyJSON API, meaning a newly registered username/password cannot subsequently authenticate against `POST /auth/login` on DummyJSON's server. After successful simulated registration via `POST /users/add`, CraveUp clearly informs the user of this limitation and redirects to Login. CraveUp does **not** create artificial authentication tokens or a simulated local authenticated session; actual login uses supported DummyJSON credentials, and actual tokens are persisted exclusively in Expo SecureStore.

### 11.2 TheMealDB Public API (`https://www.themealdb.com/api/json/v1/1`)

- **Primary Endpoints (free public test key `1`):**
  - `GET /search.php?s=<query>` — Searches meals by name (passing empty `s=` returns an initial discovery list of full meal objects).
  - `GET /categories.php` or `GET /list.php?c=list` — Retrieves available meal categories for the Smart Search category filter chips.
  - `GET /filter.php?c=<category>` — Retrieves meals belonging to a specific category (returns summary fields: `idMeal`, `strMeal`, `strMealThumb`).
  - `GET /lookup.php?i=<id>` — Retrieves full details for a single meal by ID, including `strInstructions`, `strCategory`, `strArea`, `strIngredient1`–`strIngredient20`, and `strMeasure1`–`strMeasure20`.

---

## 12. Known Limitations and Technical Constraints

1. **DummyJSON Simulated Registration Persistence (`DEC-003`):** Because DummyJSON is a mock REST API, accounts submitted via `POST /users/add` do not persist on DummyJSON's backend. CraveUp clearly communicates this limitation after simulated registration and redirects to Login; actual login requires supported DummyJSON credentials, and no artificial tokens or simulated local sessions are created.
2. **TheMealDB API Constraints & Smart Search Orchestration (`DEC-002`):** The free TheMealDB API does not provide a complete paginated recipe catalogue or a combined search-and-category endpoint. CraveUp uses a 400 ms debounce and deterministic query routing: default recipe collection when search is empty and category is `"All"`, `filter.php?c=<category>` when search is empty and a specific category is selected, and `search.php?s=<query>` with client-side category filtering when search is non-empty — normalizing `meals: null` to `[]` and ensuring outdated responses cannot overwrite results for the current query.
3. **TheMealDB Summary vs. Full Payload Shape:** `filter.php?c=<category>` returns only `idMeal`, `strMeal`, and `strMealThumb` (omitting area/instructions). Recipe cards must gracefully display the active category label when summary items are shown, while Recipe Details always calls `lookup.php?i=<recipeId>` independently for complete data.
4. **TheMealDB Ingredient Schema:** Ingredients and measurements are returned as 20 numbered string pairs (`strIngredient1..20`, `strMeasure1..20`) that may contain empty strings, whitespace, or `null`. A dedicated TypeScript parser must normalize and filter valid pairs.
5. **Public API Availability:** Both DummyJSON and TheMealDB are free public third-party APIs; transient latency or downtime requires robust loading, timeout/error, and retry handling.
6. **Expo Go Runtime Constraints:** All chosen libraries must remain compatible with Expo Go (SDK 58) on iOS without requiring custom native builds.
7. **Navigation Library Architecture (`DEC-001`):** CraveUp uses **React Navigation** (`@react-navigation/native-stack` and `@react-navigation/bottom-tabs`) with explicit TypeScript route parameter definitions rather than migrating the existing `blank-typescript` project to Expo Router.

---

## 13. Acceptance Criteria

CraveUp will be considered ready for final assignment submission only when all of the following criteria are verified on a physical iPhone (Expo Go) and in automated checks:

- [ ] **Authentication:** Valid DummyJSON credentials log in successfully; invalid/empty inputs show clear validation/API errors; simulated registration validates inputs and clearly communicates its simulated nature; authentication token persists in Expo SecureStore across full app reloads; Logout clears SecureStore and Redux state and returns to the Auth flow; authenticated user's name is visible in the app.
- [ ] **Navigation:** Unauthenticated users cannot access Home, Favourites, Profile, or Recipe Details; authenticated users can switch between Home, Favourites, and Profile bottom tabs; Recipe Details receives only `recipeId` with strict TypeScript route typing and loads recipe data independently.
- [ ] **Discovery & Details:** Home displays recipe cards (image, title, category/metadata) from TheMealDB; Loading, Error + Retry, and Empty states work cleanly; Recipe Details displays parsed ingredients with measurements and full cooking instructions.
- [ ] **State & Favourites:** Redux Toolkit and RTK Query manage app and API state; recipes can be added/removed from Favourites on both Home and Recipe Details with immediate sync; Favourites tab lists saved items and persists across full app restarts.
- [ ] **Smart Search (Twist):** Typing in search debounces requests; tapping category chips filters recipes; combining a search query and a category chip filters accurately by both criteria; zero-match combinations display a clear no-results state with reset/clear action.
- [ ] **UI/UX & Accessibility:** Centralized colour, typography, and spacing tokens are used consistently; Feather icons are used across the UI; layouts fit iPhone safe areas cleanly with ≥ 44×44 pt touch targets.
- [ ] **Optional Bonus (if implemented):** Dark mode toggle switches all screens/navigation cleanly and persists across app restarts.
- [ ] **Quality, Tests & Documentation:** `npx tsc --noEmit` passes with zero errors; ESLint passes with zero errors; at least 3 meaningful automated tests pass; public GitHub repo reflects incremental feature-based commits; `README.md` (with ≥ 3 Key Decisions in the student's own words), `AI_USAGE.md` (with genuine correction example), and a ≤ 3-minute narrated demo video are complete.
