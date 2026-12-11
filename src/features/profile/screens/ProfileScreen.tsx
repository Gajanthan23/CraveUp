import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Text, View } from 'react-native';
import { useDevNavigationPreview } from '../../../navigation/DevNavigationPreviewContext';
import type { MainTabScreenProps } from '../../../navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';

export function ProfileScreen(_props: MainTabScreenProps<'Profile'>) {
  const devPreview = useDevNavigationPreview();

  return (
    <ScreenContainer scrollable edges={['top', 'left', 'right']}>
      <View style={styles.content}>
        <Text style={styles.heading} accessibilityRole="header">
          Profile
        </Text>

        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>CU</Text>
          </View>
          <View style={styles.identityBody}>
            <Text style={styles.displayName}>Navigation Preview</Text>
            <Text style={styles.metaText}>
              Authenticated DummyJSON profile and secure sign-out will be connected in Phase 05.
            </Text>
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

        {__DEV__ && devPreview ? (
          <View style={styles.devCard}>
            <Text style={styles.devLabel}>DEV NAVIGATION PREVIEW</Text>
            <Text style={styles.devText}>
              Temporary development control only. Not connected to authentication state and removed
              in Phase 05.
            </Text>
            <AppButton
              label="Return to AuthStack (DEV)"
              variant="secondary"
              leftIcon="arrow-left"
              onPress={devPreview.closeMainPreview}
              testID="dev-exit-main-preview-button"
            />
          </View>
        ) : null}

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
  avatar: {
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
    ...theme.typography.h3,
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
  devCard: {
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.borderInteractive,
    borderRadius: theme.radii.card,
    padding: theme.spacing.base,
    gap: theme.spacing.md,
  },
  devLabel: {
    ...theme.typography.caption,
    color: theme.colors.primary,
  },
  devText: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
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
