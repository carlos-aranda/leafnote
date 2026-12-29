import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { radius, spacing, textStyles, touchTarget } from './theme';
import { themed, useColors } from './use-theme';

type TextFieldProps = Omit<TextInputProps, 'style' | 'accessibilityLabel'> & { label: string };

export function TextField({ label, multiline, ...inputProps }: TextFieldProps) {
  const styles = useStyles();
  const colors = useColors();
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...inputProps}
        accessibilityLabel={label}
        multiline={multiline}
        placeholderTextColor={colors.textMuted}
        selectionColor={colors.accent}
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    field: { gap: spacing.xs },
    label: { ...textStyles.bodyStrong, color: colors.text },
    input: {
      minHeight: touchTarget,
      padding: spacing.sm,
      borderWidth: 1,
      borderColor: colors.inputBorder,
      borderRadius: radius.input,
      backgroundColor: colors.card,
      ...textStyles.body,
      color: colors.text,
    },
    multiline: { minHeight: touchTarget * 2, textAlignVertical: 'top' },
  }),
);
