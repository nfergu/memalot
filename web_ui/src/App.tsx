/**
 * Main App component for the Memalot web application.
 */

import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { ReportsTable } from './components/ReportsTable';
import { IterationsList } from './components/IterationsList';
import { IterationSummary } from './components/IterationSummary';
import { ObjectDetails } from './components/ObjectDetails';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { fetchReports, fetchReportIterations, fetchIterationDetails, fetchObjectDetails } from './services/api';
import { ReportSummary, ReportIteration, IterationDetails, ObjectDetails as ObjectDetailsType } from './types/Report';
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
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [iterations, setIterations] = useState<ReportIteration[]>([]);
  const [loadingIterations, setLoadingIterations] = useState<boolean>(false);
  const [iterationsError, setIterationsError] = useState<string | null>(null);
  const [selectedIterationDetails, setSelectedIterationDetails] = useState<IterationDetails | null>(null);
  const [loadingIterationDetails, setLoadingIterationDetails] = useState<boolean>(false);
  const [iterationDetailsError, setIterationDetailsError] = useState<string | null>(null);
  const [selectedObjectDetails, setSelectedObjectDetails] = useState<ObjectDetailsType | null>(null);
  const [loadingObjectDetails, setLoadingObjectDetails] = useState<boolean>(false);
  const [objectDetailsError, setObjectDetailsError] = useState<string | null>(null);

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

  const handleReportClick = async (reportId: string) => {
    setSelectedReportId(reportId);
    setLoadingIterations(true);
    setIterationsError(null);
    
    try {
      const response = await fetchReportIterations(reportId);
      setIterations(response.iterations);
    } catch (err) {
      setIterationsError(err instanceof Error ? err.message : 'Failed to load iterations');
    } finally {
      setLoadingIterations(false);
    }
  };

  const handleCloseIterations = () => {
    setSelectedReportId(null);
    setIterations([]);
    setIterationsError(null);
    setSelectedIterationDetails(null);
    setIterationDetailsError(null);
  };

  const handleIterationClick = async (reportId: string, iterationNumber: number) => {
    setLoadingIterationDetails(true);
    setIterationDetailsError(null);
    setSelectedIterationDetails(null); // Clear previous details
    // Ensure selectedReportId is set
    if (!selectedReportId) {
      setSelectedReportId(reportId);
    }
    
    try {
      const details = await fetchIterationDetails(reportId, iterationNumber);
      setSelectedIterationDetails(details);
    } catch (err) {
      setIterationDetailsError(err instanceof Error ? err.message : 'Failed to load iteration details');
    } finally {
      setLoadingIterationDetails(false);
    }
  };

  const handleCloseIterationSummary = () => {
    setSelectedIterationDetails(null);
    setIterationDetailsError(null);
    setSelectedObjectDetails(null);
    setObjectDetailsError(null);
  };

  const handleObjectClick = async (reportId: string, iterationNumber: number, objectId: number) => {
    setLoadingObjectDetails(true);
    setObjectDetailsError(null);
    setSelectedObjectDetails(null);
    
    try {
      const details = await fetchObjectDetails(reportId, iterationNumber, objectId);
      setSelectedObjectDetails(details);
    } catch (err) {
      setObjectDetailsError(err instanceof Error ? err.message : 'Failed to load object details');
    } finally {
      setLoadingObjectDetails(false);
    }
  };

  const handleCloseObjectDetails = () => {
    setSelectedObjectDetails(null);
    setObjectDetailsError(null);
  };

  const handleGoHome = () => {
    setSelectedReportId(null);
    setIterations([]);
    setLoadingIterations(false);
    setIterationsError(null);
    setSelectedIterationDetails(null);
    setLoadingIterationDetails(false);
    setIterationDetailsError(null);
    setSelectedObjectDetails(null);
    setLoadingObjectDetails(false);
    setObjectDetailsError(null);
  };

  useEffect(() => {
    loadReports();
  }, []);

  return (
    <div style={styles.app}>
      <Header onLogoClick={handleGoHome} />
      <div style={styles.container}>
        <div style={styles.content}>
          {loading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} onRetry={() => loadReports(currentPage)} />}
          {!loading && !error && !selectedReportId && (
            <ReportsTable
              reports={reports}
              currentPage={currentPage}
              totalPages={totalPages}
              total={total}
              pageSize={pageSize}
              onPageChange={handlePageChange}
              onReportClick={handleReportClick}
            />
          )}
          {selectedReportId && !selectedIterationDetails && (
            <>
              {loadingIterations && <LoadingSpinner />}
              {iterationsError && (
                <ErrorMessage
                  message={iterationsError}
                  onRetry={() => handleReportClick(selectedReportId)}
                />
              )}
              {!loadingIterations && !iterationsError && (
                <IterationsList
                  reportId={selectedReportId}
                  iterations={iterations}
                  onClose={handleCloseIterations}
                  onIterationClick={handleIterationClick}
                />
              )}
            </>
          )}
          {selectedReportId && (loadingIterationDetails || selectedIterationDetails) && !selectedObjectDetails && (
            <>
              {loadingIterationDetails && <LoadingSpinner />}
              {iterationDetailsError && (
                <ErrorMessage
                  message={iterationDetailsError}
                  onRetry={() => {
                    if (selectedReportId && selectedIterationDetails) {
                      handleIterationClick(selectedReportId, selectedIterationDetails.iterationNumber);
                    }
                  }}
                />
              )}
              {!loadingIterationDetails && !iterationDetailsError && selectedIterationDetails && (
                <IterationSummary
                  iterationDetails={selectedIterationDetails}
                  onClose={handleCloseIterationSummary}
                  onObjectClick={handleObjectClick}
                />
              )}
            </>
          )}
          {selectedObjectDetails && (
            <>
              {loadingObjectDetails && <LoadingSpinner />}
              {objectDetailsError && (
                <ErrorMessage
                  message={objectDetailsError}
                  onRetry={() => {
                    if (selectedIterationDetails) {
                      handleObjectClick(
                        selectedIterationDetails.reportId,
                        selectedIterationDetails.iterationNumber,
                        selectedObjectDetails.objectId
                      );
                    }
                  }}
                />
              )}
              {!loadingObjectDetails && !objectDetailsError && selectedObjectDetails && (
                <ObjectDetails
                  objectDetails={selectedObjectDetails}
                  onClose={handleCloseObjectDetails}
                />
              )}
            </>
          )}
        </div>
      </div>
      <footer style={styles.footer}>
        Memalot Memory Leak Detection
      </footer>
    </div>
  );
};

