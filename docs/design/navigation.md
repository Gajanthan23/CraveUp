# CraveUp — Navigation Architecture

> **Design Status:** Phase 02.3 architecture specification aligned with `DEC-001` and `DEC-003` in [technical-decisions.md](../planning/technical-decisions.md). Code snippets below are **documentation contracts only**; runtime navigation files will be implemented in Phase 03–04.

---

## 1. Screen Inventory

CraveUp keeps information architecture focused on **7 screens/states**. Search, category filtering, and appearance/logout controls live directly inside `Home` and `Profile` rather than introducing unnecessary standalone Search, Category, or Settings screens.

| Screen / State | Purpose | Access Condition | Entry Points | Exit Points |
| :--- | :--- | :--- | :--- | :--- |
| **`SessionLoading`** | Bootstrap state while checking SecureStore and validating an existing token via DummyJSON `/auth/me`; also displays a recoverable Retry / Sign Out view if bootstrap fails due to a temporary network error. | App launch (`authStatus` is `checking` or `bootstrap_error`) | Cold app launch / reload | Automatically transitions to `AuthStack` (`Login`) or `MainStack` (`MainTabs`) |
| **`Login`** | Authenticates user via DummyJSON `POST /auth/login` with client-side validation and error display. | Unauthenticated (`AuthStack`) | Initial unauthenticated route; redirect after simulated Registration; Logout; expired-token reset | Navigates to `Register`; successful login mounts `MainStack` (`Home`) |
| **`Register`** | Simulated registration via DummyJSON `POST /users/add` with input validation and non-persistence notice (`DEC-003`). | Unauthenticated (`AuthStack`) | Link/button from `Login` | Back to `Login`; post-registration redirect to `Login` with informational notice |
| **`Home`** | Primary discovery tab: authenticated user greeting, debounced Smart Search input, category filter chips, recipe cards, favourite toggle, and Loading / Error+Retry / Empty / No-Results states. | Authenticated (`MainTabs`, default tab) | Post-login / restored session; bottom tab bar (`Home`) | Pushes `RecipeDetails({ mealId })`; bottom tab switch to `Favourites` or `Profile` |
| **`RecipeDetails`** | Independently fetches full meal details via TheMealDB `lookup.php?i=<mealId>` and displays hero image, metadata, parsed ingredients + measurements, instructions, and favourite toggle. | Authenticated (`MainStack`, outside tabs) | Tapping a recipe card on `Home` or `Favourites` | Native back button / iOS swipe-back returning to invoking tab (`Home` or `Favourites`) |
| **`Favourites`** | Displays the current user's persisted favourite recipes with favourite removal and an actionable empty state. | Authenticated (`MainTabs`) | Bottom tab bar (`Favourites`) | Pushes `RecipeDetails({ mealId })`; bottom tab switch to `Home` or `Profile` |
| **`Profile`** | *(Proposed Enhancement)* Displays authenticated user identity, optional Persistent Dark Mode toggle (`DEC-004`, Phase 11 — Persistent Dark Mode), and Logout control. | Authenticated (`MainTabs`) | Bottom tab bar (`Profile`) | Bottom tab switch to `Home` or `Favourites`; Logout unmounts `MainStack` and mounts `AuthStack` |

---

## 2. Navigation Hierarchy

Following **`DEC-001`**, CraveUp uses **React Navigation** (`@react-navigation/native`, `@react-navigation/native-stack`, and `@react-navigation/bottom-tabs`) inside the existing `blank-typescript` Expo project:

```text
RootNavigator (declarative auth-state gate)
├── SessionLoading            (authStatus === 'checking' | 'bootstrap_error')
├── AuthStack                 (authStatus === 'unauthenticated')
│   ├── Login
│   └── Register
└── MainStack                 (authStatus === 'authenticated')
    ├── MainTabs              (Bottom Tab Navigator)
    │   ├── Home
    │   ├── Favourites
    │   └── Profile
    └── RecipeDetails         (Stack screen outside bottom tabs)
```

