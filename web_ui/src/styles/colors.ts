/**
 * Centralized color palette for the Memalot web application.
 * These colors are inspired by the theme used in the CLI application.
 */

export const colors = {
  // Primary colors
  primary: {
    yellow: '#FFD700',
    cyan: '#00FFFF',
    magenta: '#FF00FF',
    blue: '#4169E1',
    green: '#00FF00',
    red: '#FF0000',
  },

  // Semantic colors
  semantic: {
    success: '#00FF00',
    warning: '#FFD700',
    error: '#FF0000',
    info: '#00FFFF',
  },

  // Memory-related colors
  memory: {
    increase: '#FF0000',
    decrease: '#00FF00',
    absolute: '#00FFFF',
  },

  // Text colors
  text: {
    primary: '#E0E0E0',
    secondary: '#A0A0A0',
    muted: '#808080',
    inverse: '#1A1A1A',
  },

  // Background colors
  background: {
    primary: '#1A1A1A',
    secondary: '#2D2D2D',
    tertiary: '#3A3A3A',
    card: '#252525',
    hover: '#333333',
  },

  // Border colors
  border: {
    default: '#FFD700',
    subtle: '#404040',
    strong: '#606060',
  },

  // Table-specific colors
  table: {
    headerBackground: '#2D2D2D',
    headerText: '#FFD700',
    rowEven: '#252525',
    rowOdd: '#2A2A2A',
    rowHover: '#333333',
    border: '#404040',
  },
} as const;

export type Colors = typeof colors;

