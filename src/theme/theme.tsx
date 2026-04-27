import React from 'react';
import { MD3LightTheme, PaperProvider, configureFonts } from 'react-native-paper';

const fontConfig = {
  displayLarge: {
    fontFamily: 'System',
    fontSize: 32,
    fontWeight: '700' as const,
    letterSpacing: 0,
    lineHeight: 40,
  },
  titleLarge: {
    fontFamily: 'System',
    fontSize: 22,
    fontWeight: '600' as const,
    letterSpacing: 0,
    lineHeight: 28,
  },
  bodyLarge: {
    fontFamily: 'System',
    fontSize: 16,
    fontWeight: '400' as const,
    letterSpacing: 0.15,
    lineHeight: 24,
  },
};

export const lightTheme = {
  ...MD3LightTheme,
  fonts: configureFonts({ config: fontConfig }),
  colors: {
    ...MD3LightTheme.colors,
    primary: '#1B5E20', // Deep Green
    primaryContainer: '#C8E6C9',
    secondary: '#455A64',
    secondaryContainer: '#CFD8DC',
    background: '#F1F8E9', // Very light green/white
    surface: '#FFFFFF',
    surfaceVariant: '#E8F5E9',
    onSurface: '#1B1C17',
    outline: '#75796C',
  },
  roundness: 16,
};

export const theme = {
  light: lightTheme,
  // We'll focus on a beautiful light theme as requested, 
  // but keeping the structure for future dark mode
  dark: lightTheme, 
};

export const ThemeProvider: React.FC<{ children: React.ReactNode; isDark?: boolean }> = ({
  children,
}) => {
  return (
    <PaperProvider theme={lightTheme}>
      {children}
    </PaperProvider>
  );
};
