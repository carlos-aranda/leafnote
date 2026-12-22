import type { SQLiteDatabase } from 'expo-sqlite';

export const DATABASE_NAME = 'leafnote.db';

/** The parts of expo-sqlite the data layer uses. Tests provide the same surface on Node's SQLite. */
export type Database = Pick<
  SQLiteDatabase,
  'execAsync' | 'runAsync' | 'getFirstAsync' | 'getAllAsync' | 'withTransactionAsync'
>;
