import type { EntryGroup, EntryType } from '@/model/journal';
import type { IconName } from '@/ui/icon';
import type { Colors } from '@/ui/theme';

type EntryLook = {
  icon: IconName;
  color: keyof Colors;
  /** The heading it is listed under in the form. */
  group: EntryGroup;
};

/** Each kind of entry keeps its icon and colour everywhere. */
export const entryLooks: Record<EntryType, EntryLook> = {
  watering: { icon: 'drop', color: 'water', group: 'care' },
  fertilizing: { icon: 'bottle', color: 'growth', group: 'care' },
  repotting: { icon: 'plant', color: 'growth', group: 'care' },
  pruning: { icon: 'scissors', color: 'growth', group: 'care' },
  propagation: { icon: 'cutting', color: 'growth', group: 'care' },
  relocation: { icon: 'pin', color: 'growth', group: 'care' },
  newLeaves: { icon: 'leaf', color: 'growth', group: 'changes' },
  flowering: { icon: 'flower', color: 'growth', group: 'changes' },
  leafLoss: { icon: 'fallingLeaf', color: 'problem', group: 'changes' },
  observation: { icon: 'eye', color: 'problem', group: 'changes' },
  symptoms: { icon: 'thermometer', color: 'problem', group: 'health' },
  pests: { icon: 'bug', color: 'problem', group: 'health' },
  treatment: { icon: 'cross', color: 'treatment', group: 'health' },
};
