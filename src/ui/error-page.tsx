import { StyleSheet, Text, View } from 'react-native';

import { Button } from './button';
import { colors, fontSize, spacing } from './theme';

type ErrorPageProps = { title: string; body: string; onRetry: () => void };

/** Replaces the whole app when it cannot continue. */
export function ErrorPage({ title, body, onRetry }: ErrorPageProps) {
  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.body}>{body}</Text>
      <Button title="Try again" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  title: { color: colors.text, fontSize: fontSize.title, fontWeight: '600' },
  body: { color: colors.text, fontSize: fontSize.body },
});
