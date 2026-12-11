import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Theme } from '../theme/theme';
import { useAppTheme, useThemedStyles } from '../theme/useAppTheme';
import type { FeatherIconName } from './AppButton';

export type InlineBannerTone = 'info' | 'success' | 'error';

export type InlineBannerProps = {
  tone?: InlineBannerTone;
  iconName?: FeatherIconName;
  title?: string;
  message: string;
  onDismiss?: () => void;
  dismissLabel?: string;
  testID?: string;
};

const DEFAULT_ICON: Record<InlineBannerTone, FeatherIconName> = {
  info: 'info',
  success: 'check-circle',
  error: 'alert-circle',
};

export function InlineBanner({
  tone = 'info',
  iconName,
  title,
  message,
  onDismiss,
  dismissLabel = 'Dismiss notice',
  testID,
}: InlineBannerProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const resolvedIcon = iconName ?? DEFAULT_ICON[tone];

  const iconColor =
    tone === 'success'
      ? theme.colors.success
      : tone === 'error'
        ? theme.colors.error
        : theme.colors.textSecondary;

  return (
    <View
      style={[
        styles.container,
        tone === 'success' && styles.successContainer,
        tone === 'error' && styles.errorContainer,
      ]}
      accessibilityLiveRegion="polite"
      testID={testID}
    >
      <Feather
        name={resolvedIcon}
        size={theme.sizes.iconSupporting}
        color={iconColor}
        style={styles.icon}
        accessible={false}
        importantForAccessibility="no"
      />
      <Text
        style={[
          styles.message,
          tone === 'success' && styles.successText,
          tone === 'error' && styles.errorText,
        ]}
        accessibilityRole={tone === 'error' ? 'alert' : undefined}
      >
        {title ? (
          <Text
            style={[
              styles.title,
              tone === 'success' && styles.successText,
              tone === 'error' && styles.errorText,
            ]}
          >
            {title}{' '}
          </Text>
        ) : null}
        {message}
      </Text>
      {onDismiss ? (
        <Pressable
          onPress={onDismiss}
          accessibilityRole="button"
          accessibilityLabel={dismissLabel}
          style={({ pressed }) => [styles.dismissButton, pressed && styles.dismissPressed]}
        >
          <Feather
            name="x"
            size={theme.sizes.iconSupporting}
            color={iconColor}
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
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.sm,
      padding: theme.spacing.md,
      borderRadius: theme.radii.input,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surfaceSubtle,
    },
    successContainer: {
      backgroundColor: theme.colors.successSurface,
      borderColor: theme.colors.success,
    },
    errorContainer: {
      backgroundColor: theme.colors.errorSurface,
      borderColor: theme.colors.error,
    },
    icon: {
      marginTop: 1,
    },
    title: {
      fontWeight: '600',
      color: theme.colors.textPrimary,
    },
    message: {
      flex: 1,
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
    },
    successText: {
      color: theme.colors.success,
    },
    errorText: {
      color: theme.colors.error,
    },
    dismissButton: {
      width: theme.sizes.touchTargetMin,
      height: theme.sizes.touchTargetMin,
      marginVertical: -theme.spacing.md,
      marginRight: -theme.spacing.md,
      borderRadius: theme.radii.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dismissPressed: {
      opacity: 0.7,
    },
  });
