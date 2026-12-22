/** Visual values live here so a redesign does not have to touch every screen. */
export const colors = {
  background: '#FFFFFF',
  surface: '#F3F7F4',
  selected: '#DCE9E0',
  border: '#C9D6CD',
  inputBorder: '#6B7F72',
  text: '#1B241E',
  textMuted: '#55635A',
  accent: '#30583D',
  onAccent: '#FFFFFF',
  error: '#A3261B',
} as const;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24 } as const;

export const fontSize = { small: 14, body: 16, title: 20 } as const;

export const radius = 8;

/** Minimum height for anything tappable. */
export const touchTarget = 48;
