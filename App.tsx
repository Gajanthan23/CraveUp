import { useEffect, useMemo } from 'react';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  type Theme as NavigationTheme,
} from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { useAppDispatch, useAppSelector } from './src/app/hooks';
import { store } from './src/app/store';
import { RootNavigator } from './src/navigation/RootNavigator';
import {
  hydrateThemePreference,
  selectIsThemeHydrated,
  selectThemeMode,
} from './src/shared/theme/themeSlice';
import { AppThemeContext, getThemeForMode } from './src/shared/theme/useAppTheme';

function AppShell() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector(selectThemeMode);
  const hydrated = useAppSelector(selectIsThemeHydrated);

  useEffect(() => {
    void dispatch(hydrateThemePreference());
  }, [dispatch]);

  const activeTheme = useMemo(() => getThemeForMode(mode), [mode]);

  const navigationTheme = useMemo<NavigationTheme>(() => {
    const base = mode === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      dark: mode === 'dark',
      colors: {
        ...base.colors,
        primary: activeTheme.colors.primary,
        background: activeTheme.colors.background,
        card: activeTheme.colors.surface,
        text: activeTheme.colors.textPrimary,
        border: activeTheme.colors.border,
        notification: activeTheme.colors.primary,
      },
    };
  }, [activeTheme, mode]);

  // Wait for AsyncStorage theme restoration before painting screens to prevent theme flashing.
  if (!hydrated) {
    return null;
  }

  return (
    <AppThemeContext.Provider value={activeTheme}>
      <NavigationContainer theme={navigationTheme}>
        <RootNavigator />
      </NavigationContainer>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
    </AppThemeContext.Provider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <AppShell />
      </Provider>
    </SafeAreaProvider>
  );
}
