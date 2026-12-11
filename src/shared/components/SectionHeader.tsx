import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';

export type SectionHeaderProps = {
  title: string;
  meta?: string;
  metaTestID?: string;
};

export function SectionHeader({ title, meta, metaTestID }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header" numberOfLines={2}>
        {title}
      </Text>
      {meta ? (
        <Text style={styles.meta} testID={metaTestID}>
          {meta}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  title: {
    flexShrink: 1,
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
  },
  meta: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
});
