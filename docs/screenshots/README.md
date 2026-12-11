# CraveUp — Physical iPhone Screenshot Capture Guide

Store genuine screenshots captured directly from CraveUp running on your physical iPhone (Expo Go) in this directory (`docs/screenshots/`) using the exact filenames below.

## Required Filenames & Capture Steps

1. **`01-login.png`** — Open CraveUp logged out in Light mode showing the balanced Login screen (CraveUp branding, Welcome back, Username/Password fields, Sign in, Create account).
2. **`02-register.png`** — Tap **Create account** to capture the Registration screen with the simulated registration notice and form fields.
3. **`03-home.png`** — Sign in with `gajanthan` / `Gajanthan@123` and capture the Home screen showing `Hi, Gajanthan`, SearchBar, category chips (`All` selected), and recipe cards.
4. **`04-recipe-details.png`** — Tap a recipe (e.g. a TheMealDB meal or Jaffna Crab Curry) to capture the Recipe Details screen showing hero image, title, category/cuisine pills, favourite heart, and Ingredients/Instructions.
5. **`05-favourites.png`** — Favourite 2–3 recipes, switch to the **Favourites** tab, and capture the saved recipe count and cards.
6. **`06-profile.png`** — Switch to the **Profile** tab in Light mode showing `Gajanthan Sivaanbu`, `@gajanthan`, `gajanthan.sivaanbu@example.com`, `GS` initials avatar, the Appearance Dark Mode toggle, and Sign out.
7. **`07-smart-search-filtered.png`** — On **Home**, type a search query (e.g. `curry` or `chicken`) and select a matching category chip (e.g. `Seafood` or `Chicken`) so both search query and category filter are visibly active with filtered results.
8. **`08-smart-search-empty.png`** — On **Home**, enter a query + category combination with zero matches (e.g. `zzzz` or `crab` in `Dessert`) to capture the **No matching recipes** empty state with the **Clear Search & Filters** button.
9. **`09-dark-mode.png`** — Enable **Dark Mode** in **Profile** and capture either the Home screen or Profile screen in Dark theme.

## Tips

- Capture in portrait orientation on your physical iPhone with clean status-bar/theme appearance.
- Export as `.png` (if iPhone saves `.PNG` uppercase, rename to lowercase `.png` to match the table above).
- Once the 9 files are saved in `docs/screenshots/`, they can be embedded directly into `README.md` with consistent relative links and widths.
