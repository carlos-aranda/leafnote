import type { ColorValue } from 'react-native';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Icon, type IconName } from './icon';
import { radius, textStyles } from './theme';
import { themed, useColors } from './use-theme';

type ChoiceRowProps = {
  /** What is being chosen. Only spoken, together with the value. */
  label: string;
  value: string;
  icon: IconName;
  iconColor: ColorValue;
  /** Such as "Change". */
  action: string;
  onPress: () => void;
};

/** A field of a form that shows the current choice. Tapping it lets the user choose again. */
export function ChoiceRow({ label, value, icon, iconColor, action, onPress }: ChoiceRowProps) {
  const styles = useStyles();
  const colors = useColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}`}
      onPress={onPress}
      style={styles.row}>
      <Icon name={icon} color={iconColor} size={22} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.action}>{action}</Text>
      <Icon name="down" color={colors.textMuted} size={20} />
    </Pressable>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      minHeight: 56,
      paddingHorizontal: 14,
      borderRadius: radius.input,
      borderBottomWidth: 3,
      borderBottomColor: colors.cardEdge,
      backgroundColor: colors.card,
    },
    value: { ...textStyles.bodyStrong, flex: 1, color: colors.text },
    action: { ...textStyles.small, color: colors.textMuted },
  }),
);
