# CraveUp

**Discover. Cook. Enjoy.**

CraveUp is a mobile food and recipe discovery application built with React Native, Expo, and TypeScript. It combines live recipe discovery from TheMealDB with a curated Sri Lankan (Tamil and Sinhala) recipe collection, debounced Smart Search with category filtering, secure session management, persistent user-scoped favourites, and persistent Light/Dark mode.

## Project & Assignment Details

| Field | Details |
| :--- | :--- |
| **Module** | IN3210 Mobile Applications Development — Assignment 2 (*Build Your Own Discovery App*) |
| **Student** | Gajanthan Sivaanbu |
| **Index Number** | 234065 |
| **Domain** | Food & Recipes |
| **Compulsory Twist** | Smart Search (400 ms debounced search + category filter chips + combined filtering) |
| **Optional Bonus** | Persistent Dark Mode |
| **Repository** | https://github.com/Gajanthan23/CraveUp |

---

## Implemented Features

- **Authentication & Validation:** Real login via DummyJSON (`POST /auth/login`), simulated registration (`POST /users/add`) with non-persistence disclosure, and client-side React Hook Form + Zod validation.
- **Secure Session Management:** Access and refresh tokens stored exclusively in Expo SecureStore, automatic session restoration via `/auth/me` with `/auth/refresh` recovery, network-vs-invalid error distinction, and confirmed logout.
- **Typed Navigation:** Strictly typed React Navigation (`AuthStack`, `MainStack`, and `MainTabs` with **Home**, **Favourites**, and **Profile** bottom tabs using Feather icons). `RecipeDetails` sits outside the bottom tabs and accepts strictly `{ mealId: string }`.
- **Recipe Discovery & Details:** Live recipe discovery from TheMealDB supplemented by 12 curated Sri Lankan dishes, responsive 1- and 2-column grids, pull-to-refresh, dedicated Loading/Error+Retry/Empty states, parsed `strIngredient1`–`20` / `strMeasure1`–`20` pairs, preserved instruction paragraphs, and validated external source/video links.
- **Smart Search (Compulsory Twist):** 400 ms debounced search input, API-backed category filter chips, combined search + category filtering, stale-result protection using RTK Query `currentData`, live result count, and one-tap **Clear Search & Filters** recovery.
- **Persistent Favourites:** Add/remove favourites from Home cards, Recipe Details, and the Favourites tab with instant cross-screen sync, user-scoped `AsyncStorage` persistence across app restarts, and per-account isolation.
- **Persistent Dark Mode (Optional Bonus):** Full Light and Dark semantic theming across all six screens, shared components, navigation chrome, and status bar, persisted via `AsyncStorage` with zero-flash startup restoration.

---

## Technology Stack

| Layer | Technology | Version (`package.json`) |
| :--- | :--- | :--- |
| Framework & Runtime | Expo / React Native / React | `~58.1.2` / `0.88.1` / `19.3.0` |
| Language | TypeScript (strict) | `~6.0.3` |
| Navigation | `@react-navigation/native`, `native-stack`, `bottom-tabs` | `^7.5.3` / `^7.21.2` / `^7.22.1` |
| State & Server Cache | Redux Toolkit & RTK Query (`@reduxjs/toolkit`, `react-redux`) | `^2.16.0` / `^9.3.1` |
| Forms & Validation | `react-hook-form`, `zod`, `@hookform/resolvers` | `^7.93.0` / `^4.6.7` / `^7.0.13` |
| Storage | `expo-secure-store`, `@react-native-async-storage/async-storage` | `~58.0.4` / `2.2.0` |
| Icons & Safe Area | `@expo/vector-icons` (Feather), `react-native-safe-area-context` | `^15.0.2` / `~5.11.1` |
| Quality & Testing | ESLint (`eslint-config-expo`), Jest (`jest-expo`), React Native Testing Library | `^9.39.5` / `~30.5.2` / `^14.1.1` |

---

## Installation & Expo Go Setup

### Prerequisites

- Node.js (LTS) and npm
- Git
- Physical iOS or Android device with **Expo Go** installed (on the same Wi-Fi network as your development machine)

