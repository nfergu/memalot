/**
 * ErrorMessage component displays error messages to the user.
 */

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  const { theme } = useTheme();
  const [isHovered, setIsHovered] = React.useState(false);

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing['2xl'],
      backgroundColor: theme.colors.background.card,
      borderRadius: theme.radii.md,
      border: `2px solid ${theme.colors.semantic.error}`,
      margin: theme.spacing.md,
    },
    title: {
      fontSize: theme.typography.sizes.xl,
      fontWeight: theme.typography.weights.semibold,
      color: theme.colors.semantic.error,
      marginBottom: theme.spacing.md,
      fontFamily: theme.typography.fonts.heading,
    },
    message: {
      fontSize: theme.typography.sizes.base,
      color: theme.colors.text.primary,
      marginBottom: theme.spacing.lg,
      textAlign: 'center' as const,
      fontFamily: theme.typography.fonts.body,
    },
    button: {
      padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
      fontSize: theme.typography.sizes.base,
      fontWeight: theme.typography.weights.medium,
      color: theme.colors.text.inverse,
      backgroundColor: theme.colors.primary.yellow,
      border: '1px solid #FFFFFF',
      borderRadius: theme.radii.md,
      cursor: 'pointer',
      transition: theme.transitions.fast,
      fontFamily: theme.typography.fonts.body,
    },
    buttonHover: {
      backgroundColor: theme.colors.primary.cyan,
      borderColor: theme.colors.border.default,
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Error</h2>
      <p style={styles.message}>{message}</p>
      {onRetry && (
        <button
          style={{
            ...styles.button,
            ...(isHovered ? styles.buttonHover : {}),
          }}
          onClick={onRetry}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          Retry
        </button>
      )}
    </div>
  );
};

