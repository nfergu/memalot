/**
 * API service for fetching report data from the backend.
 */

import { ReportsResponse, IterationsListResponse, IterationDetails, ObjectDetails } from '../types/Report';

const API_BASE_URL = '/api';

/**
 * Fetches paginated report summaries from the backend.
 * 
 * @param page - The page number (1-indexed).
 * @param pageSize - The number of items per page.
 * @returns A promise that resolves to the reports response.
 * @throws An error if the request fails.
 */
export async function fetchReports(page: number = 1, pageSize: number = 30): Promise<ReportsResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    page_size: pageSize.toString(),
  });
  
  const response = await fetch(`${API_BASE_URL}/reports?${params}`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch reports: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetches all iterations for a specific report.
 * 
 * @param reportId - The ID of the report.
 * @returns A promise that resolves to the iterations response.
 * @throws An error if the request fails.
 */
export async function fetchReportIterations(reportId: string): Promise<IterationsListResponse> {
  const response = await fetch(`${API_BASE_URL}/reports/${reportId}/iterations`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch iterations: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetches detailed information for a specific iteration of a report.
 * 
 * @param reportId - The ID of the report.
 * @param iterationNumber - The iteration number.
 * @returns A promise that resolves to the iteration details.
 * @throws An error if the request fails.
 */
export async function fetchIterationDetails(
  reportId: string,
  iterationNumber: number
): Promise<IterationDetails> {
  const response = await fetch(`${API_BASE_URL}/reports/${reportId}/iterations/${iterationNumber}`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch iteration details: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetches full details for a specific object in an iteration.
 * 
 * @param reportId - The ID of the report.
 * @param iterationNumber - The iteration number.
 * @param objectId - The object ID.
 * @returns A promise that resolves to the object details.
 * @throws An error if the request fails.
 */
export async function fetchObjectDetails(
  reportId: string,
  iterationNumber: number,
  objectId: number
): Promise<ObjectDetails> {
  const response = await fetch(
    `${API_BASE_URL}/reports/${reportId}/iterations/${iterationNumber}/objects/${objectId}`
  );
  
  if (!response.ok) {
    throw new Error(`Failed to fetch object details: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Checks if the backend API is healthy.
 * 
 * @returns A promise that resolves to true if the API is healthy, false otherwise.
 */
export async function checkHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.ok;
  } catch (error) {
    return false;
  }
}