### Run Locally

```bash
git clone https://github.com/Gajanthan23/CraveUp.git
cd CraveUp
npm install
npx expo start --go
```

*(You can also run `npm start`, which executes `expo start`.)*

1. Wait for Metro Bundler to start and display the QR code in the terminal.
2. **iOS:** Open the Camera app (or Expo Go) on your iPhone and scan the QR code to launch CraveUp in Expo Go.
3. **Android:** Open Expo Go and scan the QR code directly.
4. If LAN connectivity is blocked by a restricted network, run `npx expo start --go --tunnel`.

---

## Demo Login Credentials & Registration Behaviour

### Demo Login Credentials (Alias)

| Field | Value |
| :--- | :--- |
| **Username** | `gajanthan` |
| **Password** | `Gajanthan@123` |

> **Important Disclosure (Demo Alias):** `gajanthan` / `Gajanthan@123` is an **internal demo credential alias**, not a newly registered DummyJSON account. When this exact pair is submitted in `src/features/auth/api/authService.ts`, CraveUp maps it internally to DummyJSON's public demo account (`emilys`) and performs a real `POST https://dummyjson.com/auth/login` request, persisting the returned tokens in Expo SecureStore. Any incorrect password is rejected normally. For this demo account only, the UI personalizes the displayed profile (`Gajanthan Sivaanbu`, `@gajanthan`, `gajanthan.sivaanbu@example.com`, `GS` initials) across login and startup session restoration. Any other valid DummyJSON account (e.g. `michaelw` / `michaelwpass`) authenticates directly and displays its own DummyJSON profile.

### Simulated Registration Limitation

- The **Create account** screen validates all fields with Zod and submits a real `POST https://dummyjson.com/users/add` request.
- DummyJSON simulates user creation and does **not** permanently store new accounts; newly registered credentials cannot sign in via `/auth/login`.
- CraveUp discloses this limitation clearly in this README and on the Login screen after registration (`registration_simulated` notice), creates no fake tokens or simulated local sessions, and redirects successful submissions to Login.

---

## Architecture & Folder Structure

CraveUp uses a feature-based modular architecture under `src/`:

```text
CraveUp/
├── App.tsx                          # SafeAreaProvider, Redux Provider, zero-flash theme bootstrap, NavigationContainer
├── app.json                         # Expo configuration and plugins (expo-secure-store, expo-font)
├── AI_USAGE.md                      # Chronological AI assistance log and genuine correction examples
├── docs/
│   ├── planning/                    # Product requirements, rubric traceability, user/PACT analysis, technical decisions
│   ├── design/                      # Design system, component/screen specs, navigation, flows, HTML wireframes
│   └── screenshots/                 # Physical iPhone screenshots guide and image directory
└── src/
    ├── app/
    │   ├── store.ts                 # Redux Toolkit store (auth, favourites, theme, mealApi)
    │   └── hooks.ts                 # Typed useAppDispatch & useAppSelector
    ├── navigation/
    │   ├── types.ts                 # Strict param lists (AuthStackParamList, MainTabParamList, MainStackParamList)
    │   ├── RootNavigator.tsx        # Startup session restore, auth gating, and favourites hydration
    │   ├── AuthStack.tsx            # Login & Register native stack
    │   ├── MainStack.tsx            # MainTabs & RecipeDetails ({ mealId }) native stack
    │   └── MainTabs.tsx             # Home, Favourites & Profile bottom tabs
    ├── features/
    │   ├── auth/                    # authService, sessionManager, tokenStorage, authSlice, schemas, Login & Register
    │   ├── recipes/                 # recipesApi, sriLankanRecipes, normalizers, RecipeCard, Home & RecipeDetails
    │   ├── search/                  # useDebouncedSearch, smartSearch utils, SearchBar, FilterChip
    │   ├── favourites/              # favouritesSlice, thunks, favouritesStorage, FavouriteButton, FavouritesScreen
    │   └── profile/                 # ProfileScreen (identity, Dark Mode switch, confirmed Sign out)
    └── shared/
        ├── api/mealApi.ts           # Base RTK Query API slice for TheMealDB
        ├── components/              # AppButton, AppTextInput, ScreenContainer, Loading/Error/EmptyState, InlineBanner, SectionHeader
        └── theme/                   # Light/Dark colors, typography, tokens, themeSlice, themeStorage, useAppTheme
```

