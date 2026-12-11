import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, Text, View } from 'react-native';
import type { Theme } from '../theme/theme';
import { useAppTheme, useThemedStyles } from '../theme/useAppTheme';
import { AppButton, type FeatherIconName } from './AppButton';

export type EmptyStateProps = {
  title: string;
  message: string;
  iconName?: FeatherIconName;
  actionLabel?: string;
  onAction?: () => void;
  testID?: string;
};

export function EmptyState({
  title,
  message,
  iconName = 'search',
  actionLabel,
  onAction,
  testID,
}: EmptyStateProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container} testID={testID}>
      <View style={styles.iconBadge}>
        <Feather
          name={iconName}
          size={theme.sizes.iconStandard}
          color={theme.colors.textPrimary}
          accessible={false}
          importantForAccessibility="no"
        />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <View style={styles.actionWrap}>
          <AppButton label={actionLabel} onPress={onAction} variant="secondary" />
        </View>
      ) : null}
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
      backgroundColor: theme.colors.surfaceSubtle,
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
    actionWrap: {
      width: '100%',
      marginTop: theme.spacing.xs,
    },
  });
