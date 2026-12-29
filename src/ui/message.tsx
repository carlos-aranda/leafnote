import { StyleSheet, Text, View } from 'react-native';

import { spacing, textStyles } from './theme';
import { themed } from './use-theme';

type MessageProps = { title: string; body?: string };

/** Fills a screen that has nothing else to show, such as an empty list. */
export function Message({ title, body }: MessageProps) {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {body && <Text style={styles.body}>{body}</Text>}
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      padding: spacing.lg,
    },
    title: { ...textStyles.heading, color: colors.text, textAlign: 'center' },
    body: { ...textStyles.body, color: colors.textMuted, textAlign: 'center' },
  }),
);
