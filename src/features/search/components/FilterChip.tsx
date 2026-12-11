import { Pressable, StyleSheet, Text } from 'react-native';
import type { Theme } from '../../../shared/theme/theme';
import { useThemedStyles } from '../../../shared/theme/useAppTheme';

export type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
  testID?: string;
};

export function FilterChip({
  label,
  selected,
  onPress,
  disabled = false,
  testID,
}: FilterChipProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={`Filter by ${label} category`}
      accessibilityState={{ selected, disabled }}
      testID={testID}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.selected : styles.unselected,
        pressed && !disabled && (selected ? styles.selectedPressed : styles.unselectedPressed),
        disabled && styles.disabled,
      ]}
    >
      <Text
        numberOfLines={1}
        style={[
          styles.label,
          selected ? styles.selectedLabel : styles.unselectedLabel,
          disabled && styles.disabledLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    chip: {
      minHeight: theme.sizes.touchTargetMin,
      paddingHorizontal: theme.spacing.base,
      borderRadius: theme.radii.pill,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    unselected: {
      backgroundColor: theme.colors.chipBackground,
      borderColor: theme.colors.borderInteractive,
    },
    unselectedPressed: {
      backgroundColor: theme.colors.surfaceSubtle,
    },
    selected: {
      backgroundColor: theme.colors.selectedChipBackground,
      borderColor: theme.colors.selectedChipBackground,
    },
    selectedPressed: {
      backgroundColor: theme.colors.primaryPressed,
      borderColor: theme.colors.primaryPressed,
    },
    disabled: {
      backgroundColor: theme.colors.disabledBackground,
      borderColor: theme.colors.border,
    },
    label: {
      ...theme.typography.bodySmall,
      fontWeight: '600',
    },
    unselectedLabel: {
      color: theme.colors.chipText,
    },
    selectedLabel: {
      color: theme.colors.selectedChipText,
    },
    disabledLabel: {
      color: theme.colors.disabledForeground,
    },
  });
