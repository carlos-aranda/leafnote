import { useCallback } from 'react';

import { listEntries } from '@/db/journal';
import { useQuery } from '@/db/use-query';

export function useEntries(plantId: string) {
  return useQuery(useCallback((db) => listEntries(db, plantId), [plantId]));
}
