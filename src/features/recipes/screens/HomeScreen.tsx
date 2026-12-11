import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppSelector } from '../../../app/hooks';
import type { MainTabScreenProps } from '../../../navigation/types';
import { ScreenContainer } from '../../../shared/components/ScreenContainer';
import { theme } from '../../../shared/theme/theme';

const SAMPLE_PREVIEW_RECIPES = [
  {
    mealId: '52772',
    title: 'Sample Preview Recipe A',
    subtitle: 'Sample mealId: 52772 (Phase 04 navigation preview)',
  },
  {
    mealId: '52959',
    title: 'Sample Preview Recipe B',
    subtitle: 'Sample mealId: 52959 (Phase 04 navigation preview)',
  },
] as const;

export function HomeScreen({ navigation }: MainTabScreenProps<'Home'>) {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <ScreenContainer scrollable edges={['top', 'left', 'right']}>
      <View style={styles.content}>
        <View style={styles.header}>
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
          <Text style={styles.subtitle}>
            Recipe discovery, debounced Smart Search, and category chips will be connected in Phase
            06.
          </Text>
        </View>

        <View style={styles.noticeCard}>
          <Feather
            name="info"
            size={theme.sizes.iconSupporting}
            color={theme.colors.textSecondary}
            accessible={false}
            importantForAccessibility="no"
          />
          <Text style={styles.noticeText}>
            <Text style={styles.noticeBold}>Navigation Preview Only: </Text>
            Select a sample item below to test typed RecipeDetails navigation passing only{' '}
            <Text style={styles.noticeBold}>mealId</Text>.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Sample Navigation Items
          </Text>
          {SAMPLE_PREVIEW_RECIPES.map((item) => (
            <Pressable
              key={item.mealId}
              onPress={() => navigation.navigate('RecipeDetails', { mealId: item.mealId })}
              accessibilityRole="button"
              accessibilityLabel={`Open ${item.title} details`}
              testID={`home-preview-recipe-${item.mealId}`}
              style={({ pressed }) => [styles.previewCard, pressed && styles.previewCardPressed]}
            >
              <View style={styles.cardThumbnail}>
                <Feather
                  name="image"
                  size={theme.sizes.iconStandard}
                  color={theme.colors.textSecondary}
                  accessible={false}
                  importantForAccessibility="no"
                />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>
              <Feather
                name="chevron-right"
                size={theme.sizes.iconSupporting}
                color={theme.colors.textSecondary}
                accessible={false}
                importantForAccessibility="no"
              />
            </Pressable>
          ))}
        </View>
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  greeting: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  wordmark: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
  },
  wordmarkAccent: {
    color: theme.colors.primary,
  },
  heading: {
    ...theme.typography.h1,
    color: theme.colors.textPrimary,
    marginTop: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    padding: theme.spacing.base,
  },
  noticeText: {
    flex: 1,
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  noticeBold: {
    fontWeight: '600',
    color: theme.colors.textPrimary,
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
  cardThumbnail: {
    width: 56,
    height: 56,
    borderRadius: theme.radii.input,
    backgroundColor: theme.colors.imagePlaceholder,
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
