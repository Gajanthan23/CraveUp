import { useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { ActivityIndicator, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import type { Theme } from '../../../shared/theme/theme';
import { useAppTheme, useThemedStyles } from '../../../shared/theme/useAppTheme';

export type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
  placeholder?: string;
  isSearching?: boolean;
  disabled?: boolean;
  testID?: string;
};

export function SearchBar({
  value,
  onChangeText,
  onClear,
  placeholder = 'Search recipes by name...',
  isSearching = false,
  disabled = false,
  testID,
}: SearchBarProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const [focused, setFocused] = useState(false);

  return (
    <View
      style={[
        styles.container,
        focused && !disabled && styles.focused,
        disabled && styles.disabled,
      ]}
    >
      <Feather
        name="search"
        size={theme.sizes.iconSupporting}
        color={disabled ? theme.colors.disabledForeground : theme.colors.textSecondary}
        accessible={false}
        importantForAccessibility="no"
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.placeholder}
        editable={!disabled}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityRole="search"
        accessibilityLabel="Search recipes"
        testID={testID}
        style={[styles.input, disabled && styles.disabledInput]}
      />

      {isSearching && value.trim().length > 0 ? (
        <ActivityIndicator
          size="small"
          color={theme.colors.primary}
          style={styles.spinner}
          accessibilityLabel="Searching recipes"
        />
      ) : null}

      {value.length > 0 ? (
        <Pressable
          onPress={onClear}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel="Clear search query"
          accessibilityState={{ disabled }}
          testID={testID ? `${testID}-clear` : 'search-bar-clear'}
          style={({ pressed }) => [styles.clearButton, pressed && styles.clearButtonPressed]}
        >
          <Feather
            name="x"
            size={theme.sizes.iconSupporting}
            color={disabled ? theme.colors.disabledForeground : theme.colors.textSecondary}
            accessible={false}
            importantForAccessibility="no"
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      width: '100%',
      minHeight: theme.sizes.inputMinHeight,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.borderInteractive,
      borderRadius: theme.radii.input,
      paddingLeft: theme.spacing.base,
      paddingRight: theme.spacing.xs,
      gap: theme.spacing.sm,
    },
    focused: {
      borderWidth: 2,
      borderColor: theme.colors.focusBorder,
      paddingLeft: theme.spacing.base - 1,
      paddingRight: theme.spacing.xs - 1,
    },
    disabled: {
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
      paddingRight: theme.spacing.xs,
      textAlignVertical: 'center',
      includeFontPadding: false,
    },
    disabledInput: {
      color: theme.colors.disabledForeground,
    },
    spinner: {
      marginRight: theme.spacing.xs,
    },
    clearButton: {
      width: theme.sizes.touchTargetMin,
      height: theme.sizes.touchTargetMin,
      borderRadius: theme.radii.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    clearButtonPressed: {
      backgroundColor: theme.colors.surfaceSubtle,
    },
  });
