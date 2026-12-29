import { useColorScheme } from 'react-native';

import { darkColors, lightColors, type Colors } from './theme';

/** True while the phone is in dark mode. Components that use it redraw when that changes. */
export function useIsDark() {
  return useColorScheme() === 'dark';
}

export function useColors(): Colors {
  return useIsDark() ? darkColors : lightColors;
}

/**
 * Builds the light and the dark version of some styles once. Returns a hook that picks the right
 * one: `const useStyles = themed((colors) => StyleSheet.create({ ... }))`.
 */
export function themed<Styles>(create: (colors: Colors) => Styles) {
  const light = create(lightColors);
  const dark = create(darkColors);
  return function useStyles() {
    return useIsDark() ? dark : light;
  };
}
