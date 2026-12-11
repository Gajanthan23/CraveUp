import { useEffect, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { Alert, Animated, Easing, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { MainTabScreenProps } from '../../../navigation/types';
import { mealApi } from '../../../shared/api/mealApi';
import { AppButton } from '../../../shared/components/AppButton';
import { InlineBanner } from '../../../shared/components/InlineBanner';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { SectionHeader } from '../../../shared/components/SectionHeader';
import type { Theme } from '../../../shared/theme/theme';
import {
  selectIsDarkMode,
  selectThemePersistenceError,
  setThemePersistenceError,
  toggleAndPersistThemeMode,
} from '../../../shared/theme/themeSlice';
import { useAppTheme, useThemedStyles } from '../../../shared/theme/useAppTheme';
import { isAuthRequestError } from '../../auth/api/authService';
import { logoutSession } from '../../auth/services/sessionManager';
import { setUnauthenticated } from '../../auth/store/authSlice';
import { getUserDisplayProfile } from '../../auth/utils/userDisplay';
import { clearInMemoryFavourites } from '../../favourites/store/favouritesSlice';

const SWITCH_TRACK_WIDTH = 52;
const SWITCH_TRACK_HEIGHT = 32;
const SWITCH_PADDING = 3;
const SWITCH_THUMB_SIZE = 26;
const SWITCH_TRAVEL = SWITCH_TRACK_WIDTH - SWITCH_THUMB_SIZE - SWITCH_PADDING * 2;

export function ProfileScreen(_props: MainTabScreenProps<'Profile'>) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const isDarkMode = useAppSelector(selectIsDarkMode);
  const themePersistenceError = useAppSelector(selectThemePersistenceError);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const [thumbTranslateX] = useState(
    () => new Animated.Value(isDarkMode ? SWITCH_TRAVEL : 0),
  );

  useEffect(() => {
    const animation = Animated.timing(thumbTranslateX, {
      toValue: isDarkMode ? SWITCH_TRAVEL : 0,
      duration: 180,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();

    return () => {
      animation.stop();
    };
  }, [isDarkMode, thumbTranslateX]);

  const displayProfile = getUserDisplayProfile(user);
  const displayName = displayProfile.fullName;
  const initials = displayProfile.initials;
  const showAvatarImage = Boolean(displayProfile.avatarUrl) && !avatarFailed;

  const handleToggleDarkMode = () => {
    void dispatch(toggleAndPersistThemeMode());
  };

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
          {showAvatarImage && displayProfile.avatarUrl ? (
            <Image
              source={{ uri: displayProfile.avatarUrl }}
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
            <Text style={styles.displayName} numberOfLines={2} testID="profile-display-name">
              {displayName}
            </Text>
            {displayProfile.username ? (
              <Text style={styles.metaText} numberOfLines={1} testID="profile-username">
                @{displayProfile.username}
              </Text>
            ) : null}
            {displayProfile.email ? (
              <Text style={styles.metaText} numberOfLines={2} testID="profile-email">
                {displayProfile.email}
              </Text>
            ) : null}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Appearance" />

          {themePersistenceError ? (
            <InlineBanner
              tone="error"
              message={themePersistenceError}
              onDismiss={() => dispatch(setThemePersistenceError(null))}
              dismissLabel="Dismiss theme error"
              testID="profile-theme-error-banner"
            />
          ) : null}

          <Pressable
            onPress={handleToggleDarkMode}
            disabled={isSigningOut}
            accessibilityRole="switch"
            accessibilityLabel="Dark Mode"
            accessibilityState={{ checked: isDarkMode, disabled: isSigningOut }}
            testID="profile-dark-mode-toggle"
            style={({ pressed }) => [styles.preferenceRow, pressed && styles.preferenceRowPressed]}
          >
            <View style={styles.preferenceIcon}>
              <Feather
                name={isDarkMode ? 'moon' : 'sun'}
                size={theme.sizes.iconSupporting}
                color={isDarkMode ? theme.colors.primary : theme.colors.textPrimary}
                accessible={false}
                importantForAccessibility="no"
              />
            </View>
            <View style={styles.preferenceBody}>
              <Text style={styles.preferenceTitle}>Dark Mode</Text>
              <Text style={styles.preferenceCaption}>
                {isDarkMode ? 'Dark theme enabled' : 'Light theme enabled'}
              </Text>
            </View>
            <View
              pointerEvents="none"
              accessible={false}
              importantForAccessibility="no-hide-descendants"
              style={[
                styles.switchTrack,
                isDarkMode ? styles.switchTrackOn : styles.switchTrackOff,
                isSigningOut && styles.switchTrackDisabled,
              ]}
            >
              <Animated.View
                style={[
                  styles.switchThumb,
                  isDarkMode ? styles.switchThumbOn : styles.switchThumbOff,
                  { transform: [{ translateX: thumbTranslateX }] },
                ]}
              />
            </View>
          </Pressable>
        </View>

        <View style={styles.section}>
          {logoutError ? (
            <InlineBanner
              tone="error"
              message={logoutError}
              testID="profile-logout-error-banner"
            />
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

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    content: {
      width: '100%',
      maxWidth: 720,
      alignSelf: 'center',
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
    preferenceRowPressed: {
      backgroundColor: theme.colors.surfaceSubtle,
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
    switchTrack: {
      width: SWITCH_TRACK_WIDTH,
      height: SWITCH_TRACK_HEIGHT,
      borderRadius: theme.radii.pill,
      padding: SWITCH_PADDING,
      justifyContent: 'center',
      flexShrink: 0,
    },
    switchTrackOff: {
      backgroundColor: theme.colors.borderInteractive,
    },
    switchTrackOn: {
      backgroundColor: theme.colors.primary,
    },
    switchTrackDisabled: {
      opacity: 0.6,
    },
    switchThumb: {
      width: SWITCH_THUMB_SIZE,
      height: SWITCH_THUMB_SIZE,
      borderRadius: theme.radii.pill,
      shadowColor: theme.colors.textPrimary,
      shadowOpacity: 0.16,
      shadowRadius: 2,
      shadowOffset: { width: 0, height: 1 },
      elevation: 2,
    },
    switchThumbOff: {
      backgroundColor: theme.colors.surface,
    },
    switchThumbOn: {
      backgroundColor: theme.colors.onPrimary,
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
