import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from '@/ui/theme';

import { PANE_WIDTH, useIsWide } from './use-is-wide';

type AdaptiveShellProps = { pane: ReactNode; children: ReactNode };

/**
 * Shows `pane` beside the navigator in wide windows. The navigator keeps the same key and parent at
 * every width: remounting it on resize would lose the open screen and any unsaved draft.
 */
export function AdaptiveShell({ pane, children }: AdaptiveShellProps) {
  const isWide = useIsWide();

  return (
    <View style={styles.row}>
      {isWide && (
        <View key="pane" style={styles.pane}>
          {pane}
        </View>
      )}
      <View key="detail" style={styles.detail}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flex: 1, flexDirection: 'row', backgroundColor: colors.background },
  pane: { width: PANE_WIDTH, borderRightWidth: 1, borderRightColor: colors.border },
  detail: { flex: 1 },
});
