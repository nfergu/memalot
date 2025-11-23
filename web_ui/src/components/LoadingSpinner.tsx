/**
 * LoadingSpinner component displays a loading indicator.
 */

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const keyframes = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

export const LoadingSpinner: React.FC = () => {
  const { theme } = useTheme();

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing['2xl'],
    },
    spinner: {
      width: '48px',
      height: '48px',
      border: `4px solid ${theme.colors.background.tertiary}`,
      borderTop: `4px solid ${theme.colors.primary.yellow}`,
      borderRadius: theme.radii.full,
      animation: 'spin 1s linear infinite',
    },
    text: {
      marginTop: theme.spacing.md,
      fontSize: theme.typography.sizes.base,
      color: theme.colors.text.secondary,
      fontFamily: theme.typography.fonts.body,
    },
  };

  return (
    <>
      <style>{keyframes}</style>
      <div style={styles.container}>
        <div style={styles.spinner} />
        <p style={styles.text}>Loading reports...</p>
      </div>
    </>
  );
};

