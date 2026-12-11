# AI Usage Log — CraveUp

- **Project:** CraveUp (Food & Recipes Discovery App)
- **Module:** IN3210 Mobile Applications Development — Assignment 2
- **Student Index:** 234065
- **AI Assistant Used:** Antigravity AI Coding Assistant

## Policy and Transparency Statement

This document provides a truthful, chronological record of how AI tools were used during the planning, design, implementation, testing, and documentation of CraveUp. All entries reflect actual work performed. No usage records, test results, or correction examples are fabricated, and every generated artifact, architectural choice, and pull request merge is reviewed by the student.

## Summary of AI Tools, Assistance & Human Oversight

- **AI Tool Used:** Antigravity AI Coding Assistant (with terminal/file tools and Expo/TypeScript/Jest verification).
- **Where AI Assisted:** Environment diagnostics, planning/design documentation and static HTML wireframes, TypeScript/React Native/Redux Toolkit/RTK Query implementation, automated Jest + React Native Testing Library tests, QA code audits, and documentation drafting.
- **Genuine Student Verification & Ownership:** The student defined all requirements, scope boundaries, and technical decisions (`DEC-001`–`DEC-005`), tested builds on a physical iPhone via Expo Go (confirming connectivity, Fast Refresh, design previews, auth flows, UI polish issues, and keyboard behaviour), reported real iOS visual/interaction defects, reviewed changes, and created/merged GitHub pull requests into `main`.
- **Key Corrections to AI-Generated Output:** Documented in full under [Genuine AI Correction Examples](#genuine-ai-correction-examples), including rejecting artificial local auth sessions (`DEC-003`), removing password-bearing RTK Query auth mutations (security correction), and fixing iOS UI/keyboard defects caught during physical iPhone testing.

---

## Chronological AI Assistance Log

### Phase 00 & Phase 01 — Environment Setup, Expo Go Verification, and GitHub Initialization (2026-12-04)

- **How AI Was Used:**
  - Checked Windows 11 environment prerequisites (identifying missing Node.js/npm and installing Node.js LTS via `winget`), verified current iOS Expo Go compatibility (Expo SDK 58), scaffolded the `blank-typescript` Expo project, configured `slug: "craveup"` in `app.json`, updated `App.tsx` to verify Expo Go connection and Fast Refresh on a physical iPhone, tightened `.gitignore`, and connected the local repository to `https://github.com/Gajanthan23/CraveUp.git`.
- **Human Verification & Actions:**
  - Approved installation/network commands, authenticated Expo CLI and Expo Go on physical iPhone, scanned the QR code to confirm live app loading and Fast Refresh on device, and authenticated Git Credential Manager to push `main` to GitHub.

### Phase 02.1 — Product Requirements and Rubric Traceability (2026-12-04)

- **How AI Was Used:**
  - Verified clean Git state on `main`, synchronized with `origin/main` (`--ff-only`), and created the feature documentation branch `docs/02-product-design`.
  - Structured and drafted `docs/planning/product-requirements.md` from the student's assignment specification, explicitly separating compulsory assignment requirements, proposed enhancements (such as the Profile tab), the optional bonus feature (Persistent Dark Mode), and technical implementation decisions, while documenting DummyJSON's simulated registration behavior and TheMealDB API constraints.
  - Structured and drafted `docs/planning/rubric-traceability.md` mapping every requirement ID (`AUTH-*`, `NAV-*`, `API-*`, `STATE-*`, `FAV-*`, `SEARCH-*`, `UI-*`, `QUALITY-*`, `DOC-*`, `DEMO-*`, `BONUS-*`) to the exact official marking rubric categories, planned phases, acceptance criteria, verification methods, and truthful current implementation status.
  - Created this initial `AI_USAGE.md` log and verified documentation formatting and Git hygiene (`git status`, `git diff --check`) before making separate scoped commits.
- **Files Produced / Updated:**
  - `docs/planning/product-requirements.md`
  - `docs/planning/rubric-traceability.md`
  - `AI_USAGE.md`
- **Human Review & Ownership:**
  - The student defined the assignment scope, compulsory twist, exclusions, and rubric structure, and reviews all planning documents on the `docs/02-product-design` branch before any pull request merge into `main`.

### Phase 02.2 — Target Users, PACT Analysis, and Technical Decisions (2026-12-04)

- **How AI Was Used:**
  - Verified clean Git state and synchronization on `docs/02-product-design` against `origin/docs/02-product-design`, and read existing Phase 02.1 planning documentation.
  - Drafted `docs/planning/user-analysis.md` documenting three proposed target user groups, three explicitly assumption-based provisional personas (with no fabricated research data), a full PACT analysis mapped to UI/UX requirements, realistic hypothetical usage scenarios, UCD principles, measurable usability criteria (including 44 pt iOS / 48 dp Android touch targets), and explicit research limitations.
  - Documented the four approved technical decisions (`DEC-001` Navigation, `DEC-002` Smart Search strategy, `DEC-003` Simulated registration & SecureStore policy, and `DEC-004` Optional dark mode bonus) in `docs/planning/technical-decisions.md` with context, alternatives, rationale, trade-offs, phases, and verification strategies.
  - Aligned `docs/planning/product-requirements.md` and `docs/planning/rubric-traceability.md` with `DEC-001`–`DEC-004` while preserving all requirement IDs and truthful `Not Started` statuses for unimplemented features.
- **Files Produced / Updated:**
  - `docs/planning/user-analysis.md`
  - `docs/planning/technical-decisions.md`
  - `docs/planning/product-requirements.md`
  - `docs/planning/rubric-traceability.md`
  - `AI_USAGE.md`
- **Human Decisions & Review:**
  - The student resolved the Phase 02.1 open questions by approving React Navigation (`DEC-001`), the 400 ms debounced Smart Search orchestration (`DEC-002`), the DummyJSON `POST /users/add` + redirect-to-Login flow with real tokens only (`DEC-003`), and gating Persistent Dark Mode until after compulsory features pass verification (`DEC-004`).

### Phase 02.3 — Information Architecture and User Flows (2026-12-05)

- **How AI Was Used:**
  - Verified clean Git state and remote synchronization on `docs/02-product-design` and reviewed existing Phase 02.1–02.2 planning documents.
  - Drafted `docs/design/navigation.md` detailing the 7-screen inventory, React Navigation hierarchy (`RootNavigator` → `SessionLoading` / `AuthStack` / `MainStack` with `MainTabs` and `RecipeDetails`), documentation-only TypeScript param contracts (`mealId: string`), authentication session validation and error-distinction rules, and a Mermaid navigation diagram.
  - Drafted `docs/design/user-flows.md` covering all 16 end-to-end user flows, startup and Smart Search Mermaid diagrams, RTK Query `currentData`/active-argument stale-result safeguards, proposed user-scoped favourite ownership (`DEC-005`), and the 9-state application screen-state matrix.
  - Aligned `docs/planning/product-requirements.md`, `docs/planning/rubric-traceability.md`, `docs/planning/technical-decisions.md`, and `docs/planning/user-analysis.md` to use `mealId` consistently, tighten `DEC-002` stale-result protection, and record proposed `DEC-005`.
- **Files Produced / Updated:**
  - `docs/design/navigation.md`
  - `docs/design/user-flows.md`
  - `docs/planning/product-requirements.md`
  - `docs/planning/rubric-traceability.md`
  - `docs/planning/technical-decisions.md`
  - `docs/planning/user-analysis.md`
  - `AI_USAGE.md`
- **Human Decisions & Review:**
  - The student defined the target navigation hierarchy, canonical `mealId` parameter contract, strict separation between invalid auth and temporary network errors during bootstrap, explicit stale-result verification requirements, and proposed user-scoped favourite ownership. No runtime code was modified and no user testing or rendering checks were claimed.

### Phase 02.4 — Visual Identity and Design System (2026-12-05)

- **How AI Was Used:**
  - Verified clean Git state and remote synchronization on `docs/02-product-design` and ran an external (outside-repo) Node.js WCAG 2.1 relative-luminance contrast calculation script across all proposed Light and Dark theme token pairings.
  - Drafted `docs/design/design-system.md` documenting CraveUp's Contemporary Culinary Editorial identity, finalized Light/Dark semantic tokens, WCAG 2.1 contrast verification results (`46/46` passing checks), native system typography scale, spacing/radii/control-sizing tokens (`touchTargetMin: 48`), Feather-only iconography rules, and authentic TheMealDB food photography guidelines.
  - Drafted `docs/design/component-specifications.md` defining reusable design contracts for 11 UI components (`AppButton`, `AppTextInput`, `ScreenContainer`, `RecipeCard` with non-nested sibling `FavouriteButton`, `SearchBar`, `FilterChip`, `FavouriteButton`, `LoadingState`, `ErrorState`, `EmptyState`, and `SectionHeader`).
  - Created a self-contained static HTML visual reference (`docs/design/wireframes/design-system-preview.html`) using CSS custom properties and mock recipe cards with zero CDN or framework dependencies; verified inline JS syntax and zero external URLs statically (live Chrome DevTools visual inspection was attempted but unavailable because the `chrome_devtools` MCP server was not connected in this session).
  - Updated `DEC-005` across planning and design documents to reflect its accepted planning status (`Approved — Not Yet Implemented`) and corrected implementation phase (`Phase 08 — Favourites and Persistence`).
- **Factual WCAG Contrast Token Adjustments (Measured During Phase 02.4 Design Verification):**
  - *Dark `onPrimary`:* Measured `#FFFFFF` on Dark `primary` (`#F28A65`) at `2.44:1` (fails WCAG AA `4.5:1`). Set Dark `onPrimary` and `selectedChipText` to `#171512`, yielding `7.46:1` on `#F28A65` and `5.78:1` on `#D97653` (Light `onPrimary` remains `#FFFFFF` at `5.19:1` / `7.29:1`).
  - *Interactive vs. Decorative Borders:* Measured Light `border` (`#E5DDD4`) at `1.26:1`/`1.34:1` and Dark `border` (`#403A34`) at `1.63:1`/`1.43:1` against `background`/`surface` (fails WCAG 1.4.11 `3.0:1` for interactive boundaries). Kept `border` strictly for subtle non-interactive dividers and added `borderInteractive` (`#8F857A` light → `3.39:1`/`3.62:1`; `#8A8177` dark → `4.76:1`/`4.18:1`).
  - *Light Disabled Text Legibility:* Adjusted initial Light `disabledForeground` from `#6E665E` (`4.46:1` on `#EAE4DC`) to `#635B53` (`5.28:1`).
  - *Note:* These contrast token adjustments resulted from automated WCAG 2.1 calculations during design authoring and are recorded factually without claiming separate manual student review beyond the approved Phase 02.4 direction.
- **Files Produced / Updated:**
  - `docs/design/design-system.md`
  - `docs/design/component-specifications.md`
  - `docs/design/wireframes/design-system-preview.html`
  - `docs/planning/technical-decisions.md`
  - `docs/planning/rubric-traceability.md`
  - `docs/design/navigation.md`
  - `docs/design/user-flows.md`
  - `AI_USAGE.md`

### Phase 02.5 — Authentication Screen Design (2026-12-05)

- **How AI Was Used:**
  - Verified clean Git state and remote synchronization on `docs/02-product-design` and reviewed the finalized Phase 02.4 design tokens and component contracts.
  - Drafted `docs/design/screen-specifications.md` detailing Login and Registration screen layouts, Login validation constraints (no registration complexity rules on login; passwords never auto-trimmed), clearly labelled proposed Registration validation rules, all interaction states, and `DEC-003` compliance (DummyJSON `POST /users/add` with limitation notice and redirect to Login, no artificial tokens/sessions, and no non-functional social login or forgot-password controls).
  - Created a self-contained static HTML wireframe preview (`docs/design/wireframes/auth-preview.html`) using a state selector covering all 7 Login/Registration states plus Light and Dark theme switching, reusing finalized CSS custom properties and Feather SVG icons with zero external frameworks or API calls.
  - Verified inline JS syntax and all 8 state render paths statically via Node.js; live Chrome DevTools visual inspection remained unavailable in this session and was not claimed.
  - Corrected all stale `Phase 07` Dark Mode references across the planning and design documentation to **Phase 11 — Persistent Dark Mode**.
- **Files Produced / Updated:**
  - `docs/design/screen-specifications.md`
  - `docs/design/wireframes/auth-preview.html`
  - `docs/design/design-system.md`
  - `docs/design/navigation.md`
  - `docs/design/user-flows.md`
  - `docs/design/wireframes/design-system-preview.html`
  - `docs/planning/rubric-traceability.md`
  - `docs/planning/technical-decisions.md`
  - `AI_USAGE.md`

### Phase 02.6 — Home and Smart Search Design (2026-12-05)

- **How AI Was Used:**
  - Verified clean Git state and remote synchronization on `docs/02-product-design` and reviewed existing design-system, component, navigation, and decision documents.
  - Extended `docs/design/screen-specifications.md` with the Home screen specification, RecipeCard API-payload guidance (summary vs. full responses, no per-card `lookup.php` calls, sibling non-nested `FavouriteButton`), Smart Search interaction rules (`400 ms` debounce, whitespace normalization, `DEC-002` query routing, `currentData` / `isFetching` / `rawQuery`-vs-`debouncedQuery` stale-result protection), and the 12-state Home screen-state matrix; added a targeted responsive layout note to `RecipeCard` in `docs/design/component-specifications.md`.
  - Created a self-contained static HTML wireframe (`docs/design/wireframes/home-preview.html`) using finalized CSS custom properties, Feather SVGs, Light/Dark switching, 360px/390px/680px responsive viewport switching (1-col & 2-col), 6 selectable states, and clearly labelled local mock search/category filtering (with simulated local 400 ms preview debounce distinct from runtime RTK Query).
  - Verified `home-preview.html` statically via Node.js (zero external URLs, valid inline JS syntax, and 6/6 mock filter assertions passing); live Chrome DevTools visual inspection remained unavailable in this session and was not claimed.
  - Tightened `AuthStackParamList.Login` in `docs/design/navigation.md` (and aligned `user-flows.md` / `screen-specifications.md`) to use a typed predefined `LoginNoticeCode` union (`'registration_simulated' | 'session_expired'`) prohibiting credentials/tokens/private data in route params, and scheduled authentication feature testing for Phase 05 across `rubric-traceability.md` and `technical-decisions.md`.
- **Files Produced / Updated:**
  - `docs/design/screen-specifications.md`
  - `docs/design/component-specifications.md`
  - `docs/design/wireframes/home-preview.html`
  - `docs/design/navigation.md`
  - `docs/design/user-flows.md`
  - `docs/planning/rubric-traceability.md`
  - `docs/planning/technical-decisions.md`
  - `AI_USAGE.md`

### Phase 02.6V — Physical iPhone Verification of Expo Go & Static Previews (2026-12-05)

- **How AI Was Used:**
  - Verified clean Git status on `docs/02-product-design` (`338b59b`), detected the updated laptop Wi-Fi IPv4 (`172.20.10.2`), restarted Expo Go (`exp://172.20.10.2:8081`) with an updated scannable QR code artifact, and served strictly allowlisted static HTML files from `docs/design/wireframes/` via a temporary local Node.js HTTP script outside the repository (`http://172.20.10.2:8080`).
- **Human Verification Scope:**
  - The student confirmed on their physical iPhone that Expo Go connectivity (`App.tsx` verification screen) and the existing static HTML design previews (`design-system-preview.html`, `auth-preview.html`, `home-preview.html`) were satisfactory. This was **design preview and Expo Go connectivity verification only**, not native React Native feature testing.

### Phase 02.7 — Recipe Details Screen Design (2026-12-05)

- **How AI Was Used:**
  - Verified clean Git state and remote synchronization on `docs/02-product-design` and reviewed existing design-system, navigation, user-flow, and planning specifications.
  - Extended `docs/design/screen-specifications.md` with Section 4 — Recipe Details screen design (`MainStack.RecipeDetails` outside bottom tabs, continuous scrolling layout, `{ mealId: string }` route contract, `lookup.php?i=<mealId>` endpoint and error/malformed/not-found distinction, Phase 07 normalization contract for `strIngredient1..20`/`strMeasure1..20` and preserved instruction paragraphs, `DEC-005` shared Redux favourite rules, and the 10-state screen matrix).
  - Created a self-contained static HTML visual reference (`docs/design/wireframes/details-preview.html`) using finalized CSS custom properties, Feather SVGs, Light/Dark switching, 360px/390px/680px viewports, interactive favourite toggling, and 7 selectable screen states with clearly labelled mock content and zero external dependencies or API calls.
  - Verified `details-preview.html` statically via an outside-repo Node.js script (zero external asset URLs, valid inline JS syntax, all 7 state render paths and null-measurement handling passing); live Chrome DevTools rendering remained unavailable in this session and physical iPhone confirmation of `details-preview.html` is pending student review.
  - Aligned `docs/planning/rubric-traceability.md` (`NAV-05`, `API-04`, `API-05` scheduled for Phase 07 Recipe Details & normalization utility; statuses kept `Not Started`) and updated the local outside-repo HTTP preview server allowlist to serve `details-preview.html`.
- **Files Produced / Updated:**
  - `docs/design/screen-specifications.md`
  - `docs/design/wireframes/details-preview.html`
  - `docs/planning/rubric-traceability.md`
  - `AI_USAGE.md`

### Phase 02.8 — Favourites and Profile Screen Design (2026-12-05)

- **How AI Was Used:**
  - Verified clean Git state and remote synchronization on `docs/02-product-design` and reviewed existing planning, navigation, user-flow, and screen specifications.
  - Extended `docs/design/screen-specifications.md` with Section 5 (Favourites screen design, `SavedRecipeSummary` model, `craveup:favourites:<userId>` user-scoped `AsyncStorage` persistence contract, rollback-with-retry on write failure, serialized stale-write protection, and state matrix) and Section 6 (Profile screen design, read-only DummyJSON identity with avatar initials fallback, `DEC-004` Phase 11 Dark Mode appearance settings, and confirmed logout with truthful SecureStore failure recovery).
  - Created a combined self-contained HTML wireframe (`docs/design/wireframes/favourites-profile-preview.html`) supporting 4 Favourites states (including interactive mock removal and Explore recipes CTA) and 6 Profile/Logout states (including initials fallback, Light/Dark switch, logout confirmation, loading, error+retry, and simulated signed-out view) with Feather SVGs, finalized tokens, and zero external dependencies or API/token handling.
  - Verified `favourites-profile-preview.html` statically via an outside-repo Node.js script (zero external assets, valid inline JS syntax, all 10 states + empty-removal fallback + initials badge + logout retry passing); live Chrome DevTools rendering remained unavailable in this session, and physical iPhone verification of both `details-preview.html` (Phase 02.7) and `favourites-profile-preview.html` (Phase 02.8) remains pending student confirmation.
  - Aligned `craveup:favourites:<userId>`, honest persistence rollback/stale-write rules, and truthful logout failure handling across `docs/planning/technical-decisions.md`, `docs/design/user-flows.md`, and `docs/planning/rubric-traceability.md`, and updated the outside-repo local HTTP preview server allowlist to serve `favourites-profile-preview.html`.
- **Files Produced / Updated:**
  - `docs/design/screen-specifications.md`
  - `docs/design/wireframes/favourites-profile-preview.html`
  - `docs/planning/technical-decisions.md`
  - `docs/planning/rubric-traceability.md`
  - `docs/design/user-flows.md`
  - `AI_USAGE.md`

### Phase 02.9 — Final Design Review and Pull Request Preparation (2026-12-05)

- **How AI Was Used:**
  - Ran a cross-document consistency audit across all 15 Phase 02 files (`docs/planning/*`, `docs/design/*`, `docs/design/wireframes/*`, `AI_USAGE.md`), verifying 100-mark official rubric alignment (plus optional up-to-5-mark bonus), zero unimplemented features marked completed, zero modified runtime files (`App.tsx`, `app.json`, `package.json`, `package-lock.json`), `git diff main..HEAD --check`, and `npx tsc --noEmit`.
  - Executed an outside-repo static audit script across all 5 HTML wireframes (inline JS syntax, zero external CDN/asset URLs, zero real API/storage calls, finalized Light/Dark tokens present, clear mock labels), inspected all 3 Mermaid blocks for structural syntax validity, and verified the existing Expo Go server remained healthy (`iOS Bundled 510ms`).
  - Applied three targeted specification refinements: explicitly scheduled live verification of the default TheMealDB discovery endpoint (`GET /search.php?s=`) for Phase 06 (`DEC-002`), distinguished malformed stored data from temporary storage read failures, and ensured revision-tracked write serialization prevents failed earlier writes from rolling back newer successful favourite operations (`DEC-005`).
  - Disclosed physical-device verification status accurately (student subsequently confirmed `details-preview.html` and `favourites-profile-preview.html` on physical iPhone in Safari alongside earlier Phase 02.6V confirmations of Expo Go connectivity and the first three static HTML previews; automated Chrome DevTools rendering remained unavailable and native React Native features remain unimplemented) and prepared the Phase 02 pull request (`docs/02-product-design` → `main`).
- **Files Produced / Updated:**
  - `docs/planning/technical-decisions.md`
  - `docs/design/screen-specifications.md`
  - `docs/planning/rubric-traceability.md`
  - `AI_USAGE.md`

### Phase 03.A — Dependencies, Feature Architecture, and Redux Foundation (2026-12-11)

- **How AI Was Used:**
  - Verified Phase 02 PR #1 merge commit (`f437933`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), and created branch `feat/03-architecture-foundation`.
  - Installed the approved Expo SDK 58-compatible dependencies (including missing peer dependency `expo-font` flagged by `npx expo-doctor`) via `npx expo install` without installing Jest, ESLint, Expo Router, Axios, or Redux Persist.
  - Created the minimal required feature-architecture foundation: `src/shared/api/mealApi.ts` (RTK Query `fetchBaseQuery` with TheMealDB base URL and empty endpoints), `src/app/store.ts` (`configureStore` with `mealApi` reducer and middleware plus inferred `AppStore`, `RootState`, and `AppDispatch`), `src/app/hooks.ts` (`useDispatch.withTypes<AppDispatch>()` and `useSelector.withTypes<RootState>()`), and wrapped `App.tsx` with React Redux `<Provider store={store}>`.
  - Verified `npx tsc --noEmit`, `npx expo install --check`, `git diff --check`, and Expo Go server startup.
- **Files Produced / Updated:**
  - `package.json`, `package-lock.json`, `app.json`
  - `src/shared/api/mealApi.ts`, `src/app/store.ts`, `src/app/hooks.ts`, `App.tsx`
  - `AI_USAGE.md`

### Phase 03.B — Theme, Reusable UI Components, ESLint, and Jest Foundation (2026-12-11)

- **How AI Was Used:**
  - Implemented centralized design-system tokens under `src/shared/theme/` (`colors.ts`, `typography.ts`, `tokens.ts`, `theme.ts`) matching `docs/design/design-system.md` with light theme as default (dark-mode switching and persistence deferred to Phase 11).
  - Implemented the six core reusable UI components under `src/shared/components/` (`ScreenContainer`, `AppButton`, `AppTextInput`, `LoadingState`, `ErrorState`, `EmptyState`) using semantic tokens, `@expo/vector-icons/Feather`, accessibility roles/labels/states, and 48-unit minimum touch targets.
  - Integrated `SafeAreaProvider` into `App.tsx` alongside the Redux `Provider` to demonstrate the theme and core components on the verification screen without introducing navigation, authentication, recipe APIs, or persistence.
  - Installed SDK 58-compatible ESLint and Jest dependencies (`eslint`, `eslint-config-expo`, `jest-expo`, `jest`, `@types/jest`, `@testing-library/react-native`), configured Expo flat ESLint (`eslint.config.js`) and `jest-expo` (`package.json`, `jest.setup.js`, `tsconfig.json`), and added automated component tests for `AppButton` (press, disabled, loading) and `ErrorState` (Retry callback).
  - Verified `npx tsc --noEmit`, `npm run lint` (`expo lint`, zero errors), `npm test` (4/4 tests passing), and `git diff --check`; physical iPhone Expo Go verification of Phase 03.B remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/shared/theme/colors.ts`, `src/shared/theme/typography.ts`, `src/shared/theme/tokens.ts`, `src/shared/theme/theme.ts`
  - `src/shared/components/ScreenContainer.tsx`, `src/shared/components/AppButton.tsx`, `src/shared/components/AppTextInput.tsx`, `src/shared/components/LoadingState.tsx`, `src/shared/components/ErrorState.tsx`, `src/shared/components/EmptyState.tsx`
  - `App.tsx`, `package.json`, `package-lock.json`, `tsconfig.json`, `eslint.config.js`, `jest.setup.js`
  - `src/shared/components/__tests__/AppButton.test.tsx`, `src/shared/components/__tests__/ErrorState.test.tsx`
  - `AI_USAGE.md`

### Phase 04.A — Authentication Navigation and Native Auth Screen Layouts (2026-12-11)

- **How AI Was Used:**
  - Verified Phase 03 PR #2 merge commit (`ca76fa1`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), and created branch `feat/04-navigation`.
  - Implemented typed React Navigation contracts in `src/navigation/types.ts` (`LoginNoticeCode`, `AuthStackParamList`, `MainTabParamList`, `MainStackParamList` with `RecipeDetails: { mealId: string }`, and typed screen-prop helpers).
  - Implemented `AuthStack` (`createNativeStackNavigator`) and `RootNavigator` (rendering `AuthStack` as the active flow prior to Phase 05 authentication-state gating) and integrated `NavigationContainer` with a CraveUp light navigation theme in `App.tsx` while preserving `SafeAreaProvider` and Redux `Provider`.
  - Built native `LoginScreen` and `RegisterScreen` layouts under `src/features/auth/screens/` following `docs/design/screen-specifications.md` and `docs/design/wireframes/auth-preview.html`, reusing centralized theme tokens, `ScreenContainer`, `AppButton`, `AppTextInput`, and `@expo/vector-icons/Feather`, with typed navigation and back navigation between Login and Registration (no fake auth sessions, validation, DummyJSON calls, or persistence yet).
  - Verified `npx tsc --noEmit`, `npm run lint`, `npm test` (4/4 passing), `git diff --check`, and Expo Go server startup; physical iPhone verification of Login, Registration, and back navigation remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/navigation/types.ts`, `src/navigation/AuthStack.tsx`, `src/navigation/RootNavigator.tsx`
  - `src/features/auth/screens/LoginScreen.tsx`, `src/features/auth/screens/RegisterScreen.tsx`
  - `App.tsx`, `AI_USAGE.md`

### Phase 04.B — Main Stack, Bottom Tabs, and Native Screen Foundations (2026-12-11)

- **How AI Was Used:**
  - Continued on `feat/04-navigation` after student confirmation of Phase 04.A physical iPhone verification.
  - Implemented `MainTabs` (`createBottomTabNavigator<MainTabParamList>`) with Feather `home`, `heart`, and `user` icons, accessible labels, active/inactive theme colours, and `useSafeAreaInsets` bottom padding, plus `MainStack` (`createNativeStackNavigator<MainStackParamList>`) registering `RecipeDetails` outside `MainTabs` accepting strictly `{ mealId: string }`.
  - Implemented native screen foundations for `HomeScreen`, `FavouritesScreen`, `ProfileScreen`, and `RecipeDetailsScreen` reusing centralized theme tokens and shared components (`ScreenContainer`, `AppButton`, `EmptyState`) without implementing premature API requests, authentication state, or persistence.
  - Added a temporary `__DEV__`-only navigation preview switch (`DevNavigationPreviewContext` wired in `RootNavigator`, `LoginScreen`, and `ProfileScreen`) separate from authentication state, unavailable in release builds (`!__DEV__`), and scheduled for removal in Phase 05.
  - Verified `npx tsc --noEmit`, `npm run lint`, `npm test` (4/4 passing), `git diff --check`, and Expo Go server health; physical iPhone verification of Phase 04.B remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/navigation/MainTabs.tsx`, `src/navigation/MainStack.tsx`, `src/navigation/DevNavigationPreviewContext.ts`, `src/navigation/RootNavigator.tsx`
  - `src/features/recipes/screens/HomeScreen.tsx`, `src/features/recipes/screens/RecipeDetailsScreen.tsx`
  - `src/features/favourites/screens/FavouritesScreen.tsx`, `src/features/profile/screens/ProfileScreen.tsx`
  - `src/features/auth/screens/LoginScreen.tsx`, `AI_USAGE.md`

### Phase 05.A — Authentication API, Form Validation, and Auth Flows (2026-12-11)

- **How AI Was Used:**
  - Verified Phase 04 PR #3 merge commit (`edb2037`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), and created branch `feat/05-authentication`.
  - Implemented a separate DummyJSON RTK Query slice (`src/features/auth/api/authApi.ts` with `POST /auth/login` and `POST /users/add`, stripping sensitive tokens/passwords from cache) registered in `src/app/store.ts`, plus a dedicated `requestDummyJsonLogin` service (`src/features/auth/api/authService.ts`) that keeps credentials and returned tokens completely outside Redux state and RTK Query mutation cache while preparing `LoginSuccessResult` for Phase 05.B SecureStore handling.
  - Added typed Zod validation schemas (`src/features/auth/validation/authSchemas.ts`), integrated React Hook Form (`useForm`, `Controller`, `zodResolver`) with `LoginScreen` and `RegisterScreen`, added duplicate-submission guards, error/loading states, and simulated registration redirect to `Login` with `{ notice: 'registration_simulated' }` without persisting tokens or navigating into `MainStack`.
  - Added focused unit tests for `loginSchema` and `registerSchema` (`src/features/auth/validation/__tests__/authSchemas.test.ts`) and verified `npx tsc --noEmit`, `npm run lint`, `npm test` (9/9 passing), `git diff --check`, and Expo Go server health; physical iPhone verification remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/features/auth/types.ts`, `src/features/auth/api/authApi.ts`, `src/features/auth/api/authService.ts`
  - `src/features/auth/validation/authSchemas.ts`, `src/features/auth/validation/__tests__/authSchemas.test.ts`
  - `src/app/store.ts`, `src/shared/components/AppTextInput.tsx`
  - `src/features/auth/screens/LoginScreen.tsx`, `src/features/auth/screens/RegisterScreen.tsx`, `AI_USAGE.md`

### Phase 05.B — Secure Session Management, Auth-Gated Navigation, and Logout (2026-12-11)

- **How AI Was Used:**
  - Continued on `feat/05-authentication` after student confirmation of Phase 05.A physical iPhone verification.
  - Applied the credential-handling security correction: removed the redundant RTK Query `authApi` slice (`src/features/auth/api/authApi.ts`) and its reducer/middleware from `src/app/store.ts`, routing all password-bearing and token-bearing DummyJSON requests (`POST /auth/login`, `POST /users/add`, `GET /auth/me`, `POST /auth/refresh`) through dedicated functions in `src/features/auth/api/authService.ts` so credentials and tokens never enter Redux actions, state, caches, or logs.
  - Implemented Expo SecureStore token storage (`src/features/auth/storage/tokenStorage.ts`), session lifecycle orchestration (`src/features/auth/services/sessionManager.ts` handling startup `/auth/me` validation, `/auth/refresh` recovery, invalid-session clearing vs. temporary network preservation, and truthful SecureStore failure handling), and sanitized Redux `authSlice` (`src/features/auth/store/authSlice.ts`).
  - Updated `RootNavigator` with startup loading, recoverable bootstrap error (Retry + Sign out), and declarative `AuthStack`/`MainStack` switching; removed `DevNavigationPreviewContext` and all temporary DEV preview controls; wired `LoginScreen`, `RegisterScreen`, `HomeScreen` (user greeting), and `ProfileScreen` (authenticated profile with avatar/initials fallback and confirmed SecureStore-backed Sign out).
  - Added 9 mocked automated tests in `src/features/auth/services/__tests__/sessionManager.test.ts` covering startup restoration, token refresh, invalid/expired sessions, temporary network errors, and SecureStore read/write/delete failures; verified `npx tsc --noEmit`, `npm run lint`, `npm test` (18/18 passing), and `git diff --check`. Physical iPhone verification of Phase 05.B remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/features/auth/types.ts`, `src/features/auth/api/authService.ts`, `src/features/auth/storage/tokenStorage.ts`, `src/features/auth/services/sessionManager.ts`, `src/features/auth/store/authSlice.ts`
  - `src/app/store.ts`, `src/navigation/RootNavigator.tsx`
  - `src/features/auth/screens/LoginScreen.tsx`, `src/features/auth/screens/RegisterScreen.tsx`, `src/features/profile/screens/ProfileScreen.tsx`, `src/features/recipes/screens/HomeScreen.tsx`
  - `src/features/auth/services/__tests__/sessionManager.test.ts`, `AI_USAGE.md`
  - Removed: `src/features/auth/api/authApi.ts`, `src/navigation/DevNavigationPreviewContext.ts`

### Phase 06 — Recipe Discovery (`TheMealDB`, `RecipeCard`, and `HomeScreen`) (2026-12-11)

- **How AI Was Used:**
  - Verified Phase 05 PR #4 merge commit (`882c3de`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), created branch `feat/06-recipe-discovery`, and verified the live TheMealDB `GET /search.php?s=` response structure (25 recipes returning `idMeal`, `strMeal`, `strCategory`, `strArea`, `strMealThumb`).
  - Extended `mealApi` via `injectEndpoints` (`src/features/recipes/api/recipesApi.ts`) with `getInitialRecipes` (`search.php?s=`), typed raw/normalized contracts (`src/features/recipes/types.ts`), and defensive response normalization (`src/features/recipes/utils/normalizeRecipes.ts`) handling `meals: null`, missing optional metadata, invalid URLs, duplicate IDs, and malformed payloads safely.
  - Built reusable `RecipeCard` (`src/features/recipes/components/RecipeCard.tsx`) with `16:10` image + Feather `image` fallback, factual metadata only, non-nested sibling action-slot layout, accessible touch targets, and strict `mealId` navigation; completed `HomeScreen` with authenticated user greeting, responsive 1/2-column `FlatList`, RTK Query loading/error/retry/empty states, and pull-to-refresh (deferring Details lookup to Phase 07, favourites to Phase 08, and Smart Search to Phase 09).
  - Added 6 normalization unit tests (`src/features/recipes/utils/__tests__/normalizeRecipes.test.ts`) and verified `npx tsc --noEmit`, `npm run lint`, `npm test` (24/24 passing), `git diff --check`, and Expo Go server health; physical iPhone verification remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/features/recipes/types.ts`, `src/features/recipes/utils/normalizeRecipes.ts`, `src/features/recipes/api/recipesApi.ts`
  - `src/features/recipes/components/RecipeCard.tsx`, `src/features/recipes/screens/HomeScreen.tsx`
  - `src/features/recipes/utils/__tests__/normalizeRecipes.test.ts`, `AI_USAGE.md`

### Phase 07 — Recipe Details (`lookup.php`, Ingredient Normalization, and `RecipeDetailsScreen`) (2026-12-11)

- **How AI Was Used:**
  - Verified Phase 06 PR #5 merge commit (`8cd302d`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), created branch `feat/07-recipe-details`, and verified live TheMealDB `GET /lookup.php?i=52772` response fields.
  - Extended `mealApi` (`src/features/recipes/api/recipesApi.ts`) with `getRecipeDetailsById` (`lookup.php?i={mealId}`) and implemented typed recipe detail contracts (`src/features/recipes/types.ts`) plus defensive normalization (`src/features/recipes/utils/normalizeRecipeDetails.ts`) pairing `strIngredient1`–`20` with `strMeasure1`–`20` (preserving missing measurements as `null`), preserving instruction paragraphs, validating HTTP(S) `strSource`/`strYoutube` links, and distinguishing legitimate not-found responses from malformed payloads.
  - Completed `RecipeDetailsScreen` (`src/features/recipes/screens/RecipeDetailsScreen.tsx`) receiving strictly `{ mealId: string }`, fetching independently via RTK Query `currentData`, and rendering responsive hero photography with fallback, factual category/cuisine pills, structured Ingredients and Instructions sections, optional external links (`Linking.openURL`), and Loading, Error+Retry, and Not-Found states (deferring functional favourites to Phase 08).
  - Added 8 unit tests in `src/features/recipes/utils/__tests__/normalizeRecipeDetails.test.ts` and verified `npx tsc --noEmit`, `npm run lint`, `npm test` (32/32 passing), `git diff --check`, and Expo Go server health; physical iPhone verification remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/features/recipes/types.ts`, `src/features/recipes/utils/normalizeRecipeDetails.ts`, `src/features/recipes/api/recipesApi.ts`
  - `src/features/recipes/screens/RecipeDetailsScreen.tsx`
  - `src/features/recipes/utils/__tests__/normalizeRecipeDetails.test.ts`, `AI_USAGE.md`

### Phase 08 — Persistent Favourites (`Redux`, `AsyncStorage`, and Cross-Screen Sync) (2026-12-11)

- **How AI Was Used:**
  - Verified Phase 07 PR #6 merge commit (`058dd28`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), and created branch `feat/08-persistent-favourites`.
  - Implemented user-scoped AsyncStorage persistence (`src/features/favourites/storage/favouritesStorage.ts`) using key `craveup:favourites:<userId>` with per-user serialized write queuing, malformed-JSON recovery distinct from I/O read failures, and honest write-failure propagation (`DEC-005`).
  - Implemented Redux `favouritesSlice` (`src/features/favourites/store/favouritesSlice.ts`) and async persistence thunks (`src/features/favourites/store/favouritesThunks.ts`) registered in `src/app/store.ts` with `mealId` duplicate prevention, typed selectors, revision-tracked rollback-on-failure, automatic startup/login hydration, and logout in-memory clearing without deleting persisted user collections.
  - Built reusable `FavouriteButton` (`src/features/favourites/components/FavouriteButton.tsx`) using Feather `heart` icons, dynamic accessible labels/selected state, and 48-unit targets; integrated synchronized toggling into `RecipeCard` (non-nested sibling action slot), `HomeScreen`, `RecipeDetailsScreen`, and completed `FavouritesScreen` (count, responsive cards, removal, Loading/Error+Retry/Empty states, strict `mealId` navigation).
  - Updated Jest `transformIgnorePatterns` in `package.json` to support Redux Toolkit (`immer`) in tests, added 5 focused tests in `src/features/favourites/__tests__/favourites.test.ts` (duplicate prevention, toggling, persistence/logout restoration, user isolation, storage errors and race safety), and verified `npx tsc --noEmit`, `npm run lint`, `npm test` (37/37 passing), `git diff --check`, and Expo Go server health; physical iPhone verification remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/features/favourites/storage/favouritesStorage.ts`, `src/features/favourites/store/favouritesSlice.ts`, `src/features/favourites/store/favouritesThunks.ts`
  - `src/features/favourites/components/FavouriteButton.tsx`, `src/features/favourites/screens/FavouritesScreen.tsx`
  - `src/features/recipes/components/RecipeCard.tsx`, `src/features/recipes/screens/HomeScreen.tsx`, `src/features/recipes/screens/RecipeDetailsScreen.tsx`
  - `src/app/store.ts`, `src/navigation/RootNavigator.tsx`, `src/features/profile/screens/ProfileScreen.tsx`
  - `src/features/favourites/__tests__/favourites.test.ts`, `package.json`, `AI_USAGE.md`

### Phase 09 — Smart Search (Compulsory Twist: Debounced Search & Category Filters) (2026-12-11)

- **How AI Was Used:**
  - Verified Phase 08 PR #7 merge commit (`5f99beb`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), created branch `feat/09-smart-search`, and verified live TheMealDB `list.php?c=list` (14 categories) and `filter.php?c=Seafood` (84 meals) response structures.
  - Extended `mealApi` (`src/features/recipes/api/recipesApi.ts`) with `searchRecipes` (`search.php?s={query}`), `getCategories` (`list.php?c=list`), and `getRecipesByCategory` (`filter.php?c={category}`) reusing `normalizeRecipeListResponse` (attaching factual category metadata on `filter.php` summaries without inventing cuisine).
  - Implemented `useDebouncedSearch` (400 ms debounce, whitespace trimming, immediate clear), `smartSearch.ts` (category normalization, local combined filtering, and `resolveSmartSearchViewState` strictly reading RTK Query `currentData` to prevent stale results during rapid typing or category switches), and reusable `SearchBar` and `FilterChip` components (`src/features/search/`).
  - Integrated Smart Search into `HomeScreen` with a persistently mounted search + horizontal category chip header (preventing keyboard focus loss), live result count, `"Clear Search & Filters"` recovery on no-results, Loading/Error+Retry/Empty states, pull-to-refresh, synchronized favourites, and strict `mealId` Details navigation.
  - Added 5 unit tests in `src/features/search/__tests__/smartSearch.test.tsx` covering debounce, immediate clear, combined filtering, and stale-result prevention; verified `npx tsc --noEmit`, `npm run lint`, `npm test` (42/42 passing), `git diff --check`, and Expo Go server health; physical iPhone verification remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/features/search/utils/smartSearch.ts`, `src/features/search/hooks/useDebouncedSearch.ts`
  - `src/features/search/components/SearchBar.tsx`, `src/features/search/components/FilterChip.tsx`
  - `src/features/recipes/api/recipesApi.ts`, `src/features/recipes/utils/normalizeRecipes.ts`, `src/features/recipes/screens/HomeScreen.tsx`
  - `src/features/search/__tests__/smartSearch.test.tsx`, `AI_USAGE.md`

### Phase 10 — UI Refinement Across All Six Native Screens (2026-12-11)

- **How AI Was Used:**
  - Verified Phase 09 PR #8 merge commit (`ab8d4c8`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), and created branch `feat/10-ui-refinement`.
  - Audited all six native screens (`Login`, `Register`, `Home`, `RecipeDetails`, `Favourites`, `Profile`) and shared UI primitives against the approved Phase 02 designs without altering working authentication, API, favourites, Smart Search, or navigation logic.
  - Extracted shared `InlineBanner` (`src/shared/components/InlineBanner.tsx`) and `SectionHeader` (`src/shared/components/SectionHeader.tsx`) to eliminate duplicated inline banner/header styling across all six screens and standardize spacing, icons, contrast, and `48 × 48` dismiss targets.
  - Improved responsiveness and keyboard/accessibility ergonomics: added `AppTextInputRef` keyboard `Next` focus progression on `LoginScreen` and `RegisterScreen`, `keyboardDismissMode="on-drag"` on scroll views/lists, centered responsive max-width editorial containers on wide viewports, exact 2-column card widths preventing odd-item stretch on `HomeScreen` and `FavouritesScreen`, flexible `minHeight` + `tabBarHideOnKeyboard` on `MainTabs`, wrapping ingredient rows on `RecipeDetailsScreen`, and `accessibilityRole="header"` on `EmptyState`/`ErrorState` titles.
  - Verified `npx tsc --noEmit`, `npm run lint`, `npm test` (42/42 passing), `git diff --check`, and Expo Go server health; physical iPhone visual verification remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/shared/components/InlineBanner.tsx`, `src/shared/components/SectionHeader.tsx`
  - `src/shared/components/AppTextInput.tsx`, `src/shared/components/ScreenContainer.tsx`, `src/shared/components/EmptyState.tsx`, `src/shared/components/ErrorState.tsx`, `src/navigation/MainTabs.tsx`
  - `src/features/auth/screens/LoginScreen.tsx`, `src/features/auth/screens/RegisterScreen.tsx`, `src/features/recipes/screens/HomeScreen.tsx`, `src/features/recipes/screens/RecipeDetailsScreen.tsx`, `src/features/favourites/screens/FavouritesScreen.tsx`, `src/features/profile/screens/ProfileScreen.tsx`, `AI_USAGE.md`

### Sri Lankan Recipe and Demo Profile Customization (2026-12-11)

- **How AI Was Used:**
  - Verified Phase 10 PR #9 merge commit (`2589659`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), created branch `feat/sri-lankan-customization`, and checked live TheMealDB queries across all 12 requested Sri Lankan dishes (confirming none exist in TheMealDB).
  - Implemented `getUserDisplayProfile` (`src/features/auth/utils/userDisplay.ts`) applying the `Gajanthan Sivaanbu` display-name override strictly to the DummyJSON demo account (`emilys`) on Home and Profile while preserving real user IDs, credentials, tokens, session management, and actual names for all other accounts.
  - Added a clearly identified local curated Sri Lankan recipe dataset (`src/features/recipes/data/sriLankanRecipes.ts`, `source: 'local'`, unique `local-sl-*` IDs) with all 6 Tamil dishes (`Jaffna Crab Curry`, `Jaffna Kool`, `Idiyappam (String Hoppers)`, `Dosa`, `Pongal`, `Vadai`) and 6 Sinhala dishes (`Kiribath (Milk Rice)`, `Kottu Roti`, `Pol Sambol`, `Ambul Thiyal`, `Kokis`, `Hoppers (Appa)`), using verified HTTP-200 Creative Commons / Public Domain Wikimedia Commons photographs and accurate ingredients, measurements, instructions, and TheMealDB-compatible categories.
  - Integrated the curated dataset seamlessly with Home discovery, Smart Search & category filtering, RecipeDetails (`mealId`-based lookup skipping network requests for `local-sl-*` IDs while preserving all live TheMealDB integration and API error handling), and persistent Favourites without modifying screen design, theme tokens, or authentication behavior.
  - Added 6 unit tests (`userDisplay.test.ts`, `sriLankanRecipes.test.ts`) and verified `npx tsc --noEmit`, `npm run lint`, `npm test` (48/48 passing), `git diff --check`, and Expo Go server health; physical iPhone verification remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/features/auth/utils/userDisplay.ts`, `src/features/auth/utils/__tests__/userDisplay.test.ts`
  - `src/features/recipes/data/sriLankanRecipes.ts`, `src/features/recipes/data/__tests__/sriLankanRecipes.test.ts`
  - `src/features/search/utils/smartSearch.ts`, `src/features/recipes/screens/HomeScreen.tsx`, `src/features/recipes/screens/RecipeDetailsScreen.tsx`, `src/features/profile/screens/ProfileScreen.tsx`, `AI_USAGE.md`

### Phase 11 — Persistent Dark Mode (Optional Bonus, `DEC-004`) (2026-12-11)

- **How AI Was Used:**
  - Verified PR #10 merge commit (`458c0f3`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), and created branch `feat/11-persistent-dark-mode`.
  - Implemented AsyncStorage theme persistence (`src/shared/theme/themeStorage.ts`, key `craveup:theme` with serialized writes and safe `'light'` default), Redux `themeSlice` (`src/shared/theme/themeSlice.ts`, registered in `src/app/store.ts`, preserved across logout), and `AppThemeContext` + `useAppTheme`/`useThemedStyles` (`src/shared/theme/useAppTheme.ts`).
  - Updated `App.tsx` to hydrate the saved theme before rendering `NavigationContainer` (preventing startup theme flashing), dynamically build React Navigation's Light/Dark theme, and synchronize Expo `StatusBar` (`light`/`dark`).
  - Converted all shared components, feature components, navigators (`AuthStack`, `MainStack`, `MainTabs`), and all six native screens to consume dynamic semantic Light/Dark theme tokens with zero hardcoded UI colours, and implemented the accessible Dark Mode switch (Feather `moon`/`sun` icons, `accessibilityRole="switch"`, `accessibilityState.checked`) in `ProfileScreen`.
  - Added 4 focused theme switching and persistence tests (`src/shared/theme/__tests__/theme.test.ts`), updated `favourites.test.ts` test store reducer map, and verified `npx tsc --noEmit`, `npm run lint`, `npm test` (52/52 passing), `git diff --check`, and Expo Go server health; physical iPhone verification remains pending student confirmation.
- **Files Produced / Updated:**
  - `src/shared/theme/themeStorage.ts`, `src/shared/theme/themeSlice.ts`, `src/shared/theme/useAppTheme.ts`, `src/shared/theme/theme.ts`, `src/shared/theme/__tests__/theme.test.ts`
  - `App.tsx`, `src/app/store.ts`, `src/navigation/AuthStack.tsx`, `src/navigation/MainStack.tsx`, `src/navigation/MainTabs.tsx`
  - `src/shared/components/*`, `src/features/recipes/components/RecipeCard.tsx`, `src/features/favourites/components/FavouriteButton.tsx`, `src/features/search/components/SearchBar.tsx`, `src/features/search/components/FilterChip.tsx`
  - `src/features/auth/screens/LoginScreen.tsx`, `src/features/auth/screens/RegisterScreen.tsx`, `src/features/recipes/screens/HomeScreen.tsx`, `src/features/recipes/screens/RecipeDetailsScreen.tsx`, `src/features/favourites/screens/FavouritesScreen.tsx`, `src/features/profile/screens/ProfileScreen.tsx`
  - `src/features/favourites/__tests__/favourites.test.ts`, `AI_USAGE.md`

### Demo Login Credential Alias and Personalized Demo Profile Update (2026-12-11)

- **How AI Was Used:**
  - Added an internal demo credential alias (`resolveDemoLoginCredentials` in `src/features/auth/api/authService.ts`) mapping strictly `gajanthan` / `Gajanthan@123` to the existing DummyJSON demo account (`emilys`) while preserving real `POST /auth/login` authentication, rejecting wrong passwords, and keeping normal DummyJSON accounts untouched.
  - Updated `getUserDisplayProfile` (`src/features/auth/utils/userDisplay.ts`), `LoginScreen.tsx` (helper card clearly stating it is a demo credential alias, not a newly registered DummyJSON account), and `ProfileScreen.tsx` to display `Gajanthan Sivaanbu`, `@gajanthan`, `gajanthan.sivaanbu@example.com`, and `GS` initials avatar strictly for the demo account (persisting automatically after `/auth/me` session restoration).
  - Updated `userDisplay.test.ts`, added `authService.test.ts`, and verified `npx tsc --noEmit`, `npm run lint`, `npm test` (55/55 passing), and live DummyJSON authentication/rejection.
- **Files Produced / Updated:**
  - `src/features/auth/api/authService.ts`, `src/features/auth/api/__tests__/authService.test.ts`
  - `src/features/auth/utils/userDisplay.ts`, `src/features/auth/utils/__tests__/userDisplay.test.ts`
  - `src/features/auth/screens/LoginScreen.tsx`, `src/features/profile/screens/ProfileScreen.tsx`, `AI_USAGE.md`

### Post-Phase 11 UI Bug Fixes & Login Layout Refinement (`6cbc0c5`, `8895ad7`) (2026-12-11)

- **How AI Was Used:**
  - Following physical iPhone inspection by the student on `feat/11-persistent-dark-mode`, diagnosed and fixed three reported UI defects: replaced the nested native `<Switch>` inside `<Pressable>` on `ProfileScreen` with a single-handler, native-driven `Animated` switch; removed `lineHeight` on single-line `<TextInput>` in `AppTextInput` and `SearchBar` to eliminate bottom descender clipping (`g`, `j`, `p`, `q`, `y`) on iOS; removed the demo credentials helper card from `LoginScreen` for a cleaner production UI; and balanced `LoginScreen`'s vertical Flexbox layout (`flexGrow: 1`) to eliminate excess bottom whitespace.
  - Verified `npx tsc --noEmit`, `npm run lint`, `npm test` (55/55 passing), and `git diff --check`.
- **Files Produced / Updated:**
  - `src/features/profile/screens/ProfileScreen.tsx`, `src/shared/components/AppTextInput.tsx`, `src/features/search/components/SearchBar.tsx`, `src/features/auth/screens/LoginScreen.tsx`

### Phase 12 — Final Testing and QA (2026-12-11)

- **How AI Was Used:**
  - Verified Phase 11 PR #11 merge commit (`b4b0988`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), and created branch `fix/12-final-qa`.
  - Audited all runtime screens, Redux slices, RTK Query endpoints, storage modules, and navigation contracts against the assignment rubric, checking for exposed secrets, unused code, dev controls, accidental sensitive logging, and hardcoded UI colours.
  - Fixed genuine edge-case bugs and removed unused exports: cleared stale `registration_simulated` route notice params on `LoginScreen` submit, replaced conflicting `KeyboardAvoidingView` + `flexGrow` resizing on `LoginScreen` with single-mechanism native `ScrollView` keyboard inset handling (`automaticallyAdjustKeyboardInsets`), invalidated in-flight session-restore runs during bootstrap Sign out in `RootNavigator`, tightened `normalizeRecipes` image URL validation (`/^https?:\/\/\S+$/i`), and removed unused helper functions in `sriLankanRecipes.ts`.
  - Added focused component and unit regression tests (`LoginScreen.test.tsx`, `RecipeCard.test.tsx`, and bare/whitespace thumbnail URL checks in `normalizeRecipes.test.ts`), and verified `npx tsc --noEmit`, `npm run lint`, `npm test` (14/14 suites, 59/59 tests), `npx expo-doctor` (19/20 passing; 2 non-blocking SDK 58 patch notices left unchanged), and `git diff --check`.
- **Human Verification & Actions:**
  - The student tested the Login keyboard fix on their physical iPhone and merged Phase 12 PR #12 (`ffec4d5`) into `main`.
- **Files Produced / Updated:**
  - `src/features/auth/screens/LoginScreen.tsx`, `src/navigation/RootNavigator.tsx`
  - `src/features/recipes/utils/normalizeRecipes.ts`, `src/features/recipes/data/sriLankanRecipes.ts`
  - `src/features/auth/screens/__tests__/LoginScreen.test.tsx`, `src/features/recipes/components/__tests__/RecipeCard.test.tsx`, `src/features/recipes/utils/__tests__/normalizeRecipes.test.ts`
  - `AI_USAGE.md`

### Phase 13 — Final Documentation (2026-12-11 – 2026-12-12)

- **How AI Was Used:**
  - Verified Phase 12 PR #12 merge commit (`ffec4d5`) on `main`, synchronized `main` with `origin/main` (`--ff-only`), and created branch `docs/13-final-documentation`.
  - Authored a concise, implementation-verified `README.md` covering project details, implemented features, exact dependency versions, Expo Go setup, demo credential alias & simulated registration disclosures, architecture, state-management justification, key technical decisions (explicitly flagged for student review in their own words), Smart Search, persistence, Persistent Dark Mode bonus, actual test results, API/dataset/image attribution, and embedded physical iPhone screenshots.
  - Cleaned up `RegisterScreen.tsx` (removing the inline simulated-registration card, updating intro copy, and aligning native `ScrollView` keyboard inset handling with `LoginScreen.tsx`) while keeping the limitation disclosed in `README.md` and post-registration Login notice.
  - Inspected all 13 physical iPhone Expo Go screenshots provided by the student in `docs/screenshots/`, integrated them into `README.md` with relative paths and consistent sizing, consolidated `AI_USAGE.md`, and verified links, repository hygiene, `npx tsc --noEmit`, `npm run lint`, `npm test`, and `git diff --check`.
- **Human Verification & Actions:**
  - The student captured all 13 genuine physical iPhone Expo Go screenshots (including retaking the combined Smart Search + category filter and Registration shots) for `docs/screenshots/`.
- **Files Produced / Updated:**
  - `README.md`, `docs/screenshots/README.md`, `docs/screenshots/*.jpeg`, `src/features/auth/screens/RegisterScreen.tsx`, `AI_USAGE.md`

---

## Genuine AI Correction Examples

### Correction 1 — Rejecting Local Simulated Authentication Sessions and Artificial Tokens (`DEC-003`)

- **Phase & Traceability:** Identified during student review between Phase 02.1 (`941d724`) and Phase 02.2 (`cf8f4e5`, `ee8d788`).
- **What AI Initially Suggested:** In Phase 02.1 (`docs/planning/product-requirements.md`, commit `941d724`), while documenting DummyJSON's non-persistent registration limitation, the AI proposed creating *"a simulated local registration session (with a locally generated/mock token persisted in SecureStore)"* as one implementation option.
- **Why It Was Corrected:** The student reviewed this option and explicitly rejected generating artificial authentication tokens or creating a local simulated authenticated session. Minting fake client-side tokens undermines the integrity of real token persistence in Expo SecureStore, cannot be validated against DummyJSON, and blurs the distinction between simulated registration and real authentication.
- **Corrected Approach:** Recorded in `docs/planning/technical-decisions.md` (`DEC-003`, commit `cf8f4e5`) and aligned across `docs/planning/product-requirements.md` and `docs/planning/rubric-traceability.md` (commit `ee8d788`): registration uses DummyJSON `POST /users/add`, clearly informs the user of the non-persistent limitation, and redirects to Login. Actual login requires supported DummyJSON credentials, and only real tokens returned by `POST /auth/login` are persisted in Expo SecureStore (never in `AsyncStorage`).

### Correction 2 — Removing RTK Query Authentication Mutations to Prevent Credential and Token Exposure in Redux

- **Phase & Traceability:** Identified during review between Phase 05.A (`bf560ff`) and Phase 05.B on `feat/05-authentication`.
- **What AI Initially Implemented:** In Phase 05.A (`bf560ff`), AI created a separate DummyJSON RTK Query API slice (`src/features/auth/api/authApi.ts`) defining `loginUser` (`POST /auth/login`) and `registerUser` (`POST /users/add`) mutations registered in `src/app/store.ts`, even while introducing a separate `requestDummyJsonLogin` function in `authService.ts`.
- **Why It Was Corrected:** RTK Query records mutation `originalArgs` inside Redux state (`state.<api>.mutations`), meaning password-bearing authentication mutations or unused auth endpoints risk leaking credentials into Redux DevTools, state snapshots, or caches, and left redundant API configuration registered in the store.
- **Corrected Approach:** In Phase 05.B, `src/features/auth/api/authApi.ts` and its store reducer/middleware were removed entirely. All password-bearing and token-bearing DummyJSON requests (`POST /auth/login`, `POST /users/add`, `GET /auth/me`, `POST /auth/refresh`) are handled exclusively by dedicated async functions in `src/features/auth/api/authService.ts` paired with `expo-secure-store` (`tokenStorage.ts`), while Redux `authSlice` stores only sanitized user metadata and session lifecycle status.

### Correction 3 — Fixing Physical iPhone UI & Keyboard Layout Defects (Theme Switch, iOS Input Clipping, and Login Keyboard Jumps)

- **Phase & Traceability:** Reported by the student after physical iPhone Expo Go testing on `feat/11-persistent-dark-mode` (`6cbc0c5`, `8895ad7`) and `fix/12-final-qa` (`ccfda04`).
- **What AI Initially Implemented:**
  1. Nested React Native's `<Switch onValueChange={...}>` inside `<Pressable onPress={...}>` in `ProfileScreen.tsx`, causing conflicting touch handlers and native `UISwitch` thumb jumping/flicker when theme tokens swapped simultaneously.
  2. Spread `theme.typography.body` (including `lineHeight: 24`) onto single-line `<TextInput>` components in `AppTextInput.tsx` and `SearchBar.tsx`, pushing the iOS `UITextField` baseline down and clipping descenders (`g`, `j`, `p`, `q`, `y`).
  3. Combined `ScreenContainer`'s `KeyboardAvoidingView` (`behavior="padding"`) with nested `flexGrow: 1` + `justifyContent: 'center'` inside `LoginScreen.tsx`'s `ScrollView`, causing sudden upward jumps and field-switching shifts on iOS when the keyboard or AutoFill bar changed height.
- **Why It Was Corrected:** All three issues passed TypeScript, ESLint, and Jest but degraded real-device usability on iOS when tested on the student's iPhone.
- **Corrected Approach:**
  1. Replaced the nested native `<Switch>` with a single-handler, fixed-geometry pill switch animated via React Native's built-in `Animated.timing` (`useNativeDriver: true`) synced to Redux `isDarkMode`.
  2. Removed `lineHeight` from single-line `<TextInput>` styles and standardized `minHeight: 48` with balanced vertical padding and focus-border compensation.
  3. Removed the conflicting `KeyboardAvoidingView` wrapper on `LoginScreen` and used native `ScrollView` `automaticallyAdjustKeyboardInsets` (single keyboard-avoidance mechanism on iOS alongside native `adjustResize` on Android), preserving the balanced closed-keyboard layout with smooth input transitions and scrolling.
