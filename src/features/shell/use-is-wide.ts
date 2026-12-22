import { useWindowDimensions } from 'react-native';

export const PANE_WIDTH = 320;

/** Fits the collection pane plus at least 400dp of detail. */
export const WIDE_MIN_WIDTH = PANE_WIDTH + 400;

/** Based on the window, not the device, so split-screen and rotation are covered. */
export function useIsWide() {
  return useWindowDimensions().width >= WIDE_MIN_WIDTH;
}