---

## State Management Justification

CraveUp uses **Redux Toolkit (RTK)** paired with **RTK Query**:

- **Clean separation of server vs. client state:** RTK Query (`mealApi` + `recipesApi`) manages all TheMealDB server caching, request deduplication, refetching, and `currentData` freshness without manual fetch boilerplate. Client state lives in three focused Redux slices (`auth`, `favourites`, `theme`).
- **Predictable cross-screen synchronization:** Toggling a favourite on Home immediately updates Recipe Details and the Favourites tab via a single source of truth; toggling Dark Mode in Profile immediately updates every mounted screen and navigator via `AppThemeContext`.
- **Security boundary:** Password-bearing and token-bearing DummyJSON requests bypass RTK Query mutations and Redux actions completely (`authService.ts` + `expo-secure-store`), preventing credentials or tokens from ever appearing in Redux state, caches, or logs.

---

## Key Technical Decisions

> **Note for Student Review (Gajanthan Sivaanbu):** Please review the four decisions below before final submission and adjust any wording so the engineering rationale reflects your own voice.

1. **React Navigation (`native-stack` + `bottom-tabs`) over Expo Router (`DEC-001`):**
   - Declarative auth gating (`AuthStack` vs. `MainStack`) driven directly by Redux session state prevents authenticated routes from being reachable via back navigation while keeping strict TypeScript param contracts (`RecipeDetails: { mealId: string }`) explicit and easy to audit.
2. **Dedicated Auth Request Service & Expo SecureStore Outside Redux (`DEC-003` + Security Correction):**
   - Rather than routing login/registration through RTK Query mutations (whose `originalArgs` are stored in Redux state), all DummyJSON auth requests run through dedicated async functions in `authService.ts`. Only sanitized user metadata enters Redux, while access/refresh tokens live strictly in encrypted OS storage via `expo-secure-store`.
3. **Smart Search Orchestration with 400 ms Debounce & `currentData` Protection (`DEC-002`):**
   - TheMealDB lacks a combined search-and-category endpoint. CraveUp routes empty+`All` to default discovery, empty+category to `filter.php?c=`, search+`All` to `search.php?s=`, and search+category to `search.php?s=` followed by client-side category filtering—strictly reading RTK Query `currentData` (never stale `data`) so rapid typing or category switches cannot flash outdated results.
4. **User-Scoped Favourites Persistence with Serialized Write Queue & Honest Rollback (`DEC-005`):**
   - Favourites are stored as normalized `RecipeSummary` arrays under `craveup:favourites:<userId>` in `AsyncStorage` so saved items render immediately after restart without N+1 detail fetches, remain strictly isolated across user accounts, survive logout on disk while clearing in-memory state, serialize writes per user to prevent race conditions, and roll back optimistically applied state on disk write failure.

---

## Smart Search Implementation

- **Debouncing:** `useDebouncedSearch` updates the controlled `SearchBar` text immediately on every keystroke while debouncing trimmed queries by **400 ms** (`SEARCH_DEBOUNCE_MS`). Tapping the clear icon resets both raw and debounced queries immediately and cancels pending timers.
- **Category Chips:** Loaded from TheMealDB `list.php?c=list`, deduplicated, and prefixed with `All` (selected by default) in a persistently mounted horizontal `ScrollView` header so typing never loses keyboard focus.
- **Combined Filtering & Recovery:** `resolveSmartSearchViewState` merges live TheMealDB results with matching local Sri Lankan recipes (deduplicated by `mealId`), distinguishes network errors from zero-match queries, displays live result counts, and provides a one-tap **Clear Search & Filters** action when no recipes match.

---

## Persistence & Bonus Dark Mode

