# CraveUp — Target Users and PACT Analysis

## 1. Purpose

User-centred design (UCD) ensures that CraveUp's layout, navigation structure, Smart Search interactions, and visual hierarchy are shaped around real mobile cooking and discovery workflows rather than arbitrary UI choices.

Within the scope of **IN3210 Mobile Applications Development — Assignment 2**, this analysis directly informs:

- **UI/UX and responsiveness (`UI-01`–`UI-04`):** Guiding centralized colour, typography, and spacing tokens, consistent Feather iconography, responsive layouts, safe-area compliance, and accessible touch targets.
- **Smart Search usability (`SEARCH-01`–`SEARCH-04`):** Ensuring debounced keyword search, category filter chips, combined filtering, and no-results recovery minimize effort on small mobile screens.
- **Error resilience and clarity (`AUTH-03`, `API-03`, `FAV-02`):** Designing predictable loading, error/retry, empty, and validation states that support users under real-world mobile conditions.

> **Research Honesty Notice:** All target groups, personas, PACT observations, and scenarios in this document are **assumption-based preliminary design hypotheses** created to guide early UI/UX planning. No user interviews, surveys, analytics studies, or formal usability testing sessions have been conducted yet.

---

## 2. Target Audience

CraveUp is designed around three proposed mobile user groups:

1. **University Students Seeking Meal Inspiration**
   - Young adults living in dorms, boarding places, or shared apartments who cook simple meals between lectures and assignments and want quick ideas by ingredient, name, or category without navigating ad-heavy blogs.
2. **Busy Working Professionals Seeking Efficient Recipe Discovery**
   - Full-time workers with limited weekday evening time who rely on fast search, category filtering, and reliable saved favourites to decide what to cook quickly on a smartphone.
3. **Home Cooking Enthusiasts Exploring Recipes and Saving Favourites**
   - Recreational cooks who enjoy browsing diverse cuisines and categories (such as Seafood, Dessert, Pasta, or Vegetarian), reading exact ingredient measurements and step-by-step instructions, and building a persistent collection of favourite dishes.

---

## 3. Provisional Personas

> **Important:** The personas below are **hypothetical, assumption-based provisional personas** used solely as design tools. They do **not** represent real interviewees, survey respondents, or usability-test participants.

### Persona 1 — Kavindu (University Student)

- **Background:** 21-year-old undergraduate living in shared student accommodation; cooks 3–4 times a week with basic kitchen equipment and relies primarily on a mid-size smartphone over campus or hostel Wi-Fi.
- **Primary Goals:** Quickly find straightforward meal ideas (e.g., chicken or pasta dishes), check the full ingredient list before visiting a shop, and save a handful of dependable go-to recipes.
- **Common Frustrations:** Cluttered recipe websites with long introductory stories, slow page reloads when switching filters, and forgetting where a good recipe was found earlier in the week.
- **Relevant Activities:** Browsing Home discovery cards, tapping category filter chips (`Chicken`, `Pasta`, `Vegetarian`), checking ingredients and measurements, and bookmarking favourite meals.
- **Accessibility Considerations:** Frequently uses the phone one-handed while walking or carrying groceries; benefits from large, reachable bottom tabs, generous touch targets, and concise labels.
- **Design Implications:** Keep search and category chips immediately accessible at the top of Home; display concise card titles and category metadata; place clear one-tap favourite buttons on both cards and details; show ingredients cleanly separated from long cooking instructions.

### Persona 2 — Nimali (Busy Working Professional)

- **Background:** 29-year-old software/office professional commuting daily; cooks quick dinners on weeknights and often checks recipes during short breaks or on variable mobile data.
- **Primary Goals:** Search directly for a specific dish or ingredient while narrowing by category, handle intermittent connectivity gracefully without losing context, and stay signed in without repeatedly re-entering credentials.
- **Common Frustrations:** Apps that fire jerky searches on every keystroke, show blank screens on flaky connections, hide logout/settings awkwardly, or force re-login every time the app is reopened.
- **Relevant Activities:** Logging in once with persistent session storage, combining keyword search with category chips (Smart Search), resetting zero-result queries quickly, and revisiting saved weeknight favourites.
- **Accessibility Considerations:** Often reads recipes in dim evening lighting or while slightly fatigued; benefits from strong contrast, clear typographic hierarchy, readable body text, and an optional persistent dark mode.
- **Design Implications:** Implement 400 ms debounced search with instant clear action; provide explicit loading, error + retry, and no-results + reset states; persist auth tokens in Expo SecureStore; group user details, appearance toggle (optional bonus), and logout cleanly in the Profile tab.

