import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#d28a12', dark: '#a96e08', light: '#f3bd4e', contrastText: '#111a22' },
    secondary: { main: '#111a22', dark: '#0d151c', light: '#293943', contrastText: '#ffffff' },
    background: { default: '#fbfaf6', paper: '#fffefa' },
    text: { primary: '#202a32', secondary: '#68727a' },
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    button: { fontWeight: 800, textTransform: 'none', letterSpacing: '0.25px' },
    h1: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h2: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h3: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h4: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 6, padding: '12px 20px', boxShadow: 'none' },
        containedPrimary: { color: '#111a22' },
      },
    },
    MuiCard: { styleOverrides: { root: { borderRadius: 14 } } },
  },
});

export default theme;
