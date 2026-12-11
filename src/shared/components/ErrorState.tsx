import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Text, View } from 'react-native';
import type { Theme } from '../theme/theme';
import { useAppTheme, useThemedStyles } from '../theme/useAppTheme';
import { AppButton, type FeatherIconName } from './AppButton';

export type ErrorStateProps = {
  title: string;
  message: string;
  iconName?: FeatherIconName;
  retryLabel?: string;
  onRetry?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  testID?: string;
};

export function ErrorState({
  title,
  message,
  iconName = 'alert-circle',
  retryLabel = 'Try Again',
  onRetry,
  secondaryActionLabel,
  onSecondaryAction,
  testID,
}: ErrorStateProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container} accessibilityLiveRegion="polite" testID={testID}>
      <View style={styles.iconBadge}>
        <Feather
          name={iconName}
          size={theme.sizes.iconStandard}
          color={theme.colors.error}
          accessible={false}
          importantForAccessibility="no"
        />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
      <View style={styles.actions}>
        {onRetry ? (
          <AppButton label={retryLabel} onPress={onRetry} leftIcon="refresh-cw" />
        ) : null}
        {secondaryActionLabel && onSecondaryAction ? (
          <AppButton
            label={secondaryActionLabel}
            onPress={onSecondaryAction}
            variant="secondary"
          />
        ) : null}
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      width: '100%',
      maxWidth: 360,
      alignSelf: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.card,
      padding: theme.spacing.lg,
      gap: theme.spacing.md,
    },
    iconBadge: {
      width: theme.sizes.touchTargetMin,
      height: theme.sizes.touchTargetMin,
      borderRadius: theme.radii.pill,
      backgroundColor: theme.colors.errorSurface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {
      ...theme.typography.h3,
      color: theme.colors.textPrimary,
      textAlign: 'center',
    },
    message: {
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
    actions: {
      width: '100%',
      gap: theme.spacing.sm,
      marginTop: theme.spacing.xs,
    },
  });
