import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { colors, spacing } from './theme';
import { useBottomSpace } from './use-bottom-space';

type FormScreenProps = { children: ReactNode; footer: ReactNode };

/** Scrolls the fields while keeping the footer (the Save button) above the keyboard. */
export function FormScreen({ children, footer }: FormScreenProps) {
  const paddingBottom = useBottomSpace();

  return (
    <View style={[styles.screen, { paddingBottom }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      <View style={styles.footer}>{footer}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: spacing.md, gap: spacing.md },
  footer: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
