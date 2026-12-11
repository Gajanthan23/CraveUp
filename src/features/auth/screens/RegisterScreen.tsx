import { useRef, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { AuthScreenProps } from '../../../navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput } from '../../../shared/components/AppTextInput';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';
import { useRegisterUserMutation } from '../api/authApi';
import { registerSchema, type RegisterFormValues } from '../validation/authSchemas';

type RegisterApiError = {
  isNetwork: boolean;
  message: string;
};

function parseRegisterError(error: unknown): RegisterApiError {
  if (typeof error === 'object' && error !== null && 'status' in error) {
    const status = (error as { status: unknown }).status;
    if (status === 'FETCH_ERROR' || status === 'TIMEOUT_ERROR') {
      return {
        isNetwork: true,
        message:
          'Unable to reach the registration service. Check your internet connection and try again.',
      };
    }
  }

  return {
    isNetwork: false,
    message: 'Unable to complete simulated registration right now. Please try again.',
  };
}

export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const [registerUser, { isLoading, reset: resetMutation }] = useRegisterUserMutation();
  const [apiError, setApiError] = useState<RegisterApiError | null>(null);
  const isSubmittingRef = useRef(false);

  const {
    control,
    handleSubmit,
    reset: resetForm,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const isSubmitting = isLoading;

  const handleReturnToLogin = () => {
    if (isSubmitting) {
      return;
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Login');
    }
  };

  const onSubmit = async (values: RegisterFormValues) => {
    if (isSubmittingRef.current) {
      return;
    }

    isSubmittingRef.current = true;
    setApiError(null);

    try {
      await registerUser({
        firstName: values.firstName,
        lastName: values.lastName,
        username: values.username,
        email: values.email,
      }).unwrap();

      resetForm();
      navigation.navigate('Login', { notice: 'registration_simulated' });
    } catch (error) {
      setApiError(parseRegisterError(error));
    } finally {
      resetMutation();
      isSubmittingRef.current = false;
    }
  };

  const handleFormSubmit = () => {
    void handleSubmit(onSubmit)();
  };

  return (
    <ScreenContainer scrollable keyboardAware>
      <View style={styles.content}>
        <View style={styles.headerBlock}>
          <Pressable
            onPress={handleReturnToLogin}
            disabled={isSubmitting}
            accessibilityRole="button"
            accessibilityLabel="Back to Login"
            accessibilityState={{ disabled: isSubmitting }}
            testID="register-back-button"
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          >
            <Feather
              name="arrow-left"
              size={theme.sizes.iconStandard}
              color={isSubmitting ? theme.colors.disabledForeground : theme.colors.textPrimary}
              accessible={false}
              importantForAccessibility="no"
            />
          </Pressable>

          <Text style={styles.heading} accessibilityRole="header">
            Create account
          </Text>
          <Text style={styles.subtitle}>
            Register a demo profile to explore the onboarding flow.
          </Text>
        </View>

        <View style={styles.noticeBanner}>
          <Feather
            name="info"
            size={theme.sizes.iconSupporting}
            color={theme.colors.textSecondary}
            accessible={false}
            importantForAccessibility="no"
          />
          <Text style={styles.noticeText}>
            <Text style={styles.noticeTitle}>Simulated Registration: </Text>
            Uses DummyJSON POST /users/add. New accounts are not permanently saved and cannot be
            used to authenticate; actual sign-in requires supported DummyJSON credentials.
          </Text>
        </View>

        {apiError ? (
          <View
            style={[styles.noticeBanner, styles.errorBanner]}
            accessibilityLiveRegion="polite"
            testID="register-error-banner"
          >
            <Feather
              name={apiError.isNetwork ? 'wifi-off' : 'alert-circle'}
              size={theme.sizes.iconSupporting}
              color={theme.colors.error}
              accessible={false}
              importantForAccessibility="no"
            />
            <Text style={[styles.noticeText, styles.errorText]} accessibilityRole="alert">
              {apiError.message}
            </Text>
          </View>
        ) : null}

        <View style={styles.form}>
          <Controller
            control={control}
            name="firstName"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppTextInput
                label="First name"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="e.g. Kavindu"
                error={errors.firstName?.message}
                disabled={isSubmitting}
                autoCapitalize="words"
                returnKeyType="next"
                testID="register-first-name-input"
              />
            )}
          />

          <Controller
            control={control}
            name="lastName"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppTextInput
                label="Last name"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="e.g. Perera"
                error={errors.lastName?.message}
                disabled={isSubmitting}
                autoCapitalize="words"
                returnKeyType="next"
                testID="register-last-name-input"
              />
            )}
          />

          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppTextInput
                label="Username"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="3-30 characters"
                error={errors.username?.message}
                disabled={isSubmitting}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                testID="register-username-input"
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppTextInput
                label="Email"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="name@example.com"
                error={errors.email?.message}
                disabled={isSubmitting}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                testID="register-email-input"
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
                placeholder="Minimum 8 characters"
                error={errors.password?.message}
                disabled={isSubmitting}
                secureTextEntry
                showPasswordToggle
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                testID="register-password-input"
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppTextInput
                label="Confirm password"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="Re-enter password"
                error={errors.confirmPassword?.message}
                disabled={isSubmitting}
                secureTextEntry
                showPasswordToggle
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={handleFormSubmit}
                testID="register-confirm-password-input"
              />
            )}
          />

          <AppButton
            label={isSubmitting ? 'Creating account...' : 'Create account'}
            loading={isSubmitting}
            onPress={handleFormSubmit}
            testID="register-submit-button"
          />
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.switchPrompt}>Already have an account?</Text>
          <AppButton
            label="Return to Login"
            variant="ghost"
            disabled={isSubmitting}
            onPress={handleReturnToLogin}
            testID="register-return-login-button"
          />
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
  headerBlock: {
    gap: theme.spacing.xs,
  },
  backButton: {
    width: theme.sizes.touchTargetMin,
    height: theme.sizes.touchTargetMin,
    marginLeft: -theme.spacing.md,
    borderRadius: theme.radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPressed: {
    backgroundColor: theme.colors.surfaceSubtle,
  },
  heading: {
    ...theme.typography.h1,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    borderRadius: theme.radii.input,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSubtle,
  },
  errorBanner: {
    backgroundColor: theme.colors.errorSurface,
    borderColor: theme.colors.error,
  },
  noticeText: {
    flex: 1,
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  noticeTitle: {
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  errorText: {
    color: theme.colors.error,
  },
  form: {
    gap: theme.spacing.base,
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
