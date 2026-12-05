# CraveUp — Reusable Component Specifications

> **Design Status:** Phase 02.4 component design contracts aligned with [design-system.md](./design-system.md). All specifications below describe planned UI contracts for Phase 03+ implementation; **no React Native components have been implemented yet**.

---

## Shared Cross-Component Rules

- **Tokens Only:** Every component consumes theme tokens (`colors`, `typography`, `spacing`, `radii`, `sizes`) rather than hardcoded colours or magic dimensions.
- **Icons:** Feather icons exclusively (`@expo/vector-icons/Feather`).
- **Minimum Touch Targets:** Interactive components enforce at least `48 × 48` pt/dp (`touchTargetMin`, satisfying both iOS ≥ 44 pt and Android ≥ 48 dp) via container `minHeight`/`minWidth` or `hitSlop`.
- **Font Scaling:** All text preserves accessibility font scaling without fixed clipping heights.

---

## 1. `AppButton`

- **Purpose:** Standardized primary, secondary, and subtle action button across Auth forms, Error/Empty recovery actions, and Profile controls.
- **Intended Properties:** `label: string`, `onPress: () => void`, `variant?: 'primary' | 'secondary' | 'ghost' | 'destructive'`, `leftIcon?: FeatherIconName`, `loading?: boolean`, `disabled?: boolean`, `fullWidth?: boolean`, `accessibilityLabel?: string`, `testID?: string`.
- **Visual Variants:**
  - `primary`: `primary` background, `onPrimary` label/icon, `buttonRadius` (`14`), `minHeight: 52`.
  - `secondary`: `surface` background, `borderInteractive` (`1px`) border, `textPrimary` label/icon.
  - `ghost`: transparent background, `primary` text/icon (used for inline links/secondary actions).
  - `destructive`: `surface` or `errorSurface` background with `error` border and `error` text/icon (used for Logout / destructive actions).
- **Interactive States:**
  - *Default:* Variant base styling.
  - *Pressed:* `primaryPressed` fill on `primary`; `surfaceSubtle` fill on `secondary`/`ghost`.
  - *Loading:* Displays inline `ActivityIndicator` (`onPrimary` / `primary`) while preventing duplicate presses (`disabled` behaviour active).
  - *Disabled:* `disabledBackground` fill and `disabledForeground` label/icon (`pointerEvents`/press blocked).
- **Accessibility Requirements:** `accessibilityRole="button"`, `accessibilityState={{ disabled: disabled || loading, busy: loading }}`, descriptive `accessibilityLabel`.
- **Responsive Behaviour:** Defaults to `width: '100%'` in forms/panels (`fullWidth`) or wraps content with generous horizontal padding (`16–24`) in compact action slots; expands vertically if large system fonts wrap text.

---

## 2. `AppTextInput`

- **Purpose:** Consistent labelled text input for `Login` and `Register` forms with validation feedback and optional password visibility toggle.
- **Intended Properties:** `label: string`, `value: string`, `onChangeText: (text: string) => void`, `placeholder?: string`, `error?: string`, `helperText?: string`, `secureTextEntry?: boolean`, `showPasswordToggle?: boolean`, `disabled?: boolean`, `autoCapitalize?: 'none' | 'words' | 'sentences'`, `keyboardType?: KeyboardTypeOptions`, `returnKeyType?: ReturnKeyTypeOptions`, `onSubmitEditing?: () => void`, `testID?: string`.
- **Visual Variants:** `default` text input; `password` input with trailing Feather `eye` / `eye-off` toggle (`iconSizeSupporting: 20`).
- **Interactive States:**
  - *Default:* `surface` background, `1px` `borderInteractive` border, `inputRadius` (`12`), `minHeight: 52`.
  - *Focused:* `2px` `focusBorder` border.
  - *Error:* `1.5px` `error` border + `bodySmall` `error` text rendered directly below the field.
  - *Disabled:* `disabledBackground` fill, `disabledForeground` text, non-editable.
- **Accessibility Requirements:** Associate visible label text via `accessibilityLabel={label}`, expose `accessibilityHint` for helper/error guidance, ensure password-toggle icon button meets `48 × 48` touch target with label `"Show password"` / `"Hide password"`.
- **Responsive Behaviour:** Full-width flex container (`width: '100%'`), respects system font scaling, and works smoothly inside `KeyboardAvoidingView` + `ScrollView` (`keyboardShouldPersistTaps="handled"`).

---

## 3. `ScreenContainer`

