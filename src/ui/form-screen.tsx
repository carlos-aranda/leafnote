import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from './theme';
import { useBottomSpace } from './use-bottom-space';

type FormScreenProps = {
  children: ReactNode;
  footer: ReactNode;
  /** Shown next to the footer, where it stays visible above the keyboard. */
  error?: string;
};

/** Scrolls the fields while keeping the footer (the Save button) above the keyboard. */
export function FormScreen({ children, footer, error }: FormScreenProps) {
  const paddingBottom = useBottomSpace();

  return (
    <View style={[styles.screen, { paddingBottom }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      <View style={styles.footer}>
        {error && (
          <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
            {error}
          </Text>
        )}
        {footer}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: spacing.md, gap: spacing.md },
  footer: {
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  error: { color: colors.error, fontSize: fontSize.body },
});
