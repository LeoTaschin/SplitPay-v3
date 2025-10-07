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
    surface: '#1E1E1E',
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
    // Headlines
    h1: { 
      fontSize: 28, 
      fontWeight: '700' as const,
      fontFamily: 'NunitoSans_700Bold',
      lineHeight: 36,
    },
    h2: { 
      fontSize: 24, 
      fontWeight: '600' as const,
      fontFamily: 'NunitoSans_600SemiBold',
      lineHeight: 32,
    },
    h3: { 
      fontSize: 20, 
      fontWeight: '600' as const,
      fontFamily: 'NunitoSans_600SemiBold',
      lineHeight: 28,
    },
    // Body text
    body: { 
      fontSize: 16, 
      fontWeight: '400' as const,
      fontFamily: 'NunitoSans_400Regular',
      lineHeight: 24,
    },
    bodyMedium: { 
      fontSize: 16, 
      fontWeight: '500' as const,
      fontFamily: 'NunitoSans_500Medium',
      lineHeight: 24,
    },
    // Small text
    small: { 
      fontSize: 14, 
      fontWeight: '400' as const,
      fontFamily: 'NunitoSans_400Regular',
      lineHeight: 20,
    },
    smallMedium: { 
      fontSize: 14, 
      fontWeight: '500' as const,
      fontFamily: 'NunitoSans_500Medium',
      lineHeight: 20,
    },
    // Button text
    button: { 
      fontSize: 16, 
      fontWeight: '600' as const,
      fontFamily: 'NunitoSans_600SemiBold',
      lineHeight: 24,
    },
    buttonLarge: { 
      fontSize: 18, 
      fontWeight: '600' as const,
      fontFamily: 'NunitoSans_600SemiBold',
      lineHeight: 24,
    },
  },
};
