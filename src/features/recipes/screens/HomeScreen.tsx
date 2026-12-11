import { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  ScrollView,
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
import { InlineBanner } from '../../../shared/components/InlineBanner';
import { LoadingState } from '../../../shared/components/LoadingState';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { SectionHeader } from '../../../shared/components/SectionHeader';
import type { Theme } from '../../../shared/theme/theme';
import { spacing } from '../../../shared/theme/tokens';
import { useAppTheme, useThemedStyles } from '../../../shared/theme/useAppTheme';
import { getUserDisplayProfile } from '../../auth/utils/userDisplay';
import {
  dismissPersistenceError,
  selectFavouriteItems,
  selectFavouritesPersistenceError,
} from '../../favourites/store/favouritesSlice';
import { toggleFavouriteAndPersist } from '../../favourites/store/favouritesThunks';
import { FilterChip } from '../../search/components/FilterChip';
import { SearchBar } from '../../search/components/SearchBar';
import { useDebouncedSearch } from '../../search/hooks/useDebouncedSearch';
import { ALL_CATEGORY, resolveSmartSearchViewState } from '../../search/utils/smartSearch';
import {
  useGetCategoriesQuery,
  useGetRecipesByCategoryQuery,
  useSearchRecipesQuery,
} from '../api/recipesApi';
import { RecipeCard } from '../components/RecipeCard';
import { getMatchingLocalRecipes } from '../data/sriLankanRecipes';
import type { RecipeSummary } from '../types';

const TWO_COLUMN_BREAKPOINT = 600;

function ListItemSeparator() {
  return <View style={separatorStyles.separator} />;
}

const separatorStyles = StyleSheet.create({
  separator: {
    height: spacing.cardGap,
  },
});

export function HomeScreen({ navigation }: MainTabScreenProps<'Home'>) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const displayProfile = getUserDisplayProfile(user);
  const favouriteItems = useAppSelector(selectFavouriteItems);
  const persistenceError = useAppSelector(selectFavouritesPersistenceError);

  const { width } = useWindowDimensions();
  const numColumns = width >= TWO_COLUMN_BREAKPOINT ? 2 : 1;
  const twoColumnCardWidth = useMemo(
    () => (width - theme.spacing.screenPaddingHorizontal * 2 - theme.spacing.cardGap) / 2,
    [width, theme.spacing.screenPaddingHorizontal, theme.spacing.cardGap],
  );

  const { rawQuery, debouncedQuery, isDebouncing, setRawQuery, clearSearch } = useDebouncedSearch();
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORY);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const isCategoryOnlyMode = debouncedQuery.length === 0 && selectedCategory !== ALL_CATEGORY;

  const categoriesQuery = useGetCategoriesQuery();
  const searchQuery = useSearchRecipesQuery(debouncedQuery, {
    skip: isCategoryOnlyMode,
  });
  const categoryQuery = useGetRecipesByCategoryQuery(selectedCategory, {
    skip: !isCategoryOnlyMode,
  });

  const localMatchingRecipes = useMemo(
    () =>
      getMatchingLocalRecipes({
        query: debouncedQuery,
        category: selectedCategory,
      }),
    [debouncedQuery, selectedCategory],
  );

  const viewState = useMemo(
    () =>
      resolveSmartSearchViewState({
        rawQuery,
        debouncedQuery,
        selectedCategory,
        searchQueryState: {
          currentData: searchQuery.currentData,
          isFetching: searchQuery.isFetching,
          isError: searchQuery.isError,
        },
        categoryQueryState: {
          currentData: categoryQuery.currentData,
          isFetching: categoryQuery.isFetching,
          isError: categoryQuery.isError,
        },
        supplementalRecipes: localMatchingRecipes,
      }),
    [
      rawQuery,
      debouncedQuery,
      selectedCategory,
      searchQuery.currentData,
      searchQuery.isFetching,
      searchQuery.isError,
      categoryQuery.currentData,
      categoryQuery.isFetching,
      categoryQuery.isError,
      localMatchingRecipes,
    ],
  );

  const categoryChips = useMemo(
    () => [ALL_CATEGORY, ...(categoriesQuery.data ?? [])],
    [categoriesQuery.data],
  );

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

  const handleResetFilters = useCallback(() => {
    clearSearch();
    setSelectedCategory(ALL_CATEGORY);
  }, [clearSearch]);

  const refetchActiveQueries = useCallback(async () => {
    const tasks: Promise<unknown>[] = [];
    if (isCategoryOnlyMode) {
      tasks.push(categoryQuery.refetch());
    } else {
      tasks.push(searchQuery.refetch());
    }
    if (categoriesQuery.isError || !categoriesQuery.data) {
      tasks.push(categoriesQuery.refetch());
    }
    await Promise.all(tasks);
  }, [isCategoryOnlyMode, categoryQuery, searchQuery, categoriesQuery]);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await refetchActiveQueries();
    } finally {
      setIsRefreshing(false);
    }
  }, [refetchActiveQueries]);

  const renderItem: ListRenderItem<RecipeSummary> = useCallback(
    ({ item }) => (
      <RecipeCard
        recipe={item}
        onPress={handleOpenRecipe}
        isFavourite={favouriteIds.has(item.mealId)}
        onToggleFavourite={handleToggleFavourite}
        style={numColumns === 2 ? { width: twoColumnCardWidth } : undefined}
        testID={`recipe-card-${item.mealId}`}
      />
    ),
    [favouriteIds, handleOpenRecipe, handleToggleFavourite, numColumns, twoColumnCardWidth],
  );

  const noResultsMessage =
    debouncedQuery.length > 0 && selectedCategory !== ALL_CATEGORY
      ? `No "${debouncedQuery}" recipes were found in ${selectedCategory}.`
      : debouncedQuery.length > 0
        ? `No recipes matched "${debouncedQuery}".`
        : `No recipes were found in ${selectedCategory}.`;

  const resultMeta = isDebouncing
    ? 'Searching...'
    : viewState.recipes.length === 1
      ? '1 recipe'
      : `${viewState.recipes.length} recipes`;

  const renderBody = () => {
    if (viewState.status === 'loading') {
      return (
        <View style={styles.centeredState}>
          <LoadingState
            message={viewState.hasActiveFilters ? 'Searching recipes...' : 'Loading recipes...'}
            testID="home-loading-state"
          />
        </View>
      );
    }

    if (viewState.status === 'error') {
      return (
        <View style={styles.centeredState}>
          <ErrorState
            title="Unable to load recipes"
            message="Check your internet connection and try again."
            iconName="wifi-off"
            retryLabel="Try Again"
            onRetry={() => {
              void refetchActiveQueries();
            }}
            testID="home-error-state"
          />
        </View>
      );
    }

    if (viewState.status === 'no_results') {
      return (
        <View style={styles.centeredState}>
          <EmptyState
            title="No matching recipes"
            message={noResultsMessage}
            iconName="search"
            actionLabel="Clear Search & Filters"
            onAction={handleResetFilters}
            testID="home-no-results-state"
          />
        </View>
      );
    }

    if (viewState.status === 'empty_default') {
      return (
        <View style={styles.centeredState}>
          <EmptyState
            title="No recipes available right now"
            message="Pull to refresh or tap below to check for recipes again."
            iconName="book-open"
            actionLabel="Refresh"
            onAction={() => {
              void refetchActiveQueries();
            }}
            testID="home-empty-state"
          />
        </View>
      );
    }

    return (
      <FlatList
        key={numColumns}
        data={viewState.recipes}
        keyExtractor={(item) => item.mealId}
        renderItem={renderItem}
        numColumns={numColumns}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ListHeaderComponent={
          <View style={styles.sectionHeaderWrap}>
            <SectionHeader
              title={viewState.sectionTitle}
              meta={resultMeta}
              metaTestID="home-results-count"
            />
          </View>
        }
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={numColumns === 2 ? styles.columnWrapper : undefined}
        ItemSeparatorComponent={ListItemSeparator}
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
    );
  };

  return (
    <ScreenContainer padded={false} edges={['top', 'left', 'right']}>
      <View style={styles.fixedHeader}>
        <View style={styles.topRow}>
          <Text style={styles.wordmark} accessibilityRole="header">
            Crave<Text style={styles.wordmarkAccent}>Up</Text>
          </Text>
          {displayProfile.firstName ? (
            <Text style={styles.greeting} numberOfLines={1} testID="home-user-greeting">
              Hi, {displayProfile.firstName}
            </Text>
          ) : null}
        </View>

        <Text style={styles.heading} accessibilityRole="header">
          What are you craving?
        </Text>

        <SearchBar
          value={rawQuery}
          onChangeText={setRawQuery}
          onClear={clearSearch}
          isSearching={viewState.isPendingSearch}
          testID="home-search-input"
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.chipStripContent}
          style={styles.chipStrip}
          testID="home-category-chips"
        >
          {categoryChips.map((category) => (
            <FilterChip
              key={category}
              label={category}
              selected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
              testID={`category-chip-${category}`}
            />
          ))}
        </ScrollView>

        {viewState.showRefreshErrorBanner ? (
          <InlineBanner
            tone="error"
            iconName="wifi-off"
            message="Unable to refresh recipes. Showing previously loaded dishes."
          />
        ) : null}

        {persistenceError ? (
          <InlineBanner
            tone="error"
            message={persistenceError}
            onDismiss={() => dispatch(dismissPersistenceError())}
            dismissLabel="Dismiss error"
          />
        ) : null}
      </View>

      <View style={styles.body}>{renderBody()}</View>
    </ScreenContainer>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    fixedHeader: {
      paddingHorizontal: theme.spacing.screenPaddingHorizontal,
      paddingTop: theme.spacing.base,
      paddingBottom: theme.spacing.sm,
      gap: theme.spacing.md,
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
      flexShrink: 1,
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
    },
    heading: {
      ...theme.typography.h1,
      color: theme.colors.textPrimary,
    },
    chipStrip: {
      marginHorizontal: -theme.spacing.screenPaddingHorizontal,
    },
    chipStripContent: {
      paddingHorizontal: theme.spacing.screenPaddingHorizontal,
      gap: theme.spacing.sm,
    },
    body: {
      flex: 1,
    },
    centeredState: {
      flex: 1,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.screenPaddingHorizontal,
      paddingBottom: theme.spacing.xl,
    },
    listContent: {
      paddingHorizontal: theme.spacing.screenPaddingHorizontal,
      paddingTop: theme.spacing.xs,
      paddingBottom: theme.spacing.lg,
    },
    sectionHeaderWrap: {
      marginBottom: theme.spacing.md,
    },
    columnWrapper: {
      gap: theme.spacing.cardGap,
    },
  });
