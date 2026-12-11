import { useRef, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';
import { useDevNavigationPreview } from '../../../navigation/DevNavigationPreviewContext';
import type { AuthScreenProps, LoginNoticeCode } from '../../../navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput } from '../../../shared/components/AppTextInput';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';
import { isAuthRequestError, requestDummyJsonLogin } from '../api/authService';
import type { AuthRequestError, AuthUser } from '../types';
import { loginSchema, type LoginFormValues } from '../validation/authSchemas';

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<AuthRequestError | null>(null);
  const [verifiedUser, setVerifiedUser] = useState<AuthUser | null>(null);
  const isSubmittingRef = useRef(false);
  const devPreview = useDevNavigationPreview();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const noticeCode = route.params?.notice;
  const notice = noticeCode ? NOTICE_CONTENT[noticeCode] : undefined;

  const onSubmit = async (values: LoginFormValues) => {
    if (isSubmittingRef.current) {
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setApiError(null);
    setVerifiedUser(null);

    try {
      // Dedicated request keeps credentials and tokens out of Redux and RTK Query caches.
      // SecureStore token persistence and authenticated navigation are wired in Phase 05.B.
      const result = await requestDummyJsonLogin({
        username: values.username,
        password: values.password,
      });

      setVerifiedUser(result.user);
      setValue('password', '');
    } catch (error) {
      if (isAuthRequestError(error)) {
        setApiError(error);
      } else {
        setApiError({
          kind: 'unexpected',
          message: 'Unable to sign in right now. Please try again.',
        });
      }
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = () => {
    void handleSubmit(onSubmit)();
  };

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
            testID="login-notice-banner"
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

        {verifiedUser ? (
          <View
            style={[styles.banner, styles.successBanner]}
            accessibilityLiveRegion="polite"
            testID="login-verified-banner"
          >
            <Feather
              name="check-circle"
              size={theme.sizes.iconSupporting}
              color={theme.colors.success}
              accessible={false}
              importantForAccessibility="no"
            />
            <Text style={[styles.bannerText, styles.successText]}>
              Credentials verified for {verifiedUser.firstName} {verifiedUser.lastName} (@
              {verifiedUser.username}). Secure token persistence and authenticated navigation will
              be enabled in Phase 05.B.
            </Text>
          </View>
        ) : null}

        {apiError ? (
          <View
            style={[styles.banner, styles.errorBanner]}
            accessibilityLiveRegion="polite"
            testID="login-error-banner"
          >
            <Feather
              name={apiError.kind === 'network' ? 'wifi-off' : 'alert-circle'}
              size={theme.sizes.iconSupporting}
              color={theme.colors.error}
              accessible={false}
              importantForAccessibility="no"
            />
            <Text style={[styles.bannerText, styles.errorText]} accessibilityRole="alert">
              {apiError.message}
            </Text>
          </View>
        ) : null}

        <View style={styles.form}>
          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppTextInput
                label="Username"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="Enter DummyJSON username"
                error={errors.username?.message}
                disabled={isSubmitting}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                testID="login-username-input"
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppTextInput
                label="Password"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="Enter password"
                error={errors.password?.message}
                disabled={isSubmitting}
                secureTextEntry
                showPasswordToggle
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={handleFormSubmit}
                testID="login-password-input"
              />
            )}
          />

          <AppButton
            label={isSubmitting ? 'Signing in...' : 'Sign in'}
            loading={isSubmitting}
            onPress={handleFormSubmit}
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
            disabled={isSubmitting}
            onPress={() => navigation.navigate('Register')}
            testID="login-create-account-button"
          />
        </View>

        {__DEV__ && devPreview ? (
          <View style={styles.devPreviewCard}>
            <Text style={styles.devPreviewLabel}>DEV NAVIGATION PREVIEW</Text>
            <Text style={styles.devPreviewText}>
              Temporary development control to inspect MainTabs and RecipeDetails before Phase 05.B
              secure session handling is wired. Unavailable in release builds.
            </Text>
            <AppButton
              label="Preview Main Navigation (DEV)"
              variant="secondary"
              leftIcon="compass"
              disabled={isSubmitting}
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
