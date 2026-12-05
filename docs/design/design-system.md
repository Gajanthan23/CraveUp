# CraveUp — Visual Identity and Design System

> **Design Status:** Phase 02.4 visual design specification (design tokens and guidelines only — no runtime theme files implemented yet). Aligned with `UI-01`–`UI-04` and `DEC-004` (centralized theme tokens implemented in Phase 03; Persistent Dark Mode toggle and persistence implemented in Phase 11 — Persistent Dark Mode only after compulsory functionality is verified).

---

## 1. Visual Identity

- **Wordmark:** `CraveUp`
- **Tagline:** `Discover. Cook. Enjoy.`
- **Design Direction:** Contemporary Culinary Editorial
- **Personality:** Warm, modern, approachable, and confident
- **Content Focus:** Authentic recipe photography, crisp readable typography, generous breathing room, and efficient Smart Search discovery
- **Explicit Visual Restraint:** Avoid decorative gradients, glassmorphism, gratuitous motion/animations, visual clutter, and generic admin-dashboard styling.

---

## 2. Colour System & Semantic Tokens

All UI surfaces, typography, borders, and interactive states consume centralized semantic tokens (`src/theme/colors.ts` in Phase 03) rather than hardcoded hex values.

### 2.1 Finalized Light & Dark Theme Tokens

| Token | Light Theme | Dark Theme | Semantic Usage |
| :--- | :---: | :---: | :--- |
| `primary` | `#BA4828` | `#F28A65` | Primary buttons, active links, active tabs, selected chips |
| `primaryPressed` | `#96381F` | `#D97653` | Pressed state for primary buttons and chips |
| `onPrimary` | `#FFFFFF` | `#171512` | Text and icons rendered on `primary` / `primaryPressed` |
| `background` | `#FAF7F2` | `#171512` | Primary screen canvas background |
| `surface` | `#FFFFFF` | `#24211E` | Recipe cards, inputs, bottom tab bar, modal/banner surfaces |
| `surfaceSubtle` | `#F2ECE4` | `#2F2B27` | Subtle secondary surfaces and tag backgrounds |
| `textPrimary` | `#211D19` | `#FAF7F2` | Headings, recipe titles, primary body text |
| `textSecondary` | `#746B62` | `#BDB3A8` | Supporting labels, recipe metadata, secondary captions |
| `placeholder` | `#746B62` | `#A89E93` | Input and search placeholder copy |
| `border` | `#E5DDD4` | `#403A34` | Subtle decorative dividers and card hairlines only |
| `borderInteractive` | `#8F857A` | `#8A8177` | Interactive boundaries (inputs, search bar, unselected chips, outline buttons) |
| `focusBorder` | `#BA4828` | `#F28A65` | Active/focused input and search borders |
| `disabledBackground` | `#EAE4DC` | `#2E2A26` | Disabled buttons, inputs, and chips |
| `disabledForeground` | `#635B53` | `#9E958B` | Disabled labels and icons |
| `chipBackground` | `#FFFFFF` | `#24211E` | Unselected category filter chip fill |
| `chipText` | `#211D19` | `#FAF7F2` | Unselected category filter chip label |
| `selectedChipBackground` | `#BA4828` | `#F28A65` | Selected category filter chip fill |
| `selectedChipText` | `#FFFFFF` | `#171512` | Selected category filter chip label |
| `success` | `#28734F` | `#75C99B` | Positive confirmation text and icons |
| `successSurface` | `#EAF5EF` | `#1B2E24` | Tinted background for confirmation notices |
| `error` | `#B83232` | `#FF8585` | Validation errors, failed states, destructive feedback |
| `errorSurface` | `#FCEEEE` | `#331E1E` | Tinted background for error banners |
| `imagePlaceholder` | `#EDE6DC` | `#2F2B27` | Recipe image loading background and failed-image fallback surface |
| `favouriteActive` | `#BA4828` | `#F28A65` | Active favourite heart icon accent |

---

## 3. WCAG 2.1 Contrast Verification

All critical foreground/background and interactive-boundary pairings were calculated using the WCAG 2.1 relative luminance formula (`(L1 + 0.05) / (L2 + 0.05)`).

### 3.1 Contrast Failures Identified & Token Adjustments

