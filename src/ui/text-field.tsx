import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { colors, fontSize, radius, spacing, touchTarget } from './theme';

type TextFieldProps = Omit<TextInputProps, 'style' | 'accessibilityLabel'> & { label: string };

export function TextField({ label, multiline, ...inputProps }: TextFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...inputProps}
        accessibilityLabel={label}
        multiline={multiline}
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs },
  label: { color: colors.text, fontSize: fontSize.body },
  input: {
    minHeight: touchTarget,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius,
    color: colors.text,
    fontSize: fontSize.body,
  },
  multiline: { minHeight: touchTarget * 2, textAlignVertical: 'top' },
});
