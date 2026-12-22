import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useIsWide } from './use-is-wide';

/** Keeps screens clear of side navigation bars and camera cutouts, mainly in landscape. */
export function ScreenInsets({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const isWide = useIsWide();

  return (
    // In wide windows the collection pane already takes the left inset.
    <View style={{ flex: 1, paddingLeft: isWide ? 0 : insets.left, paddingRight: insets.right }}>
      {children}
    </View>
  );
}
