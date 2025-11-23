/**
 * Header component for the Memalot web application.
 */

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeToggle } from './ThemeToggle';

export const Header: React.FC = () => {
  const { theme } = useTheme();

  const styles = {
    header: {
      backgroundColor: theme.colors.background.secondary,
      borderBottom: `2px solid ${theme.colors.border.default}`,
      padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
      marginBottom: theme.spacing.xl,
    },
    headerContent: {
      maxWidth: '1400px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    titleSection: {
      flex: 1,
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
          <h1 style={styles.title}>Memalot Reports</h1>
          <p style={styles.subtitle}>Memory leak detection reports</p>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
};