### Persona 3 — Rohan (Home Cooking Enthusiast)

- **Background:** 38-year-old home cook who experiments with international cuisines on weekends; uses an iPhone propped up on the kitchen counter while measuring ingredients and following preparation steps.
- **Primary Goals:** Explore recipes across multiple categories, read exact ingredient measurements and multi-paragraph cooking instructions comfortably from arm's length, and curate a persistent library of favourite dishes.
- **Common Frustrations:** Cramped ingredient lists where quantities are hard to distinguish, tiny icons that are difficult to tap with damp or floury hands, and favourites disappearing after restarting the app.
- **Relevant Activities:** Exploring categories (`Seafood`, `Dessert`, `Lamb`, etc.), opening Recipe Details independently by ID, scanning paired ingredient + measurement rows, reading step-by-step instructions, and managing saved favourites over time.
- **Accessibility Considerations:** Reads at arm's length on a counter; may use larger iOS/Android system text sizes and needs high contrast, generous touch targets (≥ 44 pt iOS / ≥ 48 dp Android), and non-clipping text wrapping.
- **Design Implications:** Format Recipe Details with a spacious hero header, structured ingredient–measurement rows, generous line height for instructions, large favourite toggle targets, and reliable `AsyncStorage` persistence for favourites.

---

## 4. PACT Analysis

### 4.1 People

| Factor | Design Analysis | Practical UI/UX Requirements |
| :--- | :--- | :--- |
| **Different cooking experience levels** | Beginners need clear ingredient quantities and scannable steps; experienced cooks want fast scanning by dish title, category, and cuisine. | Present scannable recipe cards (image, title, category/area metadata) and structure Recipe Details into distinct **Ingredients & Measurements** and **Cooking Instructions** sections. |
| **Different levels of technical familiarity** | Users should never have to guess how search, filters, simulated registration, or favourites work. | Use familiar bottom tabs (`Home`, `Favourites`, `Profile`), clear button labels alongside Feather icons, inline form validation messages, and an explicit plain-language notice explaining DummyJSON's simulated registration limitation. |
| **Visual and motor accessibility considerations** | Users may interact one-handed, at arm's length in a kitchen, with larger system font settings, or with assistive technologies such as VoiceOver/TalkBack. | Enforce minimum touch targets (≥ 44 pt iOS / ≥ 48 dp Android), WCAG AA contrast in light and optional dark themes, non-clipping text containers, and descriptive `accessibilityLabel`, `accessibilityRole`, and `accessibilityState` props. |

### 4.2 Activities

| Activity | User Intent & Flow | Practical UI/UX Requirements |
| :--- | :--- | :--- |
| **Login and registration** | Authenticate with DummyJSON credentials or complete simulated registration with clear guidance. | Separate Auth stack (`Login`, `Register`), keyboard-aware scrollable forms, clear inline validation errors, loading state on submit button, and explicit feedback redirecting simulated registration to Login. |
| **Recipe discovery** | Browse an initial default recipe collection on Home and inspect appealing dishes. | Responsive card list (`FlatList`) with crisp thumbnail images, fallback backgrounds, title, category/status metadata, and clear loading/error/empty states. |
| **Searching and filtering** | Narrow recipes by keyword, category chip, or both simultaneously (Smart Search). | Sticky/accessible search input with 400 ms debounce and clear (`x`) button, horizontally scrollable category chips with `"All"` reset, active selection styling, and a helpful no-results state with one-tap clear. |
| **Reading ingredients and cooking instructions** | Follow a recipe reliably while preparing food. | Independent Recipe Details screen loaded via `recipeId`, clear section headings, aligned ingredient + measurement rows omitting empty slots, and comfortable line spacing for instructions. |
| **Saving and removing favourites** | Bookmark useful dishes immediately from discovery or while reading details. | Consistent Feather heart toggle on both Home cards and Recipe Details with immediate visual state synchronization and accessible state announcements. |
| **Revisiting saved recipes** | Return to previously saved dishes quickly, even after restarting the app. | Dedicated `Favourites` bottom tab populated from persisted Redux/`AsyncStorage` state, supporting one-tap navigation to Details (by `recipeId`), quick removal, and an actionable empty state. |
| **Managing appearance and logout** | Check logged-in identity, optionally switch Light/Dark mode, and sign out safely. | Proposed `Profile` bottom tab showing authenticated user name/details, optional persistent Dark Mode toggle (bonus), and clear Logout action that wipes SecureStore and returns to Auth flow. |

