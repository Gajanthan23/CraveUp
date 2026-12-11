import { darkColors, lightColors, type ThemeColors } from './colors';
import { radii, sizes, spacing } from './tokens';
import { typography } from './typography';

export type ThemeMode = 'light' | 'dark';

export type Theme = {
  mode: ThemeMode;
  colors: ThemeColors;
  typography: typeof typography;
  spacing: typeof spacing;
  radii: typeof radii;
  sizes: typeof sizes;
};

export const lightTheme: Theme = {
  mode: 'light',
  colors: lightColors,
  typography,
  spacing,
  radii,
  sizes,
};

export const darkTheme: Theme = {
  mode: 'dark',
  colors: darkColors,
  typography,
  spacing,
  radii,
  sizes,
};

// Light theme is active by default; dark mode toggle & persistence belong to Phase 11 (DEC-004).
export const theme: Theme = lightTheme;
