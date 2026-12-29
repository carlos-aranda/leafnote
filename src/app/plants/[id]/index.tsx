import { router, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { describeLastWatering } from '@/features/journal/format-time';
import { JournalEntryRow } from '@/features/journal/journal-entry-row';
import { useEntries } from '@/features/journal/use-entries';
import { usePlant } from '@/features/plants/use-plant';
import { Button } from '@/ui/button';
import { Footer } from '@/ui/footer';
import { Message } from '@/ui/message';
import { spacing, textStyles } from '@/ui/theme';
import { themed } from '@/ui/use-theme';

export default function PlantProfileScreen() {
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { data: plant, error: plantError } = usePlant(id);
  const { data: entries, error: entriesError } = useEntries(id);

  if (plantError || entriesError) {
    return <Message title="This plant could not be loaded" body="Restart LeafNote to try again." />;
  }
  if (plant === null) return <Message title="This plant does not exist" />;
  if (!plant || !entries) return null;

  return (
    <View style={styles.screen}>
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={entries}
        keyExtractor={(entry) => entry.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.name}>
              {plant.name}
            </Text>
            <Text style={styles.detail}>{describeLastWatering(plant.lastWatering)}</Text>
          </View>
        }
        ListEmptyComponent={
          <Message title="No entries yet" body="Care you log will appear here." />
        }
        renderItem={({ item }) => <JournalEntryRow entry={item} />}
      />
      <Footer bottomInset={insets.bottom}>
        <Button
          title="Log watering"
          onPress={() => router.push({ pathname: '/plants/[id]/water', params: { id } })}
        />
      </Footer>
    </View>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    screen: { flex: 1 },
    list: { flex: 1 },
    content: { flexGrow: 1 },
    header: {
      gap: spacing.xs,
      padding: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.line,
    },
    name: { ...textStyles.title, color: colors.text },
    detail: { ...textStyles.body, color: colors.textMuted },
  }),
);
