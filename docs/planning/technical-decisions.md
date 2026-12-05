# CraveUp — Technical Decisions Record (ADRs)

## Purpose

This document records the core architectural and technical decisions approved during **Phase 02.2 – Phase 02.4** to resolve the design questions identified in [product-requirements.md](./product-requirements.md), [navigation.md](../design/navigation.md), and [design-system.md](../design/design-system.md).

> **Implementation Status Notice:** All decisions recorded below are **approved design choices** guiding upcoming implementation phases. They are **not** evidence of completed implementation; runtime code has not yet been modified.

---

## Decision Summary

| Decision ID | Topic | Selected Approach | Planned Phase | Status |
| :--- | :--- | :--- | :--- | :--- |
| `DEC-001` | Navigation Architecture | React Navigation (`native-stack` + `bottom-tabs`) with explicit TypeScript param lists; no Expo Router | Phase 03 – Phase 05 | Approved — Not Yet Implemented |
| `DEC-002` | Smart Search Strategy | 400 ms debounce, mode-specific TheMealDB endpoints, client-side category filtering on non-empty search, `null` → `[]` normalization, stale-response protection | Phase 05 – Phase 06 | Approved — Not Yet Implemented |
| `DEC-003` | Simulated Registration & Token Persistence | DummyJSON `POST /users/add` → limitation notice → redirect to Login; real login via DummyJSON credentials; actual tokens persisted only in Expo SecureStore | Phase 04 (impl) & Phase 05 (auth testing) | Approved — Not Yet Implemented |
| `DEC-004` | Optional Bonus Feature | Persistent Dark Mode; centralized theme tokens planned from Phase 03; toggle & persistence built only after compulsory scope is verified | Phase 03 (tokens) & Phase 11 — Persistent Dark Mode (bonus toggle) | Approved — Not Yet Implemented |
| `DEC-005` | User-Scoped Favourite Ownership | Persist favourites in `AsyncStorage` keyed by authenticated user ID; clear in-memory favourites on logout without deleting saved collection; never store tokens with favourites | Phase 08 — Favourites and Persistence | Approved — Not Yet Implemented |

---

## DEC-001 — Navigation

- **Status:** Approved — Not Yet Implemented
- **Related Requirements:** `NAV-01`, `NAV-02`, `NAV-03`, `NAV-04`, `NAV-05`, `QUALITY-01`, `QUALITY-02`
- **Planned Implementation Phase:** Phase 03 (scaffolding & typed navigators), Phase 04 (Auth flow wiring), Phase 05 (Recipe Details route wiring)

### Context
CraveUp was initialized with the Expo `blank-typescript` template (`index.ts` and `App.tsx`). The assignment requires a separate authentication navigation flow, bottom tabs (`Home`, `Favourites`, and the proposed `Profile` tab), a `RecipeDetails` screen receiving only `mealId`, and strictly typed TypeScript route parameters.

### Selected Approach
Use **React Navigation** (`@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`) with explicit TypeScript route parameter list definitions (e.g., `AuthStackParamList`, `MainTabParamList`, and `MainStackParamList` where `RecipeDetails: { mealId: string }`). Do **not** introduce Expo Router into the existing `blank-typescript` project.

### Alternatives Considered
1. **Migrating the existing `blank-typescript` project to Expo Router (file-based routing):** Requires rewriting the entry point (`expo-router/entry`), restructuring files into `src/app/`, configuring Metro/linking conventions, and adapting route param typing to string query-based `useLocalSearchParams`.
2. **Custom state-driven screen switcher without a navigation library:** Lacks native iOS back gestures, native stack headers, tab bar ergonomics, and standard mobile navigation semantics.

### Rationale
- Fits the initialized `blank-typescript` project naturally with zero template migration risk or churn.
- Makes separate Auth vs. Main conditional navigator trees explicit and straightforward to drive directly from Redux auth state.
- Provides first-class compile-time TypeScript checking for route names and parameter shapes (`{ mealId: string }`) without stringly-typed query parsing.
- Fully compatible with Expo Go (SDK 58) on iOS via Expo-compatible `react-native-screens` and `react-native-safe-area-context`.

### Trade-offs
- Requires maintaining explicit navigator configuration files and TypeScript param types manually instead of auto-generating routes from folder structure.
- Deep-linking configuration is manual if ever needed in the future (not required for IN3210 Assignment 2 scope).

