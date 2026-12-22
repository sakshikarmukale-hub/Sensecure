import { createTheme, ThemeProvider, CssBaseline, Box } from '@mui/material';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRouting from './routing/Approuting';

const theme = createTheme({
  palette: {
    primary: {
      main: '#d28a12',
      contrastText: '#151b20',
    },
    background: {
      default: '#fbfaf6',
    },
    text: {
      primary: '#202a32',
      secondary: '#68727a',
    },
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h2: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h3: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h4: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h5: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h6: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': { boxSizing: 'border-box' },
        html: { scrollBehavior: 'smooth' },
        body: {
          fontFamily: '"DM Sans", sans-serif',
          color: '#202a32',
          background: '#fbfaf6',
          overflowX: 'hidden',
        },
        a: { textDecoration: 'none' },
      },
    },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Navbar — always visible */}
      <Navbar />

      {/* Main content — only the active page renders here */}
      <Box component="main" sx={{ minHeight: '60vh', flex: 1 }}>
        <AppRouting />
      </Box>

      {/* Footer — always visible */}
      <Footer />
    </ThemeProvider>
  );
}
