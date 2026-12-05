# AI Usage Log — CraveUp

- **Project:** CraveUp (Food & Recipes Discovery App)
- **Module:** IN3210 Mobile Applications Development — Assignment 2
- **Student Index:** 234065
- **AI Assistant Used:** Antigravity AI Coding Assistant

## Policy and Transparency Statement

This document provides a truthful, chronological record of how AI tools were used during the planning, design, implementation, and verification of CraveUp. All entries reflect actual work performed. No usage records or correction examples are fabricated, and every generated artifact, architectural choice, and code change is reviewed and verified by the student.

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

---

## Genuine AI Correction Examples

### Correction 1 — Rejecting Local Simulated Authentication Sessions and Artificial Tokens (`DEC-003`)

- **Phase & Traceability:** Identified during student review between Phase 02.1 (`941d724`) and Phase 02.2 (`cf8f4e5`, `ee8d788`).
- **What AI Initially Suggested:** In Phase 02.1 (`docs/planning/product-requirements.md`, commit `941d724`), while documenting DummyJSON's non-persistent registration limitation, the AI proposed creating *"a simulated local registration session (with a locally generated/mock token persisted in SecureStore)"* as one implementation option.
- **Why It Was Corrected:** The student reviewed this option and explicitly rejected generating artificial authentication tokens or creating a local simulated authenticated session. Minting fake client-side tokens undermines the integrity of real token persistence in Expo SecureStore, cannot be validated against DummyJSON, and blurs the distinction between simulated registration and real authentication.
- **Corrected Approach:** Recorded in `docs/planning/technical-decisions.md` (`DEC-003`, commit `cf8f4e5`) and aligned across `docs/planning/product-requirements.md` and `docs/planning/rubric-traceability.md` (commit `ee8d788`): registration uses DummyJSON `POST /users/add`, clearly informs the user of the non-persistent limitation, and redirects to Login. Actual login requires supported DummyJSON credentials, and only real tokens returned by `POST /auth/login` are persisted in Expo SecureStore (never in `AsyncStorage`).
