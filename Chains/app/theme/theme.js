const colors = {
  black: '#000',
  white: '#fff',
  // Grays
  backgroundDark: '#121212',
  surfaceDark: '#1E1E1E',
  secondaryDark: '#1A1A1A',
  tertiaryGray: '#333333',
  // Primary / Accent Colors
  primary: '#fb5173', // A common pink from the designs
  welcomePrimary: '#FFD700',
  achievementsPrimary: '#FF5733',
  notificationsPrimary: '#f90637',
  discoverPrimary: '#39FF14',
  loginPrimary: '#00BFFF',
  // Semantic Colors
  success: '#28A745',
  error: '#DC3545',
  // Text Colors
  textLight: '#F5F5F5',
  textDark: '#FFFFFF',
  textSecondaryDark: '#A9A9A9',
};

const typography = {
  fontFamily: {
    display: 'PlusJakartaSans-Regular', // Assuming font files will be named this way
    bold: 'PlusJakartaSans-Bold',
  },
  fontSizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
  },
};

const theme = {
  colors,
  typography,
};

export default theme;
