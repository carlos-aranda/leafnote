import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fontSize, spacing } from '@/ui/theme';

import { PlantList } from './plant-list';

type CollectionPaneProps = {
  selectedId?: string;
  onSelect: (id: string) => void;
  onAdd: () => void;
};

/** The collection as shown beside the navigator, which has no stack header of its own. */
export function CollectionPane({ selectedId, onSelect, onAdd }: CollectionPaneProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.pane, { paddingTop: insets.top, paddingLeft: insets.left }]}>
      <Text accessibilityRole="header" style={styles.title}>
        Plants
      </Text>
      <PlantList selectedId={selectedId} onSelect={onSelect} onAdd={onAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  pane: { flex: 1, backgroundColor: colors.surface },
  title: { padding: spacing.md, color: colors.text, fontSize: fontSize.title, fontWeight: '600' },
});
