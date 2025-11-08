/**
 * Represents a single FAQ item from the dataset
 */
export interface FAQ {
  id: string;
  title: string;
  body: string;
}

/**
 * Request body for the search endpoint
 */
export interface SearchRequest {
  query: string;
}

/**
 * Individual search result with relevance score
 */
export interface SearchResult extends FAQ {
  score?: number; // Optional, used internally for ranking
}

/**
 * Response structure for successful search
 */
export interface SearchResponse {
  results: FAQ[];
  summary?: string;
  sources?: string[];
  message?: string; // For empty results
}

/**
 * Error response structure
 */
export interface ErrorResponse {
  error: string;
}

