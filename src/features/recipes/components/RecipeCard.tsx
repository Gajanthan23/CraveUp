import { useState, type ReactNode } from 'react';
import Feather from '@expo/vector-icons/Feather';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { Theme } from '../../../shared/theme/theme';
import { useAppTheme, useThemedStyles } from '../../../shared/theme/useAppTheme';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import type { RecipeSummary } from '../types';

export type RecipeCardProps = {
  recipe: RecipeSummary;
  onPress: (mealId: string) => void;
  isFavourite?: boolean;
  onToggleFavourite?: (recipe: RecipeSummary) => void;
  actionSlot?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function RecipeCard({
  recipe,
  onPress,
  isFavourite = false,
  onToggleFavourite,
  actionSlot,
  style,
  testID,
}: RecipeCardProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const showImage = Boolean(recipe.thumbnailUrl) && failedUrl !== recipe.thumbnailUrl;
  const metadata = [recipe.category, recipe.cuisine].filter(Boolean).join(' · ');

  return (
    <View style={[styles.card, style]} testID={testID}>
      <Pressable
        onPress={() => onPress(recipe.mealId)}
        accessibilityRole="button"
        accessibilityLabel={`Open recipe: ${recipe.title}`}
        style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
      >
        <View style={styles.imageFrame}>
          {showImage && recipe.thumbnailUrl ? (
            <Image
              source={{ uri: recipe.thumbnailUrl }}
              style={styles.image}
              resizeMode="cover"
              onError={() => setFailedUrl(recipe.thumbnailUrl)}
              accessible={false}
            />
          ) : (
            <View style={styles.imageFallback}>
              <Feather
                name="image"
                size={theme.sizes.iconStandard}
                color={theme.colors.textSecondary}
                accessible={false}
                importantForAccessibility="no"
              />
            </View>
          )}
        </View>

        <View style={styles.body}>
          <Text style={styles.title} numberOfLines={2}>
            {recipe.title}
          </Text>
          {metadata.length > 0 ? (
            <Text style={styles.metadata} numberOfLines={1}>
              {metadata}
            </Text>
          ) : null}
        </View>
      </Pressable>

      {actionSlot ? (
        <View style={styles.actionSlot}>{actionSlot}</View>
      ) : onToggleFavourite ? (
        <View style={styles.actionSlot}>
          <FavouriteButton
            isFavourite={isFavourite}
            recipeTitle={recipe.title}
            variant="surface"
            onPress={() => onToggleFavourite(recipe)}
            testID={`recipe-card-favourite-${recipe.mealId}`}
          />
        </View>
      ) : null}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.card,
      overflow: 'hidden',
      position: 'relative',
    },
    pressable: {
      minHeight: theme.sizes.touchTargetMin,
    },
    pressed: {
      opacity: 0.92,
    },
    imageFrame: {
      width: '100%',
      aspectRatio: 1.6,
      backgroundColor: theme.colors.imagePlaceholder,
    },
    image: {
      width: '100%',
      height: '100%',
    },
    imageFallback: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    body: {
      padding: theme.spacing.base,
      gap: theme.spacing.xs,
    },
    title: {
      ...theme.typography.cardTitle,
      color: theme.colors.textPrimary,
    },
    metadata: {
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
    },
    actionSlot: {
      position: 'absolute',
      top: theme.spacing.sm,
      right: theme.spacing.sm,
    },
  });
