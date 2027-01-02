import type { Texts } from './texts';

export const spanish: Texts = {
  save: 'Guardar',
  tryAgain: 'Reintentar',
  restartToTryAgain: 'Reinicia LeafNote para volver a intentarlo.',
  automatic: 'Automático',
  back: 'Volver',

  plants: 'Plantas',
  myPlants: 'Mis plantas',
  plantCount: (count) => (count === 1 ? '1 planta' : `${count} plantas`),
  addPlant: 'Añadir planta',
  noPlantsYet: 'Aún no hay plantas',
  noPlantsYetHint: 'Añade tu primera planta para empezar su diario.',
  plantsNotLoaded: 'No se pudieron cargar tus plantas',
  plantNotLoaded: 'No se pudo cargar esta planta',
  plantMissing: 'Esta planta no existe',
  name: 'Nombre',
  nameExample: 'Monstera · cocina',
  plantNotSaved: 'No se pudo guardar la planta. Tu texto sigue aquí.',

  entryType: 'Tipo de evento',
  change: 'Cambiar',
  entryTypes: {
    watering: 'Riego',
    repotting: 'Cambio de maceta',
  },
  addEntry: 'Registrar evento',
  lastWatered: (date) => `Último riego: ${date}`,
  daysAgo: (days) => (days === 0 ? 'Hoy' : days === 1 ? 'Ayer' : `Hace ${days} días`),
  noWateringLogged: 'Sin riegos registrados',
  noEntriesYet: 'Aún no hay entradas',
  noEntriesYetHint: 'Los cuidados que registres aparecerán aquí.',
  loggedWhenSaved: 'Se registra con la hora en que toques Guardar.',
  optionalNote: 'Nota (opcional)',
  entryNotSaved: 'No se pudo guardar el evento. Tu nota sigue aquí.',

  discardQuestion: '¿Descartar los cambios?',
  unsavedPlant: 'Esta planta no se ha guardado.',
  unsavedEntry: 'Este evento no se ha guardado.',
  keepEditing: 'Seguir editando',
  discard: 'Descartar',

  settings: 'Ajustes',
  theme: 'Tema',
  themeNotes: {
    automatic: 'Igual que tu teléfono.',
    light: 'Siempre claro.',
    dark: 'Siempre oscuro, como tu música.',
  },
  light: 'Claro',
  dark: 'Oscuro',
  language: 'Idioma',
  languageNotes: {
    automatic: 'Igual que tu teléfono.',
    en: 'Siempre en inglés.',
    es: 'Siempre en español.',
  },
  yourJournal: 'Tu diario',
  storedOnDevice:
    'Todo se guarda solo en este dispositivo. Si desinstalas LeafNote o borras su almacenamiento, se pierde.',
  about: 'Acerca de',

  databaseNotOpened: 'LeafNote no pudo abrir tu diario',
  databaseNotOpenedHint:
    'Tus plantas guardadas no se han borrado. Reintenta o reinicia la aplicación. No desinstales LeafNote ni borres su almacenamiento, porque eso eliminaría el diario.',
  crashed: 'Algo salió mal',
  crashedHint:
    'Es un error de LeafNote. Tus plantas guardadas no se han borrado. Reintenta o reinicia la aplicación.',
};
