import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import type { Theme } from '../theme/theme';
import { useAppTheme, useThemedStyles } from '../theme/useAppTheme';

export type LoadingStateProps = {
  message?: string;
  compact?: boolean;
  testID?: string;
};

export function LoadingState({ message, compact = false, testID }: LoadingStateProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View
      style={[styles.container, compact ? styles.compact : styles.full]}
      accessibilityRole="progressbar"
      accessibilityLiveRegion="polite"
      accessibilityLabel={message ?? 'Loading'}
      testID={testID}
    >
      <ActivityIndicator size={compact ? 'small' : 'large'} color={theme.colors.primary} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.md,
    },
    full: {
      flex: 1,
      paddingVertical: theme.spacing.xl,
      paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    },
    compact: {
      width: '100%',
      paddingVertical: theme.spacing.lg,
      paddingHorizontal: theme.spacing.base,
    },
    message: {
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
  });
