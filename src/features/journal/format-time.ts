type LocalTime = { occurredAt: number; utcOffsetMinutes: number };

/**
 * Formats a time as it was on the clock where it was recorded, even if the device has changed time
 * zone since.
 */
function format(time: LocalTime, options: Intl.DateTimeFormatOptions, locale?: string) {
  const shifted = new Date(time.occurredAt + time.utcOffsetMinutes * 60_000);
  return shifted.toLocaleString(locale, { ...options, timeZone: 'UTC' });
}

const day = { year: 'numeric', month: 'short', day: 'numeric' } as const;

export function describeLastWatering(lastWatering: LocalTime | null, locale?: string) {
  return lastWatering ? `Last watered ${format(lastWatering, day, locale)}` : 'No watering logged';
}

export function formatEntryTime(time: LocalTime, locale?: string) {
  return format(time, { ...day, weekday: 'short', hour: 'numeric', minute: '2-digit' }, locale);
}
