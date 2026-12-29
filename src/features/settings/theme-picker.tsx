import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '@/features/language/use-language';
import type { ThemeChoice } from '@/model/settings';
import { darkColors, lightColors, radius, spacing, textStyles, type Colors } from '@/ui/theme';
import { themed } from '@/ui/use-theme';

type ThemePickerProps = { selected: ThemeChoice; onSelect: (choice: ThemeChoice) => void };

export function ThemePicker({ selected, onSelect }: ThemePickerProps) {
  const styles = useStyles();
  const { texts } = useLanguage();
  const options: { choice: ThemeChoice; label: string; previews: Colors[] }[] = [
    { choice: 'automatic', label: texts.automatic, previews: [lightColors, darkColors] },
    { choice: 'light', label: texts.light, previews: [lightColors] },
    { choice: 'dark', label: texts.dark, previews: [darkColors] },
  ];

  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={texts.theme} style={styles.options}>
      {options.map(({ choice, label, previews }) => (
        <Pressable
          key={choice}
          accessibilityRole="radio"
          accessibilityState={{ checked: choice === selected }}
          onPress={() => onSelect(choice)}
          style={styles.option}>
          <View style={[styles.ring, choice === selected && styles.selected]}>
            <View style={styles.tile}>
              {previews.map((colors) => (
                <Preview key={colors.background} colors={colors} />
              ))}
            </View>
          </View>
          <Text style={styles.label}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

/** A tiny screen: background, card, and button in the colours of one theme. */
function Preview({ colors }: { colors: Colors }) {
  return (
    <View style={[previewStyles.screen, { backgroundColor: colors.background }]}>
      <View style={[previewStyles.card, { backgroundColor: colors.card }]} />
      <View style={[previewStyles.button, { backgroundColor: colors.accent }]} />
    </View>
  );
}

const previewStyles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', gap: 7, paddingHorizontal: 8 },
  card: { height: 20, borderRadius: 6 },
  button: { height: 12, borderRadius: 5 },
});

const useStyles = themed((colors) =>
  StyleSheet.create({
    options: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
    option: { flex: 1, alignItems: 'stretch', gap: spacing.xs },
    ring: {
      padding: 2,
      borderWidth: 3,
      borderColor: 'transparent',
      borderRadius: radius.input + 5,
    },
    selected: { borderColor: colors.accent },
    tile: {
      flexDirection: 'row',
      height: 64,
      borderRadius: radius.input,
      overflow: 'hidden',
    },
    label: { ...textStyles.label, color: colors.text, textAlign: 'center' },
  }),
);