### 4.3 Contexts

| Context | Situational Constraints | Practical UI/UX Requirements |
| :--- | :--- | :--- |
| **Home and kitchen** | Arm's-length reading, wet/busy hands, variable warm or dim lighting. | High-contrast readable typography, spacious tap targets, clean scannable ingredient rows, and optional persistent Dark Mode for low-light environments. |
| **Shopping for ingredients** | Standing in aisles, glancing quickly at the phone to verify quantities. | Put Ingredients & Measurements prominently above long cooking instructions on Recipe Details so quantities are visible immediately without excessive scrolling. |
| **Limited available time** | Short 1–3 minute sessions to pick a meal. | Fast default recipe load, instant category chips, 400 ms debounced Smart Search, RTK Query response caching, and direct one-tap access to Favourites. |
| **Variable network connectivity** | Switching between home Wi-Fi, campus Wi-Fi, and weak mobile data. | Explicit Loading indicators, resilient Error states with a working **Retry** button, RTK Query caching for previously fetched items, and stale-response protection so slower responses do not overwrite newer search queries. |
| **One-handed mobile interaction** | Thumb-driven navigation on tall modern smartphones. | Bottom tab navigation within easy thumb reach, swipeable horizontal category chips, well-spaced vertical cards, and safe-area padding at top and bottom edges. |

### 4.4 Technologies

| Technology Factor | Technical Characteristics & Constraints | Practical UI/UX Requirements |
| :--- | :--- | :--- |
| **Touchscreen mobile devices** | Capacitive touch input without hover states; software keyboard overlays lower screen area. | Visible tap feedback (`Pressable` opacity/highlight), generous hit areas, no hover-dependent UI, and `KeyboardAvoidingView` / scroll-dismiss behavior on Auth and Search screens. |
| **React Native and Expo (SDK 58 / Expo Go)** | Cross-platform managed runtime tested physically on iPhone via Expo Go without custom native builds. | Use Expo Go-compatible packages only (`@react-navigation/*`, `@expo/vector-icons/Feather`, `expo-secure-store`, `@react-native-async-storage/async-storage`, `react-native-safe-area-context`). |
| **iOS and Android screen-size differences** | Varied viewport widths, iPhone notch/Dynamic Island, bottom home indicator, Android status/nav bars, and differing minimum target guidelines. | Use `SafeAreaProvider`/`SafeAreaView`, flexible percentage/flex layouts without hardcoded screen widths, and touch targets ≥ 44 pt (iOS) / ≥ 48 dp (Android). |
| **Mobile network & Wi-Fi connectivity** | Requests can fail, time out, or arrive out of order during fast user typing. | Debounce search input (400 ms), leverage RTK Query request deduplication/latest-query tracking so stale responses cannot overwrite current results, and always offer Retry on failure. |
| **Public API dependencies (DummyJSON & TheMealDB)** | DummyJSON registration is non-persistent (`POST /users/add`); TheMealDB returns `meals: null` on empty search, lacks a combined search+category endpoint, and returns summary objects on `filter.php`. | Normalize `null` responses to `[]`, clearly communicate simulated registration and redirect to Login, display graceful card metadata for summary items, and fetch full details independently via `lookup.php?i=<id>`. |
| **Secure local token storage** | Auth tokens are sensitive and must not be stored in plain storage. | Persist actual DummyJSON tokens exclusively in `expo-secure-store` (never `AsyncStorage`) and clear them completely on Logout. |
| **Persistent favourite storage** | Non-sensitive user bookmarks must survive cold restarts. | Persist favourites collection in `@react-native-async-storage/async-storage` hydrated into Redux Toolkit on startup. |
| **Screen-reader accessibility** | VoiceOver (iOS) and TalkBack (Android) rely on semantic accessibility props. | Provide descriptive `accessibilityLabel`, `accessibilityRole`, and `accessibilityState` on all icon buttons, chips, cards, and form controls. |