| Tested Combination | Measured Ratio | Required Threshold | Outcome & Adjustment |
| :--- | :---: | :---: | :--- |
| `#FFFFFF` on Dark `primary` (`#F28A65`) | `2.44:1` | ≥ `4.5:1` (normal text) | **Failed.** Defined `onPrimary: #171512` (and `selectedChipText: #171512`) for Dark Theme → **`7.46:1`** on `#F28A65` and **`5.78:1`** on `#D97653` (**Pass**). |
| Light `border` (`#E5DDD4`) on `background` / `surface` | `1.26:1` / `1.34:1` | ≥ `3.0:1` (interactive UI boundary) | **Failed** for interactive controls. Retained `#E5DDD4` strictly for subtle non-interactive dividers/hairlines and introduced `borderInteractive: #8F857A` → **`3.39:1`** on `background`, **`3.62:1`** on `surface` (**Pass**). |
| Dark `border` (`#403A34`) on `background` / `surface` | `1.63:1` / `1.43:1` | ≥ `3.0:1` (interactive UI boundary) | **Failed** for interactive controls. Retained `#403A34` strictly for subtle dividers/hairlines and introduced `borderInteractive: #8A8177` → **`4.76:1`** on `background`, **`4.18:1`** on `surface` (**Pass**). |
| Initial Light `disabledForeground` (`#6E665E`) on `disabledBackground` (`#EAE4DC`) | `4.46:1` | ≥ `4.5:1` (legibility target) | **Borderline fail** (even though WCAG exempts disabled states). Darkened `disabledForeground` to `#635B53` → **`5.28:1`** (**Pass**). |

### 3.2 Finalized Contrast Verification Matrix (46/46 Passing)

| Combination | Threshold | Light Ratio | Dark Ratio | Status |
| :--- | :---: | :---: | :---: | :---: |
| `textPrimary` on `background` | ≥ 4.5:1 | `15.67:1` | `17.05:1` | Pass |
| `textPrimary` on `surface` | ≥ 4.5:1 | `16.74:1` | `14.99:1` | Pass |
| `textSecondary` on `background` | ≥ 4.5:1 | `4.89:1` | `8.83:1` | Pass |
| `textSecondary` on `surface` | ≥ 4.5:1 | `5.22:1` | `7.76:1` | Pass |
| `placeholder` on `surface` | ≥ 4.5:1 | `5.22:1` | `6.08:1` | Pass |
| `onPrimary` on `primary` | ≥ 4.5:1 | `5.19:1` | `7.46:1` | Pass |
| `onPrimary` on `primaryPressed` | ≥ 4.5:1 | `7.29:1` | `5.78:1` | Pass |
| `primary` on `background` (text/link) | ≥ 4.5:1 | `4.86:1` | `7.46:1` | Pass |
| `primary` on `surface` (text/link) | ≥ 4.5:1 | `5.19:1` | `6.56:1` | Pass |
| `selectedChipText` on `selectedChipBackground` | ≥ 4.5:1 | `5.19:1` | `7.46:1` | Pass |
| `chipText` on `chipBackground` | ≥ 4.5:1 | `16.74:1` | `14.99:1` | Pass |
| `disabledForeground` on `disabledBackground` | ≥ 4.5:1 | `5.28:1` | `4.83:1` | Pass |
| `success` on `background` / `surface` / `successSurface` | ≥ 4.5:1 | `5.38` / `5.74` / `5.14:1` | `9.18` / `8.07` / `7.24:1` | Pass |
| `error` on `background` / `surface` / `errorSurface` | ≥ 4.5:1 | `5.55` / `5.93` / `5.25:1` | `7.76` / `6.82` / `6.65:1` | Pass |
| `borderInteractive` on `background` / `surface` | ≥ 3.0:1 | `3.39:1` / `3.62:1` | `4.76:1` / `4.18:1` | Pass |
| `focusBorder` on `background` / `surface` | ≥ 3.0:1 | `4.86:1` / `5.19:1` | `7.46:1` / `6.56:1` | Pass |
| `favouriteActive` on `surface` | ≥ 3.0:1 | `5.19:1` | `6.56:1` | Pass |

---

## 4. Typography

- **Font Family:** Native platform system fonts (`SF Pro` on iOS, `Roboto` on Android via React Native default `System` font stack) for zero font-loading delay, crisp rendering, and native Dynamic Type support.
- **Accessibility Scaling:** Keep `allowFontScaling={true}` (default) enabled on all `Text` and `TextInput` elements; avoid fixed text-container heights so scaled text wraps cleanly without clipping.

| Role | Token Key | Size (pt/sp) | Weight | Line Height | Typical Usage |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Display** | `display` | 32 | 700 | 40 | Auth brand wordmark, primary hero title |
| **Heading 1** | `h1` | 28 | 700 | 36 | Screen titles (`Home`, `Favourites`, `Profile`) |
| **Heading 2** | `h2` | 22 | 600 | 30 | Recipe Details dish title, major sections |
| **Heading 3** | `h3` | 18 | 600 | 24 | Section headers (`Ingredients`, `Instructions`), state titles |
| **Card Title** | `cardTitle` | 16 | 600 | 22 | Recipe card dish names (max 2 lines with ellipsis) |
| **Body** | `body` | 16 | 400 | 24 | Cooking instructions, ingredients, input text, state descriptions |
| **Body Small** | `bodySmall` | 14 | 400 | 20 | Metadata subtitles, helper copy, validation messages |
| **Caption** | `caption` | 12 | 500 | 18 | Category badges, tab labels, form field captions |
| **Button** | `button` | 16 | 600 | 22 | Primary/secondary button labels, chip labels (`14–16` where compact) |

