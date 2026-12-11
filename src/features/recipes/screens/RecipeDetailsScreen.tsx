import { useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { MainStackScreenProps } from '../../../navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingState } from '../../../shared/components/LoadingState';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import {
  dismissPersistenceError,
  selectFavouritesPersistenceError,
  selectIsFavourite,
} from '../../favourites/store/favouritesSlice';
import { toggleFavouriteAndPersist } from '../../favourites/store/favouritesThunks';
import { useGetRecipeDetailsByIdQuery } from '../api/recipesApi';
import { isValidMealId } from '../utils/normalizeRecipeDetails';

export function RecipeDetailsScreen({ navigation, route }: MainStackScreenProps<'RecipeDetails'>) {
  const dispatch = useAppDispatch();
  const rawMealId = route.params?.mealId;
  const validId = isValidMealId(rawMealId);
  const normalizedMealId = validId ? rawMealId.trim() : '';

  const isFavourite = useAppSelector((state) => selectIsFavourite(state, normalizedMealId));
  const persistenceError = useAppSelector(selectFavouritesPersistenceError);

  const { width } = useWindowDimensions();
  const isWideViewport = width >= 600;

  const { currentData, isLoading, isFetching, isError, refetch } = useGetRecipeDetailsByIdQuery(
    normalizedMealId,
    { skip: !validId },
  );

  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const [linkError, setLinkError] = useState<string | null>(null);

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleOpenExternalUrl = async (url: string) => {
    setLinkError(null);
    try {
      const supported = await Linking.canOpenURL(url);
      if (!supported) {
        setLinkError('Unable to open this link on your device.');
        return;
      }
      await Linking.openURL(url);
    } catch {
      setLinkError('Unable to open this link right now. Please try again.');
    }
  };

  const renderHeaderBar = (favouriteControl?: { title: string; onToggle: () => void }) => (
    <View style={styles.headerBar}>
      <Pressable
        onPress={handleGoBack}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        testID="recipe-details-back-button"
        style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
      >
        <Feather
          name="arrow-left"
          size={theme.sizes.iconStandard}
          color={theme.colors.textPrimary}
          accessible={false}
          importantForAccessibility="no"
        />
      </Pressable>
      <Text style={styles.headerTitle} accessibilityRole="header">
        Recipe Details
      </Text>
      {favouriteControl ? (
        <FavouriteButton
          isFavourite={isFavourite}
          recipeTitle={favouriteControl.title}
          variant="plain"
          onPress={favouriteControl.onToggle}
          testID="recipe-details-favourite-button"
        />
      ) : (
        <View style={styles.headerSpacer} />
      )}
    </View>
  );

  if (!validId) {
    return (
      <ScreenContainer>
        <View style={styles.stateWrapper}>
          {renderHeaderBar()}
          <View style={styles.centeredState}>
            <EmptyState
              title="Recipe not found"
              message="The selected recipe identifier is missing or invalid."
              iconName="book-open"
              actionLabel="Go Back"
              onAction={handleGoBack}
              testID="recipe-details-not-found"
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  if (isLoading || (isFetching && !currentData)) {
    return (
      <ScreenContainer>
        <View style={styles.stateWrapper}>
          {renderHeaderBar()}
          <View style={styles.centeredState}>
            <LoadingState message="Loading recipe..." testID="recipe-details-loading" />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  if (isError || currentData?.kind === 'malformed') {
    const errorMessage =
      currentData?.kind === 'malformed'
        ? 'Received an unexpected recipe format from TheMealDB. Try again or return to the list.'
        : 'Check your internet connection and try again.';

    return (
      <ScreenContainer>
        <View style={styles.stateWrapper}>
          {renderHeaderBar()}
          <View style={styles.centeredState}>
            <ErrorState
              title="Unable to load recipe"
              message={errorMessage}
              iconName={isError ? 'wifi-off' : 'alert-circle'}
              retryLabel="Try Again"
              onRetry={() => {
                void refetch();
              }}
              secondaryActionLabel="Go Back"
              onSecondaryAction={handleGoBack}
              testID="recipe-details-error"
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  if (!currentData || currentData.kind === 'not_found') {
    return (
      <ScreenContainer>
        <View style={styles.stateWrapper}>
          {renderHeaderBar()}
          <View style={styles.centeredState}>
            <EmptyState
              title="Recipe not found"
              message="We could not find recipe details for this meal."
              iconName="book-open"
              actionLabel="Go Back"
              onAction={handleGoBack}
              testID="recipe-details-not-found"
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  const { recipe } = currentData;
  const showHeroImage = Boolean(recipe.imageUrl) && failedImageUrl !== recipe.imageUrl;
  const hasLinks = Boolean(recipe.sourceUrl || recipe.youtubeUrl);

  const handleToggleFavourite = () => {
    void dispatch(
      toggleFavouriteAndPersist({
        mealId: recipe.mealId,
        title: recipe.title,
        thumbnailUrl: recipe.imageUrl,
        ...(recipe.category ? { category: recipe.category } : {}),
        ...(recipe.cuisine ? { cuisine: recipe.cuisine } : {}),
      }),
    );
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.content}>
        {renderHeaderBar({ title: recipe.title, onToggle: handleToggleFavourite })}

        {persistenceError ? (
          <View style={styles.linkErrorBanner} accessibilityLiveRegion="polite">
            <Feather
              name="alert-circle"
              size={theme.sizes.iconSupporting}
              color={theme.colors.error}
              accessible={false}
              importantForAccessibility="no"
            />
            <Text style={styles.linkErrorText} accessibilityRole="alert">
              {persistenceError}
            </Text>
            <Pressable
              onPress={() => dispatch(dismissPersistenceError())}
              accessibilityRole="button"
              accessibilityLabel="Dismiss error"
              style={styles.dismissButton}
            >
              <Feather
                name="x"
                size={theme.sizes.iconSupporting}
                color={theme.colors.error}
                accessible={false}
                importantForAccessibility="no"
              />
            </Pressable>
          </View>
        ) : null}

        <View style={[styles.heroFrame, isWideViewport && styles.heroFrameWide]}>
          {showHeroImage && recipe.imageUrl ? (
            <Image
              source={{ uri: recipe.imageUrl }}
              style={styles.heroImage}
              resizeMode="cover"
              onError={() => setFailedImageUrl(recipe.imageUrl)}
              accessibilityLabel={`${recipe.title} photograph`}
            />
          ) : (
            <View style={styles.heroFallback}>
              <Feather
                name="image"
                size={theme.sizes.iconStandard}
                color={theme.colors.textSecondary}
                accessible={false}
                importantForAccessibility="no"
              />
              <Text style={styles.heroFallbackText}>Recipe image unavailable</Text>
            </View>
          )}
        </View>

        <View style={styles.titleBlock}>
          <Text style={styles.recipeTitle} accessibilityRole="header" testID="recipe-details-title">
            {recipe.title}
          </Text>

          {recipe.category || recipe.cuisine ? (
            <View style={styles.metaRow}>
              {recipe.category ? (
                <View style={styles.metaPill}>
                  <Text style={styles.metaPillText}>{recipe.category}</Text>
                </View>
              ) : null}
              {recipe.cuisine ? (
                <View style={styles.metaPill}>
                  <Text style={styles.metaPillText}>{recipe.cuisine}</Text>
                </View>
              ) : null}
            </View>
          ) : null}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              Ingredients
            </Text>
            {recipe.ingredients.length > 0 ? (
              <Text style={styles.sectionCount}>
                {recipe.ingredients.length === 1
                  ? '1 item'
                  : `${recipe.ingredients.length} items`}
              </Text>
            ) : null}
          </View>

          {recipe.ingredients.length > 0 ? (
            <View style={styles.ingredientsCard} testID="recipe-details-ingredients">
              {recipe.ingredients.map((item, index) => (
                <View
                  key={`${item.name}-${index}`}
                  style={[
                    styles.ingredientRow,
                    index < recipe.ingredients.length - 1 && styles.ingredientDivider,
                  ]}
                >
                  <Text style={styles.ingredientName}>{item.name}</Text>
                  {item.measure ? (
                    <Text style={styles.ingredientMeasure}>{item.measure}</Text>
                  ) : null}
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.inlineEmptyCard}>
              <Text style={styles.inlineEmptyText}>
                Ingredient details are not available for this recipe.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Instructions
          </Text>

          {recipe.instructions.length > 0 ? (
            <View style={styles.instructionsBlock} testID="recipe-details-instructions">
              {recipe.instructions.map((paragraph, index) => (
                <Text key={`instruction-${index}`} style={styles.instructionParagraph}>
                  {paragraph}
                </Text>
              ))}
            </View>
          ) : (
            <View style={styles.inlineEmptyCard}>
              <Text style={styles.inlineEmptyText}>
                Cooking instructions are not available for this recipe.
              </Text>
            </View>
          )}
        </View>

        {hasLinks ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              Resources
            </Text>

            {linkError ? (
              <View style={styles.linkErrorBanner} accessibilityLiveRegion="polite">
                <Feather
                  name="alert-circle"
                  size={theme.sizes.iconSupporting}
                  color={theme.colors.error}
                  accessible={false}
                  importantForAccessibility="no"
                />
                <Text style={styles.linkErrorText} accessibilityRole="alert">
                  {linkError}
                </Text>
              </View>
            ) : null}

            <View style={styles.linksGroup}>
              {recipe.sourceUrl ? (
                <AppButton
                  label="View Original Recipe"
                  variant="secondary"
                  leftIcon="external-link"
                  onPress={() => {
                    void handleOpenExternalUrl(recipe.sourceUrl as string);
                  }}
                  testID="recipe-details-source-button"
                />
              ) : null}
              {recipe.youtubeUrl ? (
                <AppButton
                  label="Watch Video Tutorial"
                  variant="secondary"
                  leftIcon="play-circle"
                  onPress={() => {
                    void handleOpenExternalUrl(recipe.youtubeUrl as string);
                  }}
                  testID="recipe-details-youtube-button"
                />
              ) : null}
            </View>
          </View>
        ) : null}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  stateWrapper: {
    flex: 1,
    paddingTop: theme.spacing.base,
  },
  centeredState: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: theme.spacing.xl,
  },
  content: {
    gap: theme.spacing.sectionSpacing,
    paddingBottom: theme.spacing.lg,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: theme.sizes.touchTargetMin,
    height: theme.sizes.touchTargetMin,
    marginLeft: -theme.spacing.md,
    borderRadius: theme.radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPressed: {
    backgroundColor: theme.colors.surfaceSubtle,
  },
  headerTitle: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
  },
  headerSpacer: {
    width: theme.sizes.touchTargetMin,
  },
  heroFrame: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: theme.radii.card,
    backgroundColor: theme.colors.imagePlaceholder,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  heroFrameWide: {
    aspectRatio: 1.6,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.base,
  },
  heroFallbackText: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  titleBlock: {
    gap: theme.spacing.md,
  },
  recipeTitle: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  metaPill: {
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.pill,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  metaPillText: {
    ...theme.typography.bodySmall,
    fontWeight: '500',
    color: theme.colors.textPrimary,
  },
  section: {
    gap: theme.spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
  },
  sectionCount: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  ingredientsCard: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    paddingHorizontal: theme.spacing.base,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing.base,
    paddingVertical: theme.spacing.md,
  },
  ingredientDivider: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  ingredientName: {
    flex: 1,
    ...theme.typography.body,
    color: theme.colors.textPrimary,
  },
  ingredientMeasure: {
    flexShrink: 1,
    maxWidth: '45%',
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
    textAlign: 'right',
    paddingTop: 2,
  },
  instructionsBlock: {
    gap: theme.spacing.md,
  },
  instructionParagraph: {
    ...theme.typography.body,
    color: theme.colors.textPrimary,
  },
  inlineEmptyCard: {
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    padding: theme.spacing.base,
  },
  inlineEmptyText: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  linksGroup: {
    gap: theme.spacing.md,
  },
  linkErrorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.errorSurface,
    borderWidth: 1,
    borderColor: theme.colors.error,
    borderRadius: theme.radii.input,
    padding: theme.spacing.md,
  },
  linkErrorText: {
    flex: 1,
    ...theme.typography.bodySmall,
    color: theme.colors.error,
  },
  dismissButton: {
    width: theme.sizes.touchTargetMin,
    height: theme.sizes.touchTargetMin,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -theme.spacing.sm,
  },
});
