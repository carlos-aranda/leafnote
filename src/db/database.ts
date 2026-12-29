export const DATABASE_NAME = 'leafnote.db';

type SqlValue = string | number | null;

/** A row as SQLite returns it. Nothing is known about its values until `row.ts` checks them. */
export type Row = Record<string, unknown>;

/** What the data layer needs from a database. Both expo-sqlite and the one in tests provide it. */
export type Database = {
  execAsync: (sql: string) => Promise<void>;
  runAsync: (sql: string, params: SqlValue[]) => Promise<unknown>;
  getFirstAsync: (sql: string, params: SqlValue[]) => Promise<Row | null>;
  getAllAsync: (sql: string, params: SqlValue[]) => Promise<Row[]>;
  withTransactionAsync: (task: () => Promise<void>) => Promise<void>;
};
