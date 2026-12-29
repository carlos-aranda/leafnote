import { StyleSheet, Text, View } from 'react-native';

import type { EntryType, JournalEntry } from '@/model/journal';
import { colors, fontSize, spacing } from '@/ui/theme';

import { formatEntryTime } from './format-time';

const entryNames: Record<EntryType, string> = { watering: 'Watering' };

export function JournalEntryRow({ entry }: { entry: JournalEntry }) {
  return (
    <View style={styles.row}>
      <Text style={styles.type}>{entryNames[entry.type]}</Text>
      <Text style={styles.time}>{formatEntryTime(entry)}</Text>
      {entry.note && <Text style={styles.note}>{entry.note}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  type: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
  time: { color: colors.textMuted, fontSize: fontSize.small },
  note: { color: colors.text, fontSize: fontSize.body },
});
