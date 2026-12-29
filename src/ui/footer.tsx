import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { spacing } from './theme';
import { themed } from './use-theme';

type FooterProps = {
  children: ReactNode;
  /** Space for the system bar, when no parent already leaves room for it. */
  bottomInset?: number;
};

/** Keeps a screen's main action at the bottom, within reach of one hand. */
export function Footer({ children, bottomInset = 0 }: FooterProps) {
  const styles = useStyles();
  return (
    <View style={[styles.footer, { paddingBottom: spacing.sm + bottomInset }]}>{children}</View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    footer: {
      gap: spacing.sm,
      paddingTop: spacing.sm,
      paddingHorizontal: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.line,
      backgroundColor: colors.menuBar,
    },
  }),
);
