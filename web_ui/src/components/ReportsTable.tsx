/**
 * ReportsTable component displays a table of memory leak reports.
 */

import React from 'react';
import { ReportSummary } from '../types/Report';
import { useTheme } from '../contexts/ThemeContext';
import { Pagination } from './Pagination';

interface ReportsTableProps {
  reports: ReportSummary[];
  currentPage: number;
  totalPages: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onReportClick: (reportId: string) => void;
}

export const ReportsTable: React.FC<ReportsTableProps> = ({
  reports,
  currentPage,
  totalPages,
  total,
  pageSize,
  onPageChange,
  onReportClick,
}) => {
  const { theme } = useTheme();
  const [hoveredRow, setHoveredRow] = React.useState<number | null>(null);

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
    },
    headerTitle: {
      fontSize: theme.typography.sizes.xl,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text.primary,
      fontFamily: theme.typography.fonts.heading,
    },
    tableContainer: {
      width: '100%',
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
      color: theme.colors.primary.magenta,
    },
    tdStartTime: {
      fontFamily: theme.typography.fonts.mono,
      color: theme.colors.text.secondary,
    },
    tdArguments: {
      fontFamily: theme.typography.fonts.mono,
      color: theme.colors.text.secondary,
      whiteSpace: 'normal' as const,
      wordBreak: 'break-word' as const,
    },
    tdEntrypoint: {
      fontFamily: theme.typography.fonts.mono,
      whiteSpace: 'normal' as const,
      wordBreak: 'break-word' as const,
    },
    tdReportId: {
    },
    emptyState: {
      padding: theme.spacing.xl,
      textAlign: 'center' as const,
      color: theme.colors.text.secondary,
      fontSize: theme.typography.sizes.base,
      backgroundColor: theme.colors.background.card,
    },
  };

  if (reports.length === 0 && total === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.headerTitle}>Memory Leak Reports</div>
        </div>
        <div style={styles.emptyState}>
          No reports found.
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerTitle}>Memory Leak Reports</div>
      </div>
      <div style={styles.tableContainer}>
        <table style={styles.table}>
        <thead style={styles.thead}>
          <tr>
            <th style={{ ...styles.th, width: '12%' }}>Report ID</th>
            <th style={{ ...styles.th, ...styles.thRight, width: '10%' }}>Iterations</th>
            <th style={{ ...styles.th, width: '17%' }}>Start Time</th>
            <th style={{ ...styles.th, width: '33%' }}>Entrypoint</th>
            <th style={{ ...styles.th, width: '28%' }}>Arguments</th>
          </tr>
        </thead>
        <tbody style={styles.tbody}>
          {reports.map((report, index) => {
            const startTime = new Date(report.startTime);
            const formattedTime = startTime.toLocaleString('en-US', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false,
            });
            
            const argsString = report.arguments.join(' ');

            return (
              <tr
                key={report.reportId}
                style={{
                  ...styles.tr,
                  ...(hoveredRow === index ? styles.trHover : {}),
                }}
                onMouseEnter={() => setHoveredRow(index)}
                onMouseLeave={() => setHoveredRow(null)}
                onClick={() => onReportClick(report.reportId)}
              >
                <td style={{ ...styles.td, ...styles.tdMono, ...styles.tdReportId }}>
                  {report.reportId}
                </td>
                <td style={{ ...styles.td, ...styles.tdRight }}>
                  {report.iterationCount}
                </td>
                <td style={{ ...styles.td, ...styles.tdStartTime }}>
                  {formattedTime}
                </td>
                <td style={{ ...styles.td, ...styles.tdMono, ...styles.tdEntrypoint }}>
                  {report.entrypoint}
                </td>
                <td style={{ ...styles.td, ...styles.tdArguments }}>
                  {argsString || '(none)'}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          total={total}
          pageSize={pageSize}
        />
      )}
    </div>
  );
};