### Structural Rationale & Back-Navigation Behaviour

- **Conditional Auth vs. Main Rendering:** `RootNavigator` renders *only one* branch at a time (`SessionLoading`, `AuthStack`, or `MainStack`) based on Redux auth state. Unauthenticated users cannot access `MainStack` routes, and authenticated users cannot navigate back into `Login` or `Register`.
- **`RecipeDetails` Outside `MainTabs`:** Placing `RecipeDetails` as a sibling of `MainTabs` inside `MainStack`:
  1. Avoids duplicating `RecipeDetails` inside separate nested stacks for `Home` and `Favourites`.
  2. Automatically hides the bottom tab bar on `RecipeDetails`, maximizing screen space for ingredients and cooking instructions on iPhone.
  3. Preserves the active tab's scroll position, search query, and category selection when popping back from `RecipeDetails` to `Home` or `Favourites`.
- **Predictable Back Stack:** Pushing `RecipeDetails` from `Home` pops directly back to `Home`; pushing `RecipeDetails` from `Favourites` pops directly back to `Favourites`. Switching between bottom tabs does not build unbounded stack depth.

---

## 3. Typed Navigation Contracts (Documentation Examples)

> **Note:** These TypeScript definitions serve as design contracts for **Phase 03–04** implementation and are not runtime source files.

```ts
import type { NavigatorScreenParams, CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type LoginNoticeCode = 'registration_simulated' | 'session_expired';

export type AuthStackParamList = {
  Login: { notice?: LoginNoticeCode } | undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Favourites: undefined;
  Profile: undefined;
};

export type MainStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  RecipeDetails: { mealId: string };
};

// Example screen prop helpers for Phase 04+ implementation:
export type AuthScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type MainStackScreenProps<T extends keyof MainStackParamList> =
  NativeStackScreenProps<MainStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, T>,
    NativeStackScreenProps<MainStackParamList>
  >;
```

### Parameter Discipline (`NAV-04`, `NAV-05`)

