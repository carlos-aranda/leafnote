import type { ColorValue } from 'react-native';
import Svg, { Path } from 'react-native-svg';

/** Outlines on a 24 by 24 grid, in the notation SVG images use. */
const shapes = {
  back: 'M19 12H5M11 6l-6 6 6 6',
  bottle: 'M7 8h10l1.5 12h-13L7 8ZM9 8V4h6v4M9.5 12.5h5M9.5 16h5',
  bug:
    'M8 12a4 4 0 0 1 8 0v3a4 4 0 0 1-8 0ZM12 8v11M8 13H4M20 13h-4M8.5 10L5 7M15.5 10L19 7M8.5 17L5 20M15.5 17l3.5 3',
  calendar: 'M5 6h14v14H5ZM5 11h14M9 3v5M15 3v5',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  cross: 'M9 4h6v5h5v6h-5v5H9v-5H4V9h5Z',
  cutting:
    'M6 11h12M8 11v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-7M12 16V5M12 8c0-3 2-4.5 5-4.5 0 3-2 4.5-5 4.5Z',
  down: 'M6 9l6 6 6-6',
  drop: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z',
  eye:
    'M2.5 12C5 7.5 8 5.5 12 5.5s7 2 9.5 6.5c-2.5 4.5-5.5 6.5-9.5 6.5S5 16.5 2.5 12ZM9.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
  fallingLeaf: 'M3 13C3 7 6.5 4 13 4c0 6-3.5 9-10 9ZM3 13l5-5M18 11v9M15 17l3 3 3-3',
  flower:
    'M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M10 10.5C8 7 9.5 4 12 4s4 3 2 6.5M13.5 10C17 8 20 9.5 20 12s-3 4-6.5 2M14 13.5c2 3.5.5 6.5-2 6.5s-4-3-2-6.5M10.5 14C7 16 4 14.5 4 12s3-4 6.5-2',
  leaf: 'M5 19C5 10 10 5 19 5c0 9-5 14-14 14ZM5 19l8-8',
  pin:
    'M12 21c-4-4.5-6-7.5-6-11a6 6 0 0 1 12 0c0 3.5-2 6.5-6 11ZM10 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  plant: 'M12 20v-9M12 13C12 9 9 7 4 7c0 4 3 6 8 6ZM12 11c0-4 3-6 8-6 0 4-3 6-8 6ZM8 20h8',
  plus: 'M12 5v14M5 12h14',
  scissors:
    'M3.5 7a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M3.5 17a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M8 8.5L20 17M8 15.5L20 7',
  sliders:
    'M4 7h9M19 7h1M4 17h1M11 17h9M13 7a3 3 0 1 0 6 0a3 3 0 1 0-6 0M5 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  thermometer: 'M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0ZM12 10v7',
};

export type IconName = keyof typeof shapes;

type IconProps = { name: IconName; color: ColorValue; size?: number };

/** Decoration only: always put a text label beside it, or a spoken one on its button. */
export function Icon({ name, color, size = 24 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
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