### SecureStore Session Persistence
- **Keys:** `craveup.auth.access_token`, `craveup.auth.refresh_token` (`src/features/auth/storage/tokenStorage.ts`).
- **Startup Flow:** `RootNavigator` validates stored tokens via `GET /auth/me`, transparently refreshes expired access tokens via `POST /auth/refresh`, clears invalid tokens with a `session_expired` notice, and preserves tokens on temporary network/storage failures with Retry and Sign out controls.

### Favourites Persistence
- **Key:** `craveup:favourites:<userId>` (`src/features/favourites/storage/favouritesStorage.ts`).
- Restores automatically upon login/session restore, tolerates malformed JSON by recovering valid items with a dismissible notice, blocks destructive writes if initial hydration failed, and clears only in-memory state on logout.

### Persistent Dark Mode (Optional Bonus)
- **Key:** `craveup:theme` (`src/shared/theme/themeStorage.ts`, `'light'` default).
- `App.tsx` hydrates the saved theme preference before mounting `NavigationContainer` to avoid startup theme flashing.
- Both Light and Dark palettes in `src/shared/theme/colors.ts` use WCAG 2.1 AA-verified semantic tokens, including dark `onPrimary` (`#171512` on `#F28A65`) and high-contrast interactive borders (`borderInteractive`).
- Toggled from **Profile → Appearance → Dark Mode** using an accessible, native-driven `Animated` switch and preserved across logout and app restarts.

---

## Testing & Verification

### Commands

```bash
npx tsc --noEmit   # Strict TypeScript typecheck
npm run lint       # Expo ESLint check
npm test           # Jest + React Native Testing Library suite
```

### Actual Verified Results

- **TypeScript (`npx tsc --noEmit`):** 0 errors
- **ESLint (`npm run lint`):** 0 errors, 0 warnings
- **Automated Tests (`npm test`):** **14/14 test suites passed, 59/59 tests passed**

| Test Suite | Coverage |
| :--- | :--- |
| `authSchemas.test.ts` | Login & Registration Zod validation rules |
| `authService.test.ts` | Demo credential alias mapping, wrong-password rejection, standard DummyJSON logins |
| `sessionManager.test.ts` | Startup `/auth/me`, `/auth/refresh`, expired token clearing, network vs. storage failures, logout |
| `userDisplay.test.ts` | Personalized demo profile (`emilys` → `Gajanthan Sivaanbu`) and non-demo user isolation |
| `LoginScreen.test.tsx` | Clean Login UI, form validation, stale route notice clearing, sanitized Redux auth state |
| `normalizeRecipes.test.ts` | TheMealDB list normalization, `meals: null`, deduplication, invalid URL rejection |
| `normalizeRecipeDetails.test.ts` | `strIngredient1`–`20` / `strMeasure1`–`20` parsing, paragraphs, HTTP(S) links, not-found vs. malformed |
| `sriLankanRecipes.test.ts` | All 12 curated Sri Lankan dishes, unique IDs, lookup, and search/category matching |
| `RecipeCard.test.tsx` | Strict `mealId`-only navigation and non-nested sibling `FavouriteButton` isolation |
| `favourites.test.ts` | Duplicate prevention, toggling, `craveup:favourites:<userId>` persistence, user isolation, write-failure rollback |
| `smartSearch.test.tsx` | 400 ms debounce, immediate clear, category normalization, combined filtering, stale-result prevention |
| `theme.test.ts` | Light default, startup dark restoration, malformed/read-error fallback, logout preservation, write error |
| `AppButton.test.tsx` & `ErrorState.test.tsx` | Shared button press/disabled/loading states and ErrorState Retry callback |

---

## External APIs, Local Dataset & Image Attribution

