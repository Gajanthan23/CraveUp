import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import type { Theme } from '../theme/theme';
import { useThemedStyles } from '../theme/useAppTheme';

export type ScreenContainerProps = {
  children: ReactNode;
  scrollable?: boolean;
  keyboardAware?: boolean;
  padded?: boolean;
  edges?: Edge[];
  contentContainerStyle?: StyleProp<ViewStyle>;
  testID?: string;
};

export function ScreenContainer({
  children,
  scrollable = false,
  keyboardAware = false,
  padded = true,
  edges = ['top', 'bottom', 'left', 'right'],
  contentContainerStyle,
  testID,
}: ScreenContainerProps) {
  const styles = useThemedStyles(createStyles);
  const paddingStyle = padded ? styles.padded : undefined;

  const content = scrollable ? (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[styles.scrollContent, paddingStyle, contentContainerStyle]}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, paddingStyle, contentContainerStyle]}>{children}</View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={edges} testID={testID}>
      {keyboardAware ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    flex: {
      flex: 1,
    },
    padded: {
      paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    },
    scrollContent: {
      flexGrow: 1,
      paddingVertical: theme.spacing.base,
    },
  });