### Verification Strategy
- Static type verification with `npx tsc --noEmit` confirming strict route and param typing (including verifying `RecipeDetails` accepts only `{ mealId: string }`).
- Manual testing on a physical iPhone (Expo Go) verifying Auth/Main isolation, bottom tab switching (`Home`, `Favourites`, `Profile`), native iOS back transitions, and safe-area alignment.

---

## DEC-002 — Smart Search Strategy

- **Status:** Approved — Not Yet Implemented
- **Related Requirements:** `API-01`, `API-03`, `STATE-01`, `STATE-02`, `SEARCH-01`, `SEARCH-02`, `SEARCH-03`, `SEARCH-04`
- **Planned Implementation Phase:** Phase 05 (base TheMealDB RTK Query endpoints) and Phase 06 (debounced Smart Search, category chips, combined filtering, and no-results UI)

### Context
Smart Search is the compulsory assignment twist. TheMealDB's free public API (`v1/1`) has specific endpoint constraints: it does **not** expose a complete paginated recipe catalogue and does **not** provide a single server-side endpoint that filters by both keyword search and category simultaneously. Additionally, `search.php?s=<query>` returns `{ meals: null }` when no recipes match, and `filter.php?c=<category>` returns summary records (`idMeal`, `strMeal`, `strMealThumb`) without full instructions or ingredients.

### Selected Approach
Implement deterministic Smart Search orchestration powered by RTK Query and a **400 ms debounce** on the recipe name search input:

