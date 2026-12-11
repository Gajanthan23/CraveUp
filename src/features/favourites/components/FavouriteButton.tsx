import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet } from 'react-native';
import type { Theme } from '../../../shared/theme/theme';
import { useAppTheme, useThemedStyles } from '../../../shared/theme/useAppTheme';

export type FavouriteButtonProps = {
  isFavourite: boolean;
  recipeTitle?: string;
  onPress: () => void;
  variant?: 'surface' | 'plain';
  disabled?: boolean;
  testID?: string;
};

export function FavouriteButton({
  isFavourite,
  recipeTitle,
  onPress,
  variant = 'surface',
  disabled = false,
  testID,
}: FavouriteButtonProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);

  const targetName = recipeTitle?.trim() || 'recipe';
  const accessibilityLabel = isFavourite
    ? `Remove ${targetName} from favourites`
    : `Add ${targetName} to favourites`;

  const getIconColor = (): string => {
    if (disabled) {
      return theme.colors.disabledForeground;
    }
    if (variant === 'surface') {
      return isFavourite ? theme.colors.onPrimary : theme.colors.textPrimary;
    }
    return isFavourite ? theme.colors.favouriteActive : theme.colors.textPrimary;
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: isFavourite, disabled }}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        variant === 'surface' && (isFavourite ? styles.surfaceSelected : styles.surfaceDefault),
        variant === 'plain' && (isFavourite ? styles.plainSelected : styles.plainDefault),
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Feather
        name="heart"
        size={theme.sizes.iconSupporting}
        color={getIconColor()}
        accessible={false}
        importantForAccessibility="no"
      />
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    base: {
      width: theme.sizes.touchTargetMin,
      height: theme.sizes.touchTargetMin,
      borderRadius: theme.radii.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    surfaceDefault: {
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.borderInteractive,
    },
    surfaceSelected: {
      backgroundColor: theme.colors.favouriteActive,
      borderWidth: 2,
      borderColor: theme.colors.surface,
    },
    plainDefault: {
      backgroundColor: 'transparent',
    },
    plainSelected: {
      backgroundColor: theme.colors.surfaceSubtle,
      borderWidth: 1.5,
      borderColor: theme.colors.favouriteActive,
    },
    pressed: {
      opacity: 0.85,
    },
    disabled: {
      backgroundColor: theme.colors.disabledBackground,
      borderColor: theme.colors.border,
    },
  });
