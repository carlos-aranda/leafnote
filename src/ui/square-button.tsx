import { Pressable, StyleSheet } from 'react-native';

import { Icon, type IconName } from './icon';
import { radius, touchTarget } from './theme';
import { themed, useColors } from './use-theme';

type SquareButtonProps = {
  icon: IconName;
  /** Read aloud by screen readers, because the button has no visible text. */
  label: string;
  onPress: () => void;
};

export function SquareButton({ icon, label, onPress }: SquareButtonProps) {
  const styles = useStyles();
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Icon name={icon} color={colors.text} />
    </Pressable>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    button: {
      width: touchTarget,
      height: touchTarget,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.input,
      borderBottomWidth: 3,
      borderBottomColor: colors.cardEdge,
      backgroundColor: colors.card,
    },
    pressed: { opacity: 0.6 },
  }),
);
