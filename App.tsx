import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './src/app/store';
import { AppButton } from './src/shared/components/AppButton';
import { AppTextInput } from './src/shared/components/AppTextInput';
import { EmptyState } from './src/shared/components/EmptyState';
import { ErrorState } from './src/shared/components/ErrorState';
import { LoadingState } from './src/shared/components/LoadingState';
import { ScreenContainer } from './src/shared/components/ScreenContainer';
import { theme } from './src/shared/theme/theme';

function FoundationPreview() {
  const [sampleInput, setSampleInput] = useState('');
  const [statusMessage, setStatusMessage] = useState('Redux Provider & UI Foundation Ready');

  return (
    <ScreenContainer scrollable keyboardAware>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.wordmark}>
            Crave<Text style={styles.wordmarkAccent}>Up</Text>
          </Text>
          <Text style={styles.tagline}>Discover. Cook. Enjoy.</Text>
          <Text style={styles.status}>{statusMessage}</Text>
        </View>

        <View style={styles.section}>
          <AppTextInput
            label="Sample Input"
            value={sampleInput}
            onChangeText={setSampleInput}
            placeholder="Type to verify theme & input..."
            helperText="Reusable AppTextInput with 48+ unit targets"
          />
          <AppButton
            label="Verify Primary Button"
            leftIcon="check"
            onPress={() => setStatusMessage('Primary AppButton press verified!')}
          />
          <AppButton
            label="Disabled Button"
            disabled
            onPress={() => setStatusMessage('Should not fire')}
          />
        </View>

        <View style={styles.section}>
          <LoadingState compact message="LoadingState preview..." />
          <ErrorState
            title="ErrorState Preview"
            message="Tap Retry below to verify callback wiring."
            onRetry={() => setStatusMessage('ErrorState Retry callback verified!')}
          />
          <EmptyState
            title="EmptyState Preview"
            message="Reusable empty-state card using Feather icons."
            iconName="book-open"
            actionLabel="Reset Status"
            onAction={() => setStatusMessage('Redux Provider & UI Foundation Ready')}
          />
        </View>
      </View>
      <StatusBar style="dark" />
    </ScreenContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <FoundationPreview />
      </Provider>
    </SafeAreaProvider>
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
  wordmark: {
    ...theme.typography.display,
    color: theme.colors.textPrimary,
  },
  wordmarkAccent: {
    color: theme.colors.primary,
  },
  tagline: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
  status: {
    ...theme.typography.bodySmall,
    color: theme.colors.success,
    marginTop: theme.spacing.xs,
  },
  section: {
    gap: theme.spacing.md,
  },
});
