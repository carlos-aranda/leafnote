import type { LocalTime } from './journal';

export type Plant = {
  id: string;
  name: string;
  /** Computed from the journal, so it is always consistent with it. Null if never watered. */
  lastWatering: LocalTime | null;
};
