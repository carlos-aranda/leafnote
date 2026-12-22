import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { PlantList } from '@/features/plants/plant-list';
import { useIsWide } from '@/features/shell/use-is-wide';
import { colors, fontSize, spacing } from '@/ui/theme';

export default function CollectionScreen() {
  const isWide = useIsWide();

  if (isWide) {
    return (
      <View style={styles.empty}>
        <Text style={styles.hint}>Select a plant to see its journal.</Text>
      </View>
    );
  }

  return (
    <PlantList
      onSelect={(id) => router.push({ pathname: '/plants/[id]', params: { id } })}
    />
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  hint: { color: colors.textMuted, fontSize: fontSize.body, textAlign: 'center' },
});
