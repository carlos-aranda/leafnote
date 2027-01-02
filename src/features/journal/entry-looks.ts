import type { EntryType } from '@/model/journal';
import type { IconName } from '@/ui/icon';
import type { Colors } from '@/ui/theme';

/** Each kind of entry keeps its icon and colour everywhere. */
export const entryLooks: Record<EntryType, { icon: IconName; color: keyof Colors }> = {
  watering: { icon: 'drop', color: 'water' },
  repotting: { icon: 'plant', color: 'growth' },
};
