import { useState } from 'react';
import { Appearance } from 'react-native';

import { loadThemeChoice, saveThemeChoice } from '@/db/settings';
import type { ThemeChoice } from '@/model/settings';

/** Makes the whole app light, dark, or the same as the phone. */
function apply(choice: ThemeChoice) {
  Appearance.setColorScheme(choice === 'automatic' ? 'auto' : choice);
}

/** Call once at startup, before anything is drawn. */
export function applySavedTheme() {
  apply(loadThemeChoice());
}

export function useThemeChoice() {
  const [choice, setChoice] = useState(loadThemeChoice);

  const choose = (next: ThemeChoice) => {
    setChoice(next);
    apply(next);
    try {
      saveThemeChoice(next);
    } catch (error) {
      // The theme still changes, but only until the app restarts.
      console.warn('Saving the theme failed', error);
    }
  };

  return { choice, choose };
}
