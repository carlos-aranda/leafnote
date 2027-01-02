import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '@/features/language/use-language';
import type { EntryType } from '@/model/journal';
import { Icon } from '@/ui/icon';
import { radius, textStyles } from '@/ui/theme';
import { themed, useColors } from '@/ui/use-theme';

import { entryLooks } from './entry-looks';

/** The types to choose from, in the order they appear. */
const options: EntryType[] = ['watering', 'repotting'];

type EntryTypePickerProps = { selected: EntryType; onSelect: (entryType: EntryType) => void };

/** Shows the selected type. Tapping it opens the list of all types in its place. */
export function EntryTypePicker({ selected, onSelect }: EntryTypePickerProps) {
  const styles = useStyles();
  const colors = useColors();
  const { texts } = useLanguage();
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${texts.entryType}: ${texts.entryTypes[selected]}`}
        accessibilityState={{ expanded: false }}
        onPress={() => setOpen(true)}
        style={[styles.card, styles.row]}>
        <TypeName entryType={selected} />
        <Text style={styles.change}>{texts.change}</Text>
        <Icon name="down" color={colors.textMuted} size={20} />
      </Pressable>
    );
  }

  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={texts.entryType} style={styles.card}>
      {options.map((entryType, index) => (
        <Pressable
          key={entryType}
          accessibilityRole="radio"
          accessibilityState={{ checked: entryType === selected }}
          onPress={() => {
            onSelect(entryType);
            setOpen(false);
          }}
          style={[styles.row, index > 0 && styles.divided]}>
          <TypeName entryType={entryType} />
          {entryType === selected && <Icon name="check" color={colors.accent} size={20} />}
        </Pressable>
      ))}
    </View>
  );
}

function TypeName({ entryType }: { entryType: EntryType }) {
  const styles = useStyles();
  const colors = useColors();
  const { texts } = useLanguage();
  const look = entryLooks[entryType];

  return (
    <>
      <Icon name={look.icon} color={colors[look.color]} size={22} />
      <Text style={styles.name}>{texts.entryTypes[entryType]}</Text>
    </>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    card: {
      paddingHorizontal: 14,
      borderRadius: radius.input,
      borderBottomWidth: 3,
      borderBottomColor: colors.cardEdge,
      backgroundColor: colors.card,
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56 },
    divided: { borderTopWidth: 1, borderTopColor: colors.line },
    name: { ...textStyles.bodyStrong, flex: 1, color: colors.text },
    change: { ...textStyles.small, color: colors.textMuted },
  }),
);