1. **Empty search + Category = `"All"`:** Load a default discovery recipe collection from TheMealDB (via `GET /search.php?s=`).
2. **Empty search + Specific category selected:** Query TheMealDB's category-filter endpoint (`GET /filter.php?c=<category>`).
3. **Non-empty search (regardless of category):** Query TheMealDB's name-search endpoint (`GET /search.php?s=<trimmedQuery>`) — which returns meal objects containing `strCategory` — and apply the selected category filter client-side when the active category is not `"All"`.
4. **Null normalization:** Transform all `meals: null` API responses into empty arrays (`[]`) inside RTK Query `transformResponse` handlers so UI components never crash on null checks.
5. **Stale-response protection:** Do **not** assume RTK Query caching alone eliminates stale UI results (for example, `data` in RTK Query hooks retains the previous argument's value while a new request is in flight). Implementation must explicitly select data corresponding strictly to the current active query arguments (e.g., reading `currentData` alongside `isFetching`) and verify rapid query changes so outdated responses cannot replace results for the current query.

### Alternatives Considered
1. **Fetching `filter.php?c=<category>` and then issuing N parallel `lookup.php?i=<id>` calls before searching:** Causes excessive API requests, high latency on mobile networks, and potential rate-limiting issues on the free public API.
2. **Always fetching `filter.php?c=<category>` and filtering titles client-side when search is non-empty:** Works when category is selected, but fails when category is `"All"` and requires divergent code paths; querying `search.php?s=<query>` for non-empty search returns full metadata (`strCategory`, `strArea`) in a single request and enables clean client-side category filtering.
3. **No debounce (querying on every keystroke):** Triggers redundant network traffic, jittery loading states, and degraded battery/network performance.

### Rationale
- Respects the real capabilities and limitations of the free TheMealDB API without making false claims about pagination or server-side combined filtering.
- Keeps network usage efficient (single request per debounced query or category switch, cached by RTK Query).
- Eliminates race conditions where an earlier slow request could overwrite newer search results.
- Guarantees safe empty-list rendering and a clear no-results state when combined search + category returns zero matches.

### Trade-offs
- The default `"All"` discovery list (`search.php?s=`) returns TheMealDB's default subset rather than an exhaustive paginated catalogue of every meal in the database.
- When browsing a specific category with an empty search box, `filter.php?c=<category>` returns summary items without `strArea`, so recipe cards display the active category label gracefully while Recipe Details always fetches full details via `lookup.php?i=<id>`.

### Verification Strategy
- Verify the actual live behaviour and payload shape of the default discovery endpoint (`GET /search.php?s=`) during **Phase 06** implementation (not yet executed against the live API during Phase 02).
- Automated unit tests verifying `meals: null` normalization, combined search + category filtering logic, and debounce/filter edge cases.
- Manual verification on a physical iPhone (Expo Go) testing rapid typing (400 ms debounce) and rapid query/category switches to confirm stale responses never overwrite current results, zero-result recovery with one-tap Clear/Reset, and offline Retry behavior.

---

## DEC-003 — Simulated Registration

- **Status:** Approved — Not Yet Implemented
- **Related Requirements:** `AUTH-01`, `AUTH-02`, `AUTH-03`, `AUTH-04`, `AUTH-05`, `AUTH-06`
- **Planned Implementation Phase:** Phase 04 (Authentication, Validation, and SecureStore implementation) and **Phase 05** (Authentication feature testing)

### Context
The assignment requires both Login and Registration flows powered by DummyJSON, secure token persistence via Expo SecureStore, and honest handling of DummyJSON's mock-API behavior. DummyJSON's `POST /users/add` endpoint simulates creating a user and returns a mock response, but it does **not** persist new users to DummyJSON's database — so a newly registered account cannot subsequently authenticate through `POST /auth/login`.

During Phase 02.1 planning, an initial draft floated creating a locally generated mock token/session as one option for simulated registration. On review, that approach was rejected because minting artificial client-side authentication tokens undermines authentic token security semantics and obscures the distinction between a real DummyJSON auth session and a simulated registration endpoint.

### Selected Approach
1. **Simulated Registration Endpoint:** Submit validated registration inputs to DummyJSON `POST https://dummyjson.com/users/add`.
2. **Transparent Post-Registration Flow:** Upon a successful simulated response, display a clear confirmation message explaining that registration is simulated by DummyJSON (the account is not permanently saved on the public API) and **redirect the user to the Login screen**.
3. **Real Authentication Only:** Actual login must occur through `POST https://dummyjson.com/auth/login` using supported DummyJSON credentials (documented clearly for testing).
4. **No Artificial Tokens:** Do **not** generate synthetic/fake authentication tokens or create a simulated local authenticated session after registration.
5. **Secure Token Storage:** Persist actual DummyJSON authentication tokens exclusively in **Expo SecureStore** (`expo-secure-store`) — **never** in `AsyncStorage` — and delete them completely on Logout.

### Alternatives Considered
1. **Creating an artificial local token / simulated authenticated session after registration:** Rejected because it fabricates authentication tokens client-side, cannot be validated against DummyJSON (`/auth/me`), and weakens the integrity of SecureStore token-persistence demonstration.
2. **Omitting the registration screen entirely:** Rejected because registration (simulated) is an explicit assignment requirement.

### Rationale
- Keeps authentication boundaries clean, honest, and easy to explain during assessment and demo.
- Ensures every token stored in Expo SecureStore is a genuine token returned by `POST https://dummyjson.com/auth/login`.
- Communicates DummyJSON's public mock API limitation transparently to users and examiners.

### Trade-offs
- Users completing the simulated registration form must log in on the Login screen using supported DummyJSON credentials rather than signing in with their newly submitted username/password. Clear in-app helper messaging and README documentation mitigate any confusion.

### Verification Strategy (Scheduled for Phase 05)
- Automated unit tests covering Login and Register validation rules (Phase 05).
- Manual end-to-end tests on a physical iPhone (Expo Go) during Phase 05:
  - Submit valid Register form → confirm `POST /users/add` succeeds, limitation notice is displayed clearly, no token is written to SecureStore, and app redirects to Login.
  - Log in with valid DummyJSON credentials → confirm actual token is persisted in SecureStore, user name is displayed, session survives full app restart, and Logout clears SecureStore completely.
- Static code review confirming tokens are never written to `AsyncStorage`.

---

## DEC-004 — Optional Bonus

- **Status:** Approved — Not Yet Implemented
- **Related Requirements:** `UI-01`, `NAV-03`, `BONUS-01`
- **Planned Implementation Phase:** Phase 03 (centralized theme token architecture supporting Light/Dark palettes) and **Phase 11 — Persistent Dark Mode** (appearance toggle and persistence — only after compulsory functionality is verified)

### Context
The assignment rubric offers up to 5 additional bonus marks for **one** selected bonus feature. Adding unverified bonus functionality prematurely risks destabilizing core compulsory features before the submission deadline.

### Selected Approach
1. **Selected Bonus Feature:** **Persistent Dark Mode** (the sole optional bonus feature).
2. **Token-First Architecture:** Design centralized theme tokens (`src/theme/`) from the beginning (Phase 03) with semantic colour roles (`background`, `surface`, `textPrimary`, `textSecondary`, `border`, `accent`, `error`, etc.) so Light and Dark themes map cleanly without refactoring screens later.
3. **Strict Implementation Gate:** Implement the user-facing appearance toggle (in the Profile tab), theme Redux slice/wiring, and `AsyncStorage` persistence **only after** all compulsory features (Auth, Navigation, Discovery/Details, Favourites, Smart Search, ESLint, and core verification) are complete and verified.

### Alternatives Considered
1. **Implementing Dark Mode concurrently with early feature development:** Increases testing surface area and risk of theme regressions while core screens are still evolving.
2. **Selecting multiple bonus features or skipping theme-token preparation:** Multiple bonus features violate the single-bonus scope rule and risk deadline overrun; skipping semantic tokens early would force costly refactoring across every screen later.

### Rationale
- Aligns directly with the kitchen/evening reading context identified in [user-analysis.md](./user-analysis.md).
- Designing semantic theme tokens upfront has near-zero overhead while guaranteeing clean Light/Dark switching later.
- Enforcing a strict completion gate protects the 100 core assignment marks first.

### Trade-offs
- Dark Mode remains unavailable in early development builds until compulsory functionality passes verification in Phase 06.
- Requires verifying WCAG AA contrast across both Light and Dark palettes once implemented in Phase 11 — Persistent Dark Mode.

### Verification Strategy
- Phase 03 code review confirming screens consume semantic theme tokens rather than hardcoded hex colours.
- Phase 11 manual test on a physical iPhone (Expo Go): toggle Light ↔ Dark mode in Profile, inspect every screen (Home, Smart Search, Recipe Details, Favourites, Profile, and Login/Register after logout) for contrast and readability, force-close Expo Go, reopen CraveUp, and confirm the chosen theme persists.

---

## DEC-005 — User-Scoped Persistent Favourites Ownership

- **Status:** Approved — Not Yet Implemented
- **Related Requirements:** `FAV-01`, `FAV-02`, `FAV-03`, `AUTH-05`, `STATE-02`
- **Planned Implementation Phase:** Phase 08 — Favourites and Persistence

### Context
CraveUp supports authentication via DummyJSON (where different demo users may sign in on the same device) and persistent favourites across app restarts. Storing all favourites under a single global `AsyncStorage` key would leak one user's saved recipes to another user after logout/login, whereas deleting all stored favourites on logout would discard a user's collection unnecessarily if they sign back in.

### Selected Approach
1. **User-Keyed Storage:** Persist each user's favourite recipe summaries (`SavedRecipeSummary`) in `AsyncStorage` keyed by the authenticated user's ID (`craveup:favourites:<userId>`).
2. **Logout Cleanup:** On confirmed logout, clear active in-memory user-specific state (Redux `favourites` slice) without deleting the user's persisted `craveup:favourites:<userId>` collection.
3. **Honest Failure, Storage Error Distinction & Stale-Write Protection:**
   - Distinguish **malformed stored data** (corrupted JSON / invalid schema → safely normalize/recover to `[]` without crashing) from **temporary storage read failures** (`AsyncStorage.getItem` I/O error → preserve existing disk data and render retryable `ErrorState` without overwriting storage).
   - Never claim a persistent save succeeded when `AsyncStorage.setItem` rejects; serialize async writes per user with revision tracking so failed earlier writes **cannot** overwrite or roll back newer successful operations.
4. **Strict Token Separation:** Never store authentication tokens alongside favourites in `AsyncStorage`; tokens remain strictly isolated in Expo SecureStore (`DEC-003`).

### Alternatives Considered
1. **Single global `AsyncStorage` key shared across all sessions:** Simpler, but mixes favourites across different DummyJSON accounts on the same device.
2. **Deleting persisted favourites on every logout:** Prevents cross-account leakage, but forces a returning user to lose their saved recipes after signing out and back in.

### Rationale
- Cleanly isolates user-specific data in memory and on disk while preserving a returning user's saved recipes across logout/login cycles.
- Maintains strict separation between sensitive authentication tokens (SecureStore) and non-sensitive recipe bookmarks (`AsyncStorage`).

### Trade-offs
- Requires passing the authenticated `userId` when hydrating and persisting the `favourites` slice after login or session restoration.
- Because DummyJSON demo accounts are public test users, persisted favourites remain device-local rather than cloud-synced.

### Verification Strategy
- Automated unit tests verifying favourites slice clearing on logout and user-keyed storage helper behavior.
- Manual test on a physical iPhone (Expo Go): save favourites under User A → restart app (confirm restored) → logout → log in as User B (confirm User A's favourites do not appear) → log back in as User A (confirm User A's favourites restore cleanly).
