import { useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Text, View } from 'react-native';
import { useDevNavigationPreview } from '../../../navigation/DevNavigationPreviewContext';
import type { AuthScreenProps, LoginNoticeCode } from '../../../navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput } from '../../../shared/components/AppTextInput';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';

const NOTICE_CONTENT: Record<
  LoginNoticeCode,
  { tone: 'success' | 'error'; icon: 'check-circle' | 'alert-circle'; message: string }
> = {
  registration_simulated: {
    tone: 'success',
    icon: 'check-circle',
    message:
      'Registration simulated via DummyJSON. Accounts are not saved permanently — please sign in using supported DummyJSON credentials below.',
  },
  session_expired: {
    tone: 'error',
    icon: 'alert-circle',
    message: 'Your session has expired. Please sign in again.',
  },
};

export function LoginScreen({ navigation, route }: AuthScreenProps<'Login'>) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phaseNoteVisible, setPhaseNoteVisible] = useState(false);
  const devPreview = useDevNavigationPreview();

  const noticeCode = route.params?.notice;
  const notice = noticeCode ? NOTICE_CONTENT[noticeCode] : undefined;

  return (
    <ScreenContainer scrollable keyboardAware>
      <View style={styles.content}>
        <View style={styles.brandRow}>
          <Text style={styles.wordmark} accessibilityRole="header">
            Crave<Text style={styles.wordmarkAccent}>Up</Text>
          </Text>
          <Text style={styles.tagline}>Discover. Cook. Enjoy.</Text>
        </View>

        <View style={styles.intro}>
          <Text style={styles.heading} accessibilityRole="header">
            Welcome back
          </Text>
          <Text style={styles.subtitle}>
            Sign in to discover recipes and sync your saved favourites.
          </Text>
        </View>

        {notice ? (
          <View
            style={[
              styles.banner,
              notice.tone === 'success' ? styles.successBanner : styles.errorBanner,
            ]}
            accessibilityLiveRegion="polite"
          >
            <Feather
              name={notice.icon}
              size={theme.sizes.iconSupporting}
              color={notice.tone === 'success' ? theme.colors.success : theme.colors.error}
              accessible={false}
              importantForAccessibility="no"
            />
            <Text
              style={[
                styles.bannerText,
                notice.tone === 'success' ? styles.successText : styles.errorText,
              ]}
            >
              {notice.message}
            </Text>
          </View>
        ) : null}

        {phaseNoteVisible ? (
          <View style={styles.banner} accessibilityLiveRegion="polite">
            <Feather
              name="info"
              size={theme.sizes.iconSupporting}
              color={theme.colors.textSecondary}
              accessible={false}
              importantForAccessibility="no"
            />
            <Text style={styles.bannerText}>
              Sign-in validation and DummyJSON authentication will be connected in Phase 05.
            </Text>
          </View>
        ) : null}

        <View style={styles.form}>
          <AppTextInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            placeholder="Enter DummyJSON username"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            testID="login-username-input"
          />

          <AppTextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
            secureTextEntry
            showPasswordToggle
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            testID="login-password-input"
          />

          <AppButton
            label="Sign in"
            onPress={() => setPhaseNoteVisible(true)}
            testID="login-submit-button"
          />
        </View>

        <View style={styles.demoCard}>
          <View style={styles.demoHeader}>
            <Feather
              name="info"
              size={theme.sizes.iconSupporting}
              color={theme.colors.textSecondary}
              accessible={false}
              importantForAccessibility="no"
            />
            <Text style={styles.demoTitle}>DummyJSON Demo Account (For Testing)</Text>
          </View>
          <Text style={styles.demoCredentials}>Username: emilys · Password: emilyspass</Text>
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.switchPrompt}>New to CraveUp?</Text>
          <AppButton
            label="Create account"
            variant="ghost"
            onPress={() => navigation.navigate('Register')}
            testID="login-create-account-button"
          />
        </View>

        {__DEV__ && devPreview ? (
          <View style={styles.devPreviewCard}>
            <Text style={styles.devPreviewLabel}>DEV NAVIGATION PREVIEW</Text>
            <Text style={styles.devPreviewText}>
              Temporary development control to inspect MainTabs and RecipeDetails before Phase 05
              authentication is wired. Unavailable in release builds.
            </Text>
            <AppButton
              label="Preview Main Navigation (DEV)"
              variant="secondary"
              leftIcon="compass"
              onPress={devPreview.openMainPreview}
              testID="dev-open-main-preview-button"
            />
          </View>
        ) : null}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: theme.spacing.sectionSpacing,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.lg,
  },
  brandRow: {
    gap: theme.spacing.xs,
  },
  wordmark: {
    ...theme.typography.display,
    color: theme.colors.textPrimary,
  },
  wordmarkAccent: {
    color: theme.colors.primary,
  },
  tagline: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  intro: {
    gap: theme.spacing.xs,
  },
  heading: {
    ...theme.typography.h1,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    borderRadius: theme.radii.input,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSubtle,
  },
  successBanner: {
    backgroundColor: theme.colors.successSurface,
    borderColor: theme.colors.success,
  },
  errorBanner: {
    backgroundColor: theme.colors.errorSurface,
    borderColor: theme.colors.error,
  },
  bannerText: {
    flex: 1,
    ...theme.typography.bodySmall,
    color: theme.colors.textPrimary,
  },
  successText: {
    color: theme.colors.success,
  },
  errorText: {
    color: theme.colors.error,
  },
  form: {
    gap: theme.spacing.base,
  },
  demoCard: {
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    padding: theme.spacing.base,
    gap: theme.spacing.sm,
  },
  demoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  demoTitle: {
    flex: 1,
    ...theme.typography.bodySmall,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  demoCredentials: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  switchRow: {
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  switchPrompt: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  devPreviewCard: {
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.borderInteractive,
    borderRadius: theme.radii.card,
    padding: theme.spacing.base,
    gap: theme.spacing.sm,
  },
  devPreviewLabel: {
    ...theme.typography.caption,
    color: theme.colors.primary,
  },
  devPreviewText: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
});
