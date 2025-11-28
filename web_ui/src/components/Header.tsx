/**
 * Header component for the Memalot web application.
 */

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  onLogoClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
  const { theme } = useTheme();

  const styles = {
    header: {
      backgroundColor: theme.colors.background.secondary,
      borderBottom: `2px solid ${theme.colors.border.default}`,
      marginBottom: theme.spacing.xl,
    },
    headerContent: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
      display: 'flex',
      alignItems: 'center',
    },
    titleSection: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.md,
    },
    logo: {
      height: '48px',
      width: 'auto',
      display: 'block',
      cursor: onLogoClick ? 'pointer' as const : 'default' as const,
    },
    titleContainer: {
      display: 'flex',
      flexDirection: 'column' as const,
    },
    title: {
      margin: 0,
      fontSize: theme.typography.sizes['3xl'],
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.primary.yellow,
      fontFamily: theme.typography.fonts.heading,
    },
    subtitle: {
      margin: `${theme.spacing.sm} 0 0 0`,
      fontSize: theme.typography.sizes.base,
      fontWeight: theme.typography.weights.normal,
      color: theme.colors.text.secondary,
      fontFamily: theme.typography.fonts.body,
    },
  };

  return (
    <header style={styles.header}>
      <div style={styles.headerContent}>
        <div style={styles.titleSection}>
          <div style={styles.titleContainer}>
            <img 
              src="/logo.png" 
              alt="Memalot Logo" 
              style={styles.logo}
              onClick={onLogoClick}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