---

## 5. Usage Scenarios

> **Note:** The scenarios below are realistic hypothetical usage walkthroughs derived from the product requirements to guide screen design and future manual testing.

1. **Discovering a Meal:** A signed-in user opens CraveUp on their iPhone. The Home tab displays their name in a concise greeting and loads a default collection of TheMealDB recipe cards with images, titles, and category/area labels. The user scrolls smoothly, taps an appealing dish, and lands on Recipe Details (passed only `recipeId`) to inspect ingredients and preparation steps.
2. **Searching for a Specific Recipe:** The user taps the search input on Home and types `"chicken"`. Typing does not flicker or spam requests; after a 400 ms pause, CraveUp queries TheMealDB's name-search endpoint, displays a subtle loading state, and renders matching chicken recipes. Tapping the clear (`x`) icon resets the search immediately.
3. **Applying Category Filters:** While browsing Home, the user taps the `"Seafood"` category chip. The chip highlights as active, and CraveUp fetches Seafood meals via the category-filter endpoint. If the user then types `"salmon"` into the search box while `"Seafood"` remains selected, CraveUp queries by name and filters returned results to the `"Seafood"` category so only matching Seafood salmon recipes appear.
4. **Encountering No Search Results:** The user types `"sushi"` while the `"Dessert"` category chip is active. TheMealDB returns no matching dessert sushi recipes (including normalizing `meals: null` safely to an empty list). CraveUp displays a clear no-results state noting the active query and category along with a one-tap **Clear Search & Filters** button that restores the default discovery list.
5. **Following Cooking Instructions:** On Recipe Details, the user reviews the top hero image, category/area tags, and the structured **Ingredients & Measurements** list (with empty API slots omitted) before scrolling down to read the spaced **Cooking Instructions** comfortably while cooking.
6. **Saving and Reopening a Favourite:** The user taps the Feather heart icon on a Home card (or on Recipe Details). The heart immediately toggles to its saved state across both screens and persists to local storage. Later, after force-closing and reopening Expo Go, the user navigates to the **Favourites** tab, finds the saved dish intact, and taps it to open Recipe Details via `recipeId`.
7. **Recovering from an API Request Failure:** While the user's phone temporarily loses Wi-Fi signal, a recipe search or Recipe Details lookup fails. Instead of hanging or crashing, CraveUp renders a clear Error state explaining that recipes could not be loaded and provides a prominent **Retry** button that re-executes the RTK Query request once connectivity returns.

---

## 6. User-Centred Design Principles

