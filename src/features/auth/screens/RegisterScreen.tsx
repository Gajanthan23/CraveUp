import { useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { AuthScreenProps } from '../../../navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { AppTextInput } from '../../../shared/components/AppTextInput';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';

export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phaseNoteVisible, setPhaseNoteVisible] = useState(false);

  const handleReturnToLogin = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Login');
    }
  };

  return (
    <ScreenContainer scrollable keyboardAware>
      <View style={styles.content}>
        <View style={styles.headerBlock}>
          <Pressable
            onPress={handleReturnToLogin}
            accessibilityRole="button"
            accessibilityLabel="Back to Login"
            testID="register-back-button"
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          >
            <Feather
              name="arrow-left"
              size={theme.sizes.iconStandard}
              color={theme.colors.textPrimary}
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
            Uses DummyJSON POST /users/add. New accounts are not permanently saved; actual sign-in
            requires supported DummyJSON credentials.
          </Text>
        </View>

        {phaseNoteVisible ? (
          <View style={styles.noticeBanner} accessibilityLiveRegion="polite">
            <Feather
              name="info"
              size={theme.sizes.iconSupporting}
              color={theme.colors.textSecondary}
              accessible={false}
              importantForAccessibility="no"
            />
            <Text style={styles.noticeText}>
              Registration validation and simulated DummyJSON submission will be connected in Phase
              05.
            </Text>
          </View>
        ) : null}

        <View style={styles.form}>
          <AppTextInput
            label="First name"
            value={firstName}
            onChangeText={setFirstName}
            placeholder="e.g. Kavindu"
            autoCapitalize="words"
            returnKeyType="next"
            testID="register-first-name-input"
          />

          <AppTextInput
            label="Last name"
            value={lastName}
            onChangeText={setLastName}
            placeholder="e.g. Perera"
            autoCapitalize="words"
            returnKeyType="next"
            testID="register-last-name-input"
          />

          <AppTextInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            placeholder="3-30 characters"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            testID="register-username-input"
          />

          <AppTextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="name@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            testID="register-email-input"
          />

          <AppTextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Minimum 8 characters"
            secureTextEntry
            showPasswordToggle
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            testID="register-password-input"
          />

          <AppTextInput
            label="Confirm password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Re-enter password"
            secureTextEntry
            showPasswordToggle
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            testID="register-confirm-password-input"
          />

          <AppButton
            label="Create account"
            onPress={() => setPhaseNoteVisible(true)}
            testID="register-submit-button"
          />
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.switchPrompt}>Already have an account?</Text>
          <AppButton
            label="Return to Login"
            variant="ghost"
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
  noticeText: {
    flex: 1,
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  noticeTitle: {
    fontWeight: '600',
    color: theme.colors.textPrimary,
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
