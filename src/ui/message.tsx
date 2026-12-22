import { StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from './theme';

type MessageProps = { title: string; body?: string };

/** Fills a screen that has nothing else to show, such as an empty list. */
export function Message({ title, body }: MessageProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {body && <Text style={styles.body}>{body}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.lg,
  },
  title: { color: colors.text, fontSize: fontSize.body, fontWeight: '600', textAlign: 'center' },
  body: { color: colors.textMuted, fontSize: fontSize.body, textAlign: 'center' },
});
