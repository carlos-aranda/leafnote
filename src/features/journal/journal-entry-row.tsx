import { StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '@/features/language/use-language';
import type { EntryType, JournalEntry } from '@/model/journal';
import { spacing, textStyles } from '@/ui/theme';
import { themed } from '@/ui/use-theme';

import { formatDayAndTime } from './format-time';

export function JournalEntryRow({ entry }: { entry: JournalEntry }) {
  const styles = useStyles();
  const { language, texts } = useLanguage();
  const entryNames: Record<EntryType, string> = { watering: texts.watering };

  return (
    <View style={styles.row}>
      <Text style={styles.type}>{entryNames[entry.type]}</Text>
      <Text style={styles.time}>{formatDayAndTime(entry, language)}</Text>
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
