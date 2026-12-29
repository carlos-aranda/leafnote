import { StyleSheet, Text, View } from 'react-native';

import { formatToday } from '@/features/journal/format-time';
import { useLanguage } from '@/features/language/use-language';
import { AppIcon } from '@/ui/app-icon';
import { SquareButton } from '@/ui/square-button';
import { spacing, textStyles } from '@/ui/theme';
import { useNow } from '@/ui/use-now';
import { themed } from '@/ui/use-theme';

/** Leave out `onAdd` to hide the button. */
export function HomeHeader({ onAdd }: { onAdd?: () => void }) {
  const styles = useStyles();
  const { language, texts } = useLanguage();
  const now = useNow();

  return (
    <View style={styles.header}>
      <AppIcon size={54} />
      <View style={styles.names}>
        <Text
          accessibilityRole="header"
          adjustsFontSizeToFit
          numberOfLines={1}
          style={styles.appName}>
          LeafNote
        </Text>
        <Text style={styles.date}>{formatToday(now, language)}</Text>
      </View>
      {onAdd && <SquareButton icon="plus" label={texts.addPlant} onPress={onAdd} />}
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 16,
      paddingHorizontal: spacing.md,
    },
    names: { flex: 1 },
    appName: { ...textStyles.appName, color: colors.text },
    date: { ...textStyles.small, color: colors.textMuted },
  }),
);
