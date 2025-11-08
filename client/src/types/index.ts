/**
 * Represents a single FAQ item
 */
export interface FAQ {
  id: string;
  title: string;
  body: string;
}

/**
 * Request payload for search API
 */
export interface SearchRequest {
  query: string;
}

/**
 * Response from search API on success
 */
export interface SearchResponse {
  results: FAQ[];
  summary?: string;
  sources?: string[];
  message?: string; // For empty results
}

/**
 * Error response from API
 */
export interface ErrorResponse {
  error: string;
}

/**
 * UI state for search component
 */
export type SearchState = 'idle' | 'loading' | 'success' | 'error' | 'empty';

