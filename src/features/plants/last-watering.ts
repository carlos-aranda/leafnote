import type { Plant } from '@/db/plants';

/** Uses the day the watering was recorded on, even if the device has changed time zone since. */
export function describeLastWatering(lastWatering: Plant['lastWatering'], locale?: string) {
  if (!lastWatering) return 'No watering logged';
  const localTime = lastWatering.occurredAt + lastWatering.utcOffsetMinutes * 60_000;
  const day = new Date(localTime).toLocaleDateString(locale, {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  return `Last watered ${day}`;
}
