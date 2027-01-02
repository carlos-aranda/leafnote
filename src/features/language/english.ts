import type { Texts } from './texts';

export const english: Texts = {
  save: 'Save',
  tryAgain: 'Try again',
  restartToTryAgain: 'Restart LeafNote to try again.',
  automatic: 'Automatic',
  back: 'Back',

  plants: 'Plants',
  myPlants: 'My plants',
  plantCount: (count) => (count === 1 ? '1 plant' : `${count} plants`),
  addPlant: 'Add plant',
  noPlantsYet: 'No plants yet',
  noPlantsYetHint: 'Add your first plant to start its journal.',
  plantsNotLoaded: 'Your plants could not be loaded',
  plantNotLoaded: 'This plant could not be loaded',
  plantMissing: 'This plant does not exist',
  name: 'Name',
  nameExample: 'Monstera · kitchen',
  plantNotSaved: 'The plant could not be saved. Your text is still here.',

  entryType: 'Type of entry',
  change: 'Change',
  entryTypes: {
    watering: 'Watering',
    repotting: 'Repotting',
  },
  addEntry: 'Add entry',
  lastWatered: (date) => `Last watered on ${date}`,
  daysAgo: (days) => (days === 0 ? 'Today' : days === 1 ? 'Yesterday' : `${days} days ago`),
  noWateringLogged: 'No watering logged',
  noEntriesYet: 'No entries yet',
  noEntriesYetHint: 'Care you log will appear here.',
  loggedWhenSaved: 'Logged with the time you tap Save.',
  optionalNote: 'Note (optional)',
  entryNotSaved: 'The entry could not be saved. Your note is still here.',

  discardQuestion: 'Discard your changes?',
  unsavedPlant: 'This plant has not been saved.',
  unsavedEntry: 'This entry has not been saved.',
  keepEditing: 'Keep editing',
  discard: 'Discard',

  settings: 'Settings',
  theme: 'Theme',
  themeNotes: {
    automatic: 'Follows your phone.',
    light: 'Always light.',
    dark: 'Always dark, like your music.',
  },
  light: 'Light',
  dark: 'Dark',
  language: 'Language',
  languageNotes: {
    automatic: 'Follows your phone.',
    en: 'Always in English.',
    es: 'Always in Spanish.',
  },
  yourJournal: 'Your journal',
  storedOnDevice:
    'Everything is saved on this device only. Uninstalling LeafNote or clearing its storage erases it.',
  about: 'About',

  databaseNotOpened: 'LeafNote could not open your journal',
  databaseNotOpenedHint:
    'Your saved plants have not been deleted. Try again, or restart the app. Do not uninstall LeafNote or clear its storage, because that would erase the journal.',
  crashed: 'Something went wrong',
  crashedHint:
    'This is a bug in LeafNote. Your saved plants have not been deleted. Try again, or restart the app.',
};
