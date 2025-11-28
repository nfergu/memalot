/**
 * ThemeContext provides theme management across the application.
 * Always uses dark mode.
 */

import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { darkColors } from '../styles/colors';
import { typography } from '../styles/typography';
import { spacing } from '../styles/spacing';

type ColorPalette = {
  primary: {
    yellow: string;
    cyan: string;
    magenta: string;
    blue: string;
    brightBlue: string;
    green: string;
    red: string;
  };
  semantic: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  memory: {
    increase: string;
    decrease: string;
    absolute: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    inverse: string;
  };
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    card: string;
    hover: string;
  };
  border: {
    default: string;
    subtle: string;
    strong: string;
  };
  table: {
    headerBackground: string;
    headerText: string;
    rowEven: string;
    rowOdd: string;
    rowHover: string;
    border: string;
  };
};

export interface Theme {
  colors: ColorPalette;
  typography: typeof typography;
  spacing: typeof spacing;
  radii: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  transitions: {
    fast: string;
    normal: string;
    slow: string;
  };
}

interface ThemeContextType {
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const createTheme = (): Theme => ({
  colors: darkColors,
  typography,
  spacing,
  radii: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
  },
  transitions: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    normal: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
  },
});

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const theme = createTheme();

  useEffect(() => {
    document.body.style.backgroundColor = theme.colors.background.primary;
    document.body.style.color = theme.colors.text.primary;
  }, [theme.colors.background.primary, theme.colors.text.primary]);

  return (
    <ThemeContext.Provider value={{ theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

