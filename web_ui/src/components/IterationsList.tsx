/**
 * IterationsList component displays a list of iterations for a report.
 */

import React from 'react';
import { ReportIteration } from '../types/Report';
import { useTheme } from '../contexts/ThemeContext';

interface IterationsListProps {
  reportId: string;
  iterations: ReportIteration[];
  onClose: () => void;
  onIterationClick: (reportId: string, iterationNumber: number) => void;
}

export const IterationsList: React.FC<IterationsListProps> = ({
  reportId,
  iterations,
  onClose,
  onIterationClick,
}) => {
  const { theme } = useTheme();

  const formatBytes = (bytes: number): string => {
    const units = ['B', 'KB', 'MB', 'GB'];
    let size = bytes;
    let unitIndex = 0;
    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }
    return `${size.toFixed(2)} ${units[unitIndex]}`;
  };

  const formatDateTime = (isoString: string): string => {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  const styles = {
    container: {
      marginTop: theme.spacing.xl,
      borderRadius: theme.radii.md,
      boxShadow: theme.shadows.md,
      backgroundColor: theme.colors.background.card,
      overflow: 'hidden' as const,
    },
    header: {
      padding: theme.spacing.lg,
      backgroundColor: theme.colors.background.secondary,
      borderBottom: `1px solid ${theme.colors.primary.blue}`,
      display: 'flex' as const,
      justifyContent: 'space-between' as const,
      alignItems: 'center' as const,
    },
    headerTitle: {
      fontSize: theme.typography.sizes.xl,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text.primary,
      fontFamily: theme.typography.fonts.heading,
    },
    headerSubtitle: {
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.text.secondary,
      fontFamily: theme.typography.fonts.mono,
      marginTop: theme.spacing.xs,
    },
    closeButton: {
      padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      backgroundColor: theme.colors.background.tertiary,
      border: '1px solid #FFFFFF',
      borderRadius: theme.radii.md,
      color: theme.colors.text.primary,
      fontSize: theme.typography.sizes.sm,
      fontFamily: theme.typography.fonts.body,
      cursor: 'pointer' as const,
      transition: theme.transitions.fast,
    },
    closeButtonHover: {
      backgroundColor: theme.colors.background.hover,
      borderColor: theme.colors.border.default,
    },
    tableContainer: {
      overflowX: 'auto' as const,
    },
    table: {
      width: '100%',
      tableLayout: 'fixed' as const,
      borderCollapse: 'collapse' as const,
      fontSize: theme.typography.sizes.sm,
      fontFamily: theme.typography.fonts.body,
    },
    thead: {
      backgroundColor: theme.colors.table.headerBackground,
      borderBottom: `1px solid ${theme.colors.primary.blue}`,
    },
    th: {
      padding: theme.spacing.md,
      textAlign: 'left' as const,
      fontWeight: theme.typography.weights.semibold,
      color: theme.colors.table.headerText,
      fontSize: theme.typography.sizes.sm,
      textTransform: 'uppercase' as const,
      letterSpacing: '0.05em',
    },
    thRight: {
      textAlign: 'right' as const,
    },
    tbody: {
      backgroundColor: theme.colors.background.card,
    },
    tr: {
      borderBottom: `1px solid ${theme.colors.table.border}`,
      transition: theme.transitions.fast,
      cursor: 'pointer' as const,
    },
    trHover: {
      backgroundColor: theme.colors.table.rowHover,
    },
    td: {
      padding: theme.spacing.md,
      color: theme.colors.text.primary,
      fontSize: theme.typography.sizes.sm,
    },
    tdMono: {
      fontFamily: theme.typography.fonts.mono,
      color: theme.colors.primary.cyan,
    },
    tdRight: {
      textAlign: 'right' as const,
      fontFamily: theme.typography.fonts.mono,
    },
    tdNumber: {
      color: theme.colors.primary.magenta,
    },
    tdMemory: {
      color: theme.colors.primary.yellow,
    },
    tdLeaked: {
      color: theme.colors.primary.red,
    },
    emptyState: {
      padding: theme.spacing.xl,
      textAlign: 'center' as const,
      color: theme.colors.text.secondary,
      fontSize: theme.typography.sizes.base,
      backgroundColor: theme.colors.background.card,
      fontFamily: theme.typography.fonts.body,
    },
  };

  const [hoveredClose, setHoveredClose] = React.useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <div style={styles.headerTitle}>Report Iterations</div>
          <div style={styles.headerSubtitle}>Report ID: {reportId}</div>
        </div>
        <button
          style={{
            ...styles.closeButton,
            ...(hoveredClose ? styles.closeButtonHover : {}),
          }}
          onMouseEnter={() => setHoveredClose(true)}
          onMouseLeave={() => setHoveredClose(false)}
          onClick={onClose}
        >
          Close
        </button>
      </div>
      {iterations.length === 0 ? (
        <div style={styles.emptyState}>
          No iterations in this report
        </div>
      ) : (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead style={styles.thead}>
              <tr>
                <th style={{ ...styles.th, width: '10%' }}>Iteration</th>
                <th style={{ ...styles.th, width: '20%' }}>Start Time</th>
                <th style={{ ...styles.th, width: '20%' }}>End Time</th>
                <th style={{ ...styles.th, ...styles.thRight, width: '25%' }}>Memory Usage</th>
                <th style={{ ...styles.th, ...styles.thRight, width: '25%' }}>Leaked Objects</th>
              </tr>
            </thead>
            <tbody style={styles.tbody}>
              {iterations.map((iteration) => {
                const memoryUsage = iteration.memoryUsage;
                const memoryText = formatBytes(memoryUsage.currentRssBytes);
                const memoryDiffValue = memoryUsage.currentRssDiff;
                const memoryDiffText = memoryDiffValue
                  ? ` (${memoryDiffValue >= 0 ? '+' : ''}${formatBytes(memoryDiffValue)})`
                  : '';
                const memoryDiffColor = memoryDiffValue !== null
                  ? (memoryDiffValue >= 0 ? theme.colors.memory.increase : theme.colors.memory.decrease)
                  : null;

                return (
                  <tr
                    key={iteration.iterationNumber}
                    style={styles.tr}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onIterationClick(reportId, iteration.iterationNumber);
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = theme.colors.table.rowHover;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '';
                    }}
                  >
                    <td style={{ ...styles.td, ...styles.tdMono, ...styles.tdNumber }}>
                      {iteration.iterationNumber}
                    </td>
                    <td style={{ ...styles.td, ...styles.tdMono }}>
                      {formatDateTime(iteration.startTime)}
                    </td>
                    <td style={{ ...styles.td, ...styles.tdMono }}>
                      {formatDateTime(iteration.endTime)}
                    </td>
                    <td style={{ ...styles.td, ...styles.tdRight, ...styles.tdMemory }}>
                      {memoryText}
                      {memoryDiffText && (
                        <span style={{ color: memoryDiffColor || undefined }}>
                          {memoryDiffText}
                        </span>
                      )}
                    </td>
                    <td style={{ ...styles.td, ...styles.tdRight, ...styles.tdLeaked }}>
                      {iteration.totalLeakedObjects}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
