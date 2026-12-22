import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { listPlants } from '@/db/plants';
import { useQuery } from '@/db/use-query';
import { Button } from '@/ui/button';
import { Message } from '@/ui/message';
import { colors, fontSize, spacing, touchTarget } from '@/ui/theme';

import { describeLastWatering } from './last-watering';

type PlantListProps = {
  selectedId?: string;
  onSelect: (id: string) => void;
  onAdd: () => void;
};

export function PlantList({ selectedId, onSelect, onAdd }: PlantListProps) {
  const insets = useSafeAreaInsets();
  const { data: plants, error } = useQuery(listPlants);

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={plants}
        keyExtractor={(plant) => plant.id}
        ListEmptyComponent={
          error ? (
            <Message title="Your plants could not be loaded" body="Restart LeafNote to try again." />
          ) : plants ? (
            <Message title="No plants yet" body="Add your first plant to start its journal." />
          ) : undefined
        }
        renderItem={({ item }) => {
          const selected = item.id === selectedId;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onSelect(item.id)}
              style={({ pressed }) => [styles.row, (selected || pressed) && styles.highlighted]}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.detail}>{describeLastWatering(item.lastWatering)}</Text>
            </Pressable>
          );
        }}
      />
      <View style={[styles.footer, { paddingBottom: spacing.sm + insets.bottom }]}>
        <Text style={styles.notice}>
          Your journal is stored only on this device. Uninstalling LeafNote or clearing its storage
          can erase it.
        </Text>
        <Button title="Add plant" onPress={onAdd} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { flex: 1 },
  content: { flexGrow: 1 },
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
  detail: { color: colors.textMuted, fontSize: fontSize.small },
  footer: {
    gap: spacing.sm,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  notice: { color: colors.textMuted, fontSize: fontSize.small },
});