- **Purpose:** Top-level layout wrapper providing consistent `background` colour, safe-area insets, horizontal screen padding (`20`), and optional scrollable / keyboard-avoiding behaviour.
- **Intended Properties:** `children: ReactNode`, `scrollable?: boolean`, `keyboardAware?: boolean`, `padded?: boolean` (defaults to `true`, applying `screenPaddingHorizontal: 20`), `edges?: Edge[]`, `testID?: string`.
- **Visual Variants:** Fixed canvas (for screens owning their own `FlatList`, such as `Home` and `Favourites`); scrollable canvas (for `RecipeDetails` and `Profile`); keyboard-aware scrollable canvas (for `Login` and `Register`).
- **Interactive States:** Non-interactive structural wrapper; manages keyboard dismissal cleanly (`keyboardShouldPersistTaps="handled"`) when `keyboardAware` is enabled.
- **Accessibility Requirements:** Preserves logical top-to-bottom focus/reading order; keeps interactive headers/footers clear of notch, Dynamic Island, and home indicator.
- **Responsive Behaviour:** `flex: 1` full-viewport container adapting dynamically to iPhone and Android safe areas and portrait/wider mobile screen dimensions without hardcoded widths.

---

## 4. `RecipeCard`

- **Purpose:** Displays an authentic TheMealDB recipe preview in `Home` and `Favourites` lists with clean metadata and an independent favourite toggle.
- **Intended Properties:** `mealId: string`, `title: string`, `thumbnailUrl?: string | null`, `category?: string`, `area?: string`, `isFavourite: boolean`, `onPress: (mealId: string) => void`, `onToggleFavourite: (mealId: string) => void`, `testID?: string`.
- **Visual Variants:**
  - *Full metadata card* (from `search.php` or saved favourite): thumbnail (`16:10`), dish title (`cardTitle`), category + cuisine area subtitle (`bodySmall`, `textSecondary`).
  - *Summary card* (from `filter.php?c=<category>` where area is unavailable): thumbnail (`16:10`), dish title, and active category label only — never fabricating ratings, calories, or cooking times.
- **Interactive States:**
  - *Default:* `surface` background, `1px` `border` hairline, `cardRadius` (`16`), `overflow: 'hidden'`.
  - *Pressed (card pressable region):* Subtle opacity (`0.92`) or `surfaceSubtle` press feedback.
  - *Image Loading / Failed:* `imagePlaceholder` background behind `16:10` image; on error/missing URL, centered Feather `image` icon (`24`, `textSecondary`).
- **Non-Nested Touchable Structure (Critical Rule):**
  - Do **not** nest `FavouriteButton` inside the card's `Pressable`.
  - Structure `RecipeCard` as a non-pressable outer `View` containing two **sibling** interactive regions:
    1. A primary `Pressable` wrapping the recipe image and title/metadata body (`onPress={() => onPress(mealId)}`).
    2. A sibling `FavouriteButton` placed in an independent action slot (either top-right overlaid container outside the card `Pressable`, or in a dedicated right-hand sibling column beside the title block) so tapping the favourite action **never** bubbles to or unintentionally triggers `RecipeDetails` navigation.
- **Accessibility Requirements:** Card `Pressable` exposes `accessibilityRole="button"` and `accessibilityLabel="Open recipe: <title>"`; sibling `FavouriteButton` exposes its own independent button label and favourite state; image errors remain gracefully accessible without broken alt text.
- **Responsive Behaviour:** Single-column full-width cards (`width: '100%'`) on compact and regular portrait phones (`< 600` pt/dp), transitioning to a two-column grid (`flex: 1` per column with `cardGap: 12` horizontal/vertical spacing) on wider mobile/tablet viewports (`≥ 600` pt/dp). `aspectRatio: 1.6` scales cleanly across widths; dish title wraps up to 2 lines (`numberOfLines={2}`) with flexible container height. Never fire per-card `lookup.php` detail requests from a list to fill omitted `filter.php` fields.

---

## 5. `SearchBar`

- **Purpose:** Debounced recipe name search input rendered at the top of `Home` (`SEARCH-01`, `DEC-002`).
- **Intended Properties:** `value: string`, `onChangeText: (text: string) => void`, `onClear: () => void`, `placeholder?: string` (e.g., `"Search recipes by name..."`), `isSearching?: boolean`, `disabled?: boolean`, `testID?: string`.
- **Visual Variants:** Single cohesive editorial search bar with leading Feather `search` icon (`20`), `TextInput`, and conditional trailing clear (`x`) button or subtle inline spinner while fetching.
- **Interactive States:**
  - *Empty / Default:* `surface` fill, `1px` `borderInteractive` border, `inputRadius` (`12`), `minHeight: 52`, `placeholder` text.
  - *Focused:* `2px` `focusBorder` border.
  - *Populated:* Displays trailing clear (`x`) `Pressable` (`48 × 48` target) to reset query in one tap.
  - *Searching / Fetching:* Optional subtle trailing indicator without shifting input layout.
  - *Disabled:* `disabledBackground` fill and non-editable state.
