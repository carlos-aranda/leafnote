import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { placeholderName } from '@/features/plants/placeholder-plants';
import { Button } from '@/ui/button';
import { colors, fontSize, spacing } from '@/ui/theme';

export default function PlantProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={styles.name}>
        {placeholderName(id)}
      </Text>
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
});
