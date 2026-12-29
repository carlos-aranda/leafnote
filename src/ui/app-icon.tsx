import Svg, { Path, Rect } from 'react-native-svg';

import { useColors } from './use-theme';

/** LeafNote's own icon: a leaf whose veins look like lines of writing. */
export function AppIcon({ size }: { size: number }) {
  const colors = useColors();
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Rect width={48} height={48} rx={14} fill={colors.accent} />
      <Path d="M12 35C7 20 17 9 39 9c1 21-9 32-24 29Z" fill={colors.appIconLeaf} />
      <Path
        d="M9.5 40.5L29 19M19 30h10M23.5 25h9.5"
        stroke={colors.accent}
        strokeWidth={2.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}
