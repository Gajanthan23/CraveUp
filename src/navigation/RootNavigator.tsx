import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { isAuthRequestError } from '../features/auth/api/authService';
import { logoutSession, restoreSession } from '../features/auth/services/sessionManager';
import {
  setAuthenticated,
  setBootstrapError,
  setUnauthenticated,
  startSessionCheck,
} from '../features/auth/store/authSlice';
import { clearInMemoryFavourites } from '../features/favourites/store/favouritesSlice';
import { hydrateFavouritesForUser } from '../features/favourites/store/favouritesThunks';
import { mealApi } from '../shared/api/mealApi';
import { ErrorState } from '../shared/components/ErrorState';
import { LoadingState } from '../shared/components/LoadingState';
import { ScreenContainer } from '../shared/components/ScreenContainer';
import { AuthStack } from './AuthStack';
import { MainStack } from './MainStack';

export function RootNavigator() {
  const dispatch = useAppDispatch();
  const { status, bootstrapError, user } = useAppSelector((state) => state.auth);
  const authenticatedUserId = user?.id;
  const [isSigningOut, setIsSigningOut] = useState(false);
  const activeRunIdRef = useRef(0);

  const runSessionRestore = useCallback(async () => {
    const runId = activeRunIdRef.current + 1;
    activeRunIdRef.current = runId;

    dispatch(startSessionCheck());
    const result = await restoreSession();

    if (activeRunIdRef.current !== runId) {
      return;
    }

    if (result.status === 'authenticated') {
      dispatch(setAuthenticated(result.user));
    } else if (result.status === 'unauthenticated') {
      dispatch(setUnauthenticated(result.notice));
    } else {
      dispatch(setBootstrapError(result.error.message));
    }
  }, [dispatch]);

  useEffect(() => {
    void runSessionRestore();
    return () => {
      activeRunIdRef.current += 1;
    };
  }, [runSessionRestore]);

  useEffect(() => {
    if (status === 'authenticated' && authenticatedUserId !== undefined) {
      void dispatch(hydrateFavouritesForUser(authenticatedUserId));
    } else {
      dispatch(clearInMemoryFavourites());
    }
  }, [authenticatedUserId, dispatch, status]);

  const handleBootstrapSignOut = async () => {
    if (isSigningOut) {
      return;
    }

    activeRunIdRef.current += 1;
    setIsSigningOut(true);
    try {
      await logoutSession();
      dispatch(clearInMemoryFavourites());
      dispatch(mealApi.util.resetApiState());
      dispatch(setUnauthenticated());
    } catch (error) {
      const message = isAuthRequestError(error)
        ? error.message
        : 'Unable to clear your saved session securely. Please try again.';
      dispatch(setBootstrapError(message));
    } finally {
      setIsSigningOut(false);
    }
  };

  if (status === 'checking') {
    return (
      <ScreenContainer>
        <View style={styles.centered}>
          <LoadingState message="Checking your session..." testID="session-loading-state" />
        </View>
      </ScreenContainer>
    );
  }

  if (status === 'bootstrap_error') {
    return (
      <ScreenContainer>
        <View style={styles.centered}>
          <ErrorState
            title="Unable to verify session"
            message={bootstrapError ?? 'Check your internet connection and try again.'}
            iconName="wifi-off"
            retryLabel="Try Again"
            onRetry={() => {
              if (!isSigningOut) {
                void runSessionRestore();
              }
            }}
            secondaryActionLabel={isSigningOut ? 'Signing out...' : 'Sign out'}
            onSecondaryAction={() => {
              void handleBootstrapSignOut();
            }}
            testID="session-bootstrap-error-state"
          />
        </View>
      </ScreenContainer>
    );
  }

  if (status === 'authenticated') {
    return <MainStack />;
  }

  return <AuthStack />;
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
