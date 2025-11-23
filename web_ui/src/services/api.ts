/**
 * API service for fetching report data from the backend.
 */

import { ReportsResponse } from '../types/Report';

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

