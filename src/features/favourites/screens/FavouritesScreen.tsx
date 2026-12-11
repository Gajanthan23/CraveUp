import { useCallback } from 'react';
import Feather from '@expo/vector-icons/Feather';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type ListRenderItem,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { MainTabScreenProps } from '../../../navigation/types';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingState } from '../../../shared/components/LoadingState';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';
import { RecipeCard } from '../../recipes/components/RecipeCard';
import type { RecipeSummary } from '../../recipes/types';
import {
  dismissMalformedNotice,
  dismissPersistenceError,
  selectFavouriteItems,
  selectFavouritesCount,
  selectFavouritesLoadError,
  selectFavouritesMalformedNotice,
  selectFavouritesPersistenceError,
  selectFavouritesStatus,
} from '../store/favouritesSlice';
import {
  hydrateFavouritesForUser,
  removeFavouriteAndPersist,
} from '../store/favouritesThunks';

const TWO_COLUMN_BREAKPOINT = 600;

export function FavouritesScreen({ navigation }: MainTabScreenProps<'Favourites'>) {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((state) => state.auth.user?.id);
  const items = useAppSelector(selectFavouriteItems);
  const count = useAppSelector(selectFavouritesCount);
  const status = useAppSelector(selectFavouritesStatus);
  const loadError = useAppSelector(selectFavouritesLoadError);
  const persistenceError = useAppSelector(selectFavouritesPersistenceError);
  const malformedNotice = useAppSelector(selectFavouritesMalformedNotice);

  const { width } = useWindowDimensions();
  const numColumns = width >= TWO_COLUMN_BREAKPOINT ? 2 : 1;

  const handleOpenRecipe = useCallback(
    (mealId: string) => {
      navigation.navigate('RecipeDetails', { mealId });
    },
    [navigation],
  );

  const handleRemoveFavourite = useCallback(
    (recipe: RecipeSummary) => {
      void dispatch(removeFavouriteAndPersist(recipe.mealId));
    },
    [dispatch],
  );

  const handleRetryHydration = useCallback(() => {
    if (userId !== undefined) {
      void dispatch(hydrateFavouritesForUser(userId));
    }
  }, [dispatch, userId]);

  const renderHeader = () => (
    <View style={styles.headerBlock}>
      <View style={styles.titleRow}>
        <Text style={styles.heading} accessibilityRole="header">
          Your favourites
        </Text>
        {count > 0 ? (
          <Text style={styles.countLabel} testID="favourites-count">
            {count === 1 ? '1 saved recipe' : `${count} saved recipes`}
          </Text>
        ) : null}
      </View>
      <Text style={styles.subtitle}>Saved recipes ready whenever you cook.</Text>

      {malformedNotice ? (
        <View style={styles.infoBanner} accessibilityLiveRegion="polite">
          <Feather
            name="info"
            size={theme.sizes.iconSupporting}
            color={theme.colors.textSecondary}
            accessible={false}
            importantForAccessibility="no"
          />
          <Text style={styles.infoBannerText}>{malformedNotice}</Text>
          <Pressable
            onPress={() => dispatch(dismissMalformedNotice())}
            accessibilityRole="button"
            accessibilityLabel="Dismiss notice"
            style={styles.dismissButton}
          >
            <Feather
              name="x"
              size={theme.sizes.iconSupporting}
              color={theme.colors.textSecondary}
              accessible={false}
              importantForAccessibility="no"
            />
          </Pressable>
        </View>
      ) : null}

      {persistenceError ? (
        <View style={styles.errorBanner} accessibilityLiveRegion="polite">
          <Feather
            name="alert-circle"
            size={theme.sizes.iconSupporting}
            color={theme.colors.error}
            accessible={false}
            importantForAccessibility="no"
          />
          <Text style={styles.errorBannerText} accessibilityRole="alert">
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
    </View>
  );

  const renderItem: ListRenderItem<RecipeSummary> = useCallback(
    ({ item }) => (
      <RecipeCard
        recipe={item}
        onPress={handleOpenRecipe}
        isFavourite
        onToggleFavourite={handleRemoveFavourite}
        style={numColumns === 2 ? styles.gridCard : undefined}
        testID={`favourite-card-${item.mealId}`}
      />
    ),
    [handleOpenRecipe, handleRemoveFavourite, numColumns],
  );

  if (status === 'loading' || status === 'idle') {
    return (
      <ScreenContainer edges={['top', 'left', 'right']}>
        <View style={styles.stateWrapper}>
          {renderHeader()}
          <View style={styles.centeredState}>
            <LoadingState
              message="Loading your favourites..."
              testID="favourites-loading-state"
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  if (status === 'error') {
    return (
      <ScreenContainer edges={['top', 'left', 'right']}>
        <View style={styles.stateWrapper}>
          {renderHeader()}
          <View style={styles.centeredState}>
            <ErrorState
              title="Unable to load favourites"
              message={
                loadError ??
                'We could not read your saved favourites from device storage. Please try again.'
              }
              iconName="alert-circle"
              retryLabel="Try Again"
              onRetry={handleRetryHydration}
              testID="favourites-error-state"
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  if (items.length === 0) {
    return (
      <ScreenContainer edges={['top', 'left', 'right']}>
        <View style={styles.stateWrapper}>
          {renderHeader()}
          <View style={styles.centeredState}>
            <EmptyState
              title="No saved recipes yet"
              message="Tap the heart on any recipe to keep it here for quick access."
              iconName="heart"
              actionLabel="Explore recipes"
              onAction={() => navigation.navigate('Home')}
              testID="favourites-empty-state"
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false} edges={['top', 'left', 'right']}>
      <FlatList
        key={numColumns}
        data={items}
        keyExtractor={(item) => item.mealId}
        renderItem={renderItem}
        numColumns={numColumns}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={numColumns === 2 ? styles.columnWrapper : undefined}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
        testID="favourites-list"
      />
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
  listContent: {
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    paddingTop: theme.spacing.base,
    paddingBottom: theme.spacing.lg,
  },
  headerBlock: {
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.base,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  heading: {
    ...theme.typography.h1,
    color: theme.colors.textPrimary,
  },
  countLabel: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.input,
    padding: theme.spacing.md,
  },
  infoBannerText: {
    flex: 1,
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.errorSurface,
    borderWidth: 1,
    borderColor: theme.colors.error,
    borderRadius: theme.radii.input,
    padding: theme.spacing.md,
  },
  errorBannerText: {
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
  columnWrapper: {
    gap: theme.spacing.cardGap,
  },
  gridCard: {
    flex: 1,
  },
  separator: {
    height: theme.spacing.cardGap,
  },
});
