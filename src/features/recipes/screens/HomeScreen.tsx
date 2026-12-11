import { useCallback, useMemo, useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import {
  FlatList,
  Pressable,
  RefreshControl,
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
import {
  dismissPersistenceError,
  selectFavouriteItems,
  selectFavouritesPersistenceError,
} from '../../favourites/store/favouritesSlice';
import { toggleFavouriteAndPersist } from '../../favourites/store/favouritesThunks';
import { useGetInitialRecipesQuery } from '../api/recipesApi';
import { RecipeCard } from '../components/RecipeCard';
import type { RecipeSummary } from '../types';

const TWO_COLUMN_BREAKPOINT = 600;

export function HomeScreen({ navigation }: MainTabScreenProps<'Home'>) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const favouriteItems = useAppSelector(selectFavouriteItems);
  const persistenceError = useAppSelector(selectFavouritesPersistenceError);
  const { width } = useWindowDimensions();
  const numColumns = width >= TWO_COLUMN_BREAKPOINT ? 2 : 1;

  const { data, isLoading, isError, refetch } = useGetInitialRecipesQuery();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const recipes = data ?? [];
  const favouriteIds = useMemo(
    () => new Set(favouriteItems.map((item) => item.mealId)),
    [favouriteItems],
  );

  const handleOpenRecipe = useCallback(
    (mealId: string) => {
      navigation.navigate('RecipeDetails', { mealId });
    },
    [navigation],
  );

  const handleToggleFavourite = useCallback(
    (recipe: RecipeSummary) => {
      void dispatch(toggleFavouriteAndPersist(recipe));
    },
    [dispatch],
  );

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await refetch();
    } finally {
      setIsRefreshing(false);
    }
  }, [refetch]);

  const renderHeader = () => (
    <View style={styles.headerBlock}>
      <View style={styles.topRow}>
        <Text style={styles.wordmark} accessibilityRole="header">
          Crave<Text style={styles.wordmarkAccent}>Up</Text>
        </Text>
        {user?.firstName ? (
          <Text style={styles.greeting} testID="home-user-greeting">
            Hi, {user.firstName}
          </Text>
        ) : null}
      </View>

      <Text style={styles.heading} accessibilityRole="header">
        What are you craving?
      </Text>

      {isError && recipes.length > 0 ? (
        <View style={styles.refreshErrorBanner} accessibilityLiveRegion="polite">
          <Feather
            name="wifi-off"
            size={theme.sizes.iconSupporting}
            color={theme.colors.error}
            accessible={false}
            importantForAccessibility="no"
          />
          <Text style={styles.refreshErrorText} accessibilityRole="alert">
            Unable to refresh recipes. Showing previously loaded dishes.
          </Text>
        </View>
      ) : null}

      {persistenceError ? (
        <View style={styles.refreshErrorBanner} accessibilityLiveRegion="polite">
          <Feather
            name="alert-circle"
            size={theme.sizes.iconSupporting}
            color={theme.colors.error}
            accessible={false}
            importantForAccessibility="no"
          />
          <Text style={styles.refreshErrorText} accessibilityRole="alert">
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

      {recipes.length > 0 ? (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Discover Recipes
          </Text>
          <Text style={styles.sectionCount}>
            {recipes.length === 1 ? '1 recipe' : `${recipes.length} recipes`}
          </Text>
        </View>
      ) : null}
    </View>
  );

  const renderItem: ListRenderItem<RecipeSummary> = useCallback(
    ({ item }) => (
      <RecipeCard
        recipe={item}
        onPress={handleOpenRecipe}
        isFavourite={favouriteIds.has(item.mealId)}
        onToggleFavourite={handleToggleFavourite}
        style={numColumns === 2 ? styles.gridCard : undefined}
        testID={`recipe-card-${item.mealId}`}
      />
    ),
    [favouriteIds, handleOpenRecipe, handleToggleFavourite, numColumns],
  );

  if (isLoading) {
    return (
      <ScreenContainer edges={['top', 'left', 'right']}>
        <View style={styles.stateContainer}>
          {renderHeader()}
          <View style={styles.centeredState}>
            <LoadingState message="Loading recipes..." testID="home-loading-state" />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  if (isError && recipes.length === 0) {
    return (
      <ScreenContainer edges={['top', 'left', 'right']}>
        <View style={styles.stateContainer}>
          {renderHeader()}
          <View style={styles.centeredState}>
            <ErrorState
              title="Unable to load recipes"
              message="Check your internet connection and try again."
              iconName="wifi-off"
              retryLabel="Try Again"
              onRetry={() => {
                void refetch();
              }}
              testID="home-error-state"
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  if (recipes.length === 0) {
    return (
      <ScreenContainer edges={['top', 'left', 'right']}>
        <View style={styles.stateContainer}>
          {renderHeader()}
          <View style={styles.centeredState}>
            <EmptyState
              title="No recipes available right now"
              message="Pull to refresh or tap below to check for recipes again."
              iconName="book-open"
              actionLabel="Refresh"
              onAction={() => {
                void refetch();
              }}
              testID="home-empty-state"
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
        data={recipes}
        keyExtractor={(item) => item.mealId}
        renderItem={renderItem}
        numColumns={numColumns}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={numColumns === 2 ? styles.columnWrapper : undefined}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => {
              void handleRefresh();
            }}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
        testID="home-recipe-list"
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  stateContainer: {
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  wordmark: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
  },
  wordmarkAccent: {
    color: theme.colors.primary,
  },
  greeting: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  heading: {
    ...theme.typography.h1,
    color: theme.colors.textPrimary,
  },
  refreshErrorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.errorSurface,
    borderWidth: 1,
    borderColor: theme.colors.error,
    borderRadius: theme.radii.input,
    padding: theme.spacing.md,
  },
  refreshErrorText: {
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
  },
  sectionCount: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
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
