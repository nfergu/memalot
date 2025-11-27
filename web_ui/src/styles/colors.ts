/**
 * Centralized color palette for the Memalot web application.
 * Color scheme: https://coolors.co/cc2936-f1bf98-3189c0-eee5e9-68a357
 */

export const darkColors = {
  // Primary colors - from Coolors palette
  primary: {
    yellow: '#F1BF98',      // Peach/Sand - warm accent
    cyan: '#68A357',        // Green - success and positive states
    magenta: '#EEE5E9',     // Light pink/beige - soft accent
    blue: '#3189C0',        // Blue - primary interactive color
    brightBlue: '#4BA3D4',  // Lighter blue - highlights
    green: '#68A357',       // Green for success states
    red: '#CC2936',         // Red/Crimson for errors
  },

  // Semantic colors
  semantic: {
    success: '#68A357',     // Green for success
    warning: '#F1BF98',     // Peach for warnings
    error: '#CC2936',       // Red for errors
    info: '#3189C0',        // Blue for info
  },

  // Memory-related colors
  memory: {
    increase: '#CC2936',    // Red for memory increases
    decrease: '#68A357',    // Green for decreases
    absolute: '#3189C0',    // Blue for absolute values
  },

  // Text colors
  text: {
    primary: '#EEE5E9',     // Light pink/beige for primary text
    secondary: '#D4C4CC',   // Muted pink-gray
    muted: '#B8A8B0',       // Darker pink-gray
    inverse: '#1A1A1A',     // Dark background
  },

  // Background colors
  background: {
    primary: '#1A1A1A',     // Very dark background
    secondary: '#252025',   // Dark pink-tinted gray
    tertiary: '#2F2A2F',    // Medium dark pink-gray
    card: '#2A252A',        // Card background
    hover: '#353035',       // Hover state
  },

  // Border colors
  border: {
    default: '#3189C0',     // Blue for primary borders
    subtle: '#353035',      // Subtle borders
    strong: '#4A454A',      // Strong borders
  },

  // Table-specific colors
  table: {
    headerBackground: '#252025',
    headerText: '#F1BF98',  // Peach for headers
    rowEven: '#2A252A',
    rowOdd: '#252025',
    rowHover: '#353035',
    border: '#353035',
  },
} as const;

export const lightColors = {
  // Primary colors - from Coolors palette (adjusted for light mode)
  primary: {
    yellow: '#D4A578',      // Darker peach for better contrast
    cyan: '#4F7A3F',        // Darker green
    magenta: '#B8A8B0',      // Darker pink/beige
    blue: '#256A9A',        // Darker blue
    brightBlue: '#3189C0',  // Original blue for highlights
    green: '#4F7A3F',       // Darker green for success
    red: '#A81F2A',         // Darker red for errors
  },

  // Semantic colors
  semantic: {
    success: '#4F7A3F',     // Darker green for success
    warning: '#D4A578',     // Darker peach for warnings
    error: '#A81F2A',       // Darker red for errors
    info: '#256A9A',        // Darker blue for info
  },

  // Memory-related colors
  memory: {
    increase: '#A81F2A',    // Darker red for increases
    decrease: '#4F7A3F',    // Darker green for decreases
    absolute: '#256A9A',    // Darker blue for absolute values
  },

  // Text colors
  text: {
    primary: '#1A1A1A',     // Dark for primary text
    secondary: '#4A454A',   // Medium gray
    muted: '#6A656A',       // Lighter gray
    inverse: '#FFFFFF',     // White for dark backgrounds
  },

  // Background colors
  background: {
    primary: '#EEE5E9',     // Light pink/beige background
    secondary: '#F5F0F3',   // Very light pink/beige
    tertiary: '#FAF8F9',    // Almost white with pink tint
    card: '#FFFFFF',        // White card
    hover: '#F5F0F3',       // Light hover state
  },

  // Border colors
  border: {
    default: '#3189C0',     // Blue for primary borders
    subtle: '#E0D5DB',      // Light subtle borders
    strong: '#C4B7C0',      // Darker borders
  },

  // Table-specific colors
  table: {
    headerBackground: '#F5F0F3',
    headerText: '#D4A578',  // Darker peach for headers
    rowEven: '#FFFFFF',
    rowOdd: '#FAF8F9',
    rowHover: '#F5F0F3',
    border: '#E0D5DB',
  },
} as const;

export type ColorScheme = typeof darkColors | typeof lightColors;
export type Colors = typeof darkColors;

export const colors = darkColors;

