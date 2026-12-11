import type { ComponentProps } from 'react';
import Feather from '@expo/vector-icons/Feather';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { Theme } from '../theme/theme';
import { useAppTheme, useThemedStyles } from '../theme/useAppTheme';

export type FeatherIconName = ComponentProps<typeof Feather>['name'];

export type AppButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';

export type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: AppButtonVariant;
  leftIcon?: FeatherIconName;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  accessibilityLabel?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  leftIcon,
  loading = false,
  disabled = false,
  fullWidth = true,
  accessibilityLabel,
  testID,
  style,
}: AppButtonProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const isDisabled = disabled || loading;

  const getForegroundColor = (): string => {
    if (disabled) return theme.colors.disabledForeground;
    switch (variant) {
      case 'primary':
        return theme.colors.onPrimary;
      case 'secondary':
        return theme.colors.textPrimary;
      case 'ghost':
        return theme.colors.primary;
      case 'destructive':
        return theme.colors.error;
    }
  };

  const foregroundColor = getForegroundColor();

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        fullWidth ? styles.fullWidth : undefined,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'ghost' && styles.ghost,
        variant === 'destructive' && styles.destructive,
        pressed &&
          !isDisabled &&
          (variant === 'primary' ? styles.primaryPressed : styles.subtlePressed),
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={foregroundColor} />
      ) : leftIcon ? (
        <Feather
          name={leftIcon}
          size={theme.sizes.iconSupporting}
          color={foregroundColor}
          accessible={false}
          importantForAccessibility="no"
        />
      ) : null}
      <Text style={[styles.label, { color: foregroundColor }]}>{label}</Text>
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    base: {
      minHeight: theme.sizes.buttonMinHeight,
      minWidth: theme.sizes.touchTargetMin,
      paddingHorizontal: theme.spacing.base,
      paddingVertical: theme.spacing.md,
      borderRadius: theme.radii.button,
      borderWidth: 1,
      borderColor: 'transparent',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.sm,
    },
    fullWidth: {
      width: '100%',
    },
    primary: {
      backgroundColor: theme.colors.primary,
    },
    primaryPressed: {
      backgroundColor: theme.colors.primaryPressed,
    },
    secondary: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.borderInteractive,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    destructive: {
      backgroundColor: theme.colors.errorSurface,
      borderColor: theme.colors.error,
    },
    subtlePressed: {
      backgroundColor: theme.colors.surfaceSubtle,
    },
    disabled: {
      backgroundColor: theme.colors.disabledBackground,
      borderColor: theme.colors.border,
    },
    label: {
      ...theme.typography.button,
      textAlign: 'center',
    },
  });
