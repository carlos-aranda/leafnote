import Constants from 'expo-constants';
import { ScrollView, StyleSheet } from 'react-native';

import { ThemePicker } from '@/features/settings/theme-picker';
import { useThemeChoice } from '@/features/settings/use-theme-choice';
import type { ThemeChoice } from '@/model/settings';
import { Card } from '@/ui/card';
import { spacing } from '@/ui/theme';

const themeNotes: Record<ThemeChoice, string> = {
  automatic: 'Follows your phone.',
  light: 'Always light.',
  dark: 'Always dark, like your music.',
};

export default function SettingsScreen() {
  const { choice, choose } = useThemeChoice();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Card title="Theme" text={themeNotes[choice]}>
        <ThemePicker selected={choice} onSelect={choose} />
      </Card>
      <Card
        title="Your journal"
        text="Everything is saved on this device only. Uninstalling LeafNote or clearing its storage erases it."
      />
      <Card title="About" text={`LeafNote ${Constants.expoConfig?.version ?? ''}`.trim()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md, padding: spacing.md },
});
