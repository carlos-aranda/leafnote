import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { listPlants } from '@/db/plants';
import { useQuery } from '@/db/use-query';
import { useLanguage } from '@/features/language/use-language';
import { Button } from '@/ui/button';
import { Message } from '@/ui/message';
import { spacing, textStyles } from '@/ui/theme';
import { themed } from '@/ui/use-theme';

import { HomeHeader } from './home-header';
import { PlantCard } from './plant-card';

type PlantListProps = {
  onSelect: (id: string) => void;
  onAdd: () => void;
};

const gap = 12;

export function PlantList({ onSelect, onAdd }: PlantListProps) {
  const styles = useStyles();
  const { texts } = useLanguage();
  const { columns, cardWidth } = useGrid();
  const { data: plants, error } = useQuery(listPlants);

  if (error) {
    return (
      <>
        <HomeHeader onAdd={onAdd} />
        <Message title={texts.plantsNotLoaded} body={texts.restartToTryAgain} />
      </>
    );
  }
  if (!plants) return <HomeHeader />;
  if (plants.length === 0) {
    return (
      <>
        <HomeHeader />
        <Message title={texts.noPlantsYet} body={texts.noPlantsYetHint} />
        <View style={styles.firstPlant}>
          <Button title={texts.addPlant} icon="plus" onPress={onAdd} />
        </View>
      </>
    );
  }

  return (
    <FlatList
      // A list cannot change its number of columns, so turning the phone starts a new one.
      key={columns}
      numColumns={columns}
      data={plants}
      keyExtractor={(plant) => plant.id}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.content}
      ListHeaderComponent={
        <>
          <HomeHeader onAdd={onAdd} />
          <View style={styles.heading}>
            <Text accessibilityRole="header" style={styles.title}>
              {texts.myPlants}
            </Text>
            <Text style={styles.count}>{texts.plantCount(plants.length)}</Text>
          </View>
        </>
      }
      renderItem={({ item }) => (
        <PlantCard plant={item} width={cardWidth} onPress={() => onSelect(item.id)} />
      )}
    />
  );
}

/** Two cards per row on a phone, and more when there is room. */
function useGrid() {
  const window = useWindowDimensions();
  const { left, right } = useSafeAreaInsets();
  const width = window.width - left - right - 2 * spacing.md;
  const columns = Math.max(2, Math.floor((width + gap) / (170 + gap)));
  return { columns, cardWidth: Math.floor((width - (columns - 1) * gap) / columns) };
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    content: { gap: 14, paddingBottom: spacing.lg },
    row: { gap, paddingHorizontal: spacing.md },
    heading: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
    },
    title: { ...textStyles.section, color: colors.text },
    count: { ...textStyles.note, color: colors.textMuted },
    firstPlant: { padding: spacing.md },
  }),
);
