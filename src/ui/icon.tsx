import type { ColorValue } from 'react-native';
import Svg, { Path } from 'react-native-svg';

/** Outlines on a 24 by 24 grid, in the notation SVG images use. */
const shapes = {
  plant:
    'M12 20v-9M12 13C12 9 9 7 4 7c0 4 3 6 8 6ZM12 11c0-4 3-6 8-6 0 4-3 6-8 6ZM8 20h8',
  sliders:
    'M4 7h9M19 7h1M4 17h1M11 17h9M13 7a3 3 0 1 0 6 0a3 3 0 1 0-6 0M5 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
};

type IconProps = { name: keyof typeof shapes; color: ColorValue; size?: number };

/** Decoration only: always put a text label beside it. */
export function Icon({ name, color, size = 24 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d={shapes[name]}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
