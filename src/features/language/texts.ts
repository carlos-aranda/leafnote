import type { EntryGroup, EntryType } from '@/model/journal';
import type { LanguageChoice, ThemeChoice } from '@/model/settings';

/** Every text the app shows. Each language implements all of it, or the app does not compile. */
export type Texts = {
  // Used on several screens
  save: string;
  tryAgain: string;
  restartToTryAgain: string;
  automatic: string;
  back: string;
  ok: string;
  cancel: string;

  // Plants
  plants: string;
  myPlants: string;
  plantCount: (count: number) => string;
  addPlant: string;
  noPlantsYet: string;
  noPlantsYetHint: string;
  plantsNotLoaded: string;
  plantNotLoaded: string;
  plantMissing: string;
  name: string;
  nameExample: string;
  plantNotSaved: string;

  // Journal
  entryType: string;
  change: string;
  entryTypes: Record<EntryType, string>;
  entryGroups: Record<EntryGroup, string>;
  addEntry: string;
  when: string;
  now: string;
  notInTheFuture: string;
  lastWatered: (date: string) => string;
  /** 0 is today. */
  daysAgo: (days: number) => string;
  noWateringLogged: string;
  noEntriesYet: string;
  noEntriesYetHint: string;
  loggedWhenSaved: string;
  optionalNote: string;
  entryNotSaved: string;

  // Leaving a form
  discardQuestion: string;
  unsavedPlant: string;
  unsavedEntry: string;
  keepEditing: string;
  discard: string;

  // Settings
  settings: string;
  theme: string;
  themeNotes: Record<ThemeChoice, string>;
  light: string;
  dark: string;
  language: string;
  languageNotes: Record<LanguageChoice, string>;
  yourJournal: string;
  storedOnDevice: string;
  about: string;

  // When the app cannot continue
  databaseNotOpened: string;
  databaseNotOpenedHint: string;
  crashed: string;
  crashedHint: string;
};
