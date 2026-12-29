import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { themed } from './use-theme';

/** A main screen: no title bar, and lamplight coming from the top right corner. */
export function GlowScreen({ children }: { children: ReactNode }) {
  const styles = useStyles();
  const { top } = useSafeAreaInsets();
  return <View style={[styles.screen, { paddingTop: top }]}>{children}</View>;
}

const useStyles = themed((colors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
      backgroundImage: `radial-gradient(circle at 78% -60px, ${colors.glow} 0px, ${colors.glowEdge} 190px, ${colors.background} 380px)`,
    },
  }),
);
