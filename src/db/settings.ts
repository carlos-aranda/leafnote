import Storage from 'expo-sqlite/kv-store';

import type { LanguageChoice, ThemeChoice } from '@/model/settings';

// Settings are single values, so they live in a small key-value store beside the journal. Reading
// it does not have to wait, which lets the first screen already use the right colours and language.
const THEME = 'theme';
const LANGUAGE = 'language';

export function loadThemeChoice(): ThemeChoice {
  const saved = load(THEME);
  return saved === 'light' || saved === 'dark' ? saved : 'automatic';
}

export function saveThemeChoice(choice: ThemeChoice) {
  save(THEME, choice);
}

export function loadLanguageChoice(): LanguageChoice {
  const saved = load(LANGUAGE);
  return saved === 'en' || saved === 'es' ? saved : 'automatic';
}

export function saveLanguageChoice(choice: LanguageChoice) {
  save(LANGUAGE, choice);
}

// A setting that cannot be read or saved must not keep the user out of their journal. A choice
// that was not saved lasts until the app restarts.

function load(key: string) {
  try {
    return Storage.getItemSync(key);
  } catch (error) {
    console.warn(`Loading the ${key} setting failed`, error);
    return null;
  }
}

function save(key: string, value: string) {
  try {
    Storage.setItemSync(key, value);
  } catch (error) {
    console.warn(`Saving the ${key} setting failed`, error);
  }
}
