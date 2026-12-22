import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fontSize, spacing, touchTarget } from '@/ui/theme';

import { placeholderPlants } from './placeholder-plants';

type PlantListProps = {
  selectedId?: string;
  onSelect: (id: string) => void;
};

export function PlantList({ selectedId, onSelect }: PlantListProps) {
  const insets = useSafeAreaInsets();

  return (
    <FlatList
      data={placeholderPlants}
      keyExtractor={(plant) => plant.id}
      contentContainerStyle={{ paddingBottom: insets.bottom }}
      renderItem={({ item }) => {
        const selected = item.id === selectedId;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onSelect(item.id)}
            style={({ pressed }) => [styles.row, (selected || pressed) && styles.highlighted]}>
            <Text style={styles.name}>{item.name}</Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: touchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  highlighted: { backgroundColor: colors.selected },
  name: { color: colors.text, fontSize: fontSize.body },
});
