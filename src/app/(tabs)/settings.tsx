import Constants from 'expo-constants';
import { ScrollView, StyleSheet, Text } from 'react-native';

import {
  chooseLanguage,
  useLanguage,
  useLanguageChoice,
} from '@/features/language/use-language';
import { LanguagePicker } from '@/features/settings/language-picker';
import { ThemePicker } from '@/features/settings/theme-picker';
import { useThemeChoice } from '@/features/settings/use-theme-choice';
import { Card } from '@/ui/card';
import { GlowScreen } from '@/ui/glow-screen';
import { spacing, textStyles } from '@/ui/theme';
import { themed } from '@/ui/use-theme';

export default function SettingsScreen() {
  const styles = useStyles();
  const { texts } = useLanguage();
  const theme = useThemeChoice();
  const languageChoice = useLanguageChoice();

  return (
    <GlowScreen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {texts.settings}
        </Text>
        <Card title={texts.theme} text={texts.themeNotes[theme.choice]}>
          <ThemePicker selected={theme.choice} onSelect={theme.choose} />
        </Card>
        <Card title={texts.language} text={texts.languageNotes[languageChoice]}>
          <LanguagePicker selected={languageChoice} onSelect={chooseLanguage} />
        </Card>
        <Card title={texts.yourJournal} text={texts.storedOnDevice} />
        <Card
          title={texts.about}
          text={`LeafNote ${Constants.expoConfig?.version ?? ''}`.trim()}
        />
      </ScrollView>
    </GlowScreen>
  );
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    content: { gap: spacing.md, padding: spacing.md },
    title: { ...textStyles.title, color: colors.text },
  }),
);
