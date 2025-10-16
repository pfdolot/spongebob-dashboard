import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FFD700', // SpongeBob yellow
      light: '#FFF59D', // Light yellow
      dark: '#FBC02D', // Deeper yellow
      contrastText: '#000000',
    },
    secondary: {
      main: '#40C4FF', // Ocean blue
      light: '#80D8FF',
      dark: '#0091EA',
      contrastText: '#ffffff',
    },
    background: {
      default: '#E0F7FA', // Light aqua blue (underwater background)
      paper: '#FFFFFF', // Clean white for cards
    },
    text: {
      primary: '#004D40', // Seaweed dark green
      secondary: '#00796B', // Softer teal
    },
  },
  typography: {
    fontFamily: '"Comic Neue", "Poppins", "Roboto", "Arial", sans-serif', // fun cartoon-style font
    h4: {
      fontWeight: 700,
      color: '#0288D1', // Deep sea blue for titles
    },
    h5: {
      fontWeight: 600,
      color: '#00796B', // Seaweed green
    },
    body1: {
      color: '#004D40',
    },
    body2: {
      color: '#00695C',
    },
  },
  shape: {
    borderRadius: 20, // Rounded like bubbles
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 25,
          textTransform: 'none',
          fontWeight: 'bold',
          boxShadow: '0 3px 10px rgba(0, 150, 136, 0.3)', // teal glow
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 6px 16px rgba(0, 150, 136, 0.4)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0 4px 12px rgba(3, 169, 244, 0.3)', // watery blue shadow
          background: 'linear-gradient(180deg, #E0F7FA 0%, #FFFFFF 100%)', // ocean surface effect
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 'bold',
          borderRadius: 12,
          boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
        },
      },
    },
  },
});

export default theme;