- `RecipeDetails` accepts **strictly `{ mealId: string }`** (matching TheMealDB's `idMeal`).
- Complete recipe objects (`strMeal`, `strInstructions`, etc.) are **never** serialized into route parameters; `RecipeDetails` independently fetches the meal record via RTK Query (`lookup.php?i=<mealId>`).
- `Login` optionally accepts only a predefined `LoginNoticeCode` identifier (`{ notice?: 'registration_simulated' | 'session_expired' }`), mapped to static UI copy inside `Login`. Passwords, tokens, registration credentials, and private user information must **never** be passed in route parameters.

---

## 4. Authentication Navigation Behaviour

### 4.1 Initial Session Restoration (No Blind Trust of Stored Tokens)
1. On startup, `RootNavigator` renders `SessionLoading` (`authStatus = 'checking'`).
2. Bootstrap reads the token from **Expo SecureStore** (`expo-secure-store`).
3. **No token found:** Transition directly to `authStatus = 'unauthenticated'` → renders `AuthStack` (`Login`).
4. **Token found:** Presence of a token in SecureStore is **not** treated as proof of a valid session. CraveUp validates the token against DummyJSON `GET https://dummyjson.com/auth/me` using the Bearer token:
   - **Valid (`200 OK`):** Hydrate verified user profile into Redux, load that user's persisted favourites (`DEC-005`), and set `authStatus = 'authenticated'` → mounts `MainStack`.
   - **Invalid / Expired (`401` / `403`):** Treat as expired/invalid authentication (Section 4.4).
   - **Network / Timeout / `5xx` Error:** Treat as a recoverable session error (Section 4.3).

### 4.2 Unauthenticated Navigation & Successful Authentication
- While `authStatus === 'unauthenticated'`, only `AuthStack` (`Login`, `Register`) exists in the navigation tree.
- Submitting valid DummyJSON credentials to `POST /auth/login` returns a real `accessToken` and user profile. CraveUp writes the token exclusively to Expo SecureStore, updates Redux auth state to `'authenticated'`, and triggers `RootNavigator` to replace `AuthStack` with `MainStack` (`MainTabs` → `Home`).
- Simulated registration (`POST /users/add`) never changes `authStatus` to `'authenticated'` (`DEC-003`); it navigates back to `Login` with a clear non-persistence notice.

### 4.3 Recoverable Session Errors vs. Invalid Authentication
CraveUp explicitly distinguishes **temporary network failures** from **invalid/expired authentication**:

| Condition During Bootstrap | Cause | Token Action | UI & Navigation Outcome |
| :--- | :--- | :--- | :--- |
| **Network / Timeout / Server `5xx`** | Offline device, flaky Wi-Fi, or temporary DummyJSON outage | **Keep** stored token in SecureStore | Stay on `SessionLoading` (`bootstrap_error`), explain connectivity issue, and offer **Retry** (re-validates `/auth/me`) plus **Sign Out** (escape hatch to clear token and enter `Login`). |
| **HTTP `401` / `403`** | Token expired, revoked, or malformed | **Delete** stored token from SecureStore | Clear Redux auth state and transition to `AuthStack` (`Login`) with a clear *"Session expired — please sign in again"* notice. |

### 4.4 Expired or Invalid Token Handling During Active Use
If an authenticated DummyJSON request returns `401` / `403` while using the app, CraveUp clears the invalid token from SecureStore, resets active Redux auth state and in-memory user-scoped favourites, and transitions `RootNavigator` back to `AuthStack` (`Login`) with a session-expired message.

### 4.5 Logout and Back-Navigation Prevention
When the user taps **Logout** on `Profile`:
1. Delete the authentication token from **Expo SecureStore**.
2. Reset Redux auth state (`authStatus = 'unauthenticated'`, `user = null`) and clear active in-memory user-specific state (such as active favourites slice items and search filters) without deleting the user's persisted favourites collection in `AsyncStorage` (`DEC-005`).
3. `RootNavigator` declaratively unmounts `MainStack` and mounts a fresh `AuthStack` rooted at `Login`.
4. Because React Navigation destroys the unmounted `MainStack` history, pressing back (Android hardware back or iOS edge-swipe gesture) **cannot** return to `Home`, `Favourites`, `Profile`, or `RecipeDetails`.

---

## 5. Navigation Hierarchy Diagram

```mermaid
flowchart TD
    Root["RootNavigator (Auth State Gate)"]

    Root -->|"checking / bootstrap_error"| Bootstrap["SessionLoading (Validate Token / Retry)"]
    Root -->|"unauthenticated"| AuthStack["AuthStack (Native Stack)"]
    Root -->|"authenticated"| MainStack["MainStack (Native Stack)"]

    subgraph AuthFlow["Unauthenticated Flow"]
        AuthStack --> Login["Login"]
        AuthStack --> Register["Register (Simulated via /users/add)"]
        Login <-->|"switch screen"| Register
    end

    subgraph MainFlow["Authenticated Flow"]
        MainStack --> MainTabs["MainTabs (Bottom Tabs)"]
        MainStack --> Details["RecipeDetails (params: mealId)"]

        MainTabs --> Home["Home (Discovery + Smart Search)"]
        MainTabs --> Favs["Favourites"]
        MainTabs --> Profile["Profile (User + Dark Mode Bonus + Logout)"]

        Home -->|"push (mealId)"| Details
        Favs -->|"push (mealId)"| Details
    end

    Bootstrap -.->|"no token or 401/403"| AuthStack
    Bootstrap -.->|"200 OK (/auth/me)"| MainStack
    Profile -.->|"Logout (clear SecureStore)"| AuthStack
```
