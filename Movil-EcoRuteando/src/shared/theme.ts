export const colors = {
  ecoDark:   '#2c5f3f',
  ecoMid:    '#3d7a55',
  ecoMain:   '#4a8f65',
  ecoLight:  '#5ea87a',
  ecoSoft:   '#cde4d5',
  ecoPale:   '#f2f8f4',
  ecoBg:     '#e8f3ec',
  ivory:     '#f9f6f0',
  ivoryDark: '#ede8df',
  'error':  '#ef4444',
  errorBg:   '#fee2e2',
  success:  '#22c55e',
  inputBg:   '#e8f0eb',
  inputFocus:'#dce8e0',
  white:     '#ffffff',
  textMuted: '#8db09a',
  overlay:   'rgba(0,0,0,0.55)',
  ecoPale:  '#edf7f1',
};

export const gradients = {
  button:     ['#2c5f3f', '#4a8f65'] as const,
  buttonPress:['#143d28', '#256b4a'] as const,
  hero:       ['#3d6b4f', '#4e8866', '#5ea87a'] as const,
  logo:       ['#2c5f3f', '#5ea87a'] as const,
  tag:        ['#c5e8d4', '#a8d9bc'] as const,
  card:       ['#ffffff', '#f9f6f0'] as const,
  stepActive: ['#2c5f3f', '#4a8f65'] as const,
};

export const shadows = {
  button: {
    shadowColor: '#1e4a32',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.38,
    shadowRadius: 12,
    elevation: 10,
  },
  card: {
    shadowColor: '#1e4a32',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.13,
    shadowRadius: 16,
    elevation: 6,
  },
  modal: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 16,
  },
};

export const radii = {
  input:  12,
  button: 16,
  card:   20,
  modal:  24,
  pill:   50,
};

export const spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
};

export const fonts = {
  serif:       'PlayfairDisplay_400Regular',
  serifBold:   'PlayfairDisplay_700Bold',
  serifItalic: 'PlayfairDisplay_400Regular_Italic',
}
;