import { useState, type ComponentRef, type RefObject } from 'react';
import Feather from '@expo/vector-icons/Feather';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type ReturnKeyTypeOptions,
} from 'react-native';
import type { Theme } from '../theme/theme';
import { useAppTheme, useThemedStyles } from '../theme/useAppTheme';

export type AppTextInputRef = ComponentRef<typeof TextInput>;

export type AppTextInputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  secureTextEntry?: boolean;
  showPasswordToggle?: boolean;
  disabled?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
  keyboardType?: KeyboardTypeOptions;
  returnKeyType?: ReturnKeyTypeOptions;
  inputRef?: RefObject<AppTextInputRef | null>;
  onBlur?: () => void;
  onSubmitEditing?: () => void;
  testID?: string;
};

export function AppTextInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  helperText,
  secureTextEntry = false,
  showPasswordToggle = false,
  disabled = false,
  autoCapitalize = 'none',
  autoCorrect = false,
  keyboardType,
  returnKeyType,
  inputRef,
  onBlur,
  onSubmitEditing,
  testID,
}: AppTextInputProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const [focused, setFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const isSecure = secureTextEntry && !passwordVisible;
  const hasError = Boolean(error);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputRow,
          focused && !hasError && styles.focused,
          hasError && styles.errorBorder,
          disabled && styles.disabledBox,
        ]}
      >
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.placeholder}
          secureTextEntry={isSecure}
          editable={!disabled}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          keyboardType={keyboardType}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur?.();
          }}
          accessibilityLabel={label}
          accessibilityHint={error ?? helperText}
          testID={testID}
          style={[styles.input, disabled && styles.disabledText]}
        />
        {showPasswordToggle ? (
          <Pressable
            onPress={() => setPasswordVisible((prev) => !prev)}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}
            accessibilityState={{ disabled }}
            style={styles.toggleButton}
          >
            <Feather
              name={passwordVisible ? 'eye-off' : 'eye'}
              size={theme.sizes.iconSupporting}
              color={disabled ? theme.colors.disabledForeground : theme.colors.textSecondary}
              accessible={false}
              importantForAccessibility="no"
            />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text style={styles.errorText} accessibilityRole="alert">
          {error}
        </Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      width: '100%',
      gap: theme.spacing.sm,
    },
    label: {
      ...theme.typography.bodySmall,
      fontWeight: '600',
      color: theme.colors.textPrimary,
    },
    inputRow: {
      minHeight: theme.sizes.inputMinHeight,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.borderInteractive,
      borderRadius: theme.radii.input,
      paddingLeft: theme.spacing.base,
      paddingRight: theme.spacing.xs,
    },
    focused: {
      borderWidth: 2,
      borderColor: theme.colors.focusBorder,
      paddingLeft: theme.spacing.base - 1,
      paddingRight: theme.spacing.xs - 1,
    },
    errorBorder: {
      borderWidth: 1.5,
      borderColor: theme.colors.error,
    },
    disabledBox: {
      backgroundColor: theme.colors.disabledBackground,
      borderColor: theme.colors.border,
    },
    input: {
      flex: 1,
      minHeight: theme.sizes.touchTargetMin,
      fontSize: theme.typography.body.fontSize,
      fontWeight: theme.typography.body.fontWeight,
      color: theme.colors.textPrimary,
      paddingVertical: Platform.OS === 'ios' ? 10 : theme.spacing.sm,
      paddingRight: theme.spacing.sm,
      textAlignVertical: 'center',
      includeFontPadding: false,
    },
    disabledText: {
      color: theme.colors.disabledForeground,
    },
    toggleButton: {
      width: theme.sizes.touchTargetMin,
      height: theme.sizes.touchTargetMin,
      alignItems: 'center',
      justifyContent: 'center',
    },
    errorText: {
      ...theme.typography.bodySmall,
      color: theme.colors.error,
    },
    helperText: {
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
    },
  });
