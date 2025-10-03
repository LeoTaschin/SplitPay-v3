import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useColorScheme, Platform } from 'react-native';
import { colors } from './theme';

type ThemeMode = 'system' | 'light' | 'dark';

interface ThemeContextType {
  mode: ThemeMode;
  system: 'light' | 'dark' | null;
  isDark: boolean;
  palette: typeof colors.light | typeof colors.dark;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>('system');
  const systemColorScheme = useColorScheme();

  // Resolve o tema atual baseado no modo e sistema
  const isDark = mode === 'dark' || (mode === 'system' && systemColorScheme === 'dark');
  const palette = isDark ? colors.dark : colors.light;

  // Debug: log quando o tema muda
  useEffect(() => {
    // console.log('Theme state:', {
    //   mode,
    //   systemColorScheme,
    //   isDark,
    //   platform: Platform.OS
    // });
  }, [mode, systemColorScheme, isDark]);

  const contextValue: ThemeContextType = {
    mode,
    system: systemColorScheme || null,
    isDark,
    palette,
    setMode,
  };

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
