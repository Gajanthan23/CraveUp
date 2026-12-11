import { useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { MainTabScreenProps } from '../../../navigation/types';
import { mealApi } from '../../../shared/api/mealApi';
import { AppButton } from '../../../shared/components/AppButton';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';
import { isAuthRequestError } from '../../auth/api/authService';
import { logoutSession } from '../../auth/services/sessionManager';
import { setUnauthenticated } from '../../auth/store/authSlice';
import { clearInMemoryFavourites } from '../../favourites/store/favouritesSlice';

function getUserInitials(firstName?: string, lastName?: string, username?: string): string {
  const first = firstName?.trim().charAt(0) ?? '';
  const last = lastName?.trim().charAt(0) ?? '';
  const combined = `${first}${last}`.toUpperCase();
  if (combined.length > 0) {
    return combined;
  }
  return username?.trim().charAt(0).toUpperCase() || 'U';
}

export function ProfileScreen(_props: MainTabScreenProps<'Profile'>) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() : 'CraveUp User';
  const initials = getUserInitials(user?.firstName, user?.lastName, user?.username);
  const showAvatarImage = Boolean(user?.image) && !avatarFailed;

  const performSignOut = async () => {
    if (isSigningOut) {
      return;
    }

    setIsSigningOut(true);
    setLogoutError(null);

    try {
      await logoutSession();
      dispatch(clearInMemoryFavourites());
      dispatch(mealApi.util.resetApiState());
      dispatch(setUnauthenticated());
    } catch (error) {
      const message = isAuthRequestError(error)
        ? error.message
        : 'Unable to clear your saved session securely. Please try again.';
      setLogoutError(message);
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleSignOutPress = () => {
    if (isSigningOut) {
      return;
    }

    Alert.alert(
      'Sign out of CraveUp?',
      'Your saved session will be cleared from this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign out',
          style: 'destructive',
          onPress: () => {
            void performSignOut();
          },
        },
      ],
    );
  };

  return (
    <ScreenContainer scrollable edges={['top', 'left', 'right']}>
      <View style={styles.content}>
        <Text style={styles.heading} accessibilityRole="header">
          Profile
        </Text>

        <View style={styles.card}>
          {showAvatarImage && user?.image ? (
            <Image
              source={{ uri: user.image }}
              style={styles.avatarImage}
              onError={() => setAvatarFailed(true)}
              accessibilityLabel={`${displayName} avatar`}
            />
          ) : (
            <View
              style={styles.avatarFallback}
              accessibilityLabel={`${displayName} initials ${initials}`}
            >
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
          )}
          <View style={styles.identityBody}>
            <Text style={styles.displayName} testID="profile-display-name">
              {displayName}
            </Text>
            {user?.username ? (
              <Text style={styles.metaText} testID="profile-username">
                @{user.username}
              </Text>
            ) : null}
            {user?.email ? (
              <Text style={styles.metaText} testID="profile-email">
                {user.email}
              </Text>
            ) : null}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Appearance
          </Text>
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceIcon}>
              <Feather
                name="moon"
                size={theme.sizes.iconSupporting}
                color={theme.colors.textSecondary}
                accessible={false}
                importantForAccessibility="no"
              />
            </View>
            <View style={styles.preferenceBody}>
              <Text style={styles.preferenceTitle}>Dark Mode</Text>
              <Text style={styles.preferenceCaption}>
                Optional bonus scheduled for Phase 11 (Light theme active by default).
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          {logoutError ? (
            <View
              style={styles.errorBanner}
              accessibilityLiveRegion="polite"
              testID="profile-logout-error-banner"
            >
              <Feather
                name="alert-circle"
                size={theme.sizes.iconSupporting}
                color={theme.colors.error}
                accessible={false}
                importantForAccessibility="no"
              />
              <Text style={styles.errorText} accessibilityRole="alert">
                {logoutError}
              </Text>
            </View>
          ) : null}

          <AppButton
            label={isSigningOut ? 'Signing out...' : logoutError ? 'Retry Sign Out' : 'Sign out'}
            variant="destructive"
            leftIcon="log-out"
            loading={isSigningOut}
            onPress={handleSignOutPress}
            testID="profile-sign-out-button"
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.wordmark}>
            Crave<Text style={styles.wordmarkAccent}>Up</Text>
          </Text>
          <Text style={styles.tagline}>Discover. Cook. Enjoy.</Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: theme.spacing.sectionSpacing,
    paddingBottom: theme.spacing.lg,
  },
  heading: {
    ...theme.typography.h1,
    color: theme.colors.textPrimary,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.base,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    padding: theme.spacing.base,
  },
  avatarImage: {
    width: 64,
    height: 64,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.imagePlaceholder,
  },
  avatarFallback: {
    width: 64,
    height: 64,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...theme.typography.h2,
    color: theme.colors.primary,
  },
  identityBody: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  displayName: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
  },
  metaText: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  section: {
    gap: theme.spacing.cardGap,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
  },
  preferenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    minHeight: theme.sizes.inputMinHeight,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    padding: theme.spacing.base,
  },
  preferenceIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.surfaceSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  preferenceBody: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  preferenceTitle: {
    ...theme.typography.cardTitle,
    color: theme.colors.textPrimary,
  },
  preferenceCaption: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    borderRadius: theme.radii.input,
    borderWidth: 1,
    borderColor: theme.colors.error,
    backgroundColor: theme.colors.errorSurface,
  },
  errorText: {
    flex: 1,
    ...theme.typography.bodySmall,
    color: theme.colors.error,
  },
  footer: {
    alignItems: 'center',
    gap: theme.spacing.xs,
    paddingTop: theme.spacing.sm,
  },
  wordmark: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
  },
  wordmarkAccent: {
    color: theme.colors.primary,
  },
  tagline: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
});
