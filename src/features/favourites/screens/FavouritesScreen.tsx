import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { MainTabScreenProps } from '../../../navigation/types';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';

const SAMPLE_FAVOURITE_MEAL_ID = '52772';

export function FavouritesScreen({ navigation }: MainTabScreenProps<'Favourites'>) {
  return (
    <ScreenContainer scrollable edges={['top', 'left', 'right']}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.heading} accessibilityRole="header">
            Your favourites
          </Text>
          <Text style={styles.subtitle}>Saved recipes ready whenever you cook.</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Sample Details Route Check
          </Text>
          <Pressable
            onPress={() =>
              navigation.navigate('RecipeDetails', { mealId: SAMPLE_FAVOURITE_MEAL_ID })
            }
            accessibilityRole="button"
            accessibilityLabel="Open sample favourite recipe details"
            testID="favourites-preview-recipe-52772"
            style={({ pressed }) => [styles.previewCard, pressed && styles.previewCardPressed]}
          >
            <View style={styles.iconBox}>
              <Feather
                name="heart"
                size={theme.sizes.iconSupporting}
                color={theme.colors.favouriteActive}
                accessible={false}
                importantForAccessibility="no"
              />
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>Sample Saved Recipe (Preview)</Text>
              <Text style={styles.cardSubtitle}>
                Opens RecipeDetails with mealId: {SAMPLE_FAVOURITE_MEAL_ID} and returns to
                Favourites.
              </Text>
            </View>
            <Feather
              name="chevron-right"
              size={theme.sizes.iconSupporting}
              color={theme.colors.textSecondary}
              accessible={false}
              importantForAccessibility="no"
            />
          </Pressable>
        </View>

        <EmptyState
          title="No persisted favourites yet"
          message="Redux favourites state and user-scoped AsyncStorage persistence will be connected in Phase 08."
          iconName="heart"
          actionLabel="Explore recipes"
          onAction={() => navigation.navigate('Home')}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: theme.spacing.sectionSpacing,
    paddingBottom: theme.spacing.lg,
  },
  header: {
    gap: theme.spacing.xs,
  },
  heading: {
    ...theme.typography.h1,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  section: {
    gap: theme.spacing.cardGap,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    minHeight: theme.sizes.touchTargetMin,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    padding: theme.spacing.md,
  },
  previewCardPressed: {
    backgroundColor: theme.colors.surfaceSubtle,
  },
  iconBox: {
    width: theme.sizes.touchTargetMin,
    height: theme.sizes.touchTargetMin,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.surfaceSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  cardTitle: {
    ...theme.typography.cardTitle,
    color: theme.colors.textPrimary,
  },
  cardSubtitle: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
});
