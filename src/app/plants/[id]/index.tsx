import { router, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { JournalEntryRow } from '@/features/journal/journal-entry-row';
import { useEntries } from '@/features/journal/use-entries';
import { useDescribeLastWatering } from '@/features/journal/use-last-watering';
import { useLanguage } from '@/features/language/use-language';
import { usePlant } from '@/features/plants/use-plant';
import type { JournalEntry } from '@/model/journal';
import type { Plant } from '@/model/plant';
import { Button } from '@/ui/button';
import { Footer } from '@/ui/footer';
import { GlowScreen } from '@/ui/glow-screen';
import { Icon } from '@/ui/icon';
import { Message } from '@/ui/message';
import { SquareButton } from '@/ui/square-button';
import { spacing, textStyles } from '@/ui/theme';
import { themed, useColors } from '@/ui/use-theme';

export default function PlantProfileScreen() {
  const styles = useStyles();
  const { texts } = useLanguage();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: plant, error: plantError } = usePlant(id);
  const { data: entries, error: entriesError } = useEntries(id);

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <GlowScreen>
      <View style={styles.bar}>
        <SquareButton icon="back" label={texts.back} onPress={goBack} />
      </View>
      {plantError || entriesError ? (
        <Message title={texts.plantNotLoaded} body={texts.restartToTryAgain} />
      ) : plant === null ? (
        <Message title={texts.plantMissing} />
      ) : (
        plant && entries && <Journal plant={plant} entries={entries} />
      )}
    </GlowScreen>
  );
}

function Journal({ plant, entries }: { plant: Plant; entries: JournalEntry[] }) {
  const styles = useStyles();
  const colors = useColors();
  const { texts } = useLanguage();
  const insets = useSafeAreaInsets();
  const lastWatering = useDescribeLastWatering()(plant.lastWatering);

  return (
    <>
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
            <View style={styles.watering}>
              <Icon name="drop" color={colors.water} size={18} />
              <Text style={styles.detail}>{lastWatering.full}</Text>
            </View>
          </View>
        }
        ListEmptyComponent={<Message title={texts.noEntriesYet} body={texts.noEntriesYetHint} />}
        renderItem={({ item, index }) => (
          <JournalEntryRow
            entry={item}
            isFirst={index === 0}
            isLast={index === entries.length - 1}
          />
        )}
      />
      <Footer bottomInset={insets.bottom}>
        <Button
          title={texts.addEntry}
          icon="plus"
          onPress={() =>
            router.push({ pathname: '/plants/[id]/add-entry', params: { id: plant.id } })
          }
        />
      </Footer>
    </>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    bar: { flexDirection: 'row', paddingTop: 14, paddingHorizontal: spacing.md },
    list: { flex: 1 },
    content: { flexGrow: 1, paddingBottom: spacing.lg },
    header: { gap: spacing.xs, paddingVertical: 16, paddingHorizontal: spacing.md },
    name: { ...textStyles.title, color: colors.text },
    watering: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    detail: { ...textStyles.note, flexShrink: 1, color: colors.text },
  }),
);
