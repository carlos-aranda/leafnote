import { StyleSheet, Text, View } from 'react-native';

import type { EntryType, JournalEntry } from '@/model/journal';
import { spacing, textStyles } from '@/ui/theme';
import { themed } from '@/ui/use-theme';

import { formatEntryTime } from './format-time';

const entryNames: Record<EntryType, string> = { watering: 'Watering' };

export function JournalEntryRow({ entry }: { entry: JournalEntry }) {
  const styles = useStyles();
  return (
    <View style={styles.row}>
      <Text style={styles.type}>{entryNames[entry.type]}</Text>
      <Text style={styles.time}>{formatEntryTime(entry)}</Text>
      {entry.note && <Text style={styles.note}>{entry.note}</Text>}
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    row: {
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.line,
    },
    type: { ...textStyles.bodyStrong, color: colors.text },
    time: { ...textStyles.small, color: colors.textMuted },
    note: { ...textStyles.note, color: colors.text },
  }),
);
