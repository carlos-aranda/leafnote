import Storage from 'expo-sqlite/kv-store';

import type { ThemeChoice } from '@/model/settings';

// Settings are single values, so they live in a small key-value store beside the journal. Reading
// it does not have to wait, which lets the first screen already use the right colours.
const THEME = 'theme';

export function loadThemeChoice(): ThemeChoice {
  try {
    const saved = Storage.getItemSync(THEME);
    return saved === 'light' || saved === 'dark' ? saved : 'automatic';
  } catch (error) {
    // A setting that cannot be read must not keep the user out of their journal.
    console.warn('Loading the theme failed', error);
    return 'automatic';
  }
}

export function saveThemeChoice(choice: ThemeChoice) {
  Storage.setItemSync(THEME, choice);
}
