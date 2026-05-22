import { createTheme } from '@mui/material/styles';

export function buildTheme(mode) {
  const isDark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      primary: { main: isDark ? '#b987ff' : '#5b2a86' },
      secondary: { main: '#d6b56d' },
      background: {
        default: isDark ? '#100e14' : '#fbf8f2',
        paper: isDark ? '#18141f' : '#fffdf8',
      },
      text: {
        primary: isDark ? '#f6f0ff' : '#17121d',
        secondary: isDark ? '#c9bdd6' : '#6a5f72',
      },
      divider: isDark ? 'rgba(214,181,109,0.18)' : 'rgba(91,42,134,0.14)',
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: 'Roboto, Arial, sans-serif',
      h1: { fontWeight: 300 },
      h2: { fontWeight: 400 },
      h4: { fontWeight: 400 },
      h5: { fontWeight: 500 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            border: `1px solid ${isDark ? 'rgba(214,181,109,0.14)' : 'rgba(91,42,134,0.10)'}`,
            boxShadow: isDark ? '0 18px 50px rgba(0,0,0,0.28)' : '0 18px 50px rgba(91,42,134,0.08)',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
      },
    },
  });
}
