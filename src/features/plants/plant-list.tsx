import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { listPlants } from '@/db/plants';
import { useQuery } from '@/db/use-query';
import { describeLastWatering } from '@/features/journal/format-time';
import { Button } from '@/ui/button';
import { Footer } from '@/ui/footer';
import { Message } from '@/ui/message';
import { spacing, textStyles, touchTarget } from '@/ui/theme';
import { themed } from '@/ui/use-theme';

type PlantListProps = {
  onSelect: (id: string) => void;
  onAdd: () => void;
};

export function PlantList({ onSelect, onAdd }: PlantListProps) {
  const styles = useStyles();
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
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => onSelect(item.id)}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.detail}>{describeLastWatering(item.lastWatering)}</Text>
          </Pressable>
        )}
      />
      <Footer bottomInset={insets.bottom}>
        <Text style={styles.notice}>
          Your journal is stored only on this device. Uninstalling LeafNote or clearing its storage
          can erase it.
        </Text>
        <Button title="Add plant" onPress={onAdd} />
      </Footer>
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    container: { flex: 1 },
    list: { flex: 1 },
    content: { flexGrow: 1 },
    row: {
      minHeight: touchTarget,
      justifyContent: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.line,
    },
    pressed: { backgroundColor: colors.card },
    name: { ...textStyles.cardTitle, color: colors.text },
    detail: { ...textStyles.small, color: colors.textMuted },
    notice: { ...textStyles.small, color: colors.textMuted },
  }),
);
