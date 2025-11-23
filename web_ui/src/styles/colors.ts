/**
 * Centralized color palette for the Memalot web application.
 * Color scheme: https://coolors.co/78d5d7-63d2ff-ffd166-2081c3-c4b7cb
 */

export const darkColors = {
  // Primary colors - from Coolors palette
  primary: {
    yellow: '#FFD166',      // Mustard - warm accent
    cyan: '#78D5D7',        // Tiffany Blue - primary brand color
    magenta: '#C4B7CB',     // Thistle - soft purple accent
    blue: '#2081C3',        // Cerulean - primary interactive color
    brightBlue: '#63D2FF',  // Vivid Sky Blue - highlights
    green: '#78D5D7',       // Using cyan for success states
    red: '#FF6B6B',         // Complementary red for errors
  },

  // Semantic colors
  semantic: {
    success: '#78D5D7',     // Tiffany Blue for success
    warning: '#FFD166',     // Mustard for warnings
    error: '#FF6B6B',       // Soft red for errors
    info: '#63D2FF',        // Vivid Sky Blue for info
  },

  // Memory-related colors
  memory: {
    increase: '#FF6B6B',    // Soft red for memory increases
    decrease: '#78D5D7',    // Tiffany Blue for decreases
    absolute: '#63D2FF',    // Vivid Sky Blue for absolute values
  },

  // Text colors
  text: {
    primary: '#E8F1F5',     // Light blue-tinted white
    secondary: '#A8C5CE',   // Muted blue-gray
    muted: '#7A92A0',       // Darker blue-gray
    inverse: '#1A1A1A',     // Dark background
  },

  // Background colors
  background: {
    primary: '#0F1419',     // Very dark blue-black
    secondary: '#1A2128',   // Dark blue-gray
    tertiary: '#252E38',    // Medium dark blue-gray
    card: '#1E2730',        // Card background
    hover: '#2A3540',       // Hover state
  },

  // Border colors
  border: {
    default: '#2081C3',     // Cerulean for primary borders
    subtle: '#2A3540',      // Subtle borders
    strong: '#3A4A58',      // Strong borders
  },

  // Table-specific colors
  table: {
    headerBackground: '#1A2128',
    headerText: '#FFD166',  // Mustard for headers
    rowEven: '#1E2730',
    rowOdd: '#1A2128',
    rowHover: '#2A3540',
    border: '#2A3540',
  },
} as const;

export const lightColors = {
  // Primary colors - from Coolors palette (adjusted for light mode)
  primary: {
    yellow: '#E6A800',      // Darker mustard for better contrast
    cyan: '#2BA5A8',        // Darker tiffany blue
    magenta: '#8B7A93',     // Darker thistle
    blue: '#1A6A9E',        // Darker cerulean
    brightBlue: '#0FA3D9',  // Darker vivid sky blue
    green: '#2BA5A8',       // Darker cyan for success
    red: '#D93636',         // Darker red for errors
  },

  // Semantic colors
  semantic: {
    success: '#2BA5A8',     // Darker tiffany blue
    warning: '#E6A800',     // Darker mustard
    error: '#D93636',       // Darker red
    info: '#0FA3D9',        // Darker vivid sky blue
  },

  // Memory-related colors
  memory: {
    increase: '#D93636',    // Darker red for increases
    decrease: '#2BA5A8',    // Darker tiffany blue for decreases
    absolute: '#0FA3D9',    // Darker vivid sky blue
  },

  // Text colors
  text: {
    primary: '#1A2128',     // Dark blue-gray for primary text
    secondary: '#3A4A58',   // Medium blue-gray
    muted: '#5A6A78',       // Lighter blue-gray
    inverse: '#FFFFFF',     // White for dark backgrounds
  },

  // Background colors
  background: {
    primary: '#FFFFFF',     // White background
    secondary: '#F0F5F8',   // Very light blue-gray
    tertiary: '#E5EDF2',    // Light blue-gray
    card: '#FAFCFD',        // Off-white card
    hover: '#E8F1F5',       // Light hover state
  },

  // Border colors
  border: {
    default: '#2081C3',     // Cerulean for primary borders
    subtle: '#D0DCE5',      // Light subtle borders
    strong: '#A8C5CE',      // Darker borders
  },

  // Table-specific colors
  table: {
    headerBackground: '#F0F5F8',
    headerText: '#E6A800',  // Darker mustard for headers
    rowEven: '#FAFCFD',
    rowOdd: '#FFFFFF',
    rowHover: '#E8F1F5',
    border: '#D0DCE5',
  },
} as const;

export type ColorScheme = typeof darkColors | typeof lightColors;
export type Colors = typeof darkColors;

export const colors = darkColors;

