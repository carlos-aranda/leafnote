import { screen } from '@testing-library/react-native';
import { StyleSheet, useColorScheme } from 'react-native';

import { openApp } from '@/testing/app';
import { fontFiles } from '@/ui/fonts';
import { darkColors, lightColors, textStyles, type Colors } from '@/ui/theme';

// Jest replaces this hook with one that always answers "light".
const phoneSetting = jest.mocked(useColorScheme);
afterEach(() => phoneSetting.mockReturnValue('light'));

test.each([
  ['light', lightColors],
  ['dark', darkColors],
] as const)('the app uses the %s colours when the phone does', async (setting, colors) => {
  phoneSetting.mockReturnValue(setting);
  await openApp('/', [{ id: 'a', name: 'Monstera' }]);

  const name = await screen.findByText('Monstera');
  expect(StyleSheet.flatten(name.props.style).color).toBe(colors.text);
});

test('every font a text style names ships with the app', () => {
  const shipped = Object.keys(fontFiles);
  for (const { fontFamily } of Object.values(textStyles)) expect(shipped).toContain(fontFamily);
});

test.each([
  ['light', lightColors],
  ['dark', darkColors],
])('text is readable in the %s theme', (_, colors) => {
  const pairs: [keyof Colors, keyof Colors][] = [
    ['text', 'background'],
    ['text', 'card'],
    ['textMuted', 'background'],
    ['textMuted', 'card'],
    ['textMuted', 'menuBar'],
    ['menuActive', 'menuBar'],
    ['error', 'menuBar'],
    ['accent', 'background'],
    ['onAccent', 'accent'],
  ];
  for (const [front, back] of pairs) {
    expect(contrast(colors[front], colors[back])).toBeGreaterThanOrEqual(4.5);
  }
});

/** The WCAG contrast ratio, from 1 (same colour) to 21 (black on white). */
function contrast(first: string, second: string) {
  const [dark, light] = [luminance(first), luminance(second)].sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
