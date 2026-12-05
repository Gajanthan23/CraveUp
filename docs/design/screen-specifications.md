# CraveUp — Screen Specifications

> **Design Status:** Phase 02.5 authentication screen design contracts aligned with [design-system.md](./design-system.md), [component-specifications.md](./component-specifications.md), [navigation.md](./navigation.md), `DEC-001`, and `DEC-003`. These are pre-implementation design specifications only; **no React Native screens or authentication APIs have been implemented yet**.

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
3. **Contextual Notice Banner *(conditional)*:** Displays either a `successSurface`/`success` banner when redirected from simulated Registration (`route.params?.notice`) or an `errorSurface`/`error` banner when redirected after an expired session (`401`/`403`).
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
| **Return to Login** | User is returned to `AuthStack.Login` (automatically after confirmation or via `"Continue to Sign in"` CTA) with `{ notice }` reminding them to sign in using supported DummyJSON credentials. |
