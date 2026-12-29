import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '@/features/language/use-language';
import type { LanguageChoice } from '@/model/settings';
import { radius, spacing, textStyles, touchTarget } from '@/ui/theme';
import { themed } from '@/ui/use-theme';

type LanguagePickerProps = {
  selected: LanguageChoice;
  onSelect: (choice: LanguageChoice) => void;
};

export function LanguagePicker({ selected, onSelect }: LanguagePickerProps) {
  const styles = useStyles();
  const { texts } = useLanguage();
  // Each language is named in itself, so people can always find their own.
  const options: { choice: LanguageChoice; label: string }[] = [
    { choice: 'automatic', label: texts.automatic },
    { choice: 'en', label: 'English' },
    { choice: 'es', label: 'Español' },
  ];

  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={texts.language} style={styles.options}>
      {options.map(({ choice, label }) => (
        <Pressable
          key={choice}
          accessibilityRole="radio"
          accessibilityState={{ checked: choice === selected }}
          onPress={() => onSelect(choice)}
          style={[styles.option, choice === selected && styles.selected]}>
          <Text style={styles.label}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.sm },
    option: {
      flexGrow: 1,
      minHeight: touchTarget,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.sm,
      borderWidth: 3,
      borderColor: colors.line,
      borderRadius: radius.input,
    },
    selected: { borderColor: colors.accent },
    label: { ...textStyles.label, color: colors.text },
  }),
);
