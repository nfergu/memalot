/**
 * Main App component for the Memalot web application.
 */

import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { ReportsTable } from './components/ReportsTable';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { fetchReports } from './services/api';
import { ReportSummary } from './types/Report';
import { useTheme } from './contexts/ThemeContext';

export const App: React.FC = () => {
  const { theme } = useTheme();

  const styles = {
    app: {
      minHeight: '100vh',
      backgroundColor: theme.colors.background.primary,
    },
    container: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: `0 ${theme.spacing.xl}`,
    },
    content: {
      paddingBottom: theme.spacing.xl,
    },
    footer: {
      textAlign: 'center' as const,
      padding: theme.spacing.lg,
      color: theme.colors.text.muted,
      fontSize: theme.typography.sizes.sm,
      fontFamily: theme.typography.fonts.body,
    },
  };
  const [reports, setReports] = useState<ReportSummary[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [pageSize] = useState<number>(30);

  const loadReports = async (page: number = 1) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetchReports(page, pageSize);
      setReports(response.reports);
      setCurrentPage(response.page);
      setTotalPages(response.totalPages);
      setTotal(response.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    loadReports(page);
  };

  useEffect(() => {
    loadReports();
  }, []);

  return (
    <div style={styles.app}>
      <Header />
      <div style={styles.container}>
        <div style={styles.content}>
          {loading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} onRetry={() => loadReports(currentPage)} />}
          {!loading && !error && (
            <ReportsTable
              reports={reports}
              currentPage={currentPage}
              totalPages={totalPages}
              total={total}
              pageSize={pageSize}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </div>
      <footer style={styles.footer}>
        Memalot Memory Leak Detection
      </footer>
    </div>
  );
};