- **Accessibility Requirements:** `TextInput` uses `accessibilityRole="search"` / clear `accessibilityLabel="Search recipes"`; clear button uses `accessibilityRole="button"` and `accessibilityLabel="Clear search query"` with ≥ `48 × 48` touch target.
- **Responsive Behaviour:** `width: '100%'` flex row; input grows (`flex: 1`) while leading icon and trailing clear button keep stable alignment across narrow and wide phones.

---

## 6. `FilterChip`

- **Purpose:** Selectable meal category pill rendered in the horizontally scrollable category strip on `Home` (`"All"`, `"Seafood"`, `"Chicken"`, etc.).
- **Intended Properties:** `label: string`, `selected: boolean`, `onPress: () => void`, `disabled?: boolean`, `testID?: string`.
- **Visual Variants:**
  - *Unselected:* `chipBackground` fill, `1px` `borderInteractive` border, `chipText` label.
  - *Selected:* `selectedChipBackground` (`primary`) fill, `selectedChipBackground` border, `selectedChipText` (`onPrimary`) label.
- **Interactive States:**
  - *Default / Unselected:* High-contrast interactive outline (`borderInteractive`).
  - *Pressed:* `primaryPressed` fill when selected; `surfaceSubtle` fill when unselected.
  - *Selected:* Solid `primary` pill with verified `onPrimary` contrast (`5.19:1` light / `7.46:1` dark).
  - *Disabled:* `disabledBackground` fill and `disabledForeground` label.
- **Accessibility Requirements:** `accessibilityRole="button"` (or tab/radio semantics as appropriate), `accessibilityState={{ selected, disabled }}`, `accessibilityLabel="Filter by <label> category"`; minimum `48` pt/dp vertical touch height (via `minHeight: 48` or `minHeight: 40` with vertical `hitSlop: 4`).
- **Responsive Behaviour:** Intrinsic content width with horizontal padding (`16`), `borderRadius: 999` (pill), single-line non-squashed label inside a horizontal `ScrollView`/`FlatList` with `8` spacing between chips.

---

## 7. `FavouriteButton`

- **Purpose:** Dedicated bookmark/favourite toggle button used on `RecipeCard` (sibling to card pressable) and `RecipeDetails` header.
- **Intended Properties:** `isFavourite: boolean`, `recipeTitle?: string`, `onPress: () => void`, `variant?: 'surface' | 'plain'`, `disabled?: boolean`, `testID?: string`.
- **Visual Variants:**
  - `surface`: Circular `48 × 48` button with `surface` fill and `borderInteractive` border (used over card image/corner or high-contrast slot).
  - `plain`: Minimal `48 × 48` transparent icon button (used in `RecipeDetails` header or inline row).
- **Interactive States:**
  - *Unfavourited:* Feather `heart` (`20`) in `textPrimary` / `textSecondary`.
  - *Favourited (Selected):* Feather `heart` (`20`) in `favouriteActive` (`primary`) with subtle `surfaceSubtle` or `primary` ring indicator so active state is distinguishable by more than hue alone (e.g., distinct container accent + label/state).
  - *Pressed:* Subtle scale (`0.95`) or `surfaceSubtle` press fill.
  - *Disabled:* `disabledForeground` icon, press ignored.
- **Accessibility Requirements:** `accessibilityRole="button"`, `accessibilityState={{ selected: isFavourite, disabled }}`, dynamic `accessibilityLabel` (`"Remove <recipeTitle> from favourites"` vs. `"Add <recipeTitle> to favourites"`), strict `48 × 48` minimum touch target.
- **Responsive Behaviour:** Fixed `48 × 48` interactive footprint that never shrinks on compact phones or clips when placed beside multi-line titles.

---

## 8. `LoadingState`

- **Purpose:** Consistent loading feedback for `SessionLoading`, `Home` initial/search fetches, and `RecipeDetails` lookup.
- **Intended Properties:** `message?: string`, `compact?: boolean`, `testID?: string`.
- **Visual Variants:**
  - *Full-screen / section centered:* Centered `ActivityIndicator` (`primary`) with optional `bodySmall` `textSecondary` message (e.g., `"Loading recipes..."`).
  - *Compact inline:* Smaller top/list-area spinner for category switch or search refresh without hiding the search bar and category chips.