- **Authentication API:** [DummyJSON Auth & Users API](https://dummyjson.com/) (`POST /auth/login`, `POST /users/add`, `GET /auth/me`, `POST /auth/refresh`).
- **Recipe API:** [TheMealDB Public API](https://www.themealdb.com/) (`search.php?s=`, `list.php?c=list`, `filter.php?c=`, `lookup.php?i=`). Recipe photography for API meals is served directly by TheMealDB.
- **Curated Local Sri Lankan Dataset (`src/features/recipes/data/sriLankanRecipes.ts`):** Because TheMealDB does not include these traditional dishes, CraveUp supplements live API discovery with 12 clearly labelled local records (`source: 'local'`, IDs prefixed `local-sl-*`):
  - *Tamil dishes:* Jaffna Crab Curry, Jaffna Kool, Idiyappam (String Hoppers), Dosa, Pongal, Vadai
  - *Sinhala dishes:* Kiribath (Milk Rice), Kottu Roti, Pol Sambol, Ambul Thiyal, Kokis, Hoppers (Appa)
- **Image Attribution:** Photographs for the 12 curated Sri Lankan recipes are Creative Commons / Public Domain food images hosted on [Wikimedia Commons](https://commons.wikimedia.org/). Icons throughout the application use Feather Icons via `@expo/vector-icons/Feather`.

---

## Application Screenshots

All screenshots below were captured directly from CraveUp running in **Expo Go on a physical iPhone**.

### Authentication

<table>
  <tr>
    <td align="center" width="33%">
      <img src="docs/screenshots/login.jpeg" width="230" alt="CraveUp Login screen in Light mode" /><br />
      <strong>Login</strong>
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/register.jpeg" width="230" alt="CraveUp Registration screen header and inputs" /><br />
      <strong>Registration (Top)</strong>
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/register2.jpeg" width="230" alt="CraveUp Registration form actions and Return to Login link" /><br />
      <strong>Registration (Form &amp; Login Link)</strong>
    </td>
  </tr>
</table>

### Recipe Discovery & Smart Search

<table>
  <tr>
    <td align="center" width="33%">
      <img src="docs/screenshots/home.jpeg" width="230" alt="CraveUp Home recipe discovery screen" /><br />
      <strong>Home — Recipe Discovery</strong>
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/smart-search-filtered.jpeg" width="230" alt="CraveUp Smart Search combined curry query and Chicken category filter" /><br />
      <strong>Smart Search — &ldquo;curry&rdquo; in Chicken</strong>
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/smart-search-empty.jpeg" width="230" alt="CraveUp Smart Search no matching recipes empty state" /><br />
      <strong>Smart Search — No Results</strong>
    </td>
  </tr>
</table>

### Favourites, Profile & Persistent Dark Mode

<table>
  <tr>
    <td align="center" width="33%">
      <img src="docs/screenshots/favourites.jpeg" width="230" alt="CraveUp Favourites screen with saved recipes" /><br />
      <strong>Favourites</strong>
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/profile.jpeg" width="230" alt="CraveUp Profile screen in Light mode" /><br />
      <strong>Profile (Light Mode)</strong>
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/dark-mode.jpeg" width="230" alt="CraveUp Profile screen in Persistent Dark Mode" /><br />
      <strong>Dark Mode (Bonus)</strong>
    </td>
  </tr>
</table>

### Recipe Details

<table>
  <tr>
    <td align="center" width="25%">
      <img src="docs/screenshots/recipe-details1.jpeg" width="190" alt="CraveUp Recipe Details hero image and ingredients" /><br />
      <strong>Overview &amp; Ingredients</strong>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/recipe-details2.jpeg" width="190" alt="CraveUp Recipe Details ingredients and initial cooking steps" /><br />
      <strong>Ingredients &amp; Steps</strong>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/recipe-details3.jpeg" width="190" alt="CraveUp Recipe Details step-by-step instructions" /><br />
      <strong>Cooking Instructions</strong>
    </td>
    <td align="center" width="25%">
      <img src="docs/screenshots/recipe-details4.jpeg" width="190" alt="CraveUp Recipe Details instructions and external source and video buttons" /><br />
      <strong>Steps &amp; Resources</strong>
    </td>
  </tr>
</table>

---

## Supporting Documentation

- [AI Usage Log](AI_USAGE.md)
- [Product Requirements](docs/planning/product-requirements.md)
- [Rubric Traceability Matrix](docs/planning/rubric-traceability.md)
- [Target Users & PACT Analysis](docs/planning/user-analysis.md)
- [Technical Decisions](docs/planning/technical-decisions.md)
- [Design System](docs/design/design-system.md) & [Navigation Architecture](docs/design/navigation.md)
