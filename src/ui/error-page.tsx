import { StyleSheet, Text, View } from 'react-native';

import { Button } from './button';
import { spacing, textStyles } from './theme';
import { themed } from './use-theme';

type ErrorPageProps = { title: string; body: string; retryLabel: string; onRetry: () => void };

/** Replaces the whole app when it cannot continue. */
export function ErrorPage({ title, body, retryLabel, onRetry }: ErrorPageProps) {
  const styles = useStyles();
  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.body}>{body}</Text>
      <Button title={retryLabel} onPress={onRetry} />
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      justifyContent: 'center',
      gap: spacing.md,
      padding: spacing.lg,
      backgroundColor: colors.background,
    },
    title: { ...textStyles.heading, color: colors.text },
    body: { ...textStyles.body, color: colors.text },
  }),
);
