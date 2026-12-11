import { createContext, useContext, useMemo } from 'react';
import { darkTheme, lightTheme, type Theme, type ThemeMode } from './theme';

export const AppThemeContext = createContext<Theme>(lightTheme);

export function getThemeForMode(mode: ThemeMode): Theme {
  return mode === 'dark' ? darkTheme : lightTheme;
}

export function useAppTheme(): Theme {
  return useContext(AppThemeContext);
}

export function useThemedStyles<T>(factory: (theme: Theme) => T): T {
  const theme = useAppTheme();
  return useMemo(() => factory(theme), [factory, theme]);
}
