import { CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material';
import { useMemo } from 'react';
import { BrowserRouter } from 'react-router-dom';

import { useJewelry } from '../../hooks/useJewelry.js';
import { THEME_MODES } from '../../types/jewelry.js';
import { buildTheme } from '../../theme/theme.js';
import { JewelryProvider } from './JewelryProvider.jsx';

function MuiProviders({ children }) {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const {
    state: { settings },
  } = useJewelry();
  const resolvedMode =
    settings.themeMode === THEME_MODES.SYSTEM
      ? prefersDark
        ? 'dark'
        : 'light'
      : settings.themeMode;
  const theme = useMemo(() => buildTheme(resolvedMode), [resolvedMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export function AppProviders({ children }) {
  return (
    <JewelryProvider>
      <MuiProviders>
        <BrowserRouter>{children}</BrowserRouter>
      </MuiProviders>
    </JewelryProvider>
  );
}
