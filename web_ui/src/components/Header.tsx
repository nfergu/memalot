/**
 * Header component for the Memalot web application.
 */

import React from 'react';
import { theme } from '../styles';

const styles = {
  header: {
    backgroundColor: theme.colors.background.secondary,
    borderBottom: `2px solid ${theme.colors.border.default}`,
    padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
    marginBottom: theme.spacing.xl,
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

export const Header: React.FC = () => {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>Memalot Reports</h1>
      <p style={styles.subtitle}>Memory leak detection reports</p>
    </header>
  );
};