| Principle | How CraveUp Applies It |
| :--- | :--- |
| **Clarity** | Clean visual hierarchy, concise card metadata, clear section headings (`Ingredients`, `Instructions`), and plain-language messages for validation errors, empty states, and DummyJSON's simulated registration notice. |
| **Consistency** | Centralized colour, typography, border-radius, and spacing tokens (`src/theme/`); uniform Feather iconography (`@expo/vector-icons/Feather`); and identical favourite toggle behaviour across Home, Details, and Favourites. |
| **Feedback** | Immediate visual response for button presses, active category chips, favourite toggles, form submission loading states, debounced search loading indicators, and logout transitions. |
| **Simplicity** | Focused food-discovery workflow with 3 bottom tabs (`Home`, `Favourites`, `Profile`), zero distracting ads, no out-of-scope commerce/social clutter, and minimal steps from search to recipe details. |
| **Affordance** | Distinct styling for interactive chips, pressable cards, icon buttons, and text inputs so tappable elements clearly look interactive on touchscreens. |
| **Error Prevention and Recovery** | Client-side validation catches empty/malformed login and registration inputs before submission; `meals: null` responses are normalized safely; every network error state includes a working **Retry** button; no-results states provide one-tap filter reset. |
| **Recognition Rather Than Recall** | Visual category chips eliminate the need to guess valid categories; recipe cards pair images with titles; active filter badges and search input text keep current query context visible at all times. |
| **User Control** | Users can clear search text, switch back to `"All"` categories, add or remove favourites freely from multiple screens, optionally toggle Light/Dark appearance, and log out whenever they choose. |
| **Accessibility and Responsiveness** | Safe-area-aware layouts, responsive flexing across mobile widths, ≥ 44 pt (iOS) / ≥ 48 dp (Android) touch targets, accessible labels/roles/states, and WCAG AA text contrast. |

---

## 7. Measurable Usability Acceptance Criteria

Before final submission, CraveUp's UI/UX will be verified against the following concrete criteria:

1. **Interactive Touch Targets:** Every tappable element (bottom tab items, favourite buttons, category chips, clear-search icon, back button, retry button, form buttons) provides a minimum interactive area of **44 × 44 pt on iOS** and **48 × 48 dp on Android** (via layout dimensions or `hitSlop`).
2. **Meaningful Accessibility Labels:** All icon-only buttons, category chips, recipe cards, and form inputs define descriptive `accessibilityLabel`, `accessibilityRole`, and `accessibilityState` (e.g., `{ selected: true }` on active chips and `{ checked: isFavourite }` or descriptive label on favourite toggles).
3. **Readable Typography:** Body copy uses a comfortable readable baseline (at least `14–16 pt` with generous line height, e.g., `1.4×–1.5×` for cooking instructions), clear heading hierarchy from centralized typography tokens, and proper multi-line wrapping without clipped text.
4. **Sufficient Text Contrast:** Foreground text and interactive icons achieve at least **4.5:1** contrast for standard body text and **3:1** for large headings and graphical UI controls against their surfaces in Light Mode (and in Dark Mode if the optional bonus is implemented).
5. **Safe-Area Handling:** No headers, search bars, scroll content, or bottom tabs collide with the iPhone status bar, notch/Dynamic Island, or bottom Home Indicator (or Android system bars).
6. **Keyboard-Aware Authentication Screens:** On Login and Register screens, opening the iOS/Android software keyboard keeps active inputs and primary submit actions reachable via `KeyboardAvoidingView` and `ScrollView` (`keyboardShouldPersistTaps="handled"`).
7. **Responsive Layouts:** Screens render without horizontal overflow, squashed thumbnails, or overlapping labels across compact and large smartphone widths (verified on physical iPhone in Expo Go).
8. **Clear Loading, Error, and Empty States:** Every asynchronous screen (Home discovery, Smart Search results, Recipe Details, Favourites) displays dedicated, visually consistent Loading, Error (with working Retry), Empty, or No-Results (with one-tap Reset) states.
9. **Consistent Feather Icon Usage:** All UI icons across tabs, cards, search controls, profile actions, and status views come exclusively from `@expo/vector-icons/Feather` using consistent stroke sizes and theme-token colours.

---

## 8. Assumptions and Limitations

- **Preliminary Hypotheses Only:** The target audience segments, provisional personas, PACT mappings, and usage scenarios documented here are design hypotheses derived from the assignment brief and general mobile UX best practices.
- **No Completed User Research or Testing:** No interviews, surveys, quantitative user studies, or formal usability tests have been performed at Phase 02.2. No user quotes, statistics, or empirical testing results are claimed.
- **Planned Future Validation:** These hypotheses will be validated during implementation and QA phases through hands-on testing on a physical iPhone via Expo Go (checking touch targets, keyboard behavior, readability, safe areas, offline error recovery, and VoiceOver label sanity) and through automated tests for core logic.
