# CraveUp — Rubric Traceability Matrix

## 1. Purpose and Governance Notes

This document maps every CraveUp requirement defined in [product-requirements.md](./product-requirements.md) to the official **IN3210 Mobile Applications Development — Assignment 2** marking rubric.

- Only the official top-level rubric categories and mark totals are listed below; **no unofficial sub-mark breakdowns are invented**.
- **No marks are claimed as earned** in this document. All implementation statuses reflect the truthful current state of the repository at **Phase 02.5** (planning and design documentation only — application features have not yet been built).
- Every requirement will transition to `Completed` only after implementation and verification on a physical iPhone (Expo Go) and/or automated checks.

---

## 2. Official Marking Rubric Summary

| Official Rubric Category | Maximum Marks |
| :--- | :---: |
| Authentication and validation, including secure token storage | 15 |
| Navigation, authentication flow and typed parameters | 10 |
| API integration and data display, including loading, error and empty states | 15 |
| State management and persistence | 15 |
| Twist feature | 10 |
| UI/UX and responsiveness | 10 |
| Code quality and best practices | 15 |
| Git history, README and Key decisions | 5 |
| Demo video | 5 |
| **Core Total** | **100** |
| **Optional Bonus** (one selected bonus feature: Persistent Dark Mode) | **Up to +5** |

---

## 3. Planned Implementation Phases (Reference)

> **Note:** Phase numbers below represent the planned incremental execution roadmap for CraveUp and align with the approved choices in [technical-decisions.md](./technical-decisions.md).

- **Phase 00 – 01:** Expo Go connectivity, Fast Refresh verification, and GitHub repository initialization *(completed prior to Phase 02)*.
- **Phase 02:** Application planning, rubric traceability, user/PACT analysis, technical decisions, information architecture, visual design system, and screen specifications *(in progress — currently Phase 02.5)*.
- **Phase 03:** Core project architecture, design tokens, Redux Toolkit store setup, ESLint, and navigation scaffolding.
- **Phase 04:** Authentication (DummyJSON login, simulated registration, validation, SecureStore persistence, logout).
- **Phase 05:** TheMealDB recipe discovery feed, recipe cards, loading/error/empty states, and independent Recipe Details screen.
- **Phase 06:** Smart Search twist (debounced search, category filter chips, combined filtering, no-results state).
- **Phase 08:** Favourites and Persistence (`DEC-005`), automated tests (≥ 3 meaningful tests), full ESLint/TypeScript verification, and physical iPhone QA pass.
- **Phase 09 – 10:** Final `README.md` (with screenshots and student-authored Key Decisions), finalized `AI_USAGE.md`, and ≤ 3-minute narrated demo video.
- **Phase 11 — Persistent Dark Mode:** Optional Bonus — Persistent Dark Mode (implemented only after compulsory functionality is verified per `DEC-004`).

---

## 4. Requirement-to-Rubric Traceability Matrix

