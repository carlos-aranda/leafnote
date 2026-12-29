import { act, fireEvent, screen } from '@testing-library/react-native';
import { useLocales, type Locale } from 'expo-localization';

import { loadLanguageChoice } from '@/db/settings';
import { formatDay, formatDayAndTime } from '@/features/journal/format-time';
import { chooseLanguage } from '@/features/language/use-language';
import { openApp } from '@/testing/app';

const phoneLocale = (languageCode: string): Locale => ({
  languageCode,
  languageTag: languageCode,
  languageScriptCode: null,
  regionCode: null,
  languageRegionCode: null,
  currencyCode: null,
  currencySymbol: null,
  languageCurrencyCode: null,
  languageCurrencySymbol: null,
  decimalSeparator: null,
  digitGroupingSeparator: null,
  textDirection: 'ltr',
  measurementSystem: null,
  temperatureUnit: null,
});

const setPhoneLanguages = (first: string, ...others: string[]) =>
  jest.mocked(useLocales).mockReturnValue([phoneLocale(first), ...others.map(phoneLocale)]);

afterEach(async () => {
  setPhoneLanguages('en');
  await act(() => chooseLanguage('automatic'));
});

test.each([
  { first: 'es', others: [], text: 'Aún no hay plantas' },
  { first: 'fr', others: ['es', 'en'], text: 'Aún no hay plantas' },
  { first: 'fr', others: [], text: 'No plants yet' },
])('a phone set to $first, then $others, shows "$text"', async ({ first, others, text }) => {
  setPhoneLanguages(first, ...others);
  await openApp();
  expect(await screen.findByText(text)).toBeTruthy();
});

test('choosing a language changes every screen at once and is remembered', async () => {
  await openApp('/settings');
  await fireEvent.press(await screen.findByRole('radio', { name: 'Español' }));

  expect(screen.getByText('Tu diario')).toBeTruthy();
  expect(loadLanguageChoice()).toBe('es');

  await fireEvent.press(screen.getByLabelText(/Plantas/));
  expect(await screen.findByText('Aún no hay plantas')).toBeTruthy();
});

describe('dates', () => {
  const now = new Date(2026, 11, 29);
  // 03:00 UTC on the 21st was still the evening of the 20th at UTC-6.
  const time = { occurredAt: Date.parse('2026-12-21T03:00:00Z'), utcOffsetMinutes: -360 };
  const on = (date: string) => ({ occurredAt: Date.parse(date), utcOffsetMinutes: 0 });

  test('show the clock where the watering was recorded', () => {
    expect(formatDay(time, 'en', now)).toBe('Dec 20th');
    expect(formatDayAndTime(time, 'en', now)).toMatch(/^Sun, Dec 20th, 9:00\sPM$/);
    expect(formatDay(time, 'es', now)).toBe('20 dic');
    expect(formatDayAndTime(time, 'es', now)).toBe('dom, 20 dic, 21:00');
  });

  test('include the year only when it is not the current one', () => {
    expect(formatDay(on('2025-12-20T12:00:00Z'), 'en', now)).toBe('Dec 20th, 2025');
    expect(formatDay(on('2025-12-20T12:00:00Z'), 'es', now)).toBe('20 dic 2025');
  });

  test('use the right English ending', () => {
    const days = ['01', '02', '03', '04', '11', '12', '13', '21', '22', '23', '31'];
    expect(days.map((day) => formatDay(on(`2026-12-${day}T12:00:00Z`), 'en', now).slice(4))).toEqual(
      ['1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '22nd', '23rd', '31st'],
    );
  });
});
