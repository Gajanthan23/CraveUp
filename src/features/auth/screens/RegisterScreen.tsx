import { useRef, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { AuthScreenProps } from '../../../navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput, type AppTextInputRef } from '../../../shared/components/AppTextInput';
import { InlineBanner } from '../../../shared/components/InlineBanner';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import type { Theme } from '../../../shared/theme/theme';
import { useAppTheme, useThemedStyles } from '../../../shared/theme/useAppTheme';
import { isAuthRequestError, requestDummyJsonRegister } from '../api/authService';
import type { AuthRequestError } from '../types';
import { registerSchema, type RegisterFormValues } from '../validation/authSchemas';

export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<AuthRequestError | null>(null);
  const isSubmittingRef = useRef(false);

  const lastNameRef = useRef<AppTextInputRef | null>(null);
  const usernameRef = useRef<AppTextInputRef | null>(null);
  const emailRef = useRef<AppTextInputRef | null>(null);
  const passwordRef = useRef<AppTextInputRef | null>(null);
  const confirmPasswordRef = useRef<AppTextInputRef | null>(null);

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
    setIsSubmitting(true);
    setApiError(null);

    try {
      await requestDummyJsonRegister({
        firstName: values.firstName,
        lastName: values.lastName,
        username: values.username,
        email: values.email,
        password: values.password,
      });

      resetForm();
      navigation.navigate('Login', { notice: 'registration_simulated' });
    } catch (error) {
      if (isAuthRequestError(error)) {
        setApiError(error);
      } else {
        setApiError({
          kind: 'unexpected',
          message: 'Unable to complete simulated registration right now. Please try again.',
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
    <ScreenContainer padded={false}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        automaticallyAdjustKeyboardInsets
        automaticallyAdjustContentInsets={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        testID="register-scroll-view"
      >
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

            <View style={styles.intro}>
              <Text style={styles.heading} accessibilityRole="header">
                Create account
              </Text>
              <Text style={styles.subtitle}>
                Create your account to discover new recipes and save your favourites.
              </Text>
            </View>
          </View>

          {apiError ? (
            <InlineBanner
              tone="error"
              iconName={apiError.kind === 'network' ? 'wifi-off' : 'alert-circle'}
              message={apiError.message}
              testID="register-error-banner"
            />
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
                  onSubmitEditing={() => lastNameRef.current?.focus()}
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
                  inputRef={lastNameRef}
                  onSubmitEditing={() => usernameRef.current?.focus()}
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
                  inputRef={usernameRef}
                  onSubmitEditing={() => emailRef.current?.focus()}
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
                  inputRef={emailRef}
                  onSubmitEditing={() => passwordRef.current?.focus()}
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
                  inputRef={passwordRef}
                  onSubmitEditing={() => confirmPasswordRef.current?.focus()}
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
                  inputRef={confirmPasswordRef}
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
      </ScrollView>
    </ScreenContainer>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: theme.spacing.screenPaddingHorizontal,
      paddingVertical: theme.spacing.base,
    },
    content: {
      width: '100%',
      maxWidth: 520,
      alignSelf: 'center',
      gap: theme.spacing.sectionSpacing,
      paddingBottom: theme.spacing.lg,
    },
    headerBlock: {
      gap: theme.spacing.sm,
    },
    intro: {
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
