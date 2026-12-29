import Constants from 'expo-constants';
import { ScrollView, StyleSheet } from 'react-native';

import {
  chooseLanguage,
  useLanguage,
  useLanguageChoice,
} from '@/features/language/use-language';
import { LanguagePicker } from '@/features/settings/language-picker';
import { ThemePicker } from '@/features/settings/theme-picker';
import { useThemeChoice } from '@/features/settings/use-theme-choice';
import { Card } from '@/ui/card';
import { spacing } from '@/ui/theme';

export default function SettingsScreen() {
  const { texts } = useLanguage();
  const theme = useThemeChoice();
  const languageChoice = useLanguageChoice();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Card title={texts.theme} text={texts.themeNotes[theme.choice]}>
        <ThemePicker selected={theme.choice} onSelect={theme.choose} />
      </Card>
      <Card title={texts.language} text={texts.languageNotes[languageChoice]}>
        <LanguagePicker selected={languageChoice} onSelect={chooseLanguage} />
      </Card>
      <Card title={texts.yourJournal} text={texts.storedOnDevice} />
      <Card title={texts.about} text={`LeafNote ${Constants.expoConfig?.version ?? ''}`.trim()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md, padding: spacing.md },
});
