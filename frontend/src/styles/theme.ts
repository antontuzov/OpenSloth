// src/styles/theme.ts
export const slothTheme = {
  // Primary (Sloth base)
  primary: {
    50: '#F8F9F9',
    100: '#E8EBEA',
    200: '#C5CECD',
    300: '#93A2A1',
    400: '#6B7F7E',
    500: '#474F4E', // Main sloth #474F4E
    600: '#3A4140',
    700: '#2E3433',
    800: '#222726',
    900: '#1A1D1C',
  },
  // Accent (warm earth tones)
  accent: {
    sand: '#DC9A6E',    // Soft terracotta
    moss: '#6A8F7A',    // Muted green
    clay: '#856048',    // Earth brown
    cream: '#FFF6E3',   // Light background
  },
  // Semantic
  success: '#7FB069',
  warning: '#E6A95C',
  error: '#C95A5A',
  // Text
  text: {
    primary: '#1A1D1C',
    secondary: '#474F4E',
    muted: '#93A2A1',
    inverse: '#F8F9F9',
  },
  // Background
  bg: {
    default: '#FFFFFF',
    alt: '#F8F9F9',
    dark: '#1A1D1C',
    card: '#FFFFFF',
  },
  // Borders
  border: {
    light: '#E8EBEA',
    medium: '#C5CECD',
    dark: '#6B7F7E',
  },
} as const;