- **Interactive States:** Non-interactive informational state.
- **Accessibility Requirements:** `accessibilityRole="progressbar"`, `accessibilityLiveRegion="polite"`, descriptive `accessibilityLabel` matching `message` (defaults to `"Loading"`).
- **Responsive Behaviour:** Centers cleanly inside available vertical space (`flex: 1`) on full views or spans full width with balanced vertical padding (`24–32`) in compact mode.

---

## 9. `ErrorState`

- **Purpose:** Structured, recoverable error view for failed API calls (`Home`, `RecipeDetails`) and recoverable session bootstrap errors (`SessionLoading`).
- **Intended Properties:** `title: string`, `message: string`, `iconName?: FeatherIconName` (defaults to `'alert-circle'` or `'wifi-off'`), `retryLabel?: string` (defaults to `'Try Again'`), `onRetry?: () => void`, `secondaryActionLabel?: string`, `onSecondaryAction?: () => void`, `testID?: string`.
- **Visual Variants:**
  - *Standard retry state* (`Home`, `RecipeDetails`): Feather icon in `errorSurface` badge (`error` icon tint), `h3` title, `body` `textSecondary` message, primary `AppButton` for Retry.
  - *Dual-action bootstrap state* (`SessionLoading` network error): Adds secondary `AppButton` (`Sign Out`) below Retry.
- **Interactive States:** Retry button supports Default, Pressed, Loading (while retrying), and Disabled states via `AppButton`.
- **Accessibility Requirements:** Error container announces via `accessibilityLiveRegion="polite"`; icon marked decorative; action buttons meet `52` min-height target and clear button labels.
- **Responsive Behaviour:** Centered column (`maxWidth: 360`, `width: '100%'`, horizontal padding `20`) so long error messages remain readable on both narrow iPhones and wider screens.

---

## 10. `EmptyState`

- **Purpose:** Friendly, actionable zero-content view covering empty Favourites, empty default discovery, not-found `RecipeDetails`, and Smart Search zero-match no-results (`SEARCH-04`).
- **Intended Properties:** `title: string`, `message: string`, `iconName?: FeatherIconName` (e.g., `'search'`, `'heart'`, `'book-open'`), `actionLabel?: string`, `onAction?: () => void`, `testID?: string`.
- **Visual Variants:**
  - *No Search Results* (`Home`): Feather `search` icon, message referencing the active query/category, and one-tap `"Clear Search & Filters"` `AppButton`.
  - *Empty Favourites* (`Favourites`): Feather `heart` icon, guidance copy, and optional `"Explore Recipes"` button switching to `Home`.
  - *Not Found* (`RecipeDetails`): Feather `book-open` icon and `"Go Back"` action.
- **Interactive States:** Optional CTA uses `AppButton` states (Default, Pressed, Disabled).
- **Accessibility Requirements:** Decorative icon excluded from screen readers; clear heading/body hierarchy; action button uses `accessibilityRole="button"` and `52` min-height.
- **Responsive Behaviour:** Centered vertically with generous padding (`24–32`), constrained readable line length (`maxWidth: 360`), wrapping cleanly under large accessibility fonts.

---

## 11. `SectionHeader`

- **Purpose:** Editorial heading row organizing content sections across `Home`, `RecipeDetails` (`Ingredients`, `Instructions`), `Favourites`, and `Profile`.
- **Intended Properties:** `title: string`, `subtitle?: string`, `countLabel?: string` (e.g., `"12 ingredients"`), `actionLabel?: string`, `onActionPress?: () => void`, `testID?: string`.
- **Visual Variants:**
  - *Plain editorial header:* `h3` title + optional `bodySmall` `textSecondary` subtitle.
  - *Header with trailing metadata or action:* Title on the left (`flex: 1`) paired with a `caption`/`bodySmall` count or `ghost` action link on the right.
- **Interactive States:** Optional trailing action supports Default, Pressed, and Disabled states with ≥ `48` pt/dp hit area.
- **Accessibility Requirements:** Title uses `accessibilityRole="header"`; optional trailing action uses `accessibilityRole="button"` with clear label.
- **Responsive Behaviour:** Horizontal flex row (`alignItems: 'center'`, `justifyContent: 'space-between'`, `gap: 12`) allowing title wrapping without colliding with trailing counts or actions.
