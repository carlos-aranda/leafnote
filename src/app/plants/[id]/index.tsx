import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { describeLastWatering } from '@/features/plants/last-watering';
import { usePlant } from '@/features/plants/use-plant';
import { Button } from '@/ui/button';
import { Message } from '@/ui/message';
import { colors, fontSize, spacing } from '@/ui/theme';

export default function PlantProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: plant, error } = usePlant(id);

  if (error) {
    return <Message title="This plant could not be loaded" body="Restart LeafNote to try again." />;
  }
  if (plant === null) return <Message title="This plant does not exist" />;
  if (!plant) return null;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={styles.name}>
        {plant.name}
      </Text>
      <Text style={styles.detail}>{describeLastWatering(plant.lastWatering)}</Text>
      <Button
        title="Log watering"
        onPress={() => router.push({ pathname: '/plants/[id]/water', params: { id } })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, gap: spacing.md },
  name: { color: colors.text, fontSize: fontSize.title, fontWeight: '600' },
  detail: { color: colors.textMuted, fontSize: fontSize.body },
});
