import React from 'react';
import { createTheme, ThemeProvider, CssBaseline, responsiveFontSizes } from '@mui/material';
import { theme as custom } from './theme';

// Converte nomes simples de cores em hex para evitar erro do MUI (ex: 'red')
const normalizeColor = (c: string) => {
  if (/^#|^rgb|^hsl|^var\(/i.test(c)) return c;
  const map: Record<string, string> = {
    red: '#ff0000',
    gray: '#808080',
  };
  return map[c.toLowerCase()] || c;
};

let base = createTheme({
  palette: {
    mode: 'light',
    primary: { main: normalizeColor(custom.colors.primary), light: normalizeColor(custom.colors.primaryLight), dark: normalizeColor(custom.colors.primaryDark) },
    secondary: { main: normalizeColor(custom.colors.secondary), light: normalizeColor(custom.colors.secondaryLight), dark: normalizeColor(custom.colors.secondaryDark) },
    success: { main: normalizeColor(custom.colors.success) },
    warning: { main: normalizeColor(custom.colors.warning) },
    error: { main: normalizeColor(custom.colors.error), light: normalizeColor(custom.colors.errorLight) },
    background: { default: '#ffffff', paper: '#ffffff' },
    text: { primary: normalizeColor(custom.colors.text) },
  },
  typography: {
    fontFamily: custom.typography.fontFamily,
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 700, borderRadius: 999 },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { borderRadius: 24 } },
    },
  },
});

base = responsiveFontSizes(base);

export const MUIThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider theme={base}>
    <CssBaseline />
    {children}
  </ThemeProvider>
);
