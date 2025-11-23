/**
 * Type definitions for Memalot report data.
 */

export interface ReportSummary {
  reportId: string;
  entrypoint: string;
  arguments: string[];
  startTime: string;
  iterationCount: number;
}

export interface ReportsResponse {
  reports: ReportSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

