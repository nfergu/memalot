/**
 * IterationSummary component displays detailed information for a single iteration.
 */

import React from 'react';
import { IterationDetails } from '../types/Report';
import { useTheme } from '../contexts/ThemeContext';

interface IterationSummaryProps {
  iterationDetails: IterationDetails;
  onClose: () => void;
  onObjectClick?: (reportId: string, iterationNumber: number, objectId: number) => void;
}

export const IterationSummary: React.FC<IterationSummaryProps> = ({
  iterationDetails,
  onClose,
  onObjectClick,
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

  const formatSize = (sizeBytes: { approxSize: number; upperBoundKnown: boolean; prefix: string }): string => {
    const formatted = formatBytes(sizeBytes.approxSize);
    const prefix = sizeBytes.prefix || '';
    const bound = sizeBytes.upperBoundKnown ? '' : ' (lower bound)';
    return `${prefix}${formatted}${bound}`;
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
    content: {
      padding: theme.spacing.lg,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
      fontSize: theme.typography.sizes.lg,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text.primary,
      fontFamily: theme.typography.fonts.heading,
      marginBottom: theme.spacing.md,
    },
    memoryDetails: {
      backgroundColor: theme.colors.background.secondary,
      padding: theme.spacing.md,
      borderRadius: theme.radii.md,
      fontFamily: theme.typography.fonts.mono,
      fontSize: theme.typography.sizes.sm,
    },
    memoryRow: {
      display: 'flex' as const,
      justifyContent: 'flex-start' as const,
      marginBottom: theme.spacing.xs,
      gap: theme.spacing.sm,
    },
    memoryLabel: {
      color: theme.colors.text.secondary,
    },
    memoryValue: {
      color: theme.colors.text.primary,
      fontWeight: theme.typography.weights.semibold,
    },
    memoryValueBytes: {
      color: theme.colors.primary.yellow,
    },
    memoryValuePercent: {
      color: theme.colors.primary.cyan,
    },
    tableContainer: {
      overflowX: 'auto' as const,
    },
    summaryTableWrapper: {
      backgroundColor: theme.colors.background.secondary,
      borderRadius: theme.radii.md,
      padding: theme.spacing.sm,
      border: `1px solid ${theme.colors.table.border}`,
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
      borderTop: `1px solid ${theme.colors.primary.blue}`,
      borderBottom: `1px solid ${theme.colors.primary.blue}`,
    },
    summaryThead: {
      backgroundColor: theme.colors.background.tertiary,
      borderTop: `1px solid ${theme.colors.primary.blue}`,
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
    summaryTbody: {
      backgroundColor: theme.colors.background.secondary,
    },
    tr: {
      borderBottom: `1px solid ${theme.colors.table.border}`,
      cursor: onObjectClick ? 'pointer' as const : 'default' as const,
      transition: theme.transitions.fast,
    },
    trNoPointer: {
      borderBottom: `1px solid ${theme.colors.table.border}`,
      cursor: 'default' as const,
      transition: theme.transitions.fast,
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
    tdLeaked: {
      color: theme.colors.primary.red,
    },
    tdSize: {
      color: theme.colors.primary.yellow,
    },
    objectStr: {
      fontFamily: theme.typography.fonts.mono,
      fontSize: theme.typography.sizes.xs,
      color: theme.colors.text.secondary,
      maxWidth: '400px',
      overflow: 'hidden' as const,
      textOverflow: 'ellipsis' as const,
      whiteSpace: 'nowrap' as const,
    },
  };

  const [hoveredClose, setHoveredClose] = React.useState(false);
  const memoryUsage = iterationDetails.memoryUsage;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <div style={styles.headerTitle}>
            Iteration {iterationDetails.iterationNumber} Summary
          </div>
          <div style={styles.headerSubtitle}>
            Report ID: {iterationDetails.reportId} | {formatDateTime(iterationDetails.startTime)} - {formatDateTime(iterationDetails.endTime)}
          </div>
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
      <div style={styles.content}>
        {/* Memory Details Section */}
        <div style={styles.section}>
          <div style={styles.sectionTitle}>Memory Details</div>
          <div style={styles.memoryDetails}>
            <div style={styles.memoryRow}>
              <span style={styles.memoryLabel}>Current RSS:</span>
              <span style={{ ...styles.memoryValue, ...styles.memoryValueBytes }}>
                {formatBytes(memoryUsage.currentRssBytes)}
                {memoryUsage.currentRssDiff !== null && (
                  <span style={{
                    color: memoryUsage.currentRssDiff >= 0
                      ? theme.colors.memory.increase
                      : theme.colors.memory.decrease
                  }}>
                    {' '}({memoryUsage.currentRssDiff >= 0 ? '+' : ''}{formatBytes(memoryUsage.currentRssDiff)})
                  </span>
                )}
              </span>
            </div>
            <div style={styles.memoryRow}>
              <span style={styles.memoryLabel}>System Memory Used:</span>
              <span style={{ ...styles.memoryValue, color: '#F1BF98' }}>
                {memoryUsage.systemPercentUsed.toFixed(2)}%
              </span>
            </div>
            {memoryUsage.peakRssBytes !== null && (
              <div style={styles.memoryRow}>
                <span style={styles.memoryLabel}>Peak RSS:</span>
                <span style={{ ...styles.memoryValue, ...styles.memoryValueBytes }}>
                  {formatBytes(memoryUsage.peakRssBytes)}
                  {memoryUsage.peakRssDiff !== null && (
                    <span style={{
                      color: memoryUsage.peakRssDiff >= 0
                        ? theme.colors.memory.increase
                        : theme.colors.memory.decrease
                    }}>
                      {' '}({memoryUsage.peakRssDiff >= 0 ? '+' : ''}{formatBytes(memoryUsage.peakRssDiff)})
                    </span>
                  )}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Leaked Objects Summary Table */}
        {iterationDetails.leakSummary.typeSummaries.length > 0 && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Leaked Objects Summary</div>
            <div style={styles.summaryTableWrapper}>
              <div style={styles.tableContainer}>
                <table style={styles.table}>
                  <thead style={styles.summaryThead}>
                    <tr>
                      <th style={{ ...styles.th, width: '50%' }}>Object Type</th>
                      <th style={{ ...styles.th, ...styles.thRight, width: '25%' }}>Count</th>
                      <th style={{ ...styles.th, ...styles.thRight, width: '25%' }}>Shallow Size</th>
                    </tr>
                  </thead>
                  <tbody style={styles.summaryTbody}>
                    {iterationDetails.leakSummary.typeSummaries.map((typeSummary, index) => (
                      <tr key={index} style={styles.trNoPointer}>
                        <td style={{ ...styles.td, ...styles.tdMono }}>
                          {typeSummary.objectType}
                        </td>
                        <td style={{ ...styles.td, ...styles.tdRight, ...styles.tdLeaked }}>
                          {typeSummary.count}
                        </td>
                        <td style={{ ...styles.td, ...styles.tdRight, ...styles.tdSize }}>
                          {typeSummary.shallowSizeBytes
                            ? formatSize(typeSummary.shallowSizeBytes)
                            : 'Unknown'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Object Details Summaries Table */}
        {iterationDetails.objectDetailsSummaries.length > 0 && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Object Details Summaries</div>
            <div style={styles.tableContainer}>
              <table style={styles.table}>
                <thead style={styles.thead}>
                  <tr>
                    <th style={{ ...styles.th, width: '20%' }}>Type</th>
                    <th style={{ ...styles.th, width: '10%' }}>ID</th>
                    <th style={{ ...styles.th, ...styles.thRight, width: '20%' }}>Deep Size</th>
                    <th style={{ ...styles.th, width: '50%' }}>String Representation</th>
                  </tr>
                </thead>
                <tbody style={styles.tbody}>
                  {iterationDetails.objectDetailsSummaries.map((objDetails, index) => (
                    <tr
                      key={index}
                      style={styles.tr}
                      onClick={() => {
                        if (onObjectClick) {
                          onObjectClick(
                            iterationDetails.reportId,
                            iterationDetails.iterationNumber,
                            objDetails.objectId
                          );
                        }
                      }}
                      onMouseEnter={(e) => {
                        if (onObjectClick) {
                          e.currentTarget.style.backgroundColor = theme.colors.table.rowHover;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (onObjectClick) {
                          e.currentTarget.style.backgroundColor = '';
                        }
                      }}
                    >
                      <td style={{ ...styles.td, ...styles.tdMono }}>
                        {objDetails.objectTypeName}
                      </td>
                      <td style={{ ...styles.td, ...styles.tdMono, ...styles.tdNumber }}>
                        {objDetails.objectId}
                      </td>
                      <td style={{ ...styles.td, ...styles.tdRight, ...styles.tdSize }}>
                        {formatSize(objDetails.deepSizeBytes)}
                      </td>
                      <td style={styles.td}>
                        <div style={styles.objectStr} title={objDetails.objectStr}>
                          {objDetails.objectStr}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {iterationDetails.leakSummary.typeSummaries.length === 0 && (
          <div style={styles.section}>
            <div style={{ ...styles.sectionTitle, color: theme.colors.text.secondary }}>
              {iterationDetails.iterationNumber === 1
                ? 'This is a warmup iteration. Reports will be available from the next iteration.'
                : 'No leaks found during this iteration.'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
