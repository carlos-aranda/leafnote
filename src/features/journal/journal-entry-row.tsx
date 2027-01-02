import { StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '@/features/language/use-language';
import type { JournalEntry } from '@/model/journal';
import { Icon } from '@/ui/icon';
import { radius, spacing, textStyles } from '@/ui/theme';
import { themed, useColors } from '@/ui/use-theme';

import { entryLooks } from './entry-looks';
import { formatDayAndTime } from './format-time';

type JournalEntryRowProps = { entry: JournalEntry; isFirst: boolean; isLast: boolean };

/** The rows of a journal join into one card, so the first and last ones have round corners. */
export function JournalEntryRow({ entry, isFirst, isLast }: JournalEntryRowProps) {
  const styles = useStyles();
  const colors = useColors();
  const { language, texts } = useLanguage();
  const look = entryLooks[entry.entryType];

  return (
    <View style={[styles.row, isFirst && styles.first, isLast && styles.last]}>
      <View style={[styles.content, !isFirst && styles.divided]}>
        <View style={styles.icon}>
          <Icon name={look.icon} color={colors[look.color]} size={22} />
        </View>
        <View style={styles.texts}>
          <View style={styles.heading}>
            <Text style={styles.type}>{texts.entryTypes[entry.entryType]}</Text>
            <Text style={styles.time}>{formatDayAndTime(entry, language)}</Text>
          </View>
          {entry.note && <Text style={styles.note}>{entry.note}</Text>}
        </View>
      </View>
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    row: { marginHorizontal: spacing.md, paddingHorizontal: 14, backgroundColor: colors.card },
    first: { borderTopLeftRadius: radius.card, borderTopRightRadius: radius.card },
    last: {
      borderBottomLeftRadius: radius.card,
      borderBottomRightRadius: radius.card,
      borderBottomWidth: 3,
      borderBottomColor: colors.cardEdge,
    },
    content: { flexDirection: 'row', gap: 12, paddingVertical: 12 },
    divided: { borderTopWidth: 1, borderTopColor: colors.line },
    icon: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.picture,
      backgroundColor: colors.iconTile,
    },
    texts: { flex: 1, justifyContent: 'center', gap: 2 },
    heading: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      columnGap: spacing.sm,
    },
    type: { ...textStyles.bodyStrong, color: colors.text },
    time: { ...textStyles.small, color: colors.textMuted },
    note: { ...textStyles.note, color: colors.textMuted },
  }),
);
