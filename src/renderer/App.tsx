import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import cacheRtl from './theme/rtlCache';
import Sidebar from './components/Layout/Sidebar';
import WorkerPage from './features/workers/WorkerPage';

// Define a consistent font stack for the whole app
// 1. 'Jameel Noori Nastaleeq' (Best for Urdu)
// 2. 'Noto Nastaliq Urdu' (Google standard)
// 3. 'Urdu Typesetting' (Windows default)
// 4. 'Arial' (Fallback)
const urduFontStack =
  '"Jameel Noori Nastaleeq", "Noto Nastaliq Urdu", "Urdu Typesetting", "Arial", sans-serif';

const theme = createTheme({
  direction: 'rtl',
  typography: {
    fontFamily: urduFontStack, // Applies to body text
    h1: { fontFamily: urduFontStack },
    h2: { fontFamily: urduFontStack },
    h3: { fontFamily: urduFontStack },
    h4: { fontFamily: urduFontStack },
    h5: { fontFamily: urduFontStack },
    h6: { fontFamily: urduFontStack },
    button: { fontFamily: urduFontStack, fontWeight: 'bold' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: urduFontStack,
        },
      },
    },
  },
});

export default function App() {
  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Box sx={{ display: 'flex' }} dir="rtl">
            <Sidebar />
            <Box
              component="main"
              sx={{
                flexGrow: 1,
                p: 3,
                backgroundColor: '#f8fafc',
                minHeight: '100vh',
              }}
            >
              <Box sx={{ height: 10 }} /> {/* Top Spacer */}
              <Routes>
                <Route path="/" element={<h1>مرکزی صفحہ (Dashboard)</h1>} />
                <Route path="/workers" element={<WorkerPage />} />
              </Routes>
            </Box>
          </Box>
        </Router>
      </ThemeProvider>
    </CacheProvider>
  );
}