| Requirement ID | Requirement Description | Official Rubric Category | Planned Implementation Phase | Acceptance Criteria | Planned Verification Method | Implementation Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `AUTH-01` | Login via DummyJSON (`POST /auth/login`) using username and password. | Authentication and validation, including secure token storage | Phase 04 | Valid DummyJSON user credentials authenticate successfully and transition the user into the main app flow. | Manual test on physical iPhone (Expo Go) + RTK Query / auth service check | Not Started |
| `AUTH-02` | Simulated registration via DummyJSON `POST /users/add` with clear limitation notice and redirect to Login (`DEC-003`). | Authentication and validation, including secure token storage | Phase 04 | Registration validates inputs, calls `POST /users/add`, clearly explains DummyJSON's non-persistent limitation, redirects to Login, and creates no artificial tokens or local simulated session. | Manual test on physical iPhone (Expo Go) + code inspection (no fake token stored) | Not Started |
| `AUTH-03` | Client-side input validation and meaningful error messages for validation and API failures. | Authentication and validation, including secure token storage | Phase 04 | Empty/invalid fields block submission with clear field-level messages; wrong credentials or network failures show clear, readable error messages without crashing. | Automated unit tests for validation rules + manual invalid-login tests on iPhone | Not Started |
| `AUTH-04` | Secure authentication token persistence using Expo SecureStore (`expo-secure-store`). | Authentication and validation, including secure token storage | Phase 04 | Access token is saved in SecureStore on login and restored automatically after completely closing and reopening the app in Expo Go. | Code inspection (SecureStore usage) + full app restart test on iPhone | Not Started |
| `AUTH-05` | Logout clears SecureStore tokens, resets Redux auth state, and returns to Auth navigation. | Authentication and validation, including secure token storage | Phase 04 | Tapping Logout removes stored tokens from SecureStore, clears Redux auth state, redirects to Login, and stays logged out after app restart. | Manual logout + full app restart test on iPhone | Not Started |
| `AUTH-06` | Display authenticated user's name in the authenticated UI. | Authentication and validation, including secure token storage | Phase 04 | Logged-in user's name is rendered clearly in the authenticated interface (e.g., Home greeting and Profile tab). | Visual verification on physical iPhone after login | Not Started |
| `NAV-01` | Separate authentication navigation flow isolated from the authenticated main application flow. | Navigation, authentication flow and typed parameters | Phase 03 & Phase 04 | Unauthenticated state renders only Auth screens (`Login`, `Register`); authenticated state renders only Main tabs/stack; back button cannot bypass auth gating. | Manual auth/unauth flow navigation test on iPhone | Not Started |
| `NAV-02` | Bottom tab navigator containing compulsory **Home** and **Favourites** tabs. | Navigation, authentication flow and typed parameters | Phase 03 | Authenticated users can switch cleanly between Home and Favourites tabs with clear active tab indicators and Feather icons. | Manual tab switching test on physical iPhone | Not Started |
| `NAV-03` | *(Proposed Enhancement)* Dedicated **Profile** bottom tab for user details, settings, and Logout. | Navigation, authentication flow and typed parameters | Phase 03 & Phase 04 | Profile tab is reachable from the bottom tab bar, displays user details, hosts settings, and triggers Logout reliably. | Manual test on physical iPhone | Not Started |
| `NAV-04` | Strict TypeScript-typed route names and route parameters using React Navigation (`DEC-001`). | Navigation, authentication flow and typed parameters | Phase 03 | All route params are defined in explicit React Navigation TypeScript param lists; `npx tsc --noEmit` catches invalid route names or missing/wrong params. | Static TypeScript check (`npx tsc --noEmit`) + code review | Not Started |
| `NAV-05` | Recipe Details receives **only** `mealId` via route params and independently retrieves its data. | Navigation, authentication flow and typed parameters | Phase 05 | Navigation call passes `{ mealId: string }` only (no serialized meal object); Details screen fetches recipe via `mealId`. | Code inspection of navigation params + manual navigation from Home and Favourites on iPhone | Not Started |
| `API-01` | Recipe discovery feed fetched from TheMealDB public API. | API integration and data display, including loading, error and empty states | Phase 05 | Opening Home fetches and renders a scrollable list of recipes from TheMealDB via RTK Query. | Manual test on physical iPhone + network/log verification | Not Started |
| `API-02` | Recipe cards display image, title, and supporting metadata/description or status. | API integration and data display, including loading, error and empty states | Phase 05 | Every recipe card renders thumbnail image (with fallback), readable title, and category/area metadata or status tag cleanly without overflow. | Visual inspection on physical iPhone across varied recipe titles | Not Started |
| `API-03` | Dedicated Loading, Error (with Retry), and Empty UI states for async views. | API integration and data display, including loading, error and empty states | Phase 05 | Loading indicator appears while fetching; airplane/offline mode triggers Error state with working Retry button; empty API payload renders clear Empty state. | Manual online, offline/retry, and empty-state testing on iPhone | Not Started |
| `API-04` | Recipe Details independently retrieves full recipe record via `lookup.php?i=<mealId>`. | API integration and data display, including loading, error and empty states | Phase 05 | Opening Details triggers ID-based lookup with dedicated loading, error/retry, and not-found states. | Manual test on iPhone (valid ID + offline retry test) | Not Started |
| `API-05` | Recipe Details displays parsed ingredients with measurements and cooking instructions. | API integration and data display, including loading, error and empty states | Phase 05 | All non-empty `strIngredient1..20` and `strMeasure1..20` pairs render cleanly alongside formatted `strInstructions`, with empty/null slots omitted. | Automated unit test on ingredient parser + manual visual verification on iPhone | Not Started |
| `STATE-01` | Centralized state management with Redux Toolkit and RTK Query. | State management and persistence | Phase 03 & Phase 05 | Redux store configures RTK Query API slice(s) and feature slices with typed `useAppDispatch` and `useAppSelector` hooks. | Code inspection + `npx tsc --noEmit` + runtime verification | Not Started |
| `STATE-02` | Clean separation between RTK Query server state and Redux Toolkit client slices. | State management and persistence | Phase 03 – Phase 08 | API caching/loading/error lives in RTK Query endpoints; auth session, favourites, search/filter selections, and optional theme live in focused Redux slices. | Architecture/code review + unit tests | Not Started |
| `FAV-01` | Add/remove favourites from both Home and Recipe Details with instant sync. | State management and persistence | Phase 08 | Toggling favourite on a Home card immediately reflects on Recipe Details and Favourites tab (and vice versa) without manual refresh. | Automated slice test + manual cross-screen toggle test on iPhone | Not Started |
| `FAV-02` | Favourites tab lists saved recipes, links to Recipe Details, and handles empty state. | State management and persistence | Phase 08 | Favourites tab renders all saved recipes, opens Details by `mealId`, allows removal, and displays a helpful empty state when empty. | Manual test on physical iPhone | Not Started |
| `FAV-03` | Favourites persist reliably across full application restarts (`DEC-005`). | State management and persistence | Phase 08 | Saved favourites remain intact after force-closing Expo Go and reopening CraveUp, scoped by authenticated user ID in `AsyncStorage`. | Manual add -> force-close -> reopen persistence test on iPhone | Not Started |
| `SEARCH-01` | Debounced recipe search input (400 ms debounce per `DEC-002`) on the discovery screen. | Twist feature | Phase 06 | Rapid typing delays API querying by 400 ms rather than firing per keystroke; clear button resets query cleanly. | Manual typing test + log/network observation + debounce/filter unit test | Not Started |
| `SEARCH-02` | Interactive category filter chips populated from TheMealDB (with `"All"` reset). | Twist feature | Phase 06 | Category chips load from TheMealDB, highlight the active category clearly, and filter the displayed recipe list. | Manual tap-through across categories on physical iPhone | Not Started |
| `SEARCH-03` | Combined search query and category filter working together accurately (`DEC-002`). | Twist feature | Phase 06 | Non-empty search queries `search.php?s=<query>` and filters by active category client-side; `meals: null` normalizes to `[]`; stale responses cannot overwrite current query results. | Automated unit test for combined filter & null normalization + manual test on iPhone | Not Started |
| `SEARCH-04` | Meaningful no-results state when search/filter produces zero matches. | Twist feature | Phase 06 | Zero-match queries display a clear message referencing active filters/search with a one-tap Reset/Clear action that restores recipes. | Manual test with non-matching keyword + category combination on iPhone | Not Started |
| `UI-01` | Centralized colour, typography, and spacing design tokens. | UI/UX and responsiveness | Phase 03 | Shared token module defines colours, font sizes/weights, radii, and spacing used consistently across all screens and components. | Code review confirming token adoption across components | Not Started |
| `UI-02` | Consistent Feather icons (`@expo/vector-icons/Feather`) throughout the UI. | UI/UX and responsiveness | Phase 03 – Phase 06 | All icons (tabs, search, clear, favourite, retry, back, logout, theme) use Feather icons with consistent sizing and colours. | Code inspection + visual check on iPhone | Not Started |
| `UI-03` | Responsive layouts, safe area handling, and accessible touch targets (≥ 44×44 pt iOS / ≥ 48×48 dp Android). | UI/UX and responsiveness | Phase 03 – Phase 08 | Content respects notch/home indicator safe areas, adapts cleanly without horizontal clipping, and interactive controls meet ≥ 44×44 pt (iOS) / ≥ 48×48 dp (Android) touch area guidelines. | Visual and tactile testing on physical iPhone + accessibility prop inspection | Not Started |
| `UI-04` | *(Proposed Enhancement)* Keyboard-aware forms and graceful image loading/fallbacks. | UI/UX and responsiveness | Phase 04 & Phase 05 | Keyboard does not obscure submit inputs on Login/Register/Search; broken/slow images show clean placeholder backgrounds without layout jumps. | Manual keyboard & slow-network testing on physical iPhone | Not Started |
| `QUALITY-01` | Strict TypeScript throughout the project with zero type errors. | Code quality and best practices | Phase 03 – Phase 08 | `npx tsc --noEmit` exits with code 0; API payloads, navigation params, Redux state, and props are explicitly typed. | `npx tsc --noEmit` CLI check | Not Started |
| `QUALITY-02` | Clean feature-based project architecture. | Code quality and best practices | Phase 03 | Code is organized into modular feature folders (`src/features/...`, `src/store/`, `src/theme/`, `src/navigation/`, etc.) with clear separation of concerns. | Directory structure & code review | Not Started |
| `QUALITY-03` | ESLint configured and passing without errors. | Code quality and best practices | Phase 03 – Phase 08 | `npx expo lint` (or configured ESLint script) exits with 0 errors across the codebase. | ESLint CLI check before PRs and final submission | Not Started |
| `QUALITY-04` | At least three meaningful automated tests passing reliably. | Code quality and best practices | Phase 08 | ≥ 3 automated tests verify real core behavior (e.g., auth validation, favourites Redux state, recipe ingredient parser / Smart Search filtering) and pass via `npm test`. | Automated Jest test suite execution (`npm test`) | Not Started |
| `DOC-01` | Public GitHub repository with genuine feature-based commits, branches, and PRs. | Git history, README and Key decisions | Phase 01 – Phase 09 | Public repo shows clean, incremental feature commits, topic branches, and PRs with no force-pushes or fabricated history. | Git log & GitHub repository inspection | In Progress |
| `DOC-02` | Complete `README.md` with setup steps, architecture, screenshots, state-management justification, and ≥ 3 student-authored Key Decisions. | Git history, README and Key decisions | Phase 09 | `README.md` clearly covers all required sections and includes genuine device screenshots and student-written Key Decisions. | Manual document review against assignment checklist | Not Started |
| `DOC-03` | Truthful `AI_USAGE.md` documenting AI assistance and ≥ 1 genuine correction example. | Git history, README and Key decisions | Phase 02 – Phase 09 | `AI_USAGE.md` accurately records AI usage per phase and includes at least one real, non-fabricated correction once it occurs during development. | Manual document review for accuracy and honesty | In Progress |
| `DEMO-01` | Narrated demo video (maximum 3 minutes) demonstrating the live app. | Demo video | Phase 09 | Video is ≤ 3:00, clearly narrated, and demonstrates auth, discovery, Smart Search, details, favourites persistence, and optional bonus feature on device. | Final video playback, duration check (≤ 3:00), and audio clarity check | Not Started |
| `BONUS-01` | *(Optional Bonus)* Persistent Dark Mode across all screens and navigation chrome. | Optional Bonus (up to +5 additional marks) | Phase 11 — Persistent Dark Mode | Toggling Dark Mode updates every screen, card, input, icon, and tab/header bar via theme tokens and persists across full app restarts. | Manual toggle + full app restart test on physical iPhone | Not Started |
