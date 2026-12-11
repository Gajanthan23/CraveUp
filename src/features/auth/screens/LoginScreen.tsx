import { useRef, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { AuthScreenProps, LoginNoticeCode } from '../../../navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput, type AppTextInputRef } from '../../../shared/components/AppTextInput';
import { InlineBanner, type InlineBannerTone } from '../../../shared/components/InlineBanner';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import type { Theme } from '../../../shared/theme/theme';
import { useAppTheme, useThemedStyles } from '../../../shared/theme/useAppTheme';
import { isAuthRequestError } from '../api/authService';
import { loginAndPersistSession } from '../services/sessionManager';
import { clearLoginNotice, setAuthenticated } from '../store/authSlice';
import type { AuthRequestError } from '../types';
import { loginSchema, type LoginFormValues } from '../validation/authSchemas';

const NOTICE_CONTENT: Record<LoginNoticeCode, { tone: InlineBannerTone; message: string }> = {
  registration_simulated: {
    tone: 'success',
    message:
      'Registration simulated via DummyJSON. Accounts are not saved permanently — please sign in using supported DummyJSON credentials below.',
  },
  session_expired: {
    tone: 'error',
    message: 'Your session has expired. Please sign in again.',
  },
};

export function LoginScreen({ navigation, route }: AuthScreenProps<'Login'>) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const dispatch = useAppDispatch();
  const reduxLoginNotice = useAppSelector((state) => state.auth.loginNotice);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<AuthRequestError | null>(null);
  const isSubmittingRef = useRef(false);
  const passwordInputRef = useRef<AppTextInputRef | null>(null);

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

  const noticeCode = route.params?.notice ?? reduxLoginNotice ?? undefined;
  const notice = noticeCode ? NOTICE_CONTENT[noticeCode] : undefined;

  const onSubmit = async (values: LoginFormValues) => {
    if (isSubmittingRef.current) {
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setApiError(null);
    dispatch(clearLoginNotice());

    try {
      const user = await loginAndPersistSession({
        username: values.username,
        password: values.password,
      });

      setValue('password', '');
      dispatch(setAuthenticated(user));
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
          <InlineBanner
            tone={notice.tone}
            message={notice.message}
            testID="login-notice-banner"
          />
        ) : null}

        {apiError ? (
          <InlineBanner
            tone="error"
            iconName={apiError.kind === 'network' ? 'wifi-off' : 'alert-circle'}
            message={apiError.message}
            testID="login-error-banner"
          />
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
                onSubmitEditing={() => passwordInputRef.current?.focus()}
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
                inputRef={passwordInputRef}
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
            <Text style={styles.demoTitle}>Demo Account (Alias for DummyJSON Demo)</Text>
          </View>
          <Text style={styles.demoCredentials}>
            Username: gajanthan · Password: Gajanthan@123
          </Text>
          <Text style={styles.demoCredentials}>
            Demo credential alias mapped internally to the DummyJSON demo account (not a newly
            registered DummyJSON account).
          </Text>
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
      </View>
    </ScreenContainer>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    content: {
      width: '100%',
      maxWidth: 520,
      alignSelf: 'center',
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
  });
