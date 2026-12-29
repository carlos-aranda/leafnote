import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/** Keeps screens clear of side navigation bars and camera cutouts, mainly in landscape. */
export function ScreenInsets({ children }: { children: ReactNode }) {
  const { left, right } = useSafeAreaInsets();
  return <View style={{ flex: 1, paddingLeft: left, paddingRight: right }}>{children}</View>;
}
