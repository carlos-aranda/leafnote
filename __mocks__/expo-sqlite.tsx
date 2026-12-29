import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import type { Database } from '@/db/database';
import { openTestDatabase } from '@/testing/test-database';

// Jest picks this up automatically. Component tests get a real, empty in-memory database.
const Context = createContext<Database | null>(null);

type ProviderProps = {
  children: ReactNode;
  onInit?: (db: Database) => Promise<void>;
  onError?: (error: Error) => void;
};

export function SQLiteProvider({ children, onInit, onError }: ProviderProps) {
  const [db, setDb] = useState<Database | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const opened = openTestDatabase();
    Promise.resolve(onInit?.(opened)).then(() => setDb(opened), setError);
    return () => opened.close();
  }, [onInit]);

  // Like the real provider, this reports the error while rendering.
  if (error) {
    if (!onError) throw error;
    onError(error);
  }
  return db ? <Context.Provider value={db}>{children}</Context.Provider> : null;
}

export function useSQLiteContext() {
  const db = useContext(Context);
  if (!db) throw new Error('useSQLiteContext must be used within a <SQLiteProvider>');
  return db;
}
