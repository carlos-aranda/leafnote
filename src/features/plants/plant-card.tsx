import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useDescribeLastWatering } from '@/features/journal/use-last-watering';
import type { Plant } from '@/model/plant';
import { Icon } from '@/ui/icon';
import { radius, spacing, textStyles } from '@/ui/theme';
import { themed, useColors } from '@/ui/use-theme';

type PlantCardProps = { plant: Plant; width: number; onPress: () => void };

export function PlantCard({ plant, width, onPress }: PlantCardProps) {
  const styles = useStyles();
  const colors = useColors();
  const lastWatering = useDescribeLastWatering()(plant.lastWatering);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${plant.name}. ${lastWatering.full}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, { width }, pressed && styles.pressed]}>
      {/* Photos will go here. */}
      <View style={styles.picture}>
        <Icon name="plant" color={colors.growth} size={44} />
      </View>
      <View style={styles.description}>
        <Text style={styles.name}>{plant.name}</Text>
        <View style={styles.watering}>
          <Icon name="drop" color={colors.water} size={16} />
          <Text style={styles.days}>{lastWatering.short}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    card: {
      padding: 6,
      paddingBottom: 10,
      borderRadius: radius.card,
      borderBottomWidth: 3,
      borderBottomColor: colors.cardEdge,
      backgroundColor: colors.card,
    },
    pressed: { opacity: 0.6 },
    picture: {
      height: 104,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.picture,
      backgroundColor: colors.iconTile,
    },
    description: { gap: spacing.xs, paddingTop: spacing.sm, paddingHorizontal: 6 },
    name: { ...textStyles.cardTitle, color: colors.text },
    watering: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    days: { ...textStyles.small, flexShrink: 1, color: colors.text },
  }),
);
