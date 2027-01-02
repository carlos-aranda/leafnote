/** The visual rules from docs/design.md. Components read them from here, never as loose values. */
export type Colors = {
  background: string;
  /** Lamplight: from the lamp, through the edge of its light, to the background. */
  glow: string;
  glowEdge: string;
  card: string;
  cardEdge: string;
  iconTile: string;
  menuBar: string;
  menuActive: string;
  line: string;
  inputBorder: string;
  text: string;
  textMuted: string;
  accent: string;
  onAccent: string;
  appIconLeaf: string;
  water: string;
  growth: string;
  problem: string;
  treatment: string;
  error: string;
};

export const lightColors: Colors = {
  background: '#F0E6D4',
  glow: '#FFD58C',
  glowEdge: '#F6E2BD',
  card: '#FFFAF0',
  cardEdge: '#D9C9AB',
  iconTile: '#F0E6D4',
  menuBar: '#FFFAF0',
  menuActive: '#35522F',
  line: '#E6D9C1',
  inputBorder: '#675F4C',
  text: '#2C2A1F',
  textMuted: '#675F4C',
  accent: '#3D5A3A',
  onAccent: '#FFFAF0',
  appIconLeaf: '#FFE3A8',
  water: '#2B6C8A',
  growth: '#4C6B2C',
  problem: '#AB4A14',
  treatment: '#7A4A86',
  error: '#A3261B',
};

export const darkColors: Colors = {
  background: '#1D211A',
  glow: '#6B4A22',
  glowEdge: '#353020',
  card: '#2B3026',
  cardEdge: '#12150F',
  iconTile: '#3A4133',
  menuBar: '#252A20',
  menuActive: '#F3B562',
  line: '#40473A',
  inputBorder: '#C2BDA9',
  text: '#F7EEDD',
  textMuted: '#C2BDA9',
  accent: '#F3B562',
  onAccent: '#2A1C08',
  appIconLeaf: '#2F4A2C',
  water: '#9CC9DD',
  growth: '#B9CF8F',
  problem: '#F5A56B',
  treatment: '#DCB8E0',
  error: '#FFB3A3',
};

/**
 * Font and size for each kind of text. The font already includes its weight, so do not add
 * `fontWeight`: Android would thicken the letters a second time.
 */
export const textStyles = {
  /** Only for the LeafNote name. */
  appName: { fontFamily: 'BreeSerif_400Regular', fontSize: 40 },
  title: { fontFamily: 'Gabarito_700Bold', fontSize: 30 },
  heading: { fontFamily: 'Gabarito_600SemiBold', fontSize: 20 },
  section: { fontFamily: 'Gabarito_600SemiBold', fontSize: 22 },
  cardTitle: { fontFamily: 'Gabarito_600SemiBold', fontSize: 18 },
  button: { fontFamily: 'Gabarito_600SemiBold', fontSize: 18 },
  body: { fontFamily: 'Figtree_400Regular', fontSize: 16 },
  bodyStrong: { fontFamily: 'Figtree_600SemiBold', fontSize: 16 },
  note: { fontFamily: 'Figtree_400Regular', fontSize: 15 },
  label: { fontFamily: 'Figtree_600SemiBold', fontSize: 15 },
  menu: { fontFamily: 'Figtree_600SemiBold', fontSize: 13 },
  small: { fontFamily: 'Figtree_400Regular', fontSize: 14 },
};

export const spacing = { xs: 4, sm: 8, md: 18, lg: 24 };

export const radius = { menu: 22, card: 20, picture: 13, button: 17, input: 14 };

/** Height of the bottom menu, without the phone's own bar below it. */
export const menuHeight = 68;

/** Minimum height for anything tappable. */
export const touchTarget = 48;
