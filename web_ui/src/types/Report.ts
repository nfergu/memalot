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

export interface MemoryUsage {
  currentRssBytes: number;
  systemPercentUsed: number;
  peakRssBytes: number | null;
  currentRssDiff: number | null;
  peakRssDiff: number | null;
}

export interface ReportIteration {
  iterationNumber: number;
  startTime: string;
  endTime: string;
  memoryUsage: MemoryUsage;
  totalLeakedObjects: number;
}

export interface IterationsListResponse {
  reportId: string;
  iterations: ReportIteration[];
}

export interface TypeSummary {
  objectType: string;
  count: number;
  shallowSizeBytes: {
    approxSize: number;
    upperBoundKnown: boolean;
    prefix: string;
  } | null;
}

export interface LeakSummary {
  iteration: number;
  typeSummaries: TypeSummary[];
  maxTypesInSummary: number | null;
}

export interface ObjectDetailsSummary {
  objectTypeName: string;
  objectId: number;
  objectStr: string;
  deepSizeBytes: {
    approxSize: number;
    upperBoundKnown: boolean;
    prefix: string;
  };
  referrersChecked: boolean;
  hasReferrers: boolean;
}

export interface IterationDetails {
  reportId: string;
  iterationNumber: number;
  startTime: string;
  endTime: string;
  memoryUsage: MemoryUsage;
  leakSummary: LeakSummary;
  objectDetailsSummaries: ObjectDetailsSummary[];
}

export interface ReferrerNode {
  id: number;
  name: string;
  objectId: number;
  referentIds: number[];
  isRoot: boolean;
  isTarget: boolean;
}

export interface ObjectDetails {
  reportId: string;
  iterationNumber: number;
  objectTypeName: string;
  objectId: number;
  objectStr: string;
  deepSizeBytes: {
    approxSize: number;
    upperBoundKnown: boolean;
    prefix: string;
  };
  referrersChecked: boolean;
  referrerGraph: ReferrerNode[] | null;
}

