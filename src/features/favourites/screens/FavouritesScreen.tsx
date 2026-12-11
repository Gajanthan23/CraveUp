import { useCallback, useMemo } from 'react';
import {
  FlatList,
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
import type { Theme } from '../../../shared/theme/theme';
import { spacing } from '../../../shared/theme/tokens';
import { useAppTheme, useThemedStyles } from '../../../shared/theme/useAppTheme';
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

function ListItemSeparator() {
  return <View style={separatorStyles.separator} />;
}

const separatorStyles = StyleSheet.create({
  separator: {
    height: spacing.cardGap,
  },
});

export function FavouritesScreen({ navigation }: MainTabScreenProps<'Favourites'>) {
  const theme = useAppTheme();
  const styles = useThemedStyles(createStyles);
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
  const twoColumnCardWidth = useMemo(
    () => (width - theme.spacing.screenPaddingHorizontal * 2 - theme.spacing.cardGap) / 2,
    [width, theme.spacing.screenPaddingHorizontal, theme.spacing.cardGap],
  );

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

  const headerContent = (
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
        <InlineBanner
          tone="info"
          message={malformedNotice}
          onDismiss={() => dispatch(dismissMalformedNotice())}
          dismissLabel="Dismiss notice"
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
  );

  const renderItem: ListRenderItem<RecipeSummary> = useCallback(
    ({ item }) => (
      <RecipeCard
        recipe={item}
        onPress={handleOpenRecipe}
        isFavourite
        onToggleFavourite={handleRemoveFavourite}
        style={numColumns === 2 ? { width: twoColumnCardWidth } : undefined}
        testID={`favourite-card-${item.mealId}`}
      />
    ),
    [handleOpenRecipe, handleRemoveFavourite, numColumns, twoColumnCardWidth],
  );

  if (status === 'loading' || status === 'idle') {
    return (
      <ScreenContainer edges={['top', 'left', 'right']}>
        <View style={styles.stateWrapper}>
          {headerContent}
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
          {headerContent}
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
          {headerContent}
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
        ListHeaderComponent={headerContent}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={numColumns === 2 ? styles.columnWrapper : undefined}
        ItemSeparatorComponent={ListItemSeparator}
        showsVerticalScrollIndicator={false}
        testID="favourites-list"
      />
    </ScreenContainer>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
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
    columnWrapper: {
      gap: theme.spacing.cardGap,
    },
  });
