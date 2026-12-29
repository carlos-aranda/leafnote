import { useLocales } from 'expo-localization';
import { useSyncExternalStore } from 'react';

import { loadLanguageChoice, saveLanguageChoice } from '@/db/settings';
import type { Language, LanguageChoice } from '@/model/settings';

import { english } from './english';
import { spanish } from './spanish';
import type { Texts } from './texts';

const textsByLanguage: Record<Language, Texts> = { en: english, es: spanish };

// Every screen shows texts, so a new choice has to reach all of them. This is the same kind of
// change signal the database uses: components subscribe, and a change tells each one to redraw.
const listeners = new Set<() => void>();
let current: LanguageChoice | undefined;

function getChoice() {
  current ??= loadLanguageChoice();
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function chooseLanguage(choice: LanguageChoice) {
  current = choice;
  saveLanguageChoice(choice);
  listeners.forEach((listener) => listener());
}

/** What the user picked in Settings. */
export function useLanguageChoice() {
  return useSyncExternalStore(subscribe, getChoice);
}

/** The language to show now, and all texts in it. */
export function useLanguage(): { language: Language; texts: Texts } {
  const choice = useLanguageChoice();
  const phoneLanguages = useLocales().map((locale) => locale.languageCode);
  const language = choice === 'automatic' ? firstSupported(phoneLanguages) : choice;
  return { language, texts: textsByLanguage[language] };
}

/** Phones list languages in order of preference. English is the fallback. */
function firstSupported(codes: (string | null)[]): Language {
  for (const code of codes) if (code === 'en' || code === 'es') return code;
  return 'en';
}
