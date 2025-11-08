import React from 'react';
import type { FAQ, SearchState } from '../types';
import './SearchResults.css';

interface SearchResultsProps {
  results: FAQ[];
  summary?: string;
  sources?: string[];
  message?: string;
  error?: string;
  state: SearchState;
}

/**
 * SearchResults Component
 * 
 * Displays search results with appropriate states:
 * - Loading: Shows loading spinner
 * - Success: Displays results with title and snippet
 * - Empty: Shows "no results" message
 * - Error: Shows error message
 * - Idle: Shows welcome message
 */
const SearchResults: React.FC<SearchResultsProps> = ({
  results,
  summary,
  sources,
  message,
  error,
  state,
}) => {
  // Idle state - before first search
  if (state === 'idle') {
    return (
      <div className="search-results-container">
        <div className="state-message idle">
          <div className="icon">💡</div>
          <h2>Search Our FAQ Database</h2>
          <p>
            Enter a search term above to find relevant information from our FAQ collection.
            Try searching for "trust badges", "form", or "funnel".
          </p>
        </div>
      </div>
    );
  }

  // Loading state
  if (state === 'loading') {
    return (
      <div className="search-results-container">
        <div className="state-message loading">
          <div className="loader"></div>
          <p>Searching...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (state === 'error') {
    return (
      <div className="search-results-container">
        <div className="state-message error" role="alert">
          <div className="icon">⚠️</div>
          <h3>Something went wrong</h3>
          <p>{error || 'An unexpected error occurred. Please try again.'}</p>
        </div>
      </div>
    );
  }

  // Empty state - no results found
  if (state === 'empty') {
    return (
      <div className="search-results-container">
        <div className="state-message empty">
          <div className="icon">🔍</div>
          <h3>No results found</h3>
          <p>{message || 'Try different keywords or check your spelling.'}</p>
        </div>
      </div>
    );
  }

  // Success state - display results
  if (state === 'success' && results.length > 0) {
    return (
      <div className="search-results-container">
        <div className="results-header">
          <h2>Search Results</h2>
          <span className="results-count">
            {results.length} {results.length === 1 ? 'result' : 'results'} found
          </span>
        </div>

        {/* Summary section (bonus feature) */}
        {summary && (
          <div className="summary-section">
            <h3>📝 Summary</h3>
            <p className="summary-text">{summary}</p>
            {sources && sources.length > 0 && (
              <div className="sources">
                <span className="sources-label">Sources:</span>
                {sources.map((sourceId) => (
                  <span key={sourceId} className="source-badge">
                    #{sourceId}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Results list */}
        <div className="results-list">
          {results.map((result, index) => (
            <div key={result.id} className="result-card">
              <div className="result-header">
                <span className="result-rank">#{index + 1}</span>
                <h3 className="result-title">{result.title}</h3>
              </div>
              <p className="result-body">{result.body}</p>
              <div className="result-footer">
                <span className="result-id">ID: {result.id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export default SearchResults;

