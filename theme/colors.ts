export const palettes = {
  dark: {
    background: '#0B0F1A',
    surface: '#141825',
    surfaceMuted: '#1C2133',
    surfaceDisabled: 'rgba(255,255,255,0.06)',
    border: 'rgba(255,255,255,0.08)',
    primary: '#F9C300',
    primaryDark: '#C99A00',
    text: '#F7F7F7',
    textMuted: '#8C92A5',
    success: '#22C55E',
    danger: '#F64E60',
    gold: '#FACC15',
    silver: '#C0C4D5',
    bronze: '#C17F36',
    negative: '#FF6B6B',
  },
  light: {
    background: '#F5F5FA',
    surface: '#FFFFFF',
    surfaceMuted: '#F0F2F8',
    surfaceDisabled: 'rgba(15,23,42,0.08)',
    border: 'rgba(15,23,42,0.12)',
    primary: '#F5A524',
    primaryDark: '#C97F00',
    text: '#0B0F1A',
    textMuted: '#4A4F61',
    success: '#15803D',
    danger: '#B91C1C',
    gold: '#B45309',
    silver: '#6B7280',
    bronze: '#92400E',
    negative: '#B91C1C',
  },
} as const;

export type ColorScheme = keyof typeof palettes;

export type ColorTokens = keyof (typeof palettes)['dark'];

export const getPalette = (scheme: ColorScheme) => palettes[scheme];
