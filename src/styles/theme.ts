// src/styles/theme.ts
export const colors = {
  verdeMain: '#4CAF50',
  erro: '#E53935',

  light: {
    background: '#F9FAFB',
    surface: '#FFFFFF',
    surface2: '#F3F4F6',
    surfaceAccent: '#E8F5E9',
    surfaceDivider: '#E0E0E0',
    surfaceError: '#F5E8E8',
    text: '#1C1C1E',
    textSecondary: '#5F6368',
  },

  dark: {
    background: '#121212',
    surfaceElevation1: '#1E1E1E',
    surfaceElevation2: '#2C2C2C',
    surfaceAccent: '#1B5E20',
    surfaceAccent2: '#5E1B1B',
    surfaceDivider: '#3A3A3A',
    text: '#FFFFFF',
    textSecondary: '#A0A0A0',
  },
};

export const theme = {
  colors,
  radius: { sm: 8, md: 12, lg: 16, xl: 24 },
  spacing: (n: number) => n * 4,
  typography: {
    h1: { fontSize: 24, fontWeight: '700' as const },
    h2: { fontSize: 20, fontWeight: '600' as const },
    body: { fontSize: 16, fontWeight: '400' as const },
    small: { fontSize: 14, fontWeight: '400' as const },
  },
};
