import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { radius, spacing, textStyles } from './theme';
import { themed } from './use-theme';

type CardProps = { title: string; text: string; children?: ReactNode };

/** A titled block with a solid lower edge, like a tile. */
export function Card({ title, text, children }: CardProps) {
  const styles = useStyles();
  return (
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.text}>{text}</Text>
      {children}
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    card: {
      gap: spacing.xs,
      padding: 16,
      borderRadius: radius.card,
      borderBottomWidth: 3,
      borderBottomColor: colors.cardEdge,
      backgroundColor: colors.card,
    },
    title: { ...textStyles.heading, color: colors.text },
    text: { ...textStyles.note, color: colors.textMuted },
  }),
);
