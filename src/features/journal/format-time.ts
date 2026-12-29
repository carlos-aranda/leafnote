import type { LocalTime } from '@/model/journal';
import type { Language } from '@/model/settings';

/** A day such as "Dec 20th" or "20 dic". The year only appears when it is not the current one. */
export function formatDay(time: LocalTime, language: Language, now = new Date()) {
  const date = clockWhereRecorded(time);
  const day = date.getUTCDate();
  const month = part(date, language, { month: 'short' });
  const year = date.getUTCFullYear();
  const showYear = year !== now.getFullYear();

  if (language === 'es') return showYear ? `${day} ${month} ${year}` : `${day} ${month}`;
  return showYear ? `${month} ${ordinal(day)}, ${year}` : `${month} ${ordinal(day)}`;
}

/** Such as "Sun, Dec 20th, 9:00 PM" or "dom, 20 dic, 21:00". */
export function formatDayAndTime(time: LocalTime, language: Language, now = new Date()) {
  const date = clockWhereRecorded(time);
  const weekday = part(date, language, { weekday: 'short' });
  const clock = part(date, language, { hour: 'numeric', minute: '2-digit' });
  return `${weekday}, ${formatDay(time, language, now)}, ${clock}`;
}

/**
 * The date as it was where it was recorded, even if the phone has changed time zone since. Read it
 * with the UTC methods only.
 */
function clockWhereRecorded(time: LocalTime) {
  return new Date(time.occurredAt + time.utcOffsetMinutes * 60_000);
}

const locales: Record<Language, string> = { en: 'en-US', es: 'es-ES' };

function part(date: Date, language: Language, options: Intl.DateTimeFormatOptions) {
  return date.toLocaleString(locales[language], { ...options, timeZone: 'UTC' });
}

/** 1st, 2nd, 3rd, 4th, but 11th, 12th, 13th. */
function ordinal(day: number) {
  if (day >= 11 && day <= 13) return `${day}th`;
  return `${day}${{ 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] ?? 'th'}`;
}
