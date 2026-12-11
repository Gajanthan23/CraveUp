import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { MainStackScreenProps } from '../../../navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';

export function RecipeDetailsScreen({ navigation, route }: MainStackScreenProps<'RecipeDetails'>) {
  const { mealId } = route.params;

  return (
    <ScreenContainer scrollable>
      <View style={styles.content}>
        <View style={styles.headerBar}>
          <Pressable
            onPress={() => navigation.goBack()}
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
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.heroPlaceholder}>
          <Feather
            name="image"
            size={theme.sizes.iconStandard}
            color={theme.colors.textSecondary}
            accessible={false}
            importantForAccessibility="no"
          />
          <Text style={styles.heroCaption}>Sample Details Layout (Phase 04 Preview)</Text>
        </View>

        <View style={styles.paramCard}>
          <Text style={styles.paramLabel}>TYPED ROUTE PARAMETER</Text>
          <Text style={styles.paramValue} testID="recipe-details-meal-id">
            mealId: {mealId}
          </Text>
          <Text style={styles.paramNote}>
            Bottom tabs are hidden on MainStack.RecipeDetails. Back navigation returns directly to
            the originating tab.
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Ingredients & Instructions
          </Text>
          <Text style={styles.sectionBody}>
            Independent TheMealDB lookup (lookup.php?i={mealId}) and ingredient normalization will
            be implemented in Phase 07.
          </Text>
        </View>

        <AppButton
          label="Back to Previous Tab"
          variant="secondary"
          leftIcon="arrow-left"
          onPress={() => navigation.goBack()}
          testID="recipe-details-back-cta"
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
  heroPlaceholder: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: theme.radii.card,
    backgroundColor: theme.colors.imagePlaceholder,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.base,
  },
  heroCaption: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  paramCard: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    padding: theme.spacing.base,
    gap: theme.spacing.sm,
  },
  paramLabel: {
    ...theme.typography.caption,
    color: theme.colors.primary,
  },
  paramValue: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
  },
  paramNote: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  sectionCard: {
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    padding: theme.spacing.base,
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
  },
  sectionBody: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
});
