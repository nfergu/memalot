/**
 * Pagination component for navigating through pages of data.
 */

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  total: number;
  pageSize: number;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  total,
  pageSize,
}) => {
  const { theme } = useTheme();
  const [hoveredButton, setHoveredButton] = React.useState<string | null>(null);

  const styles = {
    container: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: theme.spacing.md,
      backgroundColor: theme.colors.background.card,
      borderTop: `1px solid ${theme.colors.table.border}`,
      fontFamily: theme.typography.fonts.body,
    },
    info: {
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.text.secondary,
    },
    controls: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    button: {
      padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      fontSize: theme.typography.sizes.sm,
      fontWeight: theme.typography.weights.medium,
      color: theme.colors.text.primary,
      backgroundColor: theme.colors.background.tertiary,
      border: `1px solid ${theme.colors.border.subtle}`,
      borderRadius: theme.radii.sm,
      cursor: 'pointer',
      transition: theme.transitions.fast,
      fontFamily: theme.typography.fonts.body,
    },
    buttonHover: {
      backgroundColor: theme.colors.background.hover,
      borderColor: theme.colors.border.default,
    },
    buttonDisabled: {
      cursor: 'not-allowed',
      opacity: 0.5,
    },
    pageInfo: {
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.text.primary,
      fontFamily: theme.typography.fonts.mono,
      minWidth: '100px',
      textAlign: 'center' as const,
    },
  };

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, total);

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handleFirst = () => {
    if (currentPage > 1) {
      onPageChange(1);
    }
  };

  const handleLast = () => {
    if (currentPage < totalPages) {
      onPageChange(totalPages);
    }
  };

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <div style={styles.container}>
      <div style={styles.info}>
        Showing {startItem} to {endItem} of {total} reports
      </div>
      <div style={styles.controls}>
        <button
          style={{
            ...styles.button,
            ...(isFirstPage ? styles.buttonDisabled : {}),
            ...(hoveredButton === 'first' && !isFirstPage ? styles.buttonHover : {}),
          }}
          onClick={handleFirst}
          disabled={isFirstPage}
          onMouseEnter={() => setHoveredButton('first')}
          onMouseLeave={() => setHoveredButton(null)}
        >
          First
        </button>
        <button
          style={{
            ...styles.button,
            ...(isFirstPage ? styles.buttonDisabled : {}),
            ...(hoveredButton === 'prev' && !isFirstPage ? styles.buttonHover : {}),
          }}
          onClick={handlePrevious}
          disabled={isFirstPage}
          onMouseEnter={() => setHoveredButton('prev')}
          onMouseLeave={() => setHoveredButton(null)}
        >
          Previous
        </button>
        <div style={styles.pageInfo}>
          Page {currentPage} of {totalPages}
        </div>
        <button
          style={{
            ...styles.button,
            ...(isLastPage ? styles.buttonDisabled : {}),
            ...(hoveredButton === 'next' && !isLastPage ? styles.buttonHover : {}),
          }}
          onClick={handleNext}
          disabled={isLastPage}
          onMouseEnter={() => setHoveredButton('next')}
          onMouseLeave={() => setHoveredButton(null)}
        >
          Next
        </button>
        <button
          style={{
            ...styles.button,
            ...(isLastPage ? styles.buttonDisabled : {}),
            ...(hoveredButton === 'last' && !isLastPage ? styles.buttonHover : {}),
          }}
          onClick={handleLast}
          disabled={isLastPage}
          onMouseEnter={() => setHoveredButton('last')}
          onMouseLeave={() => setHoveredButton(null)}
        >
          Last
        </button>
      </div>
    </div>
  );
};

