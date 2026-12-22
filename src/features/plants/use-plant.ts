import { useCallback } from 'react';

import { getPlant } from '@/db/plants';
import { useQuery } from '@/db/use-query';

/** `data` is undefined while loading and null if the plant does not exist. */
export function usePlant(id: string) {
  return useQuery(useCallback((db) => getPlant(db, id), [id]));
}
