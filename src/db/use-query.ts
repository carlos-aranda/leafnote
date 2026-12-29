import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';

import { onDatabaseChange } from './changes';
import type { Database } from './database';

type Query<T> = (db: Database) => Promise<T>;
type Result<T> = { query: Query<T>; data?: T; error?: unknown };

/**
 * Runs `query` and reruns it after every write, so all visible screens agree. Pass a stable
 * function: a module-level one, or one from `useCallback` when it depends on props.
 */
export function useQuery<T>(query: Query<T>): { data?: T; error?: unknown } {
  const db = useSQLiteContext();
  const [result, setResult] = useState<Result<T>>({ query });

  useEffect(() => {
    let latestRun = 0;

    const run = async () => {
      const thisRun = ++latestRun;
      let next: Result<T>;
      try {
        next = { query, data: await query(db) };
      } catch (error) {
        console.warn('Loading failed', error);
        next = { query, error };
      }
      // A slower, older run must not overwrite a newer one.
      if (thisRun === latestRun) setResult(next);
    };

    run();
    const unsubscribe = onDatabaseChange(run);
    return () => {
      latestRun = -1;
      unsubscribe();
    };
  }, [db, query]);

  // Until the new query finishes, show nothing rather than another plant's data.
  return result.query === query ? { data: result.data, error: result.error } : {};
}
