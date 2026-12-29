import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Footer } from './footer';
import { spacing, textStyles } from './theme';
import { useBottomSpace } from './use-bottom-space';
import { themed } from './use-theme';

type FormScreenProps = {
  children: ReactNode;
  footer: ReactNode;
  /** Shown next to the footer, where it stays visible above the keyboard. */
  error?: string;
};

/** Scrolls the fields while keeping the footer (the Save button) above the keyboard. */
export function FormScreen({ children, footer, error }: FormScreenProps) {
  const styles = useStyles();
  const paddingBottom = useBottomSpace();

  return (
    <View style={[styles.screen, { paddingBottom }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      <Footer>
        {error && (
          <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
            {error}
          </Text>
        )}
        {footer}
      </Footer>
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    scroll: { flex: 1 },
    content: { padding: spacing.md, gap: spacing.md },
    error: { ...textStyles.body, color: colors.error },
  }),
);
