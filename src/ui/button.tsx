import { Pressable, StyleSheet, Text } from 'react-native';

import { Icon, type IconName } from './icon';
import { radius, spacing, textStyles, touchTarget } from './theme';
import { themed, useColors } from './use-theme';

type ButtonProps = {
  title: string;
  icon?: IconName;
  onPress?: () => void;
  disabled?: boolean;
};

export function Button({ title, icon, onPress, disabled = false }: ButtonProps) {
  const styles = useStyles();
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, (pressed || disabled) && styles.dimmed]}>
      {icon && <Icon name={icon} color={colors.onAccent} size={20} />}
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    button: {
      minHeight: touchTarget + 2,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.button,
      backgroundColor: colors.accent,
      flexDirection: 'row',
      gap: spacing.sm,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dimmed: { opacity: 0.6 },
    title: { ...textStyles.button, color: colors.onAccent },
  }),
);
