import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '@/features/language/use-language';
import type { EntryType } from '@/model/journal';
import { Icon } from '@/ui/icon';
import { radius, spacing, textStyles } from '@/ui/theme';
import { themed, useColors } from '@/ui/use-theme';

import { entryLooks } from './entry-looks';

/** The tiles, in the order they appear. */
const options: EntryType[] = ['watering', 'repotting'];

type EntryTypePickerProps = { selected: EntryType; onSelect: (entryType: EntryType) => void };

export function EntryTypePicker({ selected, onSelect }: EntryTypePickerProps) {
  const styles = useStyles();
  const colors = useColors();
  const { texts } = useLanguage();

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={texts.entryType}
      style={styles.options}>
      {options.map((entryType) => {
        const isSelected = entryType === selected;
        const look = entryLooks[entryType];
        return (
          <Pressable
            key={entryType}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            onPress={() => onSelect(entryType)}
            style={[styles.tile, isSelected && styles.selectedTile]}>
            <Icon name={look.icon} color={isSelected ? colors.onAccent : colors[look.color]} />
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>
              {texts.entryTypes[entryType]}
            </Text>
            {isSelected && (
              <View style={styles.check}>
                <Icon name="check" color={colors.onAccent} size={16} />
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    // Three per row. The maximum keeps a last row with fewer tiles from stretching.
    tile: {
      flexBasis: '30%',
      flexGrow: 1,
      maxWidth: '32%',
      minHeight: 84,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      padding: spacing.sm,
      borderRadius: radius.input,
      borderBottomWidth: 3,
      borderBottomColor: colors.cardEdge,
      backgroundColor: colors.card,
    },
    selectedTile: { backgroundColor: colors.accent, borderBottomColor: colors.accent },
    label: { ...textStyles.label, color: colors.text, textAlign: 'center' },
    selectedLabel: { color: colors.onAccent },
    check: { position: 'absolute', top: 6, right: 6 },
  }),
);