---

## 5. Spacing, Radii, Sizing & Responsiveness

### 5.1 Base Spacing Scale

| Token | Value (pt/dp) |
| :--- | :---: |
| `xs` | `4` |
| `sm` | `8` |
| `md` | `12` |
| `base` | `16` |
| `lg` | `24` |
| `xl` | `32` |
| `2xl` | `48` |
| `3xl` | `64` |

### 5.2 Layout, Radius & Control Sizing Tokens

| Token | Value (pt/dp) | Usage |
| :--- | :---: | :--- |
| `screenPaddingHorizontal` | `20` | Left/right screen content inset |
| `sectionSpacing` | `24` | Vertical rhythm between major screen sections |
| `cardGap` | `12` | Vertical gap between recipe cards in lists |
| `cardRadius` | `16` | Corner radius on recipe cards and hero/state panels |
| `inputRadius` | `12` | Corner radius on text inputs and search bar |
| `buttonRadius` | `14` | Corner radius on primary/secondary buttons |
| `buttonMinHeight` | `52` | Minimum height for primary action buttons |
| `inputMinHeight` | `52` | Minimum height for text inputs and search bar |
| `touchTargetMin` | `48` | Minimum interactive target (satisfies both iOS ≥ 44 pt and Android ≥ 48 dp) |
| `iconSizeStandard` | `24` | Bottom tabs, header actions, primary state icons |
| `iconSizeSupporting` | `20` | Inline search/clear icons, favourite heart, metadata/button icons |

### 5.3 Responsive Rules

- Use flex layouts (`flex: 1`, `width: '100%'`, percentage/aspect-ratio sizing) rather than hardcoded device widths or heights.
- Wrap top-level screens with `SafeAreaView` / `useSafeAreaInsets()` so content never overlaps iPhone notch/Dynamic Island or bottom home indicator.
- Apply `minHeight` rather than fixed `height` on buttons, inputs, chips, and cards so scaled accessibility fonts expand cleanly.

---

## 6. Iconography

- **Single Library Policy:** Use **Feather icons exclusively** via `@expo/vector-icons/Feather` (`UI-02`). Do not add MaterialIcons, Ionicons, FontAwesome, or custom SVG icon packs.
- **Sizes:** `24` (`iconSizeStandard`) for bottom tab navigation, header back actions, and state illustrations (or `32` only on centered empty/error status emblems); `20` (`iconSizeSupporting`) for search, clear, heart, eye/visibility, and inline button icons.
- **Accessibility:** Decorative icons paired with visible text set `accessible={false}` / `importantForAccessibility="no"`; icon-only interactive controls must provide explicit `accessibilityRole="button"`, `accessibilityLabel`, and `accessibilityState`.

| Function | Feather Icon Name | Default Size |
| :--- | :--- | :---: |
| Home tab | `compass` or `home` | `24` |
| Favourites tab & toggle | `heart` | `24` (tab) / `20` (button) |
| Profile tab | `user` | `24` |
| Search input leading icon | `search` | `20` |
| Clear search / dismiss | `x` | `20` |
| Back navigation | `arrow-left` | `24` |
| Retry / refresh | `refresh-cw` | `20` |
| Error / offline indicator | `alert-circle` or `wifi-off` | `24` |
| Empty / no results indicator | `search` or `book-open` | `24` |
| Dark mode toggle (Phase 11 bonus) | `moon` / `sun` | `20` |
| Logout action | `log-out` | `20` |
| Failed image fallback | `image` | `24` |

---

## 7. Food Photography Guidelines

- **Source Authenticity:** Display only authentic recipe images returned by TheMealDB (`strMealThumb`).
- **No Fabricated Metadata:** Never invent star ratings, calorie counts, preparation/cooking times, serving counts, or nutritional badges not supplied by TheMealDB. Display only factual fields (`strMeal`, `strCategory`, `strArea`).
- **Aspect Ratios & Cropping:**
  - `RecipeCard` image: consistent `16:10` aspect ratio (`aspectRatio: 1.6`, `width: '100%'`, `resizeMode="cover"`), clipped to `cardRadius` at the top corners.
  - `RecipeDetails` hero image: consistent `4:3` or `16:10` full-width header with `resizeMode="cover"`.
- **Loading & Failed Image Behaviour:**
  - Render `imagePlaceholder` background behind every image while loading to eliminate layout shifts.
  - If `strMealThumb` is missing or `onError` fires, replace the broken image with a centered Feather `image` icon (`textSecondary`) over `imagePlaceholder` with descriptive accessibility fallback.
